/** Flags are bundled in public/flags, named by alpha-3 code. */
export function flagUrl(alpha3: string): string {
  return `${import.meta.env.BASE_URL}flags/${alpha3}.svg`;
}
