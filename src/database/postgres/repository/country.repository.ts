import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { Country } from '../entity/country.entity';
import { PaginateDto } from 'src/common/dto/paginate.dto';

@Injectable()
export class CountryRepository extends Repository<Country> {
  constructor(private dataSource: DataSource) {
    super(Country, dataSource.createEntityManager());
  }

  async getAllCountries(countryPayload: PaginateDto): Promise<{
    data: Country[];
    total: number;
  }> {
    const { page = 1, limit = 10, searchKey } = countryPayload;

    const query = this.createQueryBuilder('country').select([
      'country.id',
      'country.name',
      'country.iso2',
      'country.iso3',
      'country.phonecode',
      'country.translations',
      'country.timezones',
      'country.emoji',
      'country.nationality',
      'country.native',
      'country.longitude',
      'country.latitude',
      'country.currency',
      'country.currency_name',
      'country.currency_symbol',
    ]);

    // 🔍 Add search filter
    if (searchKey) {
      query.andWhere(
        '(country.name ILIKE :search OR country.nationality ILIKE :search OR country.native ILIKE :search)',
        { search: `%${searchKey}%` },
      );
    }

    // 📄 Add pagination
    query.skip((page - 1) * limit).take(limit);

    // ✅ Execute query
    const [data, total] = await query.getManyAndCount();
    return {
      data,
      total,
    };
  }
}
