import { Module } from '@nestjs/common';
import { dynamicModules } from './config/dynamic.modules';
import { staticModules } from './config/static.modules';

@Module({
  imports: [...dynamicModules, ...staticModules],
})
export class AppModule {}
