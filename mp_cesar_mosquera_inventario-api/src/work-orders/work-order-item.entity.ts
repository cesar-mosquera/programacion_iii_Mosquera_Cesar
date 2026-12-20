import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Part } from '../parts/part.entity';
import { WorkOrder } from './work-order.entity';

@Entity('work_order_items')
export class WorkOrderItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'int', default: 1 })
  cantidad!: number;

  @ManyToOne(() => Part, { eager: true, nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'part_id' })
  part!: Part;

  @ManyToOne(() => WorkOrder, (order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'work_order_id' })
  workOrder!: WorkOrder;
}
