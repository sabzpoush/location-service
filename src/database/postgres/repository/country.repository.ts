import { DataSource, Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { Country } from "../entity/country.entity";

@Injectable()
export class ClubRepository extends Repository<Country> {
  constructor(private dataSource: DataSource) {
    super(Country, dataSource.createEntityManager());
  }
}