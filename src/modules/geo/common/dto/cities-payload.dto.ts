import { IsNotEmpty, IsNumber } from 'class-validator';
import { PaginateDto } from 'src/common/dto/paginate.dto';

export class CitiesPayloadDto extends PaginateDto {
  @IsNumber()
  @IsNotEmpty()
  stateId: number;
}
