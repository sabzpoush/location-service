import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { City } from '../entity/cities.entity';

@Injectable()
export class CityRepository extends Repository<City> {
  constructor(private dataSource: DataSource) {
    super(City, dataSource.createEntityManager());
  }
}
