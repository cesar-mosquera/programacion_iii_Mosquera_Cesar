import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';

export class CreatePartDto {
  @IsString()
  @Length(2, 120, { message: 'El nombre debe tener entre 2 y 120 caracteres' })
  name: string;

  @IsString()
  @Length(2, 40)
  @Matches(/^[A-Za-z0-9-]+$/, {
    message: 'El SKU solo admite letras, números y guiones',
  })
  sku: string;

  @IsOptional()
  @IsString()
  @Length(0, 1000)
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100000)
  stockMinimo?: number;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio debe tener máximo 2 decimales' },
  )
  @Min(0)
  precio: number;

  @IsUUID('4', { message: 'categoryId debe ser un UUID válido' })
  categoryId: string;

  @IsOptional()
  @IsUUID('4', { message: 'registeredById debe ser un UUID válido' })
  registeredById?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
