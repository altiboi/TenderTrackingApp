# Tender Tracker Backend

A clean NestJS backend application for tracking tenders with a modular architecture and in-memory data storage.

## Features

- **Modular Architecture**: Organized into feature modules (organization, users, tenders, key-dates, documents, status-history, auth)
- **Dependency Inversion**: All modules use repository interfaces with in-memory implementations
- **DTO Validation**: Request validation using class-validator decorators
- **RESTful API**: Clean REST endpoints for all resources
- **TypeScript**: Fully typed with strict TypeScript configuration

## Project Structure

```
src/
├── organization/          # Organization management
│   ├── dto/
│   │   ├── create-organization.dto.ts
│   │   └── update-organization.dto.ts
│   ├── interfaces/
│   │   └── organization.interface.ts
│   ├── organization.controller.ts
│   ├── organization.service.ts
│   ├── organization.module.ts
│   ├── repository.interface.ts
│   └── repository.memory.ts
│
├── users/                 # User management
│   ├── dto/
│   ├── interfaces/
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.module.ts
│   ├── repository.interface.ts
│   └── repository.memory.ts
│
├── tenders/               # Tender management
│   ├── dto/
│   ├── interfaces/
│   ├── tenders.controller.ts
│   ├── tenders.service.ts
│   ├── tenders.module.ts
│   ├── repository.interface.ts
│   └── repository.memory.ts
│
├── key-dates/             # Tender key dates
│   ├── dto/
│   ├── interfaces/
│   ├── key-dates.controller.ts
│   ├── key-dates.service.ts
│   ├── key-dates.module.ts
│   ├── repository.interface.ts
│   └── repository.memory.ts
│
├── documents/             # Document management
│   ├── dto/
│   ├── interfaces/
│   ├── documents.controller.ts
│   ├── documents.service.ts
│   ├── documents.module.ts
│   ├── repository.interface.ts
│   └── repository.memory.ts
│
├── status-history/        # Tender status tracking
│   ├── dto/
│   ├── interfaces/
│   ├── status-history.controller.ts
│   ├── status-history.service.ts
│   ├── status-history.module.ts
│   ├── repository.interface.ts
│   └── repository.memory.ts
│
├── auth/                  # Authentication
│   ├── dto/
│   ├── interfaces/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
│
├── app.module.ts
└── main.ts
```

## API Endpoints

### Organizations
- `POST /organizations` - Create organization
- `GET /organizations` - List all organizations

### Users
- `POST /users` - Create user
- `GET /users` - List all users

### Tenders
- `POST /tenders` - Create tender
- `GET /tenders` - List all tenders
- `GET /tenders/:id` - Get tender by ID
- `PUT /tenders/:id` - Update tender

### Key Dates
- `GET /tenders/:tenderId/key-dates` - Get key dates for tender
- `PUT /tenders/:tenderId/key-dates` - Update key dates for tender

### Documents
- `POST /tenders/:tenderId/documents` - Upload document for tender
- `GET /tenders/:tenderId/documents` - List documents for tender

### Status History
- `POST /tenders/:tenderId/status` - Add status change for tender
- `GET /tenders/:tenderId/status-history` - Get status history for tender

### Authentication
- `POST /auth/login` - User login

## Getting Started

### Installation

```bash
npm install
```

### Running the app

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

### Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

### Linting and Formatting

```bash
# lint
npm run lint

# format
npm run format
```

## Architecture Principles

### Dependency Inversion
All services depend on repository interfaces rather than concrete implementations:

```typescript
@Injectable()
export class TendersService {
  constructor(
    @Inject('ITenderRepository')
    private readonly tenderRepository: ITenderRepository,
  ) {}
}
```

### In-Memory Repositories
Each module has an in-memory repository implementation for development and testing:

```typescript
@Injectable()
export class TenderRepositoryMemory implements ITenderRepository {
  private tenders: Map<string, Tender> = new Map();
  // ... implementation
}
```

### DTO Validation
All DTOs use class-validator decorators for automatic validation:

```typescript
export class CreateTenderDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsEmail()
  @IsNotEmpty()
  contactEmail: string;
}
```

## Next Steps

To add database integration:

1. Install database driver (e.g., TypeORM, Prisma)
2. Create new repository implementations (e.g., `TenderRepositoryPostgres`)
3. Update module providers to use the new repository
4. No changes needed to services or controllers!

## License

[MIT licensed](LICENSE)
