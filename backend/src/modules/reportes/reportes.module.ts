import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesController } from './reportes.controller';
import { ReportesService } from './reportes.service';
import { Venta } from '../../entities/venta.entity';
import { ItemVenta } from '../../entities/item-venta.entity';
import { Producto } from '../../entities/producto.entity';
import { Movimiento } from '../../entities/movimiento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Venta, ItemVenta, Producto, Movimiento])],
  controllers: [ReportesController],
  providers: [ReportesService],
})
export class ReportesModule {}

