import { Injectable } from '@nestjs/common';
import { CityRepository } from 'src/database/postgres/repository/cities.repository';
import { CountryRepository } from 'src/database/postgres/repository/country.repository';
import { StateRepository } from 'src/database/postgres/repository/state.repository';
import { StatePayloadDto } from './common/dto/states-payload.dto';
import { CitiesPayloadDto } from './common/dto/cities-payload.dto';
import { DataSource } from 'typeorm';
import { Country } from 'src/database/postgres/entity/country.entity';

@Injectable()
export class GeoService {
  constructor(
    private readonly countryRepository: CountryRepository,
    private readonly stateRepository: StateRepository,
    private readonly cityRepository: CityRepository,
  ) {}

  async getCountries() {
    const country = await this.countryRepository.getAllCountries();
    return country;
  }

  async getStates(statePayload: StatePayloadDto) {
    const { countryId } = statePayload;
    return await this.stateRepository.find({ where: { countryId } });
  }

  async getCities(citiesPayload: CitiesPayloadDto) {
    const { stateId } = citiesPayload;
    return await this.cityRepository.find({ where: { stateId } });
  }
}
