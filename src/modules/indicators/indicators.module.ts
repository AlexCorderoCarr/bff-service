
import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import {
  ConfigModule,
  ConfigService,
} from '@nestjs/config';

import { IndicatorsController } from './indicators.controller';
import { IndicatorsService } from './indicators.service';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        timeout: Number(
          config.get('API_TIMEOUT', 5000),
        ),
        maxRedirects: 3,
      }),
    }),
  ],
  controllers: [IndicatorsController],
  providers: [IndicatorsService],
})
export class IndicatorsModule {}
