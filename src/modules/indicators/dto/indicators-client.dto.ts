
export type IndicatorCategory =
  | 'Divisas'
  | 'Unidades de reajuste'
  | 'Índices económicos'
  | 'Commodities'
  | 'Criptomonedas'
  | 'Otros';

export interface IndicatorClientDto {
  id: string;
  name: string;
  value: number;
  formattedValue: string;
  unit: string;
  category: IndicatorCategory;
  date: string;
  formattedDate: string;
}

export interface IndicatorsResponseDto {
  items: IndicatorClientDto[];
  isFallback: boolean;
  lastUpdated: string | null;
  source: string;
  message: string;
}
