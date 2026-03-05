const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// Projects
export const api = {
  projects: {
    list: () => fetcher<import('./types').Project[]>('/projects'),
    get: (id: string) => fetcher<import('./types').Project>(`/projects/${id}`),
    getTasks: (id: string, params?: { status?: string; search?: string }) => {
      const searchParams = new URLSearchParams();
      if (params?.status) searchParams.set('status', params.status);
      if (params?.search) searchParams.set('search', params.search);
      const qs = searchParams.toString();
      return fetcher<import('./types').Task[]>(`/projects/${id}/tasks${qs ? `?${qs}` : ''}`);
    },
    getStats: (id: string) => fetcher<{
      projectId: string;
      projectName: string;
      tasks: { totalTasks: number; doneTasks: number; todoTasks: number; doingTasks: number };
      sessions: { totalSessions: number; totalMinutes: number; completedSessions: number };
      totalHours: number;
    }>(`/projects/${id}/stats`),
  },

  tasks: {
    list: (params?: { status?: string; search?: string; projectId?: string }) => {
      const searchParams = new URLSearchParams();
      if (params?.status) searchParams.set('status', params.status);
      if (params?.search) searchParams.set('search', params.search);
      if (params?.projectId) searchParams.set('projectId', params.projectId);
      const qs = searchParams.toString();
      return fetcher<import('./types').Task[]>(`/tasks${qs ? `?${qs}` : ''}`);
    },
    get: (id: string) => fetcher<import('./types').Task>(`/tasks/${id}`),
    update: (id: string, data: Partial<import('./types').Task>) =>
      fetcher<import('./types').Task>(`/tasks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
  },

  sessions: {
    create: (data: {
      taskId: string;
      type: string;
      duration: number;
      startedAt: string;
      endedAt?: string;
      completed?: boolean;
      notes?: string;
    }) =>
      fetcher<import('./types').Session>('/sessions', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    recent: () => fetcher<import('./types').Session[]>('/sessions/recent'),
  },
};
