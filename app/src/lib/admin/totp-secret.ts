/** Clave del autenticador en grupos de 4 para leerla y copiarla sin errores (solo visual). */
export function groupSecret(secret: string): string {
  const clean = normalizeSecret(secret);
  return clean.replace(/(.{4})(?=.)/g, "$1 ");
}

/** Clave sin espacios ni guiones, en mayúsculas: lo que se pega en la app. */
export function normalizeSecret(secret: string): string {
  return secret.replace(/[\s-]/g, "").toUpperCase();
}
