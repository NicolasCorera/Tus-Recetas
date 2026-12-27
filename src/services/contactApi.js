const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = 'a303c0f5-5f37-482f-b9cf-26ae2854b055';
const TIMEOUT_MS = 15000;

export async function sendContactMessage({ name, email, message, honey }) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        name,
        email,
        message,
        botcheck: honey,
        subject: 'Nuevo mensaje desde Tus Recetas',
        from_name: 'Tus Recetas',
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new Error('El envío tardó demasiado. Intentá de nuevo.', { cause: error });
    }
    throw new Error('No se pudo conectar con el servidor. Revisá tu conexión.', { cause: error });
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.success) {
    throw new Error('No se pudo enviar el mensaje. Intentá de nuevo más tarde.');
  }
}
