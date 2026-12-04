
export interface IndicatorApiDto {
  codigo: string;
  nombre: string;
  unidad_medida: string;
  fecha: string;
  valor: number;
}

export interface IndicatorsApiDto {
  version: string;
  autor: string;
  fecha: string;

  uf: IndicatorApiDto;
  ivp: IndicatorApiDto;
  dolar: IndicatorApiDto;
  dolar_intercambio: IndicatorApiDto;
  euro: IndicatorApiDto;
  ipc: IndicatorApiDto;
  utm: IndicatorApiDto;
  imacec: IndicatorApiDto;
  tpm: IndicatorApiDto;
  libra_cobre: IndicatorApiDto;
  tasa_desempleo: IndicatorApiDto;
  bitcoin: IndicatorApiDto;

  [key: string]: string | IndicatorApiDto;
}
