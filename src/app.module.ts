import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { IndicatorsModule } from './modules/indicators/indicators.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    IndicatorsModule,
  ],
})
export class AppModule {}
