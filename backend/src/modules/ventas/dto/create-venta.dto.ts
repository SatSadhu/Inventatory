import { IsString, IsArray, ValidateNested, IsOptional, IsDateString, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class ItemVentaDto {
  @ApiProperty()
  @IsString()
  productoId: string;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  cantidad: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  precioUnitario: number;
}

export class CreateVentaDto {
  @ApiProperty()
  @IsString()
  cliente: string;

  @ApiProperty({ type: [ItemVentaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemVentaDto)
  items: ItemVentaDto[];

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  fecha?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  observaciones?: string;
}

