import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturasController } from './facturas.controller';
import { FacturasService } from './facturas.service';
import { Factura } from '../../entities/factura.entity';
import { Venta } from '../../entities/venta.entity';
import { ItemVenta } from '../../entities/item-venta.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Factura, Venta, ItemVenta])],
  controllers: [FacturasController],
  providers: [FacturasService],
  exports: [FacturasService],
})
export class FacturasModule {}

