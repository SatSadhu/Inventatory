import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '../../entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
  ) {}

  async create(createDto: CreateProductoDto, creadoPor: string): Promise<Producto> {
    const existing = await this.productoRepository.findOne({
      where: { sku: createDto.sku },
    });
    if (existing) {
      throw new ConflictException('El SKU ya existe');
    }

    if (createDto.precioCompra < 0 || createDto.precioVenta < 0) {
      throw new BadRequestException('Los precios deben ser positivos');
    }

    const producto = this.productoRepository.create({
      ...createDto,
      stockActual: createDto.stockActual || 0,
      creadoPor,
    });

    return this.productoRepository.save(producto);
  }

  async findAll(): Promise<Producto[]> {
    return this.productoRepository.find({
      order: { nombre: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Producto> {
    const producto = await this.productoRepository.findOne({
      where: { id },
      relations: ['movimientos', 'itemsVenta'],
    });
    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }
    return producto;
  }

  async findBySku(sku: string): Promise<Producto> {
    return this.productoRepository.findOne({
      where: { sku },
    });
  }

  async update(id: string, updateDto: UpdateProductoDto, actualizadoPor: string): Promise<Producto> {
    const producto = await this.findOne(id);

    if (updateDto.sku && updateDto.sku !== producto.sku) {
      const existing = await this.productoRepository.findOne({
        where: { sku: updateDto.sku },
      });
      if (existing) {
        throw new ConflictException('El SKU ya existe');
      }
    }

    if (updateDto.precioCompra !== undefined && updateDto.precioCompra < 0) {
      throw new BadRequestException('El precio de compra debe ser positivo');
    }

    if (updateDto.precioVenta !== undefined && updateDto.precioVenta < 0) {
      throw new BadRequestException('El precio de venta debe ser positivo');
    }

    Object.assign(producto, { ...updateDto, actualizadoPor });
    return this.productoRepository.save(producto);
  }

  async remove(id: string): Promise<void> {
    const producto = await this.findOne(id);
    await this.productoRepository.remove(producto);
  }

  async getStockBajo(): Promise<Producto[]> {
    return this.productoRepository
      .createQueryBuilder('producto')
      .where('producto.stockActual <= producto.stockMinimo')
      .getMany();
  }
}

