/** Public folder URLs respect Vite `base` (e.g. /pomodoro/ on GitHub Pages). */
export function publicAsset(path: string): string {
  const normalized = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${normalized}`
}
