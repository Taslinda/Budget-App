import { catchError, from } from 'rxjs';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { TransactionType } from '../generated/prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { equal } from 'assert';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(userId: string, type?: TransactionType) {
    return this.prisma.category.findMany({
      where: { userId, ...(type ? { type } : {}) },
      orderBy: [{ type: 'asc' }, { name: 'asc' }],
    });
  }

  async findOne(userId: string, id: string) {
    const category = await this.prisma.category.findFirst({
      where: { id, userId },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return category;
  }

  async create(userId: string, dto: CreateCategoryDto) {
    const name = dto.name.trim();
    await this.assertNameAvailable(userId, name, dto.type);
    return this.prisma.category.create({
      data: { name, type: dto.type, userId },
    });
  }

  async update(userId: string, id: string, dto: UpdateCategoryDto) {
    const category = await this.findOne(userId, id);
    const name = dto.name?.trim() ?? category.name;
    const type = dto.type ?? category.type;

    if (type !== category.type) {
      const used = await this.prisma.transaction.count({
        where: { categoryId: id },
      });
      if (used > 0) {
        throw new ConflictException(
          'Cannot change the type of a category that has transactions',
        );
      }
    }

    await this.assertNameAvailable(userId, name, type, id);
    return this.prisma.category.update({
      where: { id },
      data: { name, type },
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);

    const [transactions, budgets] = await Promise.all([
      this.prisma.transaction.count({ where: { categoryId: id } }),
      this.prisma.budget.count({ where: { categoryId: id } }),
    ]);
    if (transactions > 0 || budgets > 0) {
      throw new ConflictException(
        'Category is still used by transactions or budgets',
      );
    }

    await this.prisma.category.delete({ where: { id } });
  }

  private async assertNameAvailable(
    userId: string,
    name: string,
    type: TransactionType,
    excludeId?: string,
  ) {
    const existing = await this.prisma.category.findFirst({
      where: {
        userId,
        type,
        name: { equals: name, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });
    if (existing) {
      throw new ConflictException('Category name already used for this type');
    }
  }
}
