import { IsNotEmpty, IsNumber } from "class-validator";

export class StatePayloadDto {
    @IsNumber()
    @IsNotEmpty()
    countryId: number;
}