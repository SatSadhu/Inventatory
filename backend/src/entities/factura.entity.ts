import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Venta } from './venta.entity';

export enum EstadoFactura {
  PENDIENTE = 'pendiente',
  PAGADA = 'pagada',
  CANCELADA = 'cancelada',
}

@Entity('facturas')
@Index(['numero'], { unique: true })
@Index(['fecha'])
export class Factura {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  numero: string;

  @Column({ type: 'date' })
  fecha: Date;

  @ManyToOne(() => Venta)
  @JoinColumn({ name: 'ventaId' })
  venta: Venta;

  @Column('uuid')
  ventaId: string;

  @Column()
  cliente: string;

  @Column('decimal', { precision: 10, scale: 2 })
  subtotal: number;

  @Column('decimal', { precision: 10, scale: 2 })
  impuestos: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column({
    type: 'enum',
    enum: EstadoFactura,
    default: EstadoFactura.PENDIENTE,
  })
  estado: EstadoFactura;

  @Column({ type: 'text', nullable: true })
  pdfPath: string;

  @CreateDateColumn()
  createdAt: Date;
}

