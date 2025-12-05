import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Rol } from '../../entities/usuario.entity';

@ApiTags('Usuarios')
@Controller('usuarios')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  @Roles(Rol.ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Crear nuevo usuario' })
  create(@Body() createDto: CreateUsuarioDto, @Request() req) {
    return this.usuariosService.create(createDto, req.user.id);
  }

  @Get()
  @Roles(Rol.ADMIN, Rol.GERENTE)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Listar todos los usuarios' })
  findAll() {
    return this.usuariosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener usuario por ID' })
  findOne(@Param('id') id: string) {
    return this.usuariosService.findOne(id);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Actualizar usuario' })
  update(@Param('id') id: string, @Body() updateDto: UpdateUsuarioDto, @Request() req) {
    return this.usuariosService.update(id, updateDto, req.user.id);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Eliminar usuario (soft delete)' })
  remove(@Param('id') id: string) {
    return this.usuariosService.remove(id);
  }
}

