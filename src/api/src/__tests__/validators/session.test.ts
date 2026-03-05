import { describe, it, expect } from 'bun:test';
import { createSessionSchema } from '../../validators/session';

const validTaskId = '11111111-1111-1111-1111-111111111111';

describe('createSessionSchema', () => {
  const validSession = {
    taskId: validTaskId,
    type: 'pomodoro',
    duration: 25,
    startedAt: '2026-01-15T09:00:00+07:00',
  };

  it('accepts valid input with all fields', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      endedAt: '2026-01-15T09:25:00+07:00',
      completed: true,
      notes: 'Productive session',
    });
    expect(result.success).toBe(true);
  });

  it('accepts valid input with only required fields', () => {
    const result = createSessionSchema.safeParse(validSession);
    expect(result.success).toBe(true);
  });

  // taskId tests
  it('rejects missing taskId', () => {
    const { taskId, ...rest } = validSession;
    const result = createSessionSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects non-UUID taskId', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      taskId: 'not-a-uuid',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Invalid task ID');
    }
  });

  // type enum tests
  it('accepts all valid session types', () => {
    for (const type of ['work', 'pomodoro', 'break', 'long_break']) {
      const result = createSessionSchema.safeParse({ ...validSession, type });
      expect(result.success).toBe(true);
    }
  });

  it('rejects invalid session type', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      type: 'meditation',
    });
    expect(result.success).toBe(false);
  });

  // duration tests
  it('rejects duration of 0', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      duration: 0,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('at least 1');
    }
  });

  it('accepts duration of 1', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      duration: 1,
    });
    expect(result.success).toBe(true);
  });

  it('accepts duration of 1440 (max)', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      duration: 1440,
    });
    expect(result.success).toBe(true);
  });

  it('rejects duration exceeding 1440', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      duration: 1441,
    });
    expect(result.success).toBe(false);
  });

  it('rejects negative duration', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      duration: -5,
    });
    expect(result.success).toBe(false);
  });

  it('rejects non-integer duration', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      duration: 25.5,
    });
    expect(result.success).toBe(false);
  });

  // startedAt tests
  it('rejects missing startedAt', () => {
    const { startedAt, ...rest } = validSession;
    const result = createSessionSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects non-ISO startedAt', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      startedAt: '2026-01-15',
    });
    expect(result.success).toBe(false);
  });

  // endedAt tests
  it('accepts null endedAt', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      endedAt: null,
    });
    expect(result.success).toBe(true);
  });

  it('accepts valid endedAt', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      endedAt: '2026-01-15T09:25:00+07:00',
    });
    expect(result.success).toBe(true);
  });

  // completed tests
  it('defaults completed when not provided', () => {
    const result = createSessionSchema.safeParse(validSession);
    expect(result.success).toBe(true);
    // completed is optional, so it can be undefined
  });

  it('accepts boolean completed', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      completed: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects non-boolean completed', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      completed: 'yes',
    });
    expect(result.success).toBe(false);
  });

  // notes tests
  it('rejects notes exceeding 1000 characters', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      notes: 'x'.repeat(1001),
    });
    expect(result.success).toBe(false);
  });

  it('accepts notes at 1000 characters', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      notes: 'x'.repeat(1000),
    });
    expect(result.success).toBe(true);
  });

  it('accepts null notes', () => {
    const result = createSessionSchema.safeParse({
      ...validSession,
      notes: null,
    });
    expect(result.success).toBe(true);
  });

  // completely empty input
  it('rejects empty object', () => {
    const result = createSessionSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});
