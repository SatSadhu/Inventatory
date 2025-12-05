import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { IaController } from './ia.controller';
import { IaService } from './ia.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
    }),
    ConfigModule,
  ],
  controllers: [IaController],
  providers: [IaService],
  exports: [IaService],
})
export class IaModule {}

