import { IsIn } from 'class-validator';
import { ESTADOS_ORDEN } from '../work-order.entity';

export class UpdateEstadoDto {
  @IsIn(ESTADOS_ORDEN, { message: 'El estado no es válido' })
  status: (typeof ESTADOS_ORDEN)[number];
}
