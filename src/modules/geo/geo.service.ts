import { Injectable } from '@nestjs/common';
import { CityRepository } from 'src/database/postgres/repository/cities.repository';
import { CountryRepository } from 'src/database/postgres/repository/country.repository';
import { StateRepository } from 'src/database/postgres/repository/state.repository';
import { StatePayloadDto } from './common/dto/states-payload.dto';
import { CitiesPayloadDto } from './common/dto/cities-payload.dto';
import { DataSource } from 'typeorm';
import { Country } from 'src/database/postgres/entity/country.entity';
import { PaginateDto } from 'src/common/dto/paginate.dto';

@Injectable()
export class GeoService {
  constructor(
    private readonly countryRepository: CountryRepository,
    private readonly stateRepository: StateRepository,
    private readonly cityRepository: CityRepository,
  ) {}

  async getCountries(countryPayload: PaginateDto) {
    return await this.countryRepository.getAllCountries(countryPayload);
  }

  async getStates(statePayload: StatePayloadDto) {
    return await this.stateRepository.getAllStates(statePayload);
  }

  async getCities(citiesPayload: CitiesPayloadDto) {
    return await this.cityRepository.getAllCities(citiesPayload);
  }
}
