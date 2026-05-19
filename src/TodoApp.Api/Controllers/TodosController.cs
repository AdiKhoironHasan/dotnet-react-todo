using Microsoft.AspNetCore.Mvc;
using TodoApp.Application.UseCases.Commands;
using TodoApp.Application.UseCases.Queries;
using TodoApp.Application.Contracts.Todos;
using FluentValidation;
using TodoApp.Api.Models;

namespace TodoApp.Api.Controllers;

[ApiController]
[Route("api/v1/todos")]
public class TodosController : ControllerBase
{
    private readonly GetTodosQuery getTodosQuery;
    private readonly GetTodoByIdQuery getTodoByIdQuery;
    private readonly CreateTodoCommand createTodoCommand;
    private readonly UpdateTodoCommand updateTodoCommand;
    private readonly UpdateTodoStatusCommand updateTodoStatusCommand;
    private readonly DeleteTodoCommand deleteTodoCommand;
    private readonly ClearCompletedTodosCommand clearCompletedCommand;
    private readonly IValidator<CreateTodoRequest> createTodoValidator;
    private readonly IValidator<UpdateTodoRequest> updateTodoValidator;

    /// <summary>
    /// Initializes a new <see cref="TodosController"/> with the required use-case dependencies.
    /// </summary>
    /// <param name="getTodosQuery">Retrieves all todos.</param>
    /// <param name="getTodoByIdQuery">Retrieves a single todo by its identifier.</param>
    /// <param name="createTodoCommand">Creates a new todo.</param>
    /// <param name="updateTodoCommand">Updates an existing todo.</param>
    /// <param name="deleteTodoCommand">Deletes a todo by its identifier.</param>
    /// <param name="updateTodoStatusCommand">Updates the completion state of a todo.</param>
    /// <param name="clearCompletedCommand">Clears all completed todos.</param>
    /// <param name="createTodoValidator">Validator for create requests.</param>
    /// <param name="updateTodoValidator">Validator for update requests.</param>
    public TodosController(
        GetTodosQuery getTodosQuery,
        GetTodoByIdQuery getTodoByIdQuery,
        CreateTodoCommand createTodoCommand,
        UpdateTodoCommand updateTodoCommand,
        UpdateTodoStatusCommand updateTodoStatusCommand,
        DeleteTodoCommand deleteTodoCommand,
        ClearCompletedTodosCommand clearCompletedCommand,
        IValidator<CreateTodoRequest> createTodoValidator,
        IValidator<UpdateTodoRequest> updateTodoValidator)
    {
        this.getTodosQuery = getTodosQuery;
        this.getTodoByIdQuery = getTodoByIdQuery;
        this.createTodoCommand = createTodoCommand;
        this.updateTodoCommand = updateTodoCommand;
        this.updateTodoStatusCommand = updateTodoStatusCommand;
        this.deleteTodoCommand = deleteTodoCommand;
        this.clearCompletedCommand = clearCompletedCommand;
        this.createTodoValidator = createTodoValidator;
        this.updateTodoValidator = updateTodoValidator;
    }

    /// <summary>
    /// Retrieves all todo items.
    /// </summary>
    /// <returns>A list of <see cref="TodoResponse"/> objects representing all todos.</returns>
    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<TodoResponse>>>> GetTodos()
    {
        var todos = await getTodosQuery.ExecuteAsync();
        return Ok(Wrap(todos, totalCount: todos.Count));
    }

    /// <summary>
    /// Retrieves a todo by its identifier.
    /// </summary>
    /// <param name="id">The identifier of the todo to retrieve.</param>
    /// <returns>The requested <see cref="TodoResponse"/> when found; otherwise a NotFound result.</returns>
    [HttpGet("{id:long}")]
    public async Task<ActionResult<ApiResponse<TodoResponse>>> GetTodoById(long id)
    {
        var todo = await getTodoByIdQuery.ExecuteAsync(id);
        if (todo is null)
        {
            return NotFound();
        }

        return Ok(Wrap(todo));
    }

