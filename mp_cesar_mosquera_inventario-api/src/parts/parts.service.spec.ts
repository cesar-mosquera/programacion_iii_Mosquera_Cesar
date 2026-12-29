import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PartsService } from './parts.service';
import { Part } from './part.entity';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';

const partRepository = {
  create: jest.fn((data: Partial<Part>): Part => data as Part),
  save: jest.fn((data: Part): Promise<Part> => Promise.resolve(data)),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
  createQueryBuilder: jest.fn(),
};
const categoryRepository = { findOne: jest.fn() };
const userRepository = { findOne: jest.fn() };

describe('PartsService', () => {
  let service: PartsService;
  const categoria = { id: 'cat-1', name: 'Frenos', slug: 'frenos' };

  beforeEach(async () => {
    jest.resetAllMocks();
    partRepository.create.mockImplementation(
      (data: Partial<Part>): Part => data as Part,
    );
    partRepository.save.mockImplementation((data: Part): Promise<Part> =>
      Promise.resolve(data),
    );
    const module = await Test.createTestingModule({
      providers: [
        PartsService,
        { provide: getRepositoryToken(Part), useValue: partRepository },
        { provide: getRepositoryToken(Category), useValue: categoryRepository },
        { provide: getRepositoryToken(User), useValue: userRepository },
      ],
    }).compile();
    service = module.get(PartsService);
  });

  it('genera un slug único con sufijo cuando el nombre ya existe', async () => {
    partRepository.findOne.mockImplementation(
      (options: { where: { sku?: string; slug?: string } }) => {
        if (options.where.sku) return Promise.resolve(null);
        if (options.where.slug === 'pastillas-de-freno') {
          return Promise.resolve({ id: 'p-1', slug: 'pastillas-de-freno' });
        }
        return Promise.resolve(null);
      },
    );
    categoryRepository.findOne.mockResolvedValue(categoria);

    const result = await service.create({
      name: 'Pastillas de freno',
      sku: 'FRN-001',
      precio: 25.5,
      categoryId: 'cat-1',
    });

    expect(result.slug).toBe('pastillas-de-freno-2');
    expect(result.sku).toBe('FRN-001');
  });

  it('rechaza SKUs duplicados con ConflictException', async () => {
    partRepository.findOne.mockResolvedValue({ id: 'p-1', sku: 'FRN-001' });

    await expect(
      service.create({
        name: 'Pastillas de freno',
        sku: 'frn-001',
        precio: 25.5,
        categoryId: 'cat-1',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('suma entradas de inventario y rechaza salidas sin stock', async () => {
    const part = { id: 'p-1', name: 'Cadena 9v', stock: 3 };
    partRepository.findOne.mockResolvedValue(part);

    expect((await service.ajustarStock('p-1', 5)).stock).toBe(8);
    await expect(service.ajustarStock('p-1', -9)).rejects.toThrow(
      BadRequestException,
    );
    expect(part.stock).toBe(8);
  });

  it('falla con NotFoundException si la categoría no existe', async () => {
    partRepository.findOne.mockResolvedValue(null);
    categoryRepository.findOne.mockResolvedValue(null);

    await expect(
      service.create({
        name: 'Cadena 9v',
        sku: 'TRN-001',
        precio: 18,
        categoryId: 'cat-inexistente',
      }),
    ).rejects.toThrow(NotFoundException);
  });
});
