namespace TodoApp.Api.Models;

public sealed record ApiMetadata(string RequestId, DateTimeOffset TimestampUtc, int? TotalCount = null);

public sealed record ApiResponse<T>(T? Data, ApiMetadata Meta);

public sealed record DeleteTodosResult(int Count, string Message);
