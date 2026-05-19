import { z } from 'zod';

export const todoSchema = z.object({
  task: z
    .string()
    .min(1, { message: 'Task is required' })
    .max(500, { message: 'Task must be 500 characters or less' }),
  priority: z.enum(['Low', 'Medium', 'High']),
  category: z.object({
    name: z
      .string()
      .min(1, { message: 'Category name is required' })
      .max(50, { message: 'Category name must be 50 characters or less' }),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, {
      message: 'Invalid color format. Use hex format (e.g., #FF5733)',
    }),
  }),
});

export type TodoFormData = z.infer<typeof todoSchema>;
