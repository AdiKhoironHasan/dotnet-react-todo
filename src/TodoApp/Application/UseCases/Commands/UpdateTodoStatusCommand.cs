using TodoApp.Application.Abstractions;

namespace TodoApp.Application.UseCases.Commands;

public sealed class UpdateTodoStatusCommand
{
    private readonly ITodoRepository todoRepository;

    public UpdateTodoStatusCommand(ITodoRepository todoRepository)
    {
        this.todoRepository = todoRepository;
    }

    public async Task<bool> ExecuteAsync(long id, bool isCompleted)
    {
        var existing = await todoRepository.GetByIdAsync(id);
        if (existing is null)
        {
            return false;
        }

        if (existing.IsCompleted == isCompleted)
        {
            return true;
        }

        existing.IsCompleted = isCompleted;
        return await todoRepository.UpdateAsync(existing);
    }
}
