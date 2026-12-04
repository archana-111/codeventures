/** Short display labels for Hexa-style columns (full titles remain in sr-only / meta) */
export const CAPABILITY_DISPLAY: Record<
  string,
  { micro: string; display: string[] }
> = {
  'web-development': {
    micro: 'Capability 01',
    display: ['WEB', 'PLATFORMS'],
  },
  'deep-tech': {
    micro: 'Capability 02',
    display: ['DEEP', 'TECH'],
  },
  'mobile-apps': {
    micro: 'Capability 03',
    display: ['MOBILE', 'APPS'],
  },
};