import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { State } from '../entity/state.entity';

@Injectable()
export class StateRepository extends Repository<State> {
  constructor(private dataSource: DataSource) {
    super(State, dataSource.createEntityManager());
  }

  getAllStates(countryId: number): Promise<State[]> {
    return this.find({
      where: { countryId },
      select: [
        'id',
        'name',
        'timezone',
        'countryId',
        'latitude',
        'longitude',
        'iso2',
        'native',
      ],
    });
  }
}
