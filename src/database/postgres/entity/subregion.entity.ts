// src/entities/subregion.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Region } from './region.entity';
import { Country } from './country.entity';

@Entity('subregions', { schema: 'public' })
export class Subregion {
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

  @Column({
    name: 'region_id',
    type: 'bigint',
    nullable: false,
  })
  regionId: number;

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

  // Relation to Region (Many Subregions belong to One Region)
  @ManyToOne(() => Region, (region) => region.subregions)
  @JoinColumn({ name: 'region_id' })
  region: Region;

  // Relation to Countries (One Subregion has Many Countries)
  @OneToMany(() => Country, (country) => country.subregion)
  countries: Country[];
}