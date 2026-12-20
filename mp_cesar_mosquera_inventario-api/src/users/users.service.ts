import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const RONDAS_BCRYPT = 10;

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    const email = dto.email.trim().toLowerCase();
    const username = dto.username.trim();

    const existente = await this.userRepository.findOne({
      where: [{ email }, { username }],
    });

    if (existente) {
      throw new ConflictException(
        existente.email === email
          ? 'Ya existe un usuario con ese correo'
          : 'Ese nombre de usuario ya está tomado',
      );
    }

    const user = this.userRepository.create({
      username,
      email,
      password: await bcrypt.hash(dto.password, RONDAS_BCRYPT),
      role: dto.role ?? 'mecanico',
      isActive: dto.isActive ?? true,
    });

    const guardado = await this.userRepository.save(user);
    delete (guardado as Partial<User>).password;
    return guardado;
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`No existe un usuario con el id ${id}`);
    }
    return user;
  }

  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email: email.trim().toLowerCase() })
      .getOne();
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    if (dto.email) {
      const email = dto.email.trim().toLowerCase();
      const ocupado = await this.userRepository.findOne({ where: { email } });
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ya existe un usuario con ese correo');
      }
      user.email = email;
    }

    if (dto.username) {
      const username = dto.username.trim();
      const ocupado = await this.userRepository.findOne({
        where: { username },
      });
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ese nombre de usuario ya está tomado');
      }
      user.username = username;
    }

    if (dto.password) {
      user.password = await bcrypt.hash(dto.password, RONDAS_BCRYPT);
    }

    if (dto.role !== undefined) user.role = dto.role;
    if (dto.isActive !== undefined) user.isActive = dto.isActive;

    const guardado = await this.userRepository.save(user);
    delete (guardado as Partial<User>).password;
    return guardado;
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }

  async desactivar(id: string): Promise<User> {
    const user = await this.findOne(id);
    user.isActive = false;
    return this.userRepository.save(user);
  }
}
