import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Movimiento } from './movimiento.entity';
import { ItemVenta } from './item-venta.entity';

@Entity('productos')
@Index(['sku'], { unique: true })
export class Producto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column({ unique: true })
  sku: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precioCompra: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precioVenta: number;

  @Column()
  categoria: string;

  @Column({ nullable: true })
  proveedor: string;

  @Column('int', { default: 0 })
  stockActual: number;

  @Column('int', { default: 0 })
  stockMinimo: number;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  creadoPor: string;

  @Column({ nullable: true })
  actualizadoPor: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Movimiento, (movimiento) => movimiento.producto)
  movimientos: Movimiento[];

  @OneToMany(() => ItemVenta, (itemVenta) => itemVenta.producto)
  itemsVenta: ItemVenta[];
}

