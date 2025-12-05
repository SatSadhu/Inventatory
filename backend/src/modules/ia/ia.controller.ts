import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IaService } from './ia.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('IA')
@Controller('ia')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class IaController {
  constructor(private readonly iaService: IaService) {}

  @Post('forecast/:productoId')
  @ApiOperation({ summary: 'Obtener predicción de ventas para un producto' })
  getForecast(@Param('productoId') productoId: string, @Query('dias') dias?: string) {
    return this.iaService.getForecast(productoId, dias ? parseInt(dias) : 30);
  }

  @Get('alertas')
  @ApiOperation({ summary: 'Obtener alertas de stock crítico futuro' })
  getAlertas() {
    return this.iaService.getAlertas();
  }

  @Post('chat')
  @ApiOperation({ summary: 'Chatbot para consultas sobre inventario y ventas' })
  chat(@Body('mensaje') mensaje: string, @Body('contexto') contexto?: any) {
    return this.iaService.chat(mensaje, contexto);
  }
}

