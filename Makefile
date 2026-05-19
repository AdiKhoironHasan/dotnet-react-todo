run-api:
	@echo "Running API server..."
	@cd src/TodoApp.Api && dotnet run

run-web:
	@echo "Running Web server..."
	@cd src/TodoApp.Web && npm run dev
