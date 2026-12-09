export const SETTINGS_ROUTE_NAME = 'settings'

const DEFAULT_SETTINGS_HASH_MODULE_NAME = 'settings'

/** Vue Router path (leading slash, no hash). */
export function getSettingsPath(): string {
  return `/${DEFAULT_SETTINGS_HASH_MODULE_NAME}`
}

/** Legacy hash href (no slash after `#`). */
export function getSettingsHash(): string {
  return `#${DEFAULT_SETTINGS_HASH_MODULE_NAME}`
}

export function getSettingsTabPath(tabName: string, ...subPath: string[]): string {
  const segments = [tabName, ...subPath.filter((segment) => segment !== '')]

  return `${getSettingsPath()}/${segments.join('/')}`
}

export function getSettingsTabHash(tabName: string, ...subPath: string[]): string {
  const segments = [DEFAULT_SETTINGS_HASH_MODULE_NAME, tabName, ...subPath.filter((segment) => segment !== '')]

  return `#${segments.join('/')}`
}

export function parseSettingsPathSegments(pathMatch: unknown): string[] {
  if (typeof pathMatch === 'string' && pathMatch !== '') {
    return pathMatch.split('/').filter((segment) => segment !== '')
  }

  if (Array.isArray(pathMatch)) {
    return pathMatch.map((segment) => String(segment)).filter((segment) => segment !== '')
  }

  return []
}
