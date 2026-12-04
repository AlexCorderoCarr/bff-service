
import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

import { IndicatorsApiDto } from './dto/indicators-api.dto';
import { IndicatorsResponseDto } from './dto/indicators-client.dto';
import { mapIndicators } from './mapper/indicators.mapper';

@Injectable()
export class IndicatorsService {
  private readonly logger = new Logger(
    IndicatorsService.name,
  );

  private lastSuccessfulResponse:
    IndicatorsResponseDto | null = null;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async getIndicators(): Promise<IndicatorsResponseDto> {
    try {
      const url = this.configService.get<string>(
        'EXTERNAL_API_URL',
        'https://mindicador.cl/api',
      );

      const response = await firstValueFrom(
        this.httpService.get<IndicatorsApiDto>(url),
      );

      const items = mapIndicators(response.data);

      if (items.length === 0) {
        throw new Error(
          'La API externa no entregó indicadores válidos',
        );
      }

      const result: IndicatorsResponseDto = {
        items,
        isFallback: false,
        lastUpdated: new Date().toISOString(),
        source: 'mindicador.cl',
        message: 'Indicadores obtenidos correctamente',
      };

      this.lastSuccessfulResponse = result;

      return result;
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Error desconocido';

      this.logger.warn(
        `Activando fallback: ${message}`,
      );

      if (this.lastSuccessfulResponse) {
        return {
          ...this.lastSuccessfulResponse,
          isFallback: true,
          message:
            'API externa no disponible. Se muestran los últimos datos recuperados.',
        };
      }

      return {
        items: [],
        isFallback: true,
        lastUpdated: null,
        source: 'mindicador.cl',
        message:
          'API externa no disponible. No existen datos previos almacenados.',
      };
    }
  }
}
