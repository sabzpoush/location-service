import { Injectable } from "@nestjs/common";
import { CityRepository } from "src/database/postgres/repository/cities.repository";
import { CountryRepository } from "src/database/postgres/repository/country.repository";
import { StateRepository } from "src/database/postgres/repository/state.repository";

@Injectable()
export class GeoService {
    constructor(
        private readonly countryRepository: CountryRepository,
        private readonly stateRepository: StateRepository,
        private readonly cityRepository: CityRepository,
    ) {}
}