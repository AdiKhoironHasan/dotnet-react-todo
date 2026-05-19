/* eslint-disable react-hooks/incompatible-library */
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { useCreateTodo, useUpdateTodo } from '@/hooks/useTodos';
import { todoSchema, type TodoFormData } from '@/schemas/todoSchema';
import { useTodoStore } from '@/store/useTodoStore';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444'];

const defaultValues: TodoFormData = {
  task: '',
  priority: 'Medium',
  category: {
    name: '',
    color: COLORS[0]!,
  },
};

export function TodoDialog() {
  const { isDialogOpen, editingTodo, closeDialog } = useTodoStore();
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();

  const form = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues,
  });

  useEffect(() => {
    if (editingTodo) {
      form.reset({
        task: editingTodo.task,
        priority: editingTodo.priority,
        category: {
          name: editingTodo.category.name,
          color: editingTodo.category.color,
        },
      });
    } else {
      form.reset(defaultValues);
    }
  }, [editingTodo, form]);

  const onSubmit = async (data: TodoFormData) => {
    if (editingTodo) {
      await updateTodo.mutateAsync({
        id: editingTodo.id,
        ...data,
      });
    } else {
      await createTodo.mutateAsync(data);
    }
    closeDialog();
  };

  const isPending = createTodo.isPending || updateTodo.isPending;

  return (
    <Dialog open={isDialogOpen} onOpenChange={(open: boolean) => !open && closeDialog()}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>
            {editingTodo ? 'Edit Todo' : 'Add New Todo'}
          </DialogTitle>
          <DialogDescription>
            {editingTodo
              ? 'Update the task details below'
              : 'Fill in the details to create a new task'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="task">Task</Label>
            <Textarea
              id="task"
              placeholder="What needs to be done?"
              {...form.register('task')}
              className="resize-none"
              rows={3}
            />
            {form.formState.errors.task && (
              <p className="text-xs text-destructive">
                {form.formState.errors.task.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground text-right">
              {form.watch('task').length}/500
            </p>
          </div>

          <div className="space-y-2">
            <Label>Priority</Label>
            <RadioGroup
              defaultValue="Medium"
              value={form.watch('priority')}
              onValueChange={(v: string) => form.setValue('priority', v as 'Low' | 'Medium' | 'High')}
              className="flex gap-2"
            >
              {(['Low', 'Medium', 'High'] as const).map((p) => (
                <label
                  key={p}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-lg border-2 px-4 py-2.5 text-center text-sm font-medium transition-all ${
                    form.watch('priority') === p
                      ? p === 'Low'
                        ? 'border-green-500 bg-green-50 text-green-600'
                        : p === 'Medium'
                          ? 'border-yellow-500 bg-yellow-50 text-yellow-600'
                          : 'border-red-500 bg-red-50 text-red-600'
                      : 'border-border bg-background text-muted-foreground hover:bg-accent'
                  }`}
                >
                  <RadioGroupItem value={p} className="sr-only" />
                  {p}
                </label>
              ))}
            </RadioGroup>
            {form.formState.errors.priority && (
              <p className="text-xs text-destructive">
                {form.formState.errors.priority.message}
              </p>
            )}
          </div>

          <div className="flex gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="categoryName">Category Name</Label>
              <Input
                id="categoryName"
                placeholder="e.g., Work, Personal"
                {...form.register('category.name')}
              />
              {form.formState.errors.category?.name && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.category.name.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex gap-1.5">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => form.setValue('category.color', color)}
                    className={`h-8 w-8 rounded-lg transition-all ${
                      form.watch('category.color') === color
                        ? 'ring-2 ring-primary ring-offset-2'
                        : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              {form.formState.errors.category?.color && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.category.color.message}
                </p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={closeDialog}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <X className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : editingTodo ? (
                'Update Todo'
              ) : (
                'Add Todo'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
