using FluentAssertions;
using Moq;
using TodoApp.Application.Abstractions;
using TodoApp.Application.UseCases.Commands;
using TodoApp.Domain.Models;

namespace TodoApp.UnitTests.Application.UseCases.Commands;

public class UpdateTodoStatusCommandTests
{
    private readonly Mock<ITodoRepository> _mockRepository;
    private readonly UpdateTodoStatusCommand _command;

    public UpdateTodoStatusCommandTests()
    {
        _mockRepository = new Mock<ITodoRepository>();
        _command = new UpdateTodoStatusCommand(_mockRepository.Object);
    }

    [Fact]
    public async Task ExecuteAsync_ShouldReturnFalse_WhenTodoNotFound()
    {
        _mockRepository.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((TodoItem?)null);

        var result = await _command.ExecuteAsync(1, true);

        result.Should().BeFalse();
        _mockRepository.Verify(r => r.UpdateAsync(It.IsAny<TodoItem>()), Times.Never);
    }

    [Fact]
    public async Task ExecuteAsync_ShouldUpdate_WhenStatusChanges()
    {
        var item = new TodoItem { Id = 1, IsCompleted = false, Task = "Task", Priority = "Low", Category = new TodoCategory { Name = "Work", Color = "#000000" } };
        _mockRepository.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(item);
        _mockRepository.Setup(r => r.UpdateAsync(It.IsAny<TodoItem>())).ReturnsAsync(true);

        var result = await _command.ExecuteAsync(1, true);

        result.Should().BeTrue();
        _mockRepository.Verify(r => r.UpdateAsync(It.Is<TodoItem>(t => t.Id == 1 && t.IsCompleted)), Times.Once);
    }
}
