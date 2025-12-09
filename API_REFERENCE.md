# API Reference

Complete documentation for all Property Management AI API endpoints.

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require a Bearer token:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Response Format

All responses are JSON:

```json
{
  "data": {},
  "error": null,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## Authentication Endpoints

### Register User
```
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "manager"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "manager"
  }
}
```

**Status Codes:**
- `201` - User created successfully
- `400` - User already exists
- `500` - Server error

---

### Login User
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "manager"
  }
}
```

**Status Codes:**
- `200` - Login successful
- `400` - Invalid credentials
- `500` - Server error

---

### Get Current User
```
GET /auth/me
```

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "manager",
  "company": "Acme Properties",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

## Property Endpoints

### Get All Properties
```
GET /properties
```

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Query Parameters:**
```
?page=1&limit=10&sort=name
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Downtown Apartments",
    "address": "123 Main St",
    "city": "Tampa",
    "state": "FL",
    "zipCode": "33602",
    "propertyType": "apartment",
    "units": 10,
    "owner": "507f1f77bcf86cd799439012",
    "tenants": ["507f1f77bcf86cd799439013"],
    "documents": [],
    "maintenanceRequests": [],
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

### Get Single Property
```
GET /properties/:id
```

**Parameters:**
- `id` (string) - Property ID

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Downtown Apartments",
  "address": "123 Main St",
  "city": "Tampa",
  "state": "FL",
  "zipCode": "33602",
  "propertyType": "apartment",
  "units": 10,
  "owner": "507f1f77bcf86cd799439012",
  "tenants": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "unit": "101"
    }
  ],
  "documents": [],
  "maintenanceRequests": []
}
```

---

### Create Property
```
POST /properties
```

**Request Body:**
```json
{
  "name": "Downtown Apartments",
  "address": "123 Main St",
  "city": "Tampa",
  "state": "FL",
  "zipCode": "33602",
  "propertyType": "apartment",
  "units": 10
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Downtown Apartments",
  "address": "123 Main St",
  "city": "Tampa",
  "state": "FL",
  "zipCode": "33602",
  "propertyType": "apartment",
  "units": 10,
  "owner": "507f1f77bcf86cd799439012",
  "tenants": [],
  "documents": [],
  "maintenanceRequests": [],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

**Status Codes:**
- `201` - Property created
- `400` - Invalid input
- `401` - Unauthorized
- `500` - Server error

---

### Update Property
```
PUT /properties/:id
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "units": 12
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Updated Name",
  "units": 12,
  "updatedAt": "2024-01-01T12:00:00Z"
}
```

---

### Delete Property
```
DELETE /properties/:id
```

**Response:**
```json
{
  "message": "Property deleted"
}
```

---

## Tenant Endpoints

### Get Property Tenants
```
GET /tenants/property/:propertyId
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "555-1234",
    "property": "507f1f77bcf86cd799439011",
    "unit": "101",
    "leaseStart": "2023-01-01T00:00:00Z",
    "leaseEnd": "2024-12-31T00:00:00Z",
    "status": "active",
    "documents": [],
    "maintenanceRequests": [],
    "createdAt": "2024-01-01T00:00:00Z"
  }
]
```

---

### Create Tenant
```
POST /tenants
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "555-1234",
  "property": "507f1f77bcf86cd799439011",
  "unit": "101",
  "leaseStart": "2024-01-01",
  "leaseEnd": "2025-12-31",
  "status": "active"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "555-1234",
  "property": "507f1f77bcf86cd799439011",
  "unit": "101",
  "leaseStart": "2024-01-01T00:00:00Z",
  "leaseEnd": "2025-12-31T00:00:00Z",
  "status": "active"
}
```

---

### Update Tenant
```
PUT /tenants/:id
```

**Request Body:**
```json
{
  "status": "inactive",
  "leaseEnd": "2024-06-30"
}
```

---

### Delete Tenant
```
DELETE /tenants/:id
```

---

## Document Endpoints

### Get Property Documents
```
GET /documents/property/:propertyId
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Lease Agreement 2024",
    "type": "lease",
    "content": "Document content here...",
    "fileUrl": "https://...",
    "property": "507f1f77bcf86cd799439011",
    "tenant": "507f1f77bcf86cd799439013",
    "vectorId": "vec_123",
    "embedding": [0.1, 0.2, 0.3, ...],
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

---

### Create Document
```
POST /documents
```

**Request Body:**
```json
{
  "title": "Lease Agreement 2024",
  "type": "lease",
  "content": "Full lease agreement text...",
  "property": "507f1f77bcf86cd799439011",
  "tenant": "507f1f77bcf86cd799439013"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "title": "Lease Agreement 2024",
  "type": "lease",
  "content": "Full lease agreement text...",
  "property": "507f1f77bcf86cd799439011",
  "tenant": "507f1f77bcf86cd799439013",
  "embedding": [0.1, 0.2, 0.3, ...],
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

## Chat (AI) Endpoints

### Send Message
```
POST /chat
```

**Request Body:**
```json
{
  "message": "What are the key terms in my lease?",
  "propertyId": "507f1f77bcf86cd799439011",
  "conversationId": "conv_123456"
}
```

**Response:**
```json
{
  "conversationId": "conv_123456",
  "message": "Based on your lease agreement, the key terms are: 1. Lease duration: 12 months... 2. Rent: $2,000/month... 3. Security deposit: $2,000...",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing propertyId
- `401` - Unauthorized
- `500` - AI error

---

### Get Conversation History
```
GET /chat/:conversationId
```

**Response:**
```json
{
  "conversationId": "conv_123456",
  "messages": [
    {
      "role": "user",
      "content": "What are the key terms in my lease?"
    },
    {
      "role": "assistant",
      "content": "Based on your lease agreement..."
    }
  ]
}
```

---

## Agent Endpoints

### Execute Agent Task
```
POST /agents/execute
```

**Request Body:**
```json
{
  "task": "Create a maintenance request for a broken AC unit in unit 101",
  "propertyId": "507f1f77bcf86cd799439011"
}
```

**Response:**
```json
{
  "task": "Create a maintenance request for a broken AC unit in unit 101",
  "result": "Maintenance request created: 507f1f77bcf86cd799439015",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

**Available Agent Tools:**
- `create_maintenance_request` - Create new maintenance request
- `get_property_info` - Get property details
- `get_maintenance_status` - Check maintenance requests
- `update_maintenance_status` - Update request status

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

Recommended rate limits:
- 100 requests per minute per IP
- 1000 requests per hour per user

---

## Pagination

For list endpoints, use:
```
?page=1&limit=10&sort=name&order=asc
```

**Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `sort` - Field to sort by
- `order` - asc or desc

---

## Examples

### cURL Example
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Create Property
curl -X POST http://localhost:5000/api/properties \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Downtown Apartments",
    "address": "123 Main St",
    "city": "Tampa",
    "state": "FL",
    "units": 10
  }'

# Chat with AI
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What maintenance requests do we have?",
    "propertyId": "507f1f77bcf86cd799439011"
  }'
```

### JavaScript/Fetch Example
```javascript
// Login
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});
const data = await response.json();
const token = data.token;

// Create Property
const propResponse = await fetch('http://localhost:5000/api/properties', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Downtown Apartments',
    address: '123 Main St',
    city: 'Tampa',
    state: 'FL',
    units: 10
  })
});
```

---

## Webhooks (Future)

Planned webhook events:
- `property.created`
- `tenant.created`
- `maintenance.created`
- `maintenance.completed`
- `document.uploaded`

---

For more information, see README.md or QUICKSTART.md
