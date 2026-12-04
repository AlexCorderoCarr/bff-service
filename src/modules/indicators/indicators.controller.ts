
import { Controller, Get } from '@nestjs/common';
import { IndicatorsService } from './indicators.service';
import { IndicatorsResponseDto } from './dto/indicators-client.dto';

@Controller('api/indicators')
export class IndicatorsController {
  constructor(
    private readonly indicatorsService: IndicatorsService,
  ) {}

  @Get()
  async getIndicators(): Promise<IndicatorsResponseDto> {
    return this.indicatorsService.getIndicators();
  }
}
