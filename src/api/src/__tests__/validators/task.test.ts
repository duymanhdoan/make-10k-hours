import { describe, it, expect } from 'bun:test';
import { createTaskSchema, updateTaskSchema } from '../../validators/task';

describe('createTaskSchema', () => {
  it('accepts valid input with all fields', () => {
    const result = createTaskSchema.safeParse({
      title: 'Write tests',
      description: 'Add unit tests for validators',
      status: 'todo',
      priority: 'high',
      dueDate: '2026-03-01T00:00:00+07:00',
      estimatedMin: 60,
      displayOrder: 0,
    });
    expect(result.success).toBe(true);
  });

  it('accepts valid input with only required fields', () => {
    const result = createTaskSchema.safeParse({ title: 'Minimal task' });
    expect(result.success).toBe(true);
  });

  it('rejects missing title', () => {
    const result = createTaskSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects empty string title', () => {
    const result = createTaskSchema.safeParse({ title: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Task title is required');
    }
  });

  it('rejects title exceeding 200 characters', () => {
    const result = createTaskSchema.safeParse({ title: 'x'.repeat(201) });
    expect(result.success).toBe(false);
  });

  it('accepts title at exactly 200 characters', () => {
    const result = createTaskSchema.safeParse({ title: 'x'.repeat(200) });
    expect(result.success).toBe(true);
  });

  // Status enum tests
  it('accepts valid status values', () => {
    for (const status of ['todo', 'doing', 'done', 'cancelled']) {
      const result = createTaskSchema.safeParse({ title: 'Test', status });
      expect(result.success).toBe(true);
    }
  });

  it('rejects invalid status value', () => {
    const result = createTaskSchema.safeParse({ title: 'Test', status: 'pending' });
    expect(result.success).toBe(false);
  });

  // Priority enum tests
  it('accepts valid priority values', () => {
    for (const priority of ['low', 'medium', 'high', 'urgent']) {
      const result = createTaskSchema.safeParse({ title: 'Test', priority });
      expect(result.success).toBe(true);
    }
  });

  it('rejects invalid priority value', () => {
    const result = createTaskSchema.safeParse({ title: 'Test', priority: 'critical' });
    expect(result.success).toBe(false);
  });

  // dueDate tests
  it('accepts valid ISO datetime with offset', () => {
    const result = createTaskSchema.safeParse({
      title: 'Test',
      dueDate: '2026-06-15T10:00:00+07:00',
    });
    expect(result.success).toBe(true);
  });

  it('rejects non-ISO date string', () => {
    const result = createTaskSchema.safeParse({
      title: 'Test',
      dueDate: '2026-06-15',
    });
    expect(result.success).toBe(false);
  });

  it('accepts null dueDate', () => {
    const result = createTaskSchema.safeParse({
      title: 'Test',
      dueDate: null,
    });
    expect(result.success).toBe(true);
  });

  // estimatedMin tests
  it('rejects estimatedMin of 0', () => {
    const result = createTaskSchema.safeParse({ title: 'Test', estimatedMin: 0 });
    expect(result.success).toBe(false);
  });

  it('accepts estimatedMin of 1', () => {
    const result = createTaskSchema.safeParse({ title: 'Test', estimatedMin: 1 });
    expect(result.success).toBe(true);
  });

  it('rejects estimatedMin exceeding 9999', () => {
    const result = createTaskSchema.safeParse({ title: 'Test', estimatedMin: 10000 });
    expect(result.success).toBe(false);
  });

  it('rejects non-integer estimatedMin', () => {
    const result = createTaskSchema.safeParse({ title: 'Test', estimatedMin: 30.5 });
    expect(result.success).toBe(false);
  });

  // description tests
  it('rejects description exceeding 2000 characters', () => {
    const result = createTaskSchema.safeParse({
      title: 'Test',
      description: 'x'.repeat(2001),
    });
    expect(result.success).toBe(false);
  });
});

describe('updateTaskSchema', () => {
  it('accepts empty object (all fields optional)', () => {
    const result = updateTaskSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('accepts partial update with status only', () => {
    const result = updateTaskSchema.safeParse({ status: 'doing' });
    expect(result.success).toBe(true);
  });

  it('accepts projectId as valid UUID', () => {
    const result = updateTaskSchema.safeParse({
      projectId: '11111111-1111-1111-1111-111111111111',
    });
    expect(result.success).toBe(true);
  });

  it('rejects projectId as non-UUID string', () => {
    const result = updateTaskSchema.safeParse({ projectId: 'not-a-uuid' });
    expect(result.success).toBe(false);
  });

  it('accepts nullable description', () => {
    const result = updateTaskSchema.safeParse({ description: null });
    expect(result.success).toBe(true);
  });

  it('accepts nullable dueDate', () => {
    const result = updateTaskSchema.safeParse({ dueDate: null });
    expect(result.success).toBe(true);
  });

  it('accepts nullable estimatedMin', () => {
    const result = updateTaskSchema.safeParse({ estimatedMin: null });
    expect(result.success).toBe(true);
  });

  it('rejects empty string title', () => {
    const result = updateTaskSchema.safeParse({ title: '' });
    expect(result.success).toBe(false);
  });
});
