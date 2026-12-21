export const ppi = (width: number, height: number, inches: number) => Math.round(Math.hypot(width, height) / inches)
