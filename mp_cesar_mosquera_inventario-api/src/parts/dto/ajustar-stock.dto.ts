import { IsInt, NotEquals } from 'class-validator';

export class AjustarStockDto {
  @IsInt()
  @NotEquals(0, { message: 'La cantidad no puede ser cero' })
  cantidad: number;
}
