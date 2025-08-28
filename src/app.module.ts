import { Module } from '@nestjs/common';
import { dynamicModules } from './config/dynamic.modules';

@Module({
  imports: [...dynamicModules],
})
export class AppModule {}
