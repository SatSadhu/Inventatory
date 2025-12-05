import { Controller, Get, Patch, Param, UseGuards, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FacturasService } from './facturas.service';
import { EstadoFactura } from '../../entities/factura.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Facturas')
@Controller('facturas')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class FacturasController {
  constructor(private readonly facturasService: FacturasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las facturas' })
  findAll() {
    return this.facturasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener factura por ID' })
  findOne(@Param('id') id: string) {
    return this.facturasService.findOne(id);
  }

  @Patch(':id/estado')
  @ApiOperation({ summary: 'Actualizar estado de factura' })
  updateEstado(@Param('id') id: string, @Body('estado') estado: EstadoFactura) {
    return this.facturasService.updateEstado(id, estado);
  }
}

