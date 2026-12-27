const ENDPOINT = 'https://formsubmit.co/ajax/nicolas.corera@bue.edu.ar';
const TIMEOUT_MS = 90000;

export async function sendContactMessage({ name, email, message, honey }) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message,
        _honey: honey,
        _subject: 'Nuevo mensaje desde Tus Recetas',
        _template: 'table',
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
  if (data?.message?.includes('Activation')) {
    throw new Error('El formulario todavía no está activado. Revisá el correo de activación.');
  }
  if (!response.ok || String(data?.success) !== 'true') {
    throw new Error('No se pudo enviar el mensaje. Intentá de nuevo más tarde.');
  }
}
