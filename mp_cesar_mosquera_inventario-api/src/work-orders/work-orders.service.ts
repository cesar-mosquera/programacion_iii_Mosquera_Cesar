import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkOrder, EstadoOrden } from './work-order.entity';
import { WorkOrderItem } from './work-order-item.entity';
import { Part } from '../parts/part.entity';
import { User } from '../users/user.entity';
import {
  CreateWorkOrderDto,
  WorkOrderItemInputDto,
} from './dto/create-work-order.dto';
import { UpdateWorkOrderDto } from './dto/update-work-order.dto';

@Injectable()
export class WorkOrdersService {
  constructor(
    @InjectRepository(WorkOrder)
    private readonly workOrderRepository: Repository<WorkOrder>,

    @InjectRepository(Part)
    private readonly partRepository: Repository<Part>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async codigoUnico(): Promise<string> {
    let code = `OT-${Date.now().toString().slice(-8)}`;
    let n = 2;
    while (await this.workOrderRepository.findOne({ where: { code } })) {
      code = `OT-${Date.now().toString().slice(-8)}-${n++}`;
    }
    return code;
  }

  private async buscarMecanico(mechanicId: string): Promise<User> {
    const mecanico = await this.userRepository.findOne({
      where: { id: mechanicId },
    });
    if (!mecanico) {
      throw new NotFoundException(
        `No existe un usuario con el id ${mechanicId}`,
      );
    }
    return mecanico;
  }

  private agruparItems(items: WorkOrderItemInputDto[]): Map<string, number> {
    const totales = new Map<string, number>();
    for (const item of items) {
      totales.set(item.partId, (totales.get(item.partId) ?? 0) + item.cantidad);
    }
    return totales;
  }

  private async validarStock(
    items: WorkOrderItemInputDto[],
    devueltos: Map<string, number> = new Map(),
  ): Promise<void> {
    for (const [partId, cantidad] of this.agruparItems(items)) {
      const part = await this.partRepository.findOne({ where: { id: partId } });
      if (!part)
        throw new NotFoundException(
          `No existe un repuesto con el id ${partId}`,
        );
      const disponible = part.stock + (devueltos.get(partId) ?? 0);
      if (disponible < cantidad) {
        throw new BadRequestException(
          `Stock insuficiente de "${part.name}": hay ${disponible} unidad(es) y se requieren ${cantidad}`,
        );
      }
    }
  }

  private async aplicarStock(
    totales: Map<string, number>,
    signo: 1 | -1,
  ): Promise<void> {
    for (const [partId, cantidad] of totales) {
      const part = await this.partRepository.findOne({ where: { id: partId } });
      if (!part)
        throw new NotFoundException(
          `No existe un repuesto con el id ${partId}`,
        );
      part.stock += signo * cantidad;
      await this.partRepository.save(part);
    }
  }

  private async construirItems(
    items: WorkOrderItemInputDto[],
  ): Promise<WorkOrderItem[]> {
    const result: WorkOrderItem[] = [];
    for (const [partId, cantidad] of this.agruparItems(items)) {
      const part = await this.partRepository.findOne({ where: { id: partId } });
      if (!part)
        throw new NotFoundException(
          `No existe un repuesto con el id ${partId}`,
        );
      const item = new WorkOrderItem();
      item.part = part;
      item.cantidad = cantidad;
      result.push(item);
    }
    return result;
  }

  async create(dto: CreateWorkOrderDto): Promise<WorkOrder> {
    const items = dto.items ?? [];
    await this.validarStock(items);

    const order = this.workOrderRepository.create({
      code: await this.codigoUnico(),
      clientName: dto.clientName.trim(),
      clientPhone: dto.clientPhone?.trim() ?? null,
      bikeBrand: dto.bikeBrand.trim(),
      bikeModel: dto.bikeModel.trim(),
      description: dto.description?.trim() ?? '',
      status: dto.status ?? 'pendiente',
      mechanic: dto.mechanicId
        ? await this.buscarMecanico(dto.mechanicId)
        : null,
      items: await this.construirItems(items),
    });

    const guardada = await this.workOrderRepository.save(order);
    await this.aplicarStock(this.agruparItems(items), -1);
    return guardada;
  }

  async findAll(): Promise<WorkOrder[]> {
    return this.workOrderRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<WorkOrder> {
    const order = await this.workOrderRepository.findOne({ where: { id } });
    if (!order)
      throw new NotFoundException(`No existe una orden con el id ${id}`);
    return order;
  }

  async findByCode(code: string): Promise<WorkOrder> {
    const order = await this.workOrderRepository.findOne({ where: { code } });
    if (!order)
      throw new NotFoundException(
        `No existe una orden con el código "${code}"`,
      );
    return order;
  }

  async update(id: string, dto: UpdateWorkOrderDto): Promise<WorkOrder> {
    const order = await this.findOne(id);

    if (dto.clientName !== undefined) order.clientName = dto.clientName.trim();
    if (dto.clientPhone !== undefined)
      order.clientPhone = dto.clientPhone?.trim() ?? null;
    if (dto.bikeBrand !== undefined) order.bikeBrand = dto.bikeBrand.trim();
    if (dto.bikeModel !== undefined) order.bikeModel = dto.bikeModel.trim();
    if (dto.description !== undefined)
      order.description = dto.description.trim();
    if (dto.status !== undefined) order.status = dto.status;
    if (dto.mechanicId)
      order.mechanic = await this.buscarMecanico(dto.mechanicId);

    if (dto.items) {
      const devueltos = this.agruparItems(
        order.items.map((item) => ({
          partId: item.part.id,
          cantidad: item.cantidad,
        })),
      );
      await this.validarStock(dto.items, devueltos);

      await this.aplicarStock(devueltos, 1);
      const nuevos = this.agruparItems(dto.items);
      await this.aplicarStock(nuevos, -1);

      order.items = await this.construirItems(dto.items);
    }

    return this.workOrderRepository.save(order);
  }

  async cambiarEstado(id: string, status: EstadoOrden): Promise<WorkOrder> {
    const order = await this.findOne(id);
    order.status = status;
    return this.workOrderRepository.save(order);
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.aplicarStock(
      this.agruparItems(
        order.items.map((item) => ({
          partId: item.part.id,
          cantidad: item.cantidad,
        })),
      ),
      1,
    );
    await this.workOrderRepository.remove(order);
  }
}
