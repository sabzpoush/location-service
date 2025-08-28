// src/entities/region.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Country } from './country.entity'; // Assuming you have a Country entity
import { Subregion } from './subregion.entity';

@Entity('regions', { schema: 'public' })
export class Region {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  name: string;

  @Column({
    name: 'translations',
    type: 'text',
    nullable: true,
    transformer: {
      to: (value: any) => JSON.stringify(value),
      from: (value: string) => JSON.parse(value),
    },
  })
  translations: Record<string, string>;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp without time zone',
    nullable: true,
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp without time zone',
    default: () => 'CURRENT_TIMESTAMP',
    nullable: false,
  })
  updatedAt: Date;

  @Column({
    name: 'flag',
    type: 'smallint',
    default: 1,
    nullable: false,
  })
  flag: number;

  @Column({
    name: 'wikiDataId',
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'Rapid API GeoDB Cities',
  })
  wikiDataId: string;
  
  // Relation to Subregions (One Region has Many Subregions)
  @OneToMany(() => Subregion, (subregion) => subregion.region)
  subregions: Subregion[];

  // Relation to Countries (One Region has Many Countries)
  @OneToMany(() => Country, (country) => country.region)
  countries: Country[];
}