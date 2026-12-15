import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';

@Injectable()
export class WalletsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.wallet.findMany({
      where: { userId },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(userId: string, id: string) {
    const wallet = await this.prisma.wallet.findFirst({
      where: { id, userId },
    });
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }
    return wallet;
  }

  async create(userId: string, dto: CreateWalletDto) {
    const name = dto.name.trim();
    await this.assertNameAvailable(userId, name);
    return this.prisma.wallet.create({ data: { name, userId } });
  }

  async update(userId: string, id: string, dto: UpdateWalletDto) {
    await this.findOne(userId, id);
    const name = dto.name.trim();
    await this.assertNameAvailable(userId, name, id);
    return this.prisma.wallet.update({ where: { id }, data: { name } });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);

    const transactionCount = await this.prisma.transaction.count({
      where: { walletId: id },
    });
    if (transactionCount > 0) {
      throw new ConflictException('Wallet still has transactions');
    }

    await this.prisma.wallet.delete({ where: { id } });
  }

  private async assertNameAvailable(
    userId: string,
    name: string,
    excludeId?: string,
  ) {
    const existing = await this.prisma.wallet.findFirst({
      where: {
        userId,
        name: { equals: name, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });

    if (existing) {
      throw new ConflictException('Wallet name already used');
    }
  }
}
