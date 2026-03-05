import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// ---------------------------------------------------------------------------
// API helper (inline — mirrors the pattern that would exist in lib/api.ts)
// ---------------------------------------------------------------------------

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

async function fetchAPI<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    const body = await res.json();

    if (!res.ok) {
      return {
        data: null,
        error: body.error || `Request failed with status ${res.status}`,
        status: res.status,
      };
    }

    return { data: body as T, error: null, status: res.status };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unknown error',
      status: 0,
    };
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('fetchAPI', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns data on successful GET', async () => {
    const mockData = [{ id: '1', name: 'Project A' }];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    });

    const result = await fetchAPI('/api/projects');

    expect(result.status).toBe(200);
    expect(result.data).toEqual(mockData);
    expect(result.error).toBeNull();
  });

  it('returns error on 400 response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ error: 'Validation failed' }),
    });

    const result = await fetchAPI('/api/projects', {
      method: 'POST',
      body: JSON.stringify({}),
    });

    expect(result.status).toBe(400);
    expect(result.data).toBeNull();
    expect(result.error).toBe('Validation failed');
  });

  it('returns error on 404 response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({ error: 'Not found' }),
    });

    const result = await fetchAPI('/api/projects/nonexistent');

    expect(result.status).toBe(404);
    expect(result.error).toBe('Not found');
  });

  it('returns error on 500 response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Internal server error' }),
    });

    const result = await fetchAPI('/api/projects');

    expect(result.status).toBe(500);
    expect(result.error).toBe('Internal server error');
  });

  it('handles network errors gracefully', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    const result = await fetchAPI('/api/projects');

    expect(result.status).toBe(0);
    expect(result.data).toBeNull();
    expect(result.error).toBe('Network error');
  });

  it('handles non-Error exceptions', async () => {
    mockFetch.mockRejectedValueOnce('unexpected');

    const result = await fetchAPI('/api/projects');

    expect(result.status).toBe(0);
    expect(result.error).toBe('Unknown error');
  });

  it('sends correct headers', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({}),
    });

    await fetchAPI('/api/projects');

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_BASE}/api/projects`,
      expect.objectContaining({
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      })
    );
  });

  it('passes POST body correctly', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({ id: '1', name: 'New Project' }),
    });

    const body = JSON.stringify({ name: 'New Project' });
    await fetchAPI('/api/projects', { method: 'POST', body });

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_BASE}/api/projects`,
      expect.objectContaining({
        method: 'POST',
        body,
      })
    );
  });

  it('falls back to generic error when body.error is missing', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 502,
      json: async () => ({}),
    });

    const result = await fetchAPI('/api/projects');

    expect(result.error).toBe('Request failed with status 502');
  });
});
