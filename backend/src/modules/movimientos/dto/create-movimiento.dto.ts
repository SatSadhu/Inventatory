import { IsUUID, IsEnum, IsNumber, IsOptional, IsString, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoMovimiento, RazonMovimiento } from '../../../entities/movimiento.entity';

export class CreateMovimientoDto {
  @ApiProperty()
  @IsUUID()
  productoId: string;

  @ApiProperty({ enum: TipoMovimiento })
  @IsEnum(TipoMovimiento)
  tipo: TipoMovimiento;

  @ApiProperty({ enum: RazonMovimiento })
  @IsEnum(RazonMovimiento)
  razon: RazonMovimiento;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  cantidad: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  precioUnitario?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  observaciones?: string;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  fecha?: string;
}

