import { IsString, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductoDto {
  @ApiProperty()
  @IsString()
  nombre: string;

  @ApiProperty()
  @IsString()
  sku: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  precioCompra: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  precioVenta: number;

  @ApiProperty()
  @IsString()
  categoria: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  proveedor?: string;

  @ApiProperty({ required: false, default: 0 })
  @IsNumber()
  @IsOptional()
  @Min(0)
  stockActual?: number;

  @ApiProperty({ required: false, default: 0 })
  @IsNumber()
  @IsOptional()
  @Min(0)
  stockMinimo?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  descripcion?: string;
}