    /// <summary>
    /// Creates a new todo from the provided request and returns the created resource.
    /// </summary>
    /// <param name="request">The details of the todo to create.</param>
    /// <returns>The created <see cref="TodoResponse"/> and a 201 Created response with a Location header for the new resource.</returns>
    [HttpPost]
    public async Task<ActionResult<ApiResponse<TodoResponse>>> CreateTodo([FromBody] CreateTodoRequest request)
    {
        await createTodoValidator.ValidateAndThrowAsync(request);
        var response = await createTodoCommand.ExecuteAsync(request);
        return CreatedAtAction(nameof(GetTodoById), new { id = response.Id }, Wrap(response));
    }

    /// <summary>
    /// Updates an existing todo with the values from the provided request.
    /// </summary>
    /// <param name="id">The id from the route; must match <c>request.Id</c>.</param>
    /// <param name="request">The updated todo data.</param>
    /// <returns>
    /// An <see cref="IActionResult"/> representing the outcome:
    /// `400 BadRequest` if the route id and payload id differ; `404 NotFound` if the todo does not exist; `200 OK` with metadata on successful update.
    /// </returns>
    [HttpPut("{id:long}")]
    public async Task<ActionResult<ApiResponse<TodoResponse>>> UpdateTodo(long id, [FromBody] UpdateTodoRequest request)
    {
        if (id != request.Id)
        {
            return BadRequest("ID routing and payload mismatch.");
        }

        await updateTodoValidator.ValidateAndThrowAsync(request);

        var success = await updateTodoCommand.ExecuteAsync(request);
        if (!success)
        {
            return NotFound();
        }

        var updated = await getTodoByIdQuery.ExecuteAsync(id);
        if (updated is null)
        {
            return NotFound();
        }

        return Ok(Wrap(updated));
    }

    /// <summary>
    /// Deletes the todo item with the specified id.
    /// </summary>
    /// <param name="id">The identifier of the todo to delete.</param>
    /// <returns>An <see cref="IActionResult"/> that is 200 OK with metadata if the todo was deleted, or 404 NotFound if no todo with the specified id exists.</returns>
    [HttpDelete("{id:long}")]
    public async Task<ActionResult<ApiResponse<object?>>> DeleteTodo(long id)
    {
        var success = await deleteTodoCommand.ExecuteAsync(id);
        if (!success)
        {
            return NotFound();
        }

        return Ok(Wrap<object?>(null));
    }

    /// <summary>
    /// Updates the completion status of the specified todo.
    /// </summary>
    /// <param name="id">The identifier of the todo to update.</param>
    /// <param name="request">The completion status payload.</param>
    /// <returns>`200 OK` with metadata if the update succeeded; `404 NotFound` if no todo with the specified id exists.</returns>
    [HttpPatch("{id:long}")]
    public async Task<ActionResult<ApiResponse<TodoResponse>>> UpdateTodoStatus(long id, [FromBody] UpdateTodoStatusRequest request)
    {
        var success = await updateTodoStatusCommand.ExecuteAsync(id, request.IsCompleted);
        if (!success)
        {
            return NotFound();
        }

        var updated = await getTodoByIdQuery.ExecuteAsync(id);
        if (updated is null)
        {
            return NotFound();
        }

        return Ok(Wrap(updated));
    }

    /// <summary>
    /// Removes completed todos when `completed=true` is provided.
    /// </summary>
    /// <param name="completed">When true, completed todos are removed.</param>
    /// <returns>HTTP 200 OK with an object containing `Count` and `Message`.</returns>
    [HttpDelete]
    public async Task<ActionResult<ApiResponse<DeleteTodosResult>>> DeleteTodos([FromQuery] bool? completed)
    {
        if (completed != true)
        {
            return BadRequest("Use completed=true to clear completed todos.");
        }

        var count = await clearCompletedCommand.ExecuteAsync();
        var payload = new DeleteTodosResult(count, $"{count} completed todos removed.");
        return Ok(Wrap(payload));
    }

    private ApiResponse<T> Wrap<T>(T data, int? totalCount = null)
    {
        var requestId = HttpContext.TraceIdentifier;
        var meta = new ApiMetadata(requestId, DateTimeOffset.UtcNow, totalCount);
        return new ApiResponse<T>(data, meta);
    }
}