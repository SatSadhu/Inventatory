import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Movimiento, TipoMovimiento, RazonMovimiento } from '../../entities/movimiento.entity';
import { Producto } from '../../entities/producto.entity';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';

@Injectable()
export class MovimientosService {
  constructor(
    @InjectRepository(Movimiento)
    private movimientoRepository: Repository<Movimiento>,
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
    private dataSource: DataSource,
  ) {}

  async create(createDto: CreateMovimientoDto, usuarioId: string): Promise<Movimiento> {
    const producto = await this.productoRepository.findOne({
      where: { id: createDto.productoId },
    });

    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    // Validar que no se pueda hacer salida si no hay stock suficiente
    if (
      createDto.tipo === TipoMovimiento.SALIDA &&
      producto.stockActual < createDto.cantidad
    ) {
      throw new BadRequestException('Stock insuficiente');
    }

    // Transacción para crear movimiento y actualizar stock
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Crear movimiento
      const movimiento = this.movimientoRepository.create({
        ...createDto,
        usuarioId,
        fecha: createDto.fecha || new Date(),
      });

      const savedMovimiento = await queryRunner.manager.save(movimiento);

      // Actualizar stock según tipo de movimiento
      if (createDto.tipo === TipoMovimiento.ENTRADA) {
        producto.stockActual += createDto.cantidad;
      } else if (createDto.tipo === TipoMovimiento.SALIDA) {
        producto.stockActual -= createDto.cantidad;
      } else if (createDto.tipo === TipoMovimiento.AJUSTE) {
        // Ajuste puede ser positivo o negativo
        producto.stockActual += createDto.cantidad;
      }

      await queryRunner.manager.save(producto);
      await queryRunner.commitTransaction();

      return savedMovimiento;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(): Promise<Movimiento[]> {
    return this.movimientoRepository.find({
      relations: ['producto', 'usuario'],
      order: { fecha: 'DESC', createdAt: 'DESC' },
    });
  }

  async findByProducto(productoId: string): Promise<Movimiento[]> {
    return this.movimientoRepository.find({
      where: { productoId },
      relations: ['usuario'],
      order: { fecha: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Movimiento> {
    const movimiento = await this.movimientoRepository.findOne({
      where: { id },
      relations: ['producto', 'usuario'],
    });
    if (!movimiento) {
      throw new NotFoundException('Movimiento no encontrado');
    }
    return movimiento;
  }
}

