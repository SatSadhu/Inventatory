import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Venta } from './venta.entity';
import { Movimiento } from './movimiento.entity';

export enum Rol {
  ADMIN = 'admin',
  GERENTE = 'manager',
  EMPLEADO = 'employee',
  AUDITOR = 'auditor',
}

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  nombre: string;

  @Column({
    type: 'enum',
    enum: Rol,
    default: Rol.EMPLEADO,
  })
  rol: Rol;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @Column({ nullable: true })
  creadoPor: string;

  @Column({ nullable: true })
  actualizadoPor: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Venta, (venta) => venta.usuario)
  ventas: Venta[];

  @OneToMany(() => Movimiento, (movimiento) => movimiento.usuario)
  movimientos: Movimiento[];
}

