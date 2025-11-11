# 🚀 Quick Start Guide

## Tender Tracker Backend - Get Up and Running in Minutes

### Prerequisites
- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation & Setup

```bash
# Navigate to the project directory
cd /Users/simphilemkhize/TenderTrackingApp/TenderTrackingApp/backend/tender-tracker-backend

# Install dependencies (already done, but in case you need to reinstall)
npm install

# Start the development server
npm run start:dev
```

The server will start on `http://localhost:3000`

### Test the API

Once the server is running, you can test the endpoints:

#### 1. Create an Organization
```bash
curl -X POST http://localhost:3000/organizations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Acme Corp",
    "registrationNumber": "REG123456",
    "contactEmail": "contact@acme.com",
    "contactPhone": "+1234567890",
    "address": "123 Main St"
  }'
```

#### 2. Create a User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user"
  }'
```

#### 3. Create a Tender
```bash
curl -X POST http://localhost:3000/tenders \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Website Development",
    "description": "Build a new company website",
    "referenceNumber": "TEND-2025-001",
    "status": "draft",
    "organizationId": "org-id-here",
    "createdBy": "user-id-here"
  }'
```

#### 4. Get All Tenders
```bash
curl http://localhost:3000/tenders
```

#### 5. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Available Scripts

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run start:prod

# Build the project
npm run build

# Run tests
npm run test

# Run E2E tests
npm run test:e2e

# Check code coverage
npm run test:cov

# Lint and fix code
npm run lint

# Format code
npm run format
```

### Project Structure at a Glance

```
src/
├── organization/      → Organization management
├── users/            → User management
├── tenders/          → Tender management (main feature)
├── key-dates/        → Tender key dates
├── documents/        → Document management
├── status-history/   → Tender status tracking
├── auth/             → Authentication
└── main.ts           → Application entry point
```

### API Endpoints Quick Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/organizations` | List organizations |
| POST | `/organizations` | Create organization |
| GET | `/users` | List users |
| POST | `/users` | Create user |
| GET | `/tenders` | List tenders |
| POST | `/tenders` | Create tender |
| GET | `/tenders/:id` | Get tender |
| PUT | `/tenders/:id` | Update tender |
| GET | `/tenders/:id/key-dates` | Get key dates |
| PUT | `/tenders/:id/key-dates` | Update key dates |
| GET | `/tenders/:id/documents` | List documents |
| POST | `/tenders/:id/documents` | Upload document |
| POST | `/tenders/:id/status` | Add status change |
| GET | `/tenders/:id/status-history` | Get status history |
| POST | `/auth/login` | User login |

### Documentation

For detailed API documentation, see:
- **API_ENDPOINTS.md** - Complete endpoint reference with request/response examples
- **PROJECT_README.md** - Architecture overview and design principles
- **PROJECT_SUMMARY.md** - Complete project summary and implementation details

### Important Notes

⚠️ **Data Storage**: Currently using in-memory storage. All data is lost when the server restarts.

🔒 **Authentication**: The `/auth/login` endpoint returns mock data. Implement actual JWT authentication before production use.

📝 **Validation**: All endpoints validate input using class-validator. Invalid requests return 400 with error details.

### Next Development Steps

1. **Add Database**: Implement TypeORM or Prisma repositories
2. **Implement Auth**: Add JWT token generation and validation
3. **Add Guards**: Implement role-based access control
4. **File Upload**: Implement actual file storage for documents
5. **Add Swagger**: API documentation with @nestjs/swagger
6. **Write Tests**: Unit and E2E tests
7. **Error Handling**: Global exception filters
8. **Logging**: Structured logging with Winston/Pino

### Troubleshooting

**Port already in use?**
```bash
# Change the port in src/main.ts or set environment variable
PORT=3001 npm run start:dev
```

**Build errors?**
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

**Linting errors?**
```bash
# Auto-fix linting issues
npm run lint
npm run format
```

---

**Ready to start developing!** 🎉

The skeleton is complete and all endpoints are functional. Start the server and begin building your tender tracking application.
