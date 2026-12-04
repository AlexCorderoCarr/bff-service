
import {
  IndicatorApiDto,
  IndicatorsApiDto,
} from '../dto/indicators-api.dto';

import {
  IndicatorCategory,
  IndicatorClientDto,
} from '../dto/indicators-client.dto';

function getCategory(code: string): IndicatorCategory {
  switch (code) {
    case 'dolar':
    case 'dolar_intercambio':
    case 'euro':
      return 'Divisas';

    case 'uf':
    case 'utm':
    case 'ivp':
      return 'Unidades de reajuste';

    case 'ipc':
    case 'imacec':
    case 'tpm':
    case 'tasa_desempleo':
      return 'Índices económicos';

    case 'libra_cobre':
      return 'Commodities';

    case 'bitcoin':
      return 'Criptomonedas';

    default:
      return 'Otros';
  }
}

function isIndicator(
  value: unknown,
): value is IndicatorApiDto {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const item = value as Partial<IndicatorApiDto>;

  return (
    typeof item.codigo === 'string' &&
    typeof item.nombre === 'string' &&
    typeof item.unidad_medida === 'string' &&
    typeof item.valor === 'number' &&
    Number.isFinite(item.valor) &&
    typeof item.fecha === 'string' &&
    !Number.isNaN(Date.parse(item.fecha))
  );
}

function formatValue(
  value: number,
  unit: string,
): string {
  const normalizedUnit = unit.toLowerCase();

  const formatted = new Intl.NumberFormat('es-CL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

  if (normalizedUnit === 'pesos') {
    return `$ ${formatted}`;
  }

  if (normalizedUnit === 'dólar') {
    return `US$ ${formatted}`;
  }

  if (normalizedUnit === 'porcentaje') {
    return `${formatted}%`;
  }

  return `${formatted} ${unit}`;
}

export function mapIndicators(
  response: IndicatorsApiDto,
): IndicatorClientDto[] {
  return Object.values(response)
    .filter(isIndicator)
    .map((item) => ({
      id: item.codigo,
      name: item.nombre,
      value: item.valor,
      formattedValue: formatValue(
        item.valor,
        item.unidad_medida,
      ),
      unit: item.unidad_medida,
      category: getCategory(item.codigo),
      date: item.fecha,
      formattedDate: new Intl.DateTimeFormat('es-CL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'America/Santiago',
      }).format(new Date(item.fecha)),
    }));
}
