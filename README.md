# MyTaxCalculator

Income tax calculator for comparing **Old** and **New** tax regimes — monthly and yearly.

## Tech Stack

| Layer    | Technology                                                      |
|----------|-----------------------------------------------------------------|
| Frontend | React 19, TypeScript, Vite, TailwindCSS, TanStack (Query/Router/Table), Axios |
| Backend  | .NET 10 WebAPI, Clean Architecture, EF Core, PostgreSQL, JWT, BCrypt |
| DevOps   | Docker Compose (PostgreSQL)                                     |

## Getting Started

### Prerequisites
- .NET 10 SDK
- Node.js 20+
- Docker & Docker Compose

### 1. Start PostgreSQL
```bash
docker compose up -d
```

### 2. Run Backend
```bash
cd backend
dotnet run --project src/MyTaxCalculator.Api
```
API runs on **http://localhost:5000**

### 3. Run Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on **http://localhost:5173**

### Default Login
- **Email:** er.abdulirshad@gmail.com
- **Password:** Irshad239

## Project Structure
```
MyTaxCalculator/
├── backend/
│   ├── src/
│   │   ├── MyTaxCalculator.Domain/          # Entities, interfaces
│   │   ├── MyTaxCalculator.Application/     # DTOs, service interfaces, services
│   │   ├── MyTaxCalculator.Infrastructure/  # EF Core, repositories, auth
│   │   └── MyTaxCalculator.Api/             # Controllers, configuration
│   └── MyTaxCalculator.slnx
├── frontend/
│   ├── src/
│   │   ├── contexts/     # Auth context
│   │   ├── lib/           # API client, auth API
│   │   ├── pages/         # Login, Dashboard
│   │   └── router/        # TanStack Router config
│   └── package.json
└── docker-compose.yml
```
