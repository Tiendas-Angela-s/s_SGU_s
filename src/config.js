
// Importar el módulo nativo para acceder al entorno del proceso.
const env = process.env;

// Convertir una variable a entero y validar su rango.
function readInteger(name, fallback, min, max) {
  const raw = env[name] ?? String(fallback);

  // Rechazar valores que no sean números enteros escritos correctamente.
  if (!/^-?\d+$/.test(raw)) {
    throw new Error(`La variable ${name} debe ser un número entero.`);
  }

  const value = Number(raw);

  // Comprobar que sea un entero seguro y esté dentro del rango permitido.
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    throw new Error(`La variable ${name} está fuera del rango permitido.`);
  }

  return value;
}

// Leer una variable obligatoria.
function required(name) {
  const value = (env[name] ?? "").trim();

  if (!value) {
    throw new Error(`Falta la variable obligatoria ${name}.`);
  }

  return value;
}

// Construir la configuración de la aplicación.
export const config = Object.freeze({
  appEnv: env.APP_ENV ?? "development",
  port: readInteger("PORT", 8080, 1, 65535),
  dbHost: required("DB_HOST"),
  dbPort: readInteger("DB_PORT", 5432, 1, 65535),
  dbDatabase: required("DB_DATABASE"),
  dbUsername: required("DB_USERNAME"),
  dbPassword: required("DB_PASSWORD"),
  dbConnectTimeoutMs: readInteger(
    "DB_CONNECT_TIMEOUT_MS",
    3000,
    1,
    2147483647
  )
});
