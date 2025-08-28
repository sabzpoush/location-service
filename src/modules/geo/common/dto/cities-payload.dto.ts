import { IsNotEmpty, IsNumber } from "class-validator";

export class CitiesPayloadDto {
    @IsNumber()
    @IsNotEmpty()
    stateId: number;
}