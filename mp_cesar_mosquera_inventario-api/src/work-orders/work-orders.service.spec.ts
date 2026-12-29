import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WorkOrdersService } from './work-orders.service';
import { WorkOrder } from './work-order.entity';
import { Part } from '../parts/part.entity';
import { User } from '../users/user.entity';

const orderRepository = {
  create: jest.fn((data: Partial<WorkOrder>): WorkOrder => data as WorkOrder),
  save: jest.fn((data: WorkOrder): Promise<WorkOrder> => Promise.resolve(data)),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
};
const partRepository = { findOne: jest.fn(), save: jest.fn() };
const userRepository = { findOne: jest.fn() };

describe('WorkOrdersService', () => {
  let service: WorkOrdersService;

  beforeEach(async () => {
    jest.resetAllMocks();
    orderRepository.create.mockImplementation(
      (data: Partial<WorkOrder>): WorkOrder => data as WorkOrder,
    );
    orderRepository.save.mockImplementation(
      (data: WorkOrder): Promise<WorkOrder> => Promise.resolve(data),
    );
    partRepository.save.mockImplementation((data: Part): Promise<Part> =>
      Promise.resolve(data),
    );
    const module = await Test.createTestingModule({
      providers: [
        WorkOrdersService,
        { provide: getRepositoryToken(WorkOrder), useValue: orderRepository },
        { provide: getRepositoryToken(Part), useValue: partRepository },
        { provide: getRepositoryToken(User), useValue: userRepository },
      ],
    }).compile();
    service = module.get(WorkOrdersService);
  });

  it('descuenta el inventario al crear una orden con repuestos', async () => {
    const part = { id: 'p-1', name: 'Cámara 26', stock: 4 };
    orderRepository.findOne.mockResolvedValue(null);
    partRepository.findOne.mockResolvedValue(part);

    const result = await service.create({
      clientName: 'Ana Pérez',
      bikeBrand: 'Shimano',
      bikeModel: 'MTB 26',
      items: [{ partId: 'p-1', cantidad: 2 }],
    });

    expect(part.stock).toBe(2);
    expect(result.status).toBe('pendiente');
    expect(result.items).toHaveLength(1);
    expect(result.items[0].cantidad).toBe(2);
  });

  it('rechaza una orden cuando no hay stock suficiente', async () => {
    partRepository.findOne.mockResolvedValue({
      id: 'p-1',
      name: 'Cámara 26',
      stock: 1,
    });
    orderRepository.findOne.mockResolvedValue(null);

    await expect(
      service.create({
        clientName: 'Ana Pérez',
        bikeBrand: 'Shimano',
        bikeModel: 'MTB 26',
        items: [{ partId: 'p-1', cantidad: 3 }],
      }),
    ).rejects.toThrow(BadRequestException);
    expect(orderRepository.save).not.toHaveBeenCalled();
  });
});
