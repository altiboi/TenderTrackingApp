# API Endpoints Summary

## Tender Tracker Backend - REST API

### Base URL
`http://localhost:3000`

---

## Organizations

### Create Organization
- **Endpoint**: `POST /organizations`
- **Body**:
```json
{
  "name": "string",
  "registrationNumber": "string",
  "contactEmail": "string",
  "contactPhone": "string (optional)",
  "address": "string (optional)"
}
```

### List Organizations
- **Endpoint**: `GET /organizations`
- **Response**: Array of organizations

---

## Users

### Create User
- **Endpoint**: `POST /users`
- **Body**:
```json
{
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "role": "admin | user | viewer",
  "organizationId": "string (optional)"
}
```

### List Users
- **Endpoint**: `GET /users`
- **Response**: Array of users

---

## Tenders

### Create Tender
- **Endpoint**: `POST /tenders`
- **Body**:
```json
{
  "title": "string",
  "description": "string",
  "referenceNumber": "string",
  "status": "draft | submitted | under-review | awarded | rejected (optional)",
  "organizationId": "string",
  "createdBy": "string"
}
```

### List All Tenders
- **Endpoint**: `GET /tenders`
- **Response**: Array of tenders

### Get Tender by ID
- **Endpoint**: `GET /tenders/:id`
- **Response**: Tender object

### Update Tender
- **Endpoint**: `PUT /tenders/:id`
- **Body**:
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "referenceNumber": "string (optional)",
  "status": "draft | submitted | under-review | awarded | rejected (optional)",
  "organizationId": "string (optional)"
}
```

---

## Key Dates

### Get Key Dates for Tender
- **Endpoint**: `GET /tenders/:tenderId/key-dates`
- **Response**: Key dates object

### Update Key Dates for Tender
- **Endpoint**: `PUT /tenders/:tenderId/key-dates`
- **Body**:
```json
{
  "submissionDeadline": "ISO 8601 date string (optional)",
  "clarificationDeadline": "ISO 8601 date string (optional)",
  "evaluationDate": "ISO 8601 date string (optional)",
  "awardDate": "ISO 8601 date string (optional)",
  "contractStartDate": "ISO 8601 date string (optional)",
  "contractEndDate": "ISO 8601 date string (optional)"
}
```

---

## Documents

### Upload Document for Tender
- **Endpoint**: `POST /tenders/:tenderId/documents`
- **Body**:
```json
{
  "fileName": "string",
  "fileUrl": "string",
  "fileSize": "number",
  "mimeType": "string",
  "uploadedBy": "string"
}
```
**Note**: The `tenderId` is automatically set from the route parameter.

### List Documents for Tender
- **Endpoint**: `GET /tenders/:tenderId/documents`
- **Response**: Array of documents

---

## Status History

### Add Status Change for Tender
- **Endpoint**: `POST /tenders/:tenderId/status`
- **Body**:
```json
{
  "status": "draft | submitted | under-review | awarded | rejected",
  "comment": "string (optional)",
  "changedBy": "string"
}
```
**Note**: The `tenderId` is automatically set from the route parameter.

### Get Status History for Tender
- **Endpoint**: `GET /tenders/:tenderId/status-history`
- **Response**: Array of status history entries

---

## Authentication

### Login
- **Endpoint**: `POST /auth/login`
- **Body**:
```json
{
  "email": "string",
  "password": "string"
}
```
- **Response**:
```json
{
  "accessToken": "string",
  "user": {
    "id": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "role": "string"
  }
}
```
**Note**: Currently returns mock data. Implement actual authentication logic.

---

## Validation

All endpoints use class-validator for automatic validation:
- Required fields must be present
- Email fields must be valid email addresses
- Enum fields must match specified values
- Date strings must be in ISO 8601 format

Invalid requests will return a 400 Bad Request with validation error details.

---

## Data Storage

Currently, all data is stored in-memory using Maps. Data will be lost on server restart.

To persist data, replace the in-memory repository implementations with database-backed repositories (TypeORM, Prisma, etc.) without changing the service or controller code.
