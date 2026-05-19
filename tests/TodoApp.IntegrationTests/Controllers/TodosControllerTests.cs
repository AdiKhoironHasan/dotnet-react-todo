using System.Net;
using System.Net.Http.Json;
using FluentAssertions;
using TodoApp.Api.Models;
using TodoApp.Application.Contracts.Todos;

namespace TodoApp.IntegrationTests.Controllers;

public class TodosControllerTests : IClassFixture<TodoAppFactory>
{
    private readonly HttpClient _client;

    public TodosControllerTests(TodoAppFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task FullCrud_IntegrationTest_ShouldWorkEndToEnd()
    {
        // 1. Arrange - Create
        var request = new CreateTodoRequest("Full CRUD Task", "Medium", new TodoCategoryDto("Test", "#0000ff"));

        // 2. Act - Create
        var createResponse = await _client.PostAsJsonAsync("/api/v1/todos", request);
        var content = await createResponse.Content.ReadAsStringAsync();
        createResponse.StatusCode.Should().Be(HttpStatusCode.Created, content);
        var createdEnvelope = await createResponse.Content.ReadFromJsonAsync<ApiResponse<TodoResponse>>();
        createdEnvelope.Should().NotBeNull();
        createdEnvelope!.Data.Should().NotBeNull();
        var todoId = createdEnvelope.Data!.Id;

        // 3. Act - Get By Id
        var getByIdResponse = await _client.GetAsync($"/api/v1/todos/{todoId}");
        getByIdResponse.StatusCode.Should().Be(HttpStatusCode.OK);
        var fetchedEnvelope = await getByIdResponse.Content.ReadFromJsonAsync<ApiResponse<TodoResponse>>();
        fetchedEnvelope!.Data!.Task.Should().Be("Full CRUD Task");

        // 4. Act - Update
        var updateRequest = new UpdateTodoRequest(todoId, "Updated Text", "High", new TodoCategoryDto("Work", "#ff0000"));
        var updateResponse = await _client.PutAsJsonAsync($"/api/v1/todos/{todoId}", updateRequest);
        updateResponse.StatusCode.Should().Be(HttpStatusCode.OK);

        var verifyUpdateEnvelope = await _client.GetFromJsonAsync<ApiResponse<TodoResponse>>($"/api/v1/todos/{todoId}");
        verifyUpdateEnvelope.Should().NotBeNull();
        verifyUpdateEnvelope!.Data!.Task.Should().Be("Updated Text");
        verifyUpdateEnvelope.Data!.Priority.Should().Be("High");
        verifyUpdateEnvelope.Data!.Category.Name.Should().Be("Work");

        // 5. Act - Toggle
        var toggleResponse = await _client.PatchAsJsonAsync($"/api/v1/todos/{todoId}", new UpdateTodoStatusRequest(true));
        toggleResponse.StatusCode.Should().Be(HttpStatusCode.OK);

        var verifyToggleEnvelope = await _client.GetFromJsonAsync<ApiResponse<TodoResponse>>($"/api/v1/todos/{todoId}");
        verifyToggleEnvelope.Should().NotBeNull();
        verifyToggleEnvelope!.Data!.IsCompleted.Should().BeTrue();

        // 6. Act - Delete
        var deleteResponse = await _client.DeleteAsync($"/api/v1/todos/{todoId}");
        deleteResponse.StatusCode.Should().Be(HttpStatusCode.OK);

        // 7. Act - Verify Deleted
        var getDeletedResponse = await _client.GetAsync($"/api/v1/todos/{todoId}");
        getDeletedResponse.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }
}
