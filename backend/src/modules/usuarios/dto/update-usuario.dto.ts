import { PartialType } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength, IsEnum, IsBoolean } from 'class-validator';
import { CreateUsuarioDto } from './create-usuario.dto';
import { Rol } from '../../../entities/usuario.entity';

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}

