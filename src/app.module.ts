import { Module } from '@nestjs/common';
import { dynamicModules } from './config/dynamic.modules';
import { staticModules } from './config/static.modules';

@Module({
  imports: [...staticModules, ...dynamicModules],
})
export class AppModule {}
