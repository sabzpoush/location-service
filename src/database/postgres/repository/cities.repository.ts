import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { City } from '../entity/cities.entity';
import { CitiesPayloadDto } from 'src/modules/geo/common/dto/cities-payload.dto';

@Injectable()
export class CityRepository extends Repository<City> {
  constructor(private dataSource: DataSource) {
    super(City, dataSource.createEntityManager());
  }

  async getAllCities(cityPayload: CitiesPayloadDto): Promise<City[]> {
    const {stateId, page, limit, searchKey} = cityPayload;
    return this.find({
      where: { stateId },
      select: ['id', 'name', 'stateId', 'countryId', 'latitude', 'longitude'],
    });
  }
}
