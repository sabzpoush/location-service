import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { Country } from '../entity/country.entity';

@Injectable()
export class CountryRepository extends Repository<Country> {
  constructor(private dataSource: DataSource) {
    super(Country, dataSource.createEntityManager());
  }

  async getAllCountries(): Promise<Country[]> {
    return this.find({
      select: [
        'id',
        'name',
        'iso2',
        'iso3',
        'phonecode',
        'translations',
        'timezones',
        'emoji',
        'nationality',
        'native',
        'longitude',
        'latitude',
        'currency',
        'currency_name',
        'currency_symbol',
      ],
    });
  }
}
