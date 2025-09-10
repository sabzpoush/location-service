import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { City } from '../entity/cities.entity';
import { CitiesPayloadDto } from 'src/modules/geo/common/dto/cities-payload.dto';

@Injectable()
export class CityRepository extends Repository<City> {
  constructor(private dataSource: DataSource) {
    super(City, dataSource.createEntityManager());
  }

  async getAllCities(
    cityPayload: CitiesPayloadDto,
  ): Promise<{ data: City[]; total: number }> {
    const { page = 1, limit = 10, searchKey, stateId } = cityPayload;

    const query = this.createQueryBuilder('cities')
      .where('cities.stateId = :stateId', { stateId })
      .select([
        'cities.id',
        'cities.name',
        'cities.stateId',
        'cities.countryId',
        'cities.latitude',
        'cities.longitude',
      ]);

    // 🔍 Add search filter
    if (searchKey) {
      query.andWhere(
        '(cities.name ILIKE :search OR cities.nationality ILIKE :search OR cities.native ILIKE :search)',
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
