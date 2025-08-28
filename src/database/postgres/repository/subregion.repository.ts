import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { SubRegion } from '../entity/subregion.entity';

@Injectable()
export class SubRegionRepository extends Repository<SubRegion> {
  constructor(private dataSource: DataSource) {
    super(SubRegion, dataSource.createEntityManager());
  }
}
