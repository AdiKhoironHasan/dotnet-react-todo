# Todo App Plan

Kita akan tetap bertahap: console app dulu, lalu Web API, kemudian SQLite, dan React di paling akhir. Tujuannya supaya tiap lapisan dipahami dan bisa diuji sendiri tanpa loncat ke stack penuh terlalu cepat.

## Steps

1. Console app foundation.
   - Sudah dibuat di `src/TodoApp`.
   - Menjadi tempat belajar alur CRUD dasar tanpa database.

2. Layering and cleanup.
   - Domain model ada di `src/TodoApp/Domain`.
   - DTO/contract ada di `src/TodoApp/Application/Contracts`.
   - Use cases ada di `src/TodoApp/Application/UseCases`.
   - Infrastructure menangani persistence file-based di `src/TodoApp/Infrastructure`.
   - Startup wiring memakai DI lewat `AddApplication()` dan `AddInfrastructure()`.

3. Web API.
   - Buat project baru `src/TodoApp.Api`.
   - Pindahkan bootstrap ke `Program.cs` API.
   - Reuse use cases dan contracts yang sudah ada.
   - Expose CRUD endpoint untuk todo.

4. SQLite.
   - Ganti file-based persistence dengan EF Core + SQLite.
   - Pertahankan contract API agar tidak banyak berubah.

5. React UI.
   - Buat frontend terakhir sebagai consumer API.
   - Fokus ke daftar, tambah, edit, delete, dan toggle todo.

## Current status

- Console app sudah berjalan dengan fitur CRUD lengkap ditambah fitur "Clear Completed".
- Pembagian layer (Clean Architecture) sudah teruji valid saat penambahan fitur baru.
- DI sudah dipakai untuk Application dan Infrastructure.
- Use cases dan contracts sudah dipisah secara modular.
- Struktur repo sudah dibersihkan dari folder lama yang tidak dipakai.
- **Langkah 3 (Web API) telah selesai dan teruji.**
- **Langkah 4 (SQLite) telah selesai:**
  - Migrasi sukses dilakukan dengan EF Core.
  - Implementasi murni berstandar industri dengan pemisahan *Domain* dan *Fluent API* (`OnModelCreating`).
  - *Refactoring* penuh ke arsitektur *Asynchronous* (`async/await`) untuk mendukung skenario *Enterprise*.
- **Langkah 5 (React UI) — Frontend initialization selesai:**
  - Proyek Vite + React + TypeScript telah diinisialisasi di `src/TodoApp.Web`.
  - Tech stack: Tailwind CSS v4, shadcn/ui (Nova preset), Zustand, React Query, Axios, React Hook Form, Zod.
  - Struktur folder: `api/`, `components/`, `hooks/`, `lib/`, `providers/`, `schemas/`, `store/`, `types/`, `pages/`.
  - API layer siap consume backend di `http://localhost:5004` (Vite proxy configured).
  - Build dan lint passing tanpa error.
  - Komponen UI: Header, TodoList, TodoItem, TodoFilters, TodoFooter, TodoDialog (Add/Edit form).
  - Design UI telah dibuat di Paper MCP (Desktop + Mobile + Dialog).
- **Auth Pages — Selesai implementasi (mock API):**
  - Routing dengan `react-router-dom` v7 + auth guards (ProtectedRoute, GuestRoute).
  - 5 halaman auth: Sign-In, Sign-Up, Forgot Password, Check Email, Reset Password.
  - Mock API service menggunakan localStorage untuk simulasi auth (signUp auto-login → redirect `/`).
  - Zod schemas untuk validasi form auth (email format, password strength, match confirmation).
  - Shared components: AuthCard, PasswordInput, PasswordStrength, AuthFooter.
  - Zustand store untuk auth state dengan persist ke localStorage.
  - Header updated dengan user info dan Sign Out button.
  - Design "Check Your Email" page ditambahkan di Paper MCP.
- Siap untuk testing integrasi frontend dengan backend API.

## Relevant files

### Backend
- `TodoApp.slnx`
- `src/TodoApp/TodoApp.csproj`
- `src/TodoApp/Presentation/Console/Program.cs`
- `src/TodoApp/Application/UseCases`
- `src/TodoApp/Application/Contracts`
- `src/TodoApp/Application/Abstractions`
- `src/TodoApp/Infrastructure`
- `src/TodoApp/Domain`
- `src/TodoApp.Api/`

### Frontend
- `src/TodoApp.Web/` — React + TypeScript + Vite project
- `src/TodoApp.Web/src/api/` — Axios instance & Todo API service, Mock auth API service
- `src/TodoApp.Web/src/hooks/` — React Query hooks (useTodos, useAuth)
- `src/TodoApp.Web/src/components/todos/` — Todo UI components
- `src/TodoApp.Web/src/components/auth/` — Auth shared components (AuthCard, PasswordInput, PasswordStrength, AuthFooter)
- `src/TodoApp.Web/src/pages/` — Page components (SignIn, SignUp, ForgotPassword, CheckEmail, ResetPassword)
- `src/TodoApp.Web/src/store/` — Zustand stores (useTodoStore, useAuthStore)
- `src/TodoApp.Web/src/schemas/` — Zod validation schemas (todoSchema, authSchema)
- `src/TodoApp.Web/src/types/api.ts` — TypeScript interfaces

## Verification

### Backend
1. `dotnet build` harus tetap sukses.
2. CRUD console harus bisa baca/tulis data awal.
3. Saat Web API dibuat, endpoint diuji dengan Swagger atau curl.
4. Saat SQLite masuk, migrasi dan restart app harus tetap konsisten.

### Frontend
1. `npm run build` harus sukses tanpa error.
2. `npm run lint` harus passing tanpa error.
3. `npm run dev` — dev server berjalan di `http://localhost:5173`.
4. API proxy meneruskan request `/api` ke backend di `http://localhost:5004`.
5. Backend API harus berjalan saat testing frontend (CORS handled via proxy).
