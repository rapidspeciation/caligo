/**
 * Countries where Caligo's registered members work.
 *
 * Source: the network's registration survey ("Encuesta Genómica de los
 * Lepidópteros Neotropicales", 123 responses), shared by Nicol Rueda on
 * 3 November 2026. Only the country of work is used here, so no person can
 * be identified; respondents who listed two countries count for both. Puerto
 * Rico and French Guiana are listed as their respondents wrote them.
 *
 * `lonLat` is a point inside the country, chosen to stay clear of the
 * facility markers; countries outside the map's frame have none and are
 * named only in the list beside it.
 */
export interface MemberCountry {
  readonly en: string;
  readonly es: string;
  readonly pt: string;
  readonly lonLat?: readonly [number, number];
}

export const MEMBER_COUNTRY_LIST: readonly MemberCountry[] = [
  { en: 'Argentina', es: 'Argentina', pt: 'Argentina', lonLat: [-64.5, -34.0] },
  { en: 'Bolivia', es: 'Bolivia', pt: 'Bolívia', lonLat: [-64.5, -16.8] },
  { en: 'Brazil', es: 'Brasil', pt: 'Brasil', lonLat: [-51.0, -10.5] },
  { en: 'Chile', es: 'Chile', pt: 'Chile', lonLat: [-69.8, -24.0] },
  { en: 'Colombia', es: 'Colombia', pt: 'Colômbia', lonLat: [-71.3, 1.8] },
  { en: 'Ecuador', es: 'Ecuador', pt: 'Equador', lonLat: [-79.9, -2.6] },
  { en: 'French Guiana', es: 'Guayana Francesa', pt: 'Guiana Francesa', lonLat: [-53.1, 3.9] },
  { en: 'Guyana', es: 'Guyana', pt: 'Guiana', lonLat: [-58.9, 5.0] },
  { en: 'Mexico', es: 'México', pt: 'México', lonLat: [-102.0, 23.5] },
  { en: 'Panama', es: 'Panamá', pt: 'Panamá', lonLat: [-80.6, 7.5] },
  { en: 'Peru', es: 'Perú', pt: 'Peru', lonLat: [-74.6, -9.2] },
  { en: 'Puerto Rico', es: 'Puerto Rico', pt: 'Porto Rico', lonLat: [-66.5, 18.2] },
  { en: 'China', es: 'China', pt: 'China' },
  { en: 'Czech Republic', es: 'República Checa', pt: 'República Tcheca' },
  { en: 'France', es: 'Francia', pt: 'França' },
  { en: 'Germany', es: 'Alemania', pt: 'Alemanha' },
  { en: 'Netherlands', es: 'Países Bajos', pt: 'Países Baixos' },
  { en: 'Poland', es: 'Polonia', pt: 'Polônia' },
  { en: 'Spain', es: 'España', pt: 'Espanha' },
  { en: 'Sweden', es: 'Suecia', pt: 'Suécia' },
  { en: 'Switzerland', es: 'Suiza', pt: 'Suíça' },
  { en: 'United Kingdom', es: 'Reino Unido', pt: 'Reino Unido' },
  { en: 'United States', es: 'Estados Unidos', pt: 'Estados Unidos' },
];
