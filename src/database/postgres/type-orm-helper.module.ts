import { TypeOrmModule } from '@nestjs/typeorm';
import { Global, Module } from '@nestjs/common';
import { Country } from './entity/country.entity';
import { City } from './entity/cities.entity';
import { Region } from './entity/region.entity';
import { SubRegion } from './entity/subregion.entity';
import { State } from './entity/state.entity';
import { CountryRepository } from './repository/country.repository';
import { CityRepository } from './repository/cities.repository';
import { RegionRepository } from './repository/region.repository';
import { SubRegionRepository } from './repository/subregion.repository';
import { StateRepository } from './repository/state.repository';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([Country, City, Region, SubRegion, State]),
  ],
  providers: [
    CountryRepository,
    CityRepository,
    RegionRepository,
    SubRegionRepository,
    StateRepository,
  ],
  exports: [
    TypeOrmModule,
    CountryRepository,
    CityRepository,
    RegionRepository,
    SubRegionRepository,
    StateRepository,
  ],
})
export class TypeOrmHelperModule {}
