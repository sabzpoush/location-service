import { Controller } from "@nestjs/common";
import { GeoService } from "./geo.service";

@Controller()
export class GeoController {
    constructor(private readonly geoService: GeoService) {}
}