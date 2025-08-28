import { GeoModule } from '../modules/geo/geo.module';
import { TypeOrmHelperModule } from '../database/postgres/type-orm-helper.module';

export const staticModules = [TypeOrmHelperModule, GeoModule];
