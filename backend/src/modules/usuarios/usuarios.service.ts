import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario, Rol } from '../../entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
  ) {}

  async create(createDto: CreateUsuarioDto, creadoPor: string): Promise<Usuario> {
    const existing = await this.usuarioRepository.findOne({
      where: { email: createDto.email },
    });
    if (existing) {
      throw new ConflictException('El email ya está en uso');
    }

    const hashedPassword = await bcrypt.hash(createDto.password, 10);
    const usuario = this.usuarioRepository.create({
      ...createDto,
      password: hashedPassword,
      creadoPor,
    });

    return this.usuarioRepository.save(usuario);
  }

  async findAll(): Promise<Usuario[]> {
    return this.usuarioRepository.find({
      select: ['id', 'email', 'nombre', 'rol', 'activo', 'createdAt', 'updatedAt'],
    });
  }

  async findOne(id: string): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      select: ['id', 'email', 'nombre', 'rol', 'activo', 'createdAt', 'updatedAt'],
    });
    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return usuario;
  }

  async update(id: string, updateDto: UpdateUsuarioDto, actualizadoPor: string): Promise<Usuario> {
    const usuario = await this.findOne(id);

    if (updateDto.email && updateDto.email !== usuario.email) {
      const existing = await this.usuarioRepository.findOne({
        where: { email: updateDto.email },
      });
      if (existing) {
        throw new ConflictException('El email ya está en uso');
      }
    }

    if (updateDto.password) {
      updateDto.password = await bcrypt.hash(updateDto.password, 10);
    }

    Object.assign(usuario, { ...updateDto, actualizadoPor });
    return this.usuarioRepository.save(usuario);
  }

  async remove(id: string): Promise<void> {
    const usuario = await this.findOne(id);
    usuario.activo = false;
    await this.usuarioRepository.save(usuario);
  }
}

