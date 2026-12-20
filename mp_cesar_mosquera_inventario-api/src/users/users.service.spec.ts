import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { UsersService } from './users.service';
import { User } from './user.entity';

const repository = {
  create: jest.fn((data: Partial<User>): User => data as User),
  save: jest.fn((data: User): Promise<User> => Promise.resolve(data)),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
  createQueryBuilder: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    jest.resetAllMocks();
    repository.create.mockImplementation(
      (data: Partial<User>): User => data as User,
    );
    repository.save.mockImplementation((data: User): Promise<User> =>
      Promise.resolve(data),
    );
    const module = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: repository },
      ],
    }).compile();
    service = module.get(UsersService);
  });

  it('hashea la contraseña y no la devuelve en la respuesta', async () => {
    let hashGuardado = '';
    repository.findOne.mockResolvedValue(null);
    repository.save.mockImplementation((data: User): Promise<User> => {
      hashGuardado = data.password;
      return Promise.resolve(data);
    });

    const result = await service.create({
      username: 'mecanico1',
      email: 'MECANICO@TALLER.COM',
      password: 'password123',
    });

    expect(result.email).toBe('mecanico@taller.com');
    expect(result.role).toBe('mecanico');
    expect(result.password).toBeUndefined();
    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ username: 'mecanico1' }),
    );
    expect(hashGuardado).not.toBe('password123');
    expect(await bcrypt.compare('password123', hashGuardado)).toBe(true);
  });

  it('rechaza correos duplicados con ConflictException', async () => {
    repository.findOne.mockResolvedValue({
      id: 'otro',
      email: 'mecanico@taller.com',
      username: 'otro',
    });

    await expect(
      service.create({
        username: 'nuevo',
        email: 'mecanico@taller.com',
        password: 'password123',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('desactiva al mecánico en vez de borrarlo', async () => {
    const user = { id: 'u-1', isActive: true };
    repository.findOne.mockResolvedValue(user);

    const result = await service.desactivar('u-1');

    expect(result.isActive).toBe(false);
    expect(repository.remove).not.toHaveBeenCalled();
  });

  it('lanza NotFoundException si el usuario no existe', async () => {
    repository.findOne.mockResolvedValue(null);

    await expect(service.findOne('u-inexistente')).rejects.toThrow(
      NotFoundException,
    );
  });
});
