import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Venta, EstadoVenta } from '../../entities/venta.entity';
import { Producto } from '../../entities/producto.entity';
import { ItemVenta } from '../../entities/item-venta.entity';

@Injectable()
export class ReportesService {
  constructor(
    @InjectRepository(Venta)
    private ventaRepository: Repository<Venta>,
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
    @InjectRepository(ItemVenta)
    private itemVentaRepository: Repository<ItemVenta>,
  ) {}

  async getKPIs(fechaInicio?: Date, fechaFin?: Date) {
    const queryBuilder = this.ventaRepository
      .createQueryBuilder('venta')
      .where('venta.estado = :estado', { estado: EstadoVenta.COMPLETADA });

    if (fechaInicio && fechaFin) {
      queryBuilder.andWhere('venta.fecha BETWEEN :fechaInicio AND :fechaFin', {
        fechaInicio,
        fechaFin,
      });
    }

    const ventas = await queryBuilder.getMany();

    const totalVentas = ventas.reduce((sum, v) => sum + Number(v.total), 0);
    const ticketPromedio = ventas.length > 0 ? totalVentas / ventas.length : 0;
    const cantidadVentas = ventas.length;

    // Ventas de hoy
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const ventasHoy = await this.ventaRepository.find({
      where: {
        fecha: Between(hoy, new Date()),
        estado: EstadoVenta.COMPLETADA,
      },
    });
    const ventasHoyTotal = ventasHoy.reduce((sum, v) => sum + Number(v.total), 0);

    // Stock total
    const productos = await this.productoRepository.find();
    const stockTotal = productos.reduce((sum, p) => sum + p.stockActual, 0);

    return {
      ventasHoy: ventasHoyTotal,
      ventasMes: totalVentas,
      ticketPromedio,
      cantidadVentas,
      stockTotal,
    };
  }

  async getVentasPorFecha(fechaInicio: Date, fechaFin: Date) {
    return this.ventaRepository
      .createQueryBuilder('venta')
      .select('DATE(venta.fecha)', 'fecha')
      .addSelect('SUM(venta.total)', 'total')
      .addSelect('COUNT(venta.id)', 'cantidad')
      .where('venta.fecha BETWEEN :fechaInicio AND :fechaFin', { fechaInicio, fechaFin })
      .andWhere('venta.estado = :estado', { estado: EstadoVenta.COMPLETADA })
      .groupBy('DATE(venta.fecha)')
      .orderBy('fecha', 'ASC')
      .getRawMany();
  }

  async getProductosMasVendidos(fechaInicio?: Date, fechaFin?: Date, limit: number = 10) {
    const queryBuilder = this.itemVentaRepository
      .createQueryBuilder('item')
      .leftJoin('item.venta', 'venta')
      .leftJoin('item.producto', 'producto')
      .select('producto.id', 'productoId')
      .addSelect('producto.nombre', 'nombre')
      .addSelect('SUM(item.cantidad)', 'cantidadVendida')
      .addSelect('SUM(item.subtotal)', 'totalVendido')
      .where('venta.estado = :estado', { estado: EstadoVenta.COMPLETADA })
      .groupBy('producto.id')
      .addGroupBy('producto.nombre')
      .orderBy('cantidadVendida', 'DESC')
      .limit(limit);

    if (fechaInicio && fechaFin) {
      queryBuilder.andWhere('venta.fecha BETWEEN :fechaInicio AND :fechaFin', {
        fechaInicio,
        fechaFin,
      });
    }

    return queryBuilder.getRawMany();
  }

  async getMargenBruto(fechaInicio?: Date, fechaFin?: Date) {
    const queryBuilder = this.itemVentaRepository
      .createQueryBuilder('item')
      .leftJoin('item.venta', 'venta')
      .leftJoin('item.producto', 'producto')
      .select('SUM(item.subtotal)', 'ventasTotales')
      .addSelect('SUM(item.cantidad * producto.precioCompra)', 'costoTotal')
      .where('venta.estado = :estado', { estado: EstadoVenta.COMPLETADA });

    if (fechaInicio && fechaFin) {
      queryBuilder.andWhere('venta.fecha BETWEEN :fechaInicio AND :fechaFin', {
        fechaInicio,
        fechaFin,
      });
    }

    const result = await queryBuilder.getRawOne();
    const ventasTotales = Number(result.ventasTotales) || 0;
    const costoTotal = Number(result.costoTotal) || 0;
    const margenBruto = ventasTotales - costoTotal;
    const margenPorcentaje = ventasTotales > 0 ? (margenBruto / ventasTotales) * 100 : 0;

    return {
      ventasTotales,
      costoTotal,
      margenBruto,
      margenPorcentaje,
    };
  }

  async getEvolucionMensual(months: number = 12) {
    const fechaInicio = new Date();
    fechaInicio.setMonth(fechaInicio.getMonth() - months);

    return this.ventaRepository
      .createQueryBuilder('venta')
      .select('TO_CHAR(venta.fecha, \'YYYY-MM\')', 'mes')
      .addSelect('SUM(venta.total)', 'total')
      .addSelect('COUNT(venta.id)', 'cantidad')
      .where('venta.fecha >= :fechaInicio', { fechaInicio })
      .andWhere('venta.estado = :estado', { estado: EstadoVenta.COMPLETADA })
      .groupBy('TO_CHAR(venta.fecha, \'YYYY-MM\')')
      .orderBy('mes', 'ASC')
      .getRawMany();
  }
}

