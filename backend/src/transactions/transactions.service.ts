import { Injectable, NotFoundException } from '@nestjs/common';
import { monthRange } from '../common/month-range';
import type { TransactionType } from '../generated/prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { ListTransactionsQueryDto } from './dto/list-transaction-query.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { unwatchFile } from 'fs';

const transactionInclude = {
  wallet: { select: { id: true, name: true } },
  category: { select: { id: true, name: true, type: true } },
} as const;

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string, query: ListTransactionsQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const range = query.month ? monthRange(query.month) : undefined;

    const where = {
      userId,
      ...(query.walletId ? { walletId: query.walletId } : {}),
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.type ? { type: query.type } : {}),
      ...(range ? { date: { gte: range.start, lt: range.end } } : {}),
    };

    const [data, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where,
        include: transactionInclude,
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.transaction.count({ where }),
    ]);

    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(userId: string, id: string) {
    const transaction = await this.prisma.transaction.findFirst({
      where: { id, userId },
      include: transactionInclude,
    });
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }
    return transaction;
  }

  async create(userId: string, dto: CreateTransactionDto) {
    await this.assertWalletOwned(userId, dto.walletId);
    const category = await this.getOwnedCategory(userId, dto.categoryId);

    return this.prisma.transaction.create({
      data: {
        amount: dto.amount,
        type: category.type,
        note: dto.note?.trim() || null,
        date: new Date(dto.date),
        walletId: dto.walletId,
        categoryId: dto.categoryId,
        userId,
      },
      include: transactionInclude,
    });
  }

  async update(userId: string, id: string, dto: UpdateTransactionDto) {
    await this.findOne(userId, id);

    if (dto.walletId) {
      await this.assertWalletOwned(userId, dto.walletId);
    }

    let type: TransactionType | undefined;
    if (dto.categoryId) {
      const category = await this.getOwnedCategory(userId, dto.categoryId);
      type = category.type;
    }

    return this.prisma.transaction.update({
      where: { id },
      data: {
        walletId: dto.walletId,
        categoryId: dto.categoryId,
        type,
        amount: dto.amount,
        date: dto.date ? new Date(dto.date) : undefined,
        note: dto.note === undefined ? undefined : dto.note.trim() || null,
      },
      include: transactionInclude,
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.prisma.transaction.delete({ where: { id } });
  }

  private async assertWalletOwned(userId: string, walletId: string) {
    const wallet = await this.prisma.wallet.findFirst({
      where: { id: walletId, userId },
      select: { id: true },
    });
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }
  }

  private async getOwnedCategory(userId: string, categoryId: string) {
    const category = await this.prisma.category.findFirst({
      where: { id: categoryId, userId },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return category;
  }
}
