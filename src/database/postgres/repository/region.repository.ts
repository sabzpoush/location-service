import { DataSource, Repository } from 'typeorm';
import { Region } from '../entity/region.entity';
import { Injectable } from '@nestjs/common';

@Injectable()
export class RegionRepository extends Repository<Region> {
  constructor(private dataSource: DataSource) {
    super(Region, dataSource.createEntityManager());
  }
}
