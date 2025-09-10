import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { State } from '../entity/state.entity';
import { StatePayloadDto } from 'src/modules/geo/common/dto/states-payload.dto';

@Injectable()
export class StateRepository extends Repository<State> {
  constructor(private dataSource: DataSource) {
    super(State, dataSource.createEntityManager());
  }

  async getAllStates(statePayload: StatePayloadDto): Promise<{
    data: State[];
    total: number;
  }> {
    const { countryId, page = 1, limit = 10, searchKey } = statePayload;

    const query = this.createQueryBuilder('state')
      .where('state.countryId = :countryId', { countryId })
      .select([
        'state.id',
        'state.country',
        'state.name',
        'state.timezone',
        'state.countryId',
        'state.latitude',
        'state.longitude',
        'state.iso2',
        'state.native',
      ]);

    // query.where('state.countryId = :countryId', { countryId });
    // 🔍 Add search filter
    if (searchKey) {
      query.andWhere('(state.name ILIKE :search OR state.iso2 ILIKE :search)', {
        search: `%${searchKey}%`,
      });
    }

    // 📄 Pagination
    query.skip((page - 1) * limit).take(limit);

    // ✅ Execute query
    const [data, total] = await query.getManyAndCount();

    return { data, total };
  }
}
