import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VentasController } from './ventas.controller';
import { VentasService } from './ventas.service';
import { Venta } from '../../entities/venta.entity';
import { ItemVenta } from '../../entities/item-venta.entity';
import { Producto } from '../../entities/producto.entity';
import { Movimiento } from '../../entities/movimiento.entity';
import { FacturasModule } from '../facturas/facturas.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Venta, ItemVenta, Producto, Movimiento]),
    FacturasModule,
  ],
  controllers: [VentasController],
  providers: [VentasService],
  exports: [VentasService],
})
export class VentasModule {}

