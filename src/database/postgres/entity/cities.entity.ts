import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Country } from './country.entity';
import { State } from './state.entity';

@Entity({ name: 'cities', schema: 'public' })
export class City {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ name: 'state_id', type: 'bigint', nullable: false })
  stateId: number;

  @Column({ name: 'state_code', type: 'varchar', length: 255, nullable: false })
  stateCode: string;

  @Column({ name: 'country_id', type: 'bigint', nullable: false })
  countryId: number;

  @Column({ name: 'country_code', type: 'char', length: 2, nullable: false })
  countryCode: string;

  @Column({ type: 'numeric', precision: 10, scale: 8, nullable: false })
  latitude: number;

  @Column({ type: 'numeric', precision: 11, scale: 8, nullable: false })
  longitude: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  timezone: string;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => "'2014-01-01 12:01:01'::timestamp without time zone",
    nullable: false,
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    nullable: false,
  })
  updatedAt: Date;

  @Column({ type: 'smallint', default: 1, nullable: false })
  flag: number;

  @Column({ name: 'wikiDataId', type: 'varchar', length: 255, nullable: true })
  wikiDataId: string;

  // Relationship with Country entity
  @ManyToOne(() => Country, (country) => country.cities)
  @JoinColumn({ name: 'country_id' })
  country: Country;

  // Relationship with State entity
  @ManyToOne(() => State, (state) => state.cities)
  @JoinColumn({ name: 'state_id' })
  state: State;
}