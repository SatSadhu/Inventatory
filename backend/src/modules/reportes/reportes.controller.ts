import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ReportesService } from './reportes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Rol } from '../../entities/usuario.entity';

@ApiTags('Reportes')
@Controller('reportes')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('kpis')
  @Roles(Rol.ADMIN, Rol.GERENTE, Rol.EMPLEADO)
  @ApiOperation({ summary: 'Obtener KPIs del dashboard' })
  getKPIs(@Query('fechaInicio') fechaInicio?: string, @Query('fechaFin') fechaFin?: string) {
    return this.reportesService.getKPIs(
      fechaInicio ? new Date(fechaInicio) : undefined,
      fechaFin ? new Date(fechaFin) : undefined,
    );
  }

  @Get('ventas-por-fecha')
  @Roles(Rol.ADMIN, Rol.GERENTE)
  @ApiOperation({ summary: 'Ventas agrupadas por fecha' })
  getVentasPorFecha(
    @Query('fechaInicio') fechaInicio: string,
    @Query('fechaFin') fechaFin: string,
  ) {
    return this.reportesService.getVentasPorFecha(new Date(fechaInicio), new Date(fechaFin));
  }

  @Get('productos-mas-vendidos')
  @Roles(Rol.ADMIN, Rol.GERENTE)
  @ApiOperation({ summary: 'Productos más vendidos' })
  getProductosMasVendidos(
    @Query('fechaInicio') fechaInicio?: string,
    @Query('fechaFin') fechaFin?: string,
    @Query('limit') limit?: string,
  ) {
    return this.reportesService.getProductosMasVendidos(
      fechaInicio ? new Date(fechaInicio) : undefined,
      fechaFin ? new Date(fechaFin) : undefined,
      limit ? parseInt(limit) : 10,
    );
  }

  @Get('margen-bruto')
  @Roles(Rol.ADMIN, Rol.GERENTE)
  @ApiOperation({ summary: 'Margen bruto de ventas' })
  getMargenBruto(@Query('fechaInicio') fechaInicio?: string, @Query('fechaFin') fechaFin?: string) {
    return this.reportesService.getMargenBruto(
      fechaInicio ? new Date(fechaInicio) : undefined,
      fechaFin ? new Date(fechaFin) : undefined,
    );
  }

  @Get('evolucion-mensual')
  @Roles(Rol.ADMIN, Rol.GERENTE)
  @ApiOperation({ summary: 'Evolución mensual de ventas' })
  getEvolucionMensual(@Query('months') months?: string) {
    return this.reportesService.getEvolucionMensual(months ? parseInt(months) : 12);
  }
}

