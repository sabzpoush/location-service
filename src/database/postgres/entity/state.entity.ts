import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Country } from './country.entity'; // Assuming you have a Country entity
import { City } from './cities.entity';

@Entity({ name: 'states', schema: 'public' })
export class State {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ name: 'country_id', type: 'bigint', nullable: false })
  countryId: number;

  @Column({ name: 'country_code', type: 'char', length: 2, nullable: false })
  countryCode: string;

  @Column({ name: 'fips_code', type: 'varchar', length: 255, nullable: true })
  fipsCode: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  iso2: string;

  @Column({ name: 'iso3166_2', type: 'varchar', length: 10, nullable: true })
  iso3166_2: string;

  @Column({ type: 'varchar', length: 191, nullable: true })
  type: string;

  @Column({ type: 'int', nullable: true })
  level: number;

  @Column({ name: 'parent_id', type: 'bigint', nullable: true })
  parentId: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  native: string;

  @Column({ type: 'numeric', precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column({ type: 'numeric', precision: 11, scale: 8, nullable: true })
  longitude: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  timezone: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', nullable: true })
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
  @ManyToOne(() => Country, (country) => country.states)
  @JoinColumn({ name: 'country_id' })
  country: Country;

  // Relationship with state entity
  @OneToMany(() => City, (city) => city.state)
  cities: City[];

//   // Self-referencing relationship for parent state
//   @ManyToOne(() => State, (state) => state.children, { nullable: true })
//   @JoinColumn({ name: 'parent_id' })
//   parent: State;

  // Inverse relation for children states
  // @OneToMany(() => State, (state) => state.parent)
  // children: State[];
}