import { IsEnum, IsString, Matches, MaxLength } from 'class-validator';
import { TransactionType } from '../../generated/prisma/client';

export class CreateCategoryDto {
  @IsString()
  @Matches(/\S/, { message: 'name must not be blank' })
  @MaxLength(50)
  name: string;

  @IsEnum(TransactionType)
  type: TransactionType;
}
