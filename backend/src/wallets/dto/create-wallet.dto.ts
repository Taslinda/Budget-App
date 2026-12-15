import { IsString, Matches, MaxLength } from 'class-validator';

export class CreateWalletDto {
  @IsString()
  @Matches(/\S/, { message: 'name must not be blank' })
  @MaxLength(50)
  name: string;
}
