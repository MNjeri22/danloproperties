const accessKey = '57ad9806-daaf-41dd-a337-64c4f6f877ce';

export async function sendDanloEmail(values) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...values,
        access_key: accessKey,
        from_name: 'Danlo Properties Website'
      }),
      signal: controller.signal
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true;
  } finally {
    clearTimeout(timeout);
  }
}
