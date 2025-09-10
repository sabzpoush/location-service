import { IsNotEmpty, IsNumber } from 'class-validator';
import { PaginateDto } from 'src/common/dto/paginate.dto';

export class StatePayloadDto extends PaginateDto {
  @IsNumber()
  @IsNotEmpty()
  countryId: number;
}
