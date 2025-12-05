import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Venta, EstadoVenta } from '../../entities/venta.entity';
import { ItemVenta } from '../../entities/item-venta.entity';
import { Producto } from '../../entities/producto.entity';
import { Movimiento, TipoMovimiento, RazonMovimiento } from '../../entities/movimiento.entity';
import { CreateVentaDto } from './dto/create-venta.dto';
import { FacturasService } from '../facturas/facturas.service';

@Injectable()
export class VentasService {
  constructor(
    @InjectRepository(Venta)
    private ventaRepository: Repository<Venta>,
    @InjectRepository(ItemVenta)
    private itemVentaRepository: Repository<ItemVenta>,
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
    @InjectRepository(Movimiento)
    private movimientoRepository: Repository<Movimiento>,
    private facturasService: FacturasService,
    private dataSource: DataSource,
  ) {}

  async create(createDto: CreateVentaDto, usuarioId: string): Promise<Venta> {
    // Validar productos y stock
    const productos = await Promise.all(
      createDto.items.map((item) =>
        this.productoRepository.findOne({ where: { id: item.productoId } }),
      ),
    );

    productos.forEach((producto, index) => {
      if (!producto) {
        throw new NotFoundException(`Producto ${createDto.items[index].productoId} no encontrado`);
      }
      if (producto.stockActual < createDto.items[index].cantidad) {
        throw new BadRequestException(
          `Stock insuficiente para ${producto.nombre}. Disponible: ${producto.stockActual}`,
        );
      }
    });

    // Generar número de venta
    const ultimaVenta = await this.ventaRepository.findOne({
      order: { createdAt: 'DESC' },
    });
    const numero = ultimaVenta
      ? `VNT-${String(parseInt(ultimaVenta.numero.split('-')[1]) + 1).padStart(3, '0')}`
      : 'VNT-001';

    // Calcular totales
    const subtotal = createDto.items.reduce(
      (sum, item) => sum + item.precioUnitario * item.cantidad,
      0,
    );
    const impuestos = subtotal * 0.16; // 16% IVA
    const total = subtotal + impuestos;

    // Transacción completa
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Crear venta
      const venta = this.ventaRepository.create({
        numero,
        fecha: createDto.fecha || new Date(),
        cliente: createDto.cliente,
        usuarioId,
        estado: EstadoVenta.COMPLETADA,
        subtotal,
        impuestos,
        total,
        observaciones: createDto.observaciones,
      });

      const savedVenta = await queryRunner.manager.save(venta);

      // Crear items de venta y descontar stock
      for (const itemDto of createDto.items) {
        const producto = productos.find((p) => p.id === itemDto.productoId);

        // Crear item venta
        const itemVenta = this.itemVentaRepository.create({
          ventaId: savedVenta.id,
          productoId: itemDto.productoId,
          cantidad: itemDto.cantidad,
          precioUnitario: itemDto.precioUnitario,
          subtotal: itemDto.precioUnitario * itemDto.cantidad,
        });
        await queryRunner.manager.save(itemVenta);

        // Descontar stock
        producto.stockActual -= itemDto.cantidad;
        await queryRunner.manager.save(producto);

        // Crear movimiento de salida
        const movimiento = this.movimientoRepository.create({
          productoId: itemDto.productoId,
          usuarioId,
          tipo: TipoMovimiento.SALIDA,
          razon: RazonMovimiento.VENTA,
          cantidad: itemDto.cantidad,
          precioUnitario: itemDto.precioUnitario,
          fecha: savedVenta.fecha,
          observaciones: `Venta ${savedVenta.numero}`,
        });
        await queryRunner.manager.save(movimiento);
      }

      // Generar factura
      const factura = await this.facturasService.createFromVenta(savedVenta.id, queryRunner.manager);

      await queryRunner.commitTransaction();

      // Retornar venta completa
      return this.findOne(savedVenta.id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(): Promise<Venta[]> {
    return this.ventaRepository.find({
      relations: ['items', 'items.producto', 'usuario'],
      order: { fecha: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Venta> {
    const venta = await this.ventaRepository.findOne({
      where: { id },
      relations: ['items', 'items.producto', 'usuario', 'facturas'],
    });
    if (!venta) {
      throw new NotFoundException('Venta no encontrada');
    }
    return venta;
  }

  async findByDateRange(fechaInicio: Date, fechaFin: Date): Promise<Venta[]> {
    return this.ventaRepository
      .createQueryBuilder('venta')
      .where('venta.fecha >= :fechaInicio', { fechaInicio })
      .andWhere('venta.fecha <= :fechaFin', { fechaFin })
      .andWhere('venta.estado = :estado', { estado: EstadoVenta.COMPLETADA })
      .leftJoinAndSelect('venta.items', 'items')
      .leftJoinAndSelect('items.producto', 'producto')
      .getMany();
  }
}

