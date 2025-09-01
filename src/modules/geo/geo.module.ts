import { Module } from '@nestjs/common';
import { GeoService } from './geo.service';
import { CityRepository } from 'src/database/postgres/repository/cities.repository';
import { CountryRepository } from 'src/database/postgres/repository/country.repository';
import { StateRepository } from 'src/database/postgres/repository/state.repository';
import { RegionRepository } from 'src/database/postgres/repository/region.repository';
import { SubRegionRepository } from 'src/database/postgres/repository/subregion.repository';
import { GeoController } from './geo.controller';

@Module({
  imports: [],
  controllers: [GeoController],
  providers: [
    GeoService,
    CityRepository,
    CountryRepository,
    StateRepository,
    RegionRepository,
    SubRegionRepository,
  ],
  exports: [GeoService],
})
export class GeoModule {}
