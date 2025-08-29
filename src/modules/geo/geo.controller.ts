import { Controller } from '@nestjs/common';
import { GeoService } from './geo.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { StatePayloadDto } from './common/dto/states-payload.dto';
import { CitiesPayloadDto } from './common/dto/cities-payload.dto';

@Controller()
export class GeoController {
  constructor(private readonly geoService: GeoService) {}

  @MessagePattern('get-countries')
  async getCountries() {
    return this.geoService.getCountries();
  }
  @MessagePattern('get-states')
  async getStates(@Payload() statePayload: StatePayloadDto) {
    return this.geoService.getStates(statePayload);
  }

  @MessagePattern('get-cities')
  async getCities(@Payload() citiesPayload: CitiesPayloadDto) {
    return this.geoService.getCities(citiesPayload);
  }
}
