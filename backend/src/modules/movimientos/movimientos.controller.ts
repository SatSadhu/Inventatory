import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MovimientosService } from './movimientos.service';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Movimientos')
@Controller('movimientos')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MovimientosController {
  constructor(private readonly movimientosService: MovimientosService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nuevo movimiento de inventario' })
  create(@Body() createDto: CreateMovimientoDto, @Request() req) {
    return this.movimientosService.create(createDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los movimientos' })
  findAll(@Query('productoId') productoId?: string) {
    if (productoId) {
      return this.movimientosService.findByProducto(productoId);
    }
    return this.movimientosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener movimiento por ID' })
  findOne(@Param('id') id: string) {
    return this.movimientosService.findOne(id);
  }
}

