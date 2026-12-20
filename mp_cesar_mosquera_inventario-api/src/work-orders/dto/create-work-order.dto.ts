import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Matches,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { ESTADOS_ORDEN } from '../work-order.entity';

export class WorkOrderItemInputDto {
  @IsUUID('4', { message: 'partId debe ser un UUID válido' })
  partId: string;

  @IsInt()
  @Min(1)
  cantidad: number;
}

export class CreateWorkOrderDto {
  @IsString()
  @Length(2, 100)
  clientName: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9+\s()-]+$/, {
    message: 'El teléfono solo admite números, espacios, +, - y paréntesis',
  })
  @MaxLength(30)
  clientPhone?: string;

  @IsString()
  @Length(2, 80)
  bikeBrand: string;

  @IsString()
  @Length(1, 80)
  bikeModel: string;

  @IsOptional()
  @IsString()
  @Length(0, 2000)
  description?: string;

  @IsOptional()
  @IsIn(ESTADOS_ORDEN, { message: 'El estado no es válido' })
  status?: (typeof ESTADOS_ORDEN)[number];

  @IsOptional()
  @IsUUID('4', { message: 'mechanicId debe ser un UUID válido' })
  mechanicId?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => WorkOrderItemInputDto)
  items?: WorkOrderItemInputDto[];
}
