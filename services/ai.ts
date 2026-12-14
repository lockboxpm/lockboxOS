export interface GenerateAiOptions {
  contents: unknown;
  systemInstruction?: string;
  useGoogleSearch?: boolean;
}

export async function generateAiText(options: GenerateAiOptions): Promise<string> {
  const res = await fetch('/api/ai/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(options),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `AI request failed (${res.status})`);
  }
  return typeof data.text === 'string' ? data.text : '';
}

export interface LoginVerifyResult {
  ok: boolean;
  role?: 'admin' | 'user';
  displayName?: string;
  email?: string;
  error?: string;
}

export async function verifyServerLogin(username: string, password: string): Promise<LoginVerifyResult> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, error: data.error || 'Invalid credentials' };
  }
  return data;
}
