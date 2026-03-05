import { describe, it, expect } from 'bun:test';
import { createProjectSchema, updateProjectSchema } from '../../validators/project';

describe('createProjectSchema', () => {
  it('accepts valid input with all fields', () => {
    const result = createProjectSchema.safeParse({
      name: 'My Project',
      color: '#FF5733',
      description: 'A great project',
    });
    expect(result.success).toBe(true);
  });

  it('accepts valid input with only required fields', () => {
    const result = createProjectSchema.safeParse({ name: 'Minimal' });
    expect(result.success).toBe(true);
  });

  it('rejects missing name', () => {
    const result = createProjectSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects empty string name', () => {
    const result = createProjectSchema.safeParse({ name: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Project name is required');
    }
  });

  it('rejects name exceeding 100 characters', () => {
    const result = createProjectSchema.safeParse({ name: 'x'.repeat(101) });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('100 characters');
    }
  });

  it('accepts name at exactly 100 characters', () => {
    const result = createProjectSchema.safeParse({ name: 'x'.repeat(100) });
    expect(result.success).toBe(true);
  });

  it('rejects invalid hex color (no hash)', () => {
    const result = createProjectSchema.safeParse({ name: 'Test', color: 'FF5733' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid hex color (named color)', () => {
    const result = createProjectSchema.safeParse({ name: 'Test', color: 'red' });
    expect(result.success).toBe(false);
  });

  it('rejects short hex color (#FFF)', () => {
    const result = createProjectSchema.safeParse({ name: 'Test', color: '#FFF' });
    expect(result.success).toBe(false);
  });

  it('accepts valid 6-digit hex color', () => {
    const result = createProjectSchema.safeParse({ name: 'Test', color: '#abcdef' });
    expect(result.success).toBe(true);
  });

  it('rejects description exceeding 500 characters', () => {
    const result = createProjectSchema.safeParse({
      name: 'Test',
      description: 'x'.repeat(501),
    });
    expect(result.success).toBe(false);
  });

  it('rejects non-string name (number)', () => {
    const result = createProjectSchema.safeParse({ name: 123 });
    expect(result.success).toBe(false);
  });
});

describe('updateProjectSchema', () => {
  it('accepts empty object (all fields optional)', () => {
    const result = updateProjectSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('accepts partial update with name only', () => {
    const result = updateProjectSchema.safeParse({ name: 'New Name' });
    expect(result.success).toBe(true);
  });

  it('accepts isArchived boolean', () => {
    const result = updateProjectSchema.safeParse({ isArchived: true });
    expect(result.success).toBe(true);
  });

  it('rejects isArchived as string', () => {
    const result = updateProjectSchema.safeParse({ isArchived: 'true' });
    expect(result.success).toBe(false);
  });

  it('accepts nullable description', () => {
    const result = updateProjectSchema.safeParse({ description: null });
    expect(result.success).toBe(true);
  });

  it('rejects empty string name', () => {
    const result = updateProjectSchema.safeParse({ name: '' });
    expect(result.success).toBe(false);
  });
});
