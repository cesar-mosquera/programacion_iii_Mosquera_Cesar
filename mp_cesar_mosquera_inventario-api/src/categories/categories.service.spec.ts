import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CategoriesService } from './categories.service';
import { Category } from './category.entity';

const repository = {
  create: jest.fn((data: Partial<Category>): Category => data as Category),
  save: jest.fn((data: Category): Promise<Category> => Promise.resolve(data)),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
};

describe('CategoriesService', () => {
  let service: CategoriesService;

  beforeEach(async () => {
    jest.resetAllMocks();
    repository.create.mockImplementation(
      (data: Partial<Category>): Category => data as Category,
    );
    repository.save.mockImplementation((data: Category): Promise<Category> =>
      Promise.resolve(data),
    );
    const module = await Test.createTestingModule({
      providers: [
        CategoriesService,
        { provide: getRepositoryToken(Category), useValue: repository },
      ],
    }).compile();
    service = module.get(CategoriesService);
  });

  it('genera slugs sin tildes ni espacios', () => {
    expect(CategoriesService.generarSlug('Frenos y Suspensión')).toBe(
      'frenos-y-suspension',
    );
    expect(CategoriesService.generarSlug('  Transmisión  24V !')).toBe(
      'transmision-24v',
    );
  });

  it('crea una categoría generando el slug a partir del nombre', async () => {
    repository.findOne.mockResolvedValue(null);

    const result = await service.create({ name: 'Ruedas y Neumáticos' });

    expect(result.name).toBe('Ruedas y Neumáticos');
    expect(result.slug).toBe('ruedas-y-neumaticos');
    expect(result.isActive).toBe(true);
  });

  it('lanza ConflictException si el slug ya existe', async () => {
    repository.findOne.mockResolvedValue({
      id: 'otra',
      name: 'Frenos',
      slug: 'frenos',
    });

    await expect(service.create({ name: 'Frenos' })).rejects.toThrow(
      ConflictException,
    );
  });

  it('no elimina una categoría que todavía tiene repuestos', async () => {
    repository.findOne.mockResolvedValue({
      id: 'cat-1',
      name: 'Frenos',
      parts: [{ id: 'part-1' }],
    });

    await expect(service.remove('cat-1')).rejects.toThrow(ConflictException);
    expect(repository.remove).not.toHaveBeenCalled();
  });

  it('lanza NotFoundException si la categoría no existe', async () => {
    repository.findOne.mockResolvedValue(null);

    await expect(service.findOne('inexistente')).rejects.toThrow(
      NotFoundException,
    );
  });
});
