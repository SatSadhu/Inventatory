import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Producto } from './producto.entity';
import { Usuario } from './usuario.entity';

export enum TipoMovimiento {
  ENTRADA = 'entrada',
  SALIDA = 'salida',
  AJUSTE = 'ajuste',
  TRANSFERENCIA = 'transferencia',
}

export enum RazonMovimiento {
  COMPRA = 'compra',
  VENTA = 'venta',
  DEVOLUCION = 'devolucion',
  AJUSTE_INVENTARIO = 'ajuste_inventario',
  PERDIDA = 'perdida',
  DANO = 'dano',
  TRANSFERENCIA = 'transferencia',
}

@Entity('movimientos')
@Index(['fecha'])
@Index(['productoId'])
export class Movimiento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Producto, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'productoId' })
  producto: Producto;

  @Column('uuid')
  productoId: string;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;

  @Column('uuid')
  usuarioId: string;

  @Column({
    type: 'enum',
    enum: TipoMovimiento,
  })
  tipo: TipoMovimiento;

  @Column({
    type: 'enum',
    enum: RazonMovimiento,
  })
  razon: RazonMovimiento;

  @Column('int')
  cantidad: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  precioUnitario: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ type: 'date' })
  fecha: Date;

  @CreateDateColumn()
  createdAt: Date;
}

