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
import { Region } from './region.entity';
import { Subregion } from './subregion.entity';
import { State } from './state.entity';
import { City } from './cities.entity';

@Entity({ name: 'countries' })
export class Country {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'char', length: 3, nullable: true })
  iso3: string;

  @Column({ type: 'char', length: 3, nullable: true })
  numeric_code: string;

  @Column({ type: 'char', length: 2, nullable: true })
  iso2: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  phonecode: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  capital: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  currency: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  currency_name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  currency_symbol: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  tld: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  native: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  region: string;

  @ManyToOne(() => Region, (region) => region.countries, { nullable: true })
  @JoinColumn({ name: 'region_id' })
  regionRelation: Region;

  @ManyToOne(() => Subregion, (subregion) => subregion.countries, { nullable: true })
  @JoinColumn({ name: 'subregion_id' })
  subregionRelation: Subregion;

  @Column({ type: 'varchar', length: 255, nullable: true })
  subregion: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  nationality: string;

  @Column({ type: 'text', nullable: true })
  timezones: string;

  @Column({ type: 'text', nullable: true })
  translations: string;

  @Column({ type: 'numeric', precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column({ type: 'numeric', precision: 11, scale: 8, nullable: true })
  longitude: number;

  @Column({ type: 'varchar', length: 191, nullable: true })
  emoji: string;

  @Column({ type: 'varchar', length: 191, name: 'emojiU', nullable: true })
  emojiU: string;

  @Column({ type: 'timestamp', nullable: true })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'smallint', default: 1 })
  flag: number;

  @Column({ type: 'varchar', length: 255, name: 'wikiDataId', nullable: true })
  wikiDataId: string;

  @OneToMany(() => State, (state) => state.country)
  states: State[];

  @OneToMany(() => City, (city) => city.country)
  cities: City[];
}
