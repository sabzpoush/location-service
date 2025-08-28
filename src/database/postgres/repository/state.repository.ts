import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { State } from '../entity/state.entity';

@Injectable()
export class StateRepository extends Repository<State> {
  constructor(private dataSource: DataSource) {
    super(State, dataSource.createEntityManager());
  }
}
