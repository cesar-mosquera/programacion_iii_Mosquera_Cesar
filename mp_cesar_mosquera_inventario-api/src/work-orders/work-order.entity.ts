import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { WorkOrderItem } from './work-order-item.entity';

export const ESTADOS_ORDEN = [
  'pendiente',
  'en_proceso',
  'finalizada',
  'entregada',
] as const;

export type EstadoOrden = (typeof ESTADOS_ORDEN)[number];

@Entity('work_orders')
export class WorkOrder {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 20 })
  code: string;

  @Column({ name: 'client_name', type: 'varchar', length: 100 })
  clientName: string | undefined;

  @Column({ name: 'client_phone', type: 'varchar', length: 30, nullable: true })
  clientPhone: string | null | undefined;

  @Column({ name: 'bike_brand', type: 'varchar', length: 80 })
  bikeBrand: string | undefined;

  @Column({ name: 'bike_model', type: 'varchar', length: 80 })
  bikeModel: string | undefined;

  @Column({ type: 'text', default: '' })
  description: string | undefined;

  @Column({ type: 'enum', enum: ESTADOS_ORDEN, default: 'pendiente' })
  status: EstadoOrden | undefined;

  @ManyToOne(() => User, { eager: true, nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'mechanic_id' })
  mechanic: User | null | undefined;

  @OneToMany(() => WorkOrderItem, (item) => item.workOrder, {
    cascade: true,
    eager: true,
  })
  items!: WorkOrderItem[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date | undefined;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date | undefined;
}
