import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Part } from './part.entity';
import { Category } from '../categories/category.entity';
import { User } from '../users/user.entity';
import { CategoriesService } from '../categories/categories.service';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(Part)
    private readonly partRepository: Repository<Part>,

    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async buscarCategoria(categoryId: string): Promise<Category> {
    const categoria = await this.categoryRepository.findOne({
      where: { id: categoryId },
    });
    if (!categoria) {
      throw new NotFoundException(
        `No existe una categoría con el id ${categoryId}`,
      );
    }
    return categoria;
  }

  private async buscarRegistrador(userId: string): Promise<User> {
    const usuario = await this.userRepository.findOne({
      where: { id: userId },
    });
    if (!usuario) {
      throw new NotFoundException(`No existe un usuario con el id ${userId}`);
    }
    return usuario;
  }

  private async slugUnico(name: string, idActual?: string): Promise<string> {
    const base = CategoriesService.generarSlug(name);
    let slug = base;
    let n = 2;
    while (
      await this.partRepository.findOne({
        where: idActual ? { slug, id: Not(idActual) } : { slug },
      })
    ) {
      slug = `${base}-${n++}`;
    }
    return slug;
  }

  async create(dto: CreatePartDto): Promise<Part> {
    const sku = dto.sku.trim().toUpperCase();
    const ocupado = await this.partRepository.findOne({ where: { sku } });
    if (ocupado) {
      throw new ConflictException(`Ya existe un repuesto con el SKU "${sku}"`);
    }

    const category = await this.buscarCategoria(dto.categoryId);
    const registeredBy = dto.registeredById
      ? await this.buscarRegistrador(dto.registeredById)
      : null;

    const part = this.partRepository.create({
      name: dto.name.trim(),
      slug: await this.slugUnico(dto.name),
      sku,
      description: dto.description?.trim() ?? '',
      stock: dto.stock ?? 0,
      stockMinimo: dto.stockMinimo ?? 0,
      precio: dto.precio,
      isActive: dto.isActive ?? true,
      category,
      registeredBy,
    });
    return this.partRepository.save(part);
  }

  async findAll(): Promise<Part[]> {
    return this.partRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Part> {
    const part = await this.partRepository.findOne({ where: { id } });
    if (!part)
      throw new NotFoundException(`No existe un repuesto con el id ${id}`);
    return part;
  }

  async findBySlug(slug: string): Promise<Part> {
    const part = await this.partRepository.findOne({ where: { slug } });
    if (!part)
      throw new NotFoundException(
        `No existe un repuesto con el slug "${slug}"`,
      );
    return part;
  }

  async findBySku(sku: string): Promise<Part> {
    const part = await this.partRepository.findOne({
      where: { sku: sku.trim().toUpperCase() },
    });
    if (!part)
      throw new NotFoundException(`No existe un repuesto con el SKU "${sku}"`);
    return part;
  }

  async findLowStock(): Promise<Part[]> {
    return this.partRepository
      .createQueryBuilder('part')
      .where('part.stock <= part.stockMinimo')
      .orderBy('part.stock', 'ASC')
      .getMany();
  }

  async update(id: string, dto: UpdatePartDto): Promise<Part> {
    const part = await this.findOne(id);

    if (dto.categoryId)
      part.category = await this.buscarCategoria(dto.categoryId);
    if (dto.registeredById)
      part.registeredBy = await this.buscarRegistrador(dto.registeredById);

    if (dto.name !== undefined) {
      part.name = dto.name.trim();
      part.slug = await this.slugUnico(dto.name, id);
    }

    if (dto.sku) {
      const sku = dto.sku.trim().toUpperCase();
      const ocupado = await this.partRepository.findOne({
        where: { sku, id: Not(id) },
      });
      if (ocupado)
        throw new ConflictException(
          `Ya existe un repuesto con el SKU "${sku}"`,
        );
      part.sku = sku;
    }

    if (dto.description !== undefined)
      part.description = dto.description.trim();
    if (dto.stock !== undefined) part.stock = dto.stock;
    if (dto.stockMinimo !== undefined) part.stockMinimo = dto.stockMinimo;
    if (dto.precio !== undefined) part.precio = dto.precio;
    if (dto.isActive !== undefined) part.isActive = dto.isActive;

    return this.partRepository.save(part);
  }

  async ajustarStock(id: string, cantidad: number): Promise<Part> {
    const part = await this.findOne(id);
    const nuevoStock = part.stock + cantidad;
    if (nuevoStock < 0) {
      throw new BadRequestException(
        `Stock insuficiente: hay ${part.stock} unidad(es) y se intentan descontar ${Math.abs(cantidad)}`,
      );
    }
    part.stock = nuevoStock;
    return this.partRepository.save(part);
  }

  async desactivar(id: string): Promise<Part> {
    const part = await this.findOne(id);
    part.isActive = false;
    return this.partRepository.save(part);
  }

  async remove(id: string): Promise<void> {
    const part = await this.findOne(id);
    await this.partRepository.remove(part);
  }
}
