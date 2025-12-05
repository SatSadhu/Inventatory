import { IsEmail, IsString, MinLength, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Rol } from '../../../entities/usuario.entity';

export class CreateUsuarioDto {
  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty()
  @IsString()
  nombre: string;

  @ApiProperty({ enum: Rol, default: Rol.EMPLEADO })
  @IsEnum(Rol)
  @IsOptional()
  rol?: Rol;
}

