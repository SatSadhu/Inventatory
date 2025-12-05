import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { VentasService } from './ventas.service';
import { CreateVentaDto } from './dto/create-venta.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Ventas')
@Controller('ventas')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class VentasController {
  constructor(private readonly ventasService: VentasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nueva venta' })
  create(@Body() createDto: CreateVentaDto, @Request() req) {
    return this.ventasService.create(createDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las ventas' })
  findAll(@Query('fechaInicio') fechaInicio?: string, @Query('fechaFin') fechaFin?: string) {
    if (fechaInicio && fechaFin) {
      return this.ventasService.findByDateRange(
        new Date(fechaInicio),
        new Date(fechaFin),
      );
    }
    return this.ventasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener venta por ID' })
  findOne(@Param('id') id: string) {
    return this.ventasService.findOne(id);
  }
}

