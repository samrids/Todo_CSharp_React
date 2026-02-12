# Todo API Documentation

## Overview

The Todo API is a RESTful web service designed for managing todo items efficiently. It provides endpoints for creating, reading, updating, and deleting todo items, as well as filtering todos by their completion status.

**Base URL:** `http://localhost:5000/api`  
**Version:** 1.0  
**Content-Type:** `application/json`

---

## Getting Started

### Prerequisites
- .NET 10.0 SDK or higher
- SQLite (database is automatically created on first run)

### Running the Backend

```bash
cd ToDo.BackEnd
dotnet restore
dotnet run
```

The API will be available at `http://localhost:5000`  
Swagger UI will be available at `http://localhost:5000/` (in development mode)

---

## API Endpoints

### 1. Get All Todo Items

**Endpoint:** `GET /api/todo`

**Description:** Retrieves all todo items in the system, regardless of completion status.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Complete project",
    "description": "Finish the todo application",
    "isCompleted": false,
    "createdAt": "2026-02-12T10:30:00Z",
    "completedAt": null,
    "updatedAt": "2026-02-12T10:30:00Z",
    "priority": "High"
  },
  {
    "id": 2,
    "title": "Buy groceries",
    "description": null,
    "isCompleted": true,
    "createdAt": "2026-02-10T08:00:00Z",
    "completedAt": "2026-02-11T15:30:00Z",
    "updatedAt": "2026-02-11T15:30:00Z",
    "priority": "Medium"
  }
]
```

**Status Codes:**
- `200 OK` - Successfully retrieved all todo items

---

### 2. Get Todo Item by ID

**Endpoint:** `GET /api/todo/{id}`

**Description:** Retrieves a specific todo item by its unique identifier.

**Parameters:**
- `id` (path, required): The unique identifier of the todo item (integer)

**Response (Success):**
```json
{
  "id": 1,
  "title": "Complete project",
  "description": "Finish the todo application",
  "isCompleted": false,
  "createdAt": "2026-02-12T10:30:00Z",
  "completedAt": null,
  "updatedAt": "2026-02-12T10:30:00Z",
  "priority": "High"
}
```

**Response (Not Found):**
```json
{
  "message": "Todo item with ID 999 not found."
}
```

**Status Codes:**
- `200 OK` - Successfully retrieved the todo item
- `404 Not Found` - Todo item with the specified ID does not exist

**Example:**
```bash
curl http://localhost:5000/api/todo/1
```

---

### 3. Get Completed Todo Items

**Endpoint:** `GET /api/todo/completed`

**Description:** Retrieves all todo items that have been marked as completed.

**Response:**
```json
[
  {
    "id": 2,
    "title": "Buy groceries",
    "description": null,
    "isCompleted": true,
    "createdAt": "2026-02-10T08:00:00Z",
    "completedAt": "2026-02-11T15:30:00Z",
    "updatedAt": "2026-02-11T15:30:00Z",
    "priority": "Medium"
  }
]
```

**Status Codes:**
- `200 OK` - Successfully retrieved completed todo items

---

### 4. Get Pending (Incomplete) Todo Items

**Endpoint:** `GET /api/todo/pending`

**Description:** Retrieves all todo items that are not yet completed.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Complete project",
    "description": "Finish the todo application",
    "isCompleted": false,
    "createdAt": "2026-02-12T10:30:00Z",
    "completedAt": null,
    "updatedAt": "2026-02-12T10:30:00Z",
    "priority": "High"
  }
]
```

**Status Codes:**
- `200 OK` - Successfully retrieved pending todo items

---

### 5. Create a New Todo Item

**Endpoint:** `POST /api/todo`

**Description:** Creates a new todo item with the provided details.

**Request Body:**
```json
{
  "title": "Learn C#",
  "description": "Complete the C# programming course",
  "priority": "High"
}
```

**Required Fields:**
- `title` (string, max 200 characters): The title of the todo item
- `priority` (string, optional): Priority level - "Low", "Medium", or "High" (default: "Medium")

**Optional Fields:**
- `description` (string, max 1000 characters): Detailed description of the todo item

**Response (Success - 201 Created):**
```json
{
  "id": 3,
  "title": "Learn C#",
  "description": "Complete the C# programming course",
  "isCompleted": false,
  "createdAt": "2026-02-12T11:45:00Z",
  "completedAt": null,
  "updatedAt": "2026-02-12T11:45:00Z",
  "priority": "High"
}
```

**Status Codes:**
- `201 Created` - Successfully created the todo item
- `400 Bad Request` - Invalid input or validation error

**Example:**
```bash
curl -X POST http://localhost:5000/api/todo \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn C#",
    "description": "Complete the C# programming course",
    "priority": "High"
  }'
```

---

### 6. Update a Todo Item

**Endpoint:** `PUT /api/todo/{id}`

**Description:** Updates an existing todo item with new values.

**Parameters:**
- `id` (path, required): The unique identifier of the todo item to update

**Request Body:**
```json
{
  "title": "Learn C# Advanced",
  "description": "Complete advanced C# programming course",
  "isCompleted": false,
  "priority": "Medium"
}
```

**Response (Success):**
```json
{
  "id": 3,
  "title": "Learn C# Advanced",
  "description": "Complete advanced C# programming course",
  "isCompleted": false,
  "createdAt": "2026-02-12T11:45:00Z",
  "completedAt": null,
  "updatedAt": "2026-02-12T12:00:00Z",
  "priority": "Medium"
}
```

**Status Codes:**
- `200 OK` - Successfully updated the todo item
- `400 Bad Request` - Invalid input or validation error
- `404 Not Found` - Todo item not found

**Example:**
```bash
curl -X PUT http://localhost:5000/api/todo/3 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn C# Advanced",
    "description": "Complete advanced C# programming course",
    "isCompleted": false,
    "priority": "Medium"
  }'
```

---

### 7. Delete a Todo Item

**Endpoint:** `DELETE /api/todo/{id}`

**Description:** Permanently removes a todo item from the system.

**Parameters:**
- `id` (path, required): The unique identifier of the todo item to delete

**Response (Success):**
```json
{
  "message": "Todo item with ID 3 deleted successfully."
}
```

**Response (Not Found):**
```json
{
  "message": "Todo item with ID 999 not found."
}
```

**Status Codes:**
- `200 OK` - Successfully deleted the todo item
- `404 Not Found` - Todo item not found

**Example:**
```bash
curl -X DELETE http://localhost:5000/api/todo/3
```

---

### 8. Toggle Todo Item Completion Status

**Endpoint:** `PATCH /api/todo/{id}/toggle`

**Description:** Toggles the completion status of a todo item. If not completed, it becomes completed, and vice versa.

**Parameters:**
- `id` (path, required): The unique identifier of the todo item

**Response (Success):**
```json
{
  "id": 1,
  "title": "Complete project",
  "description": "Finish the todo application",
  "isCompleted": true,
  "createdAt": "2026-02-12T10:30:00Z",
  "completedAt": "2026-02-12T12:15:00Z",
  "updatedAt": "2026-02-12T12:15:00Z",
  "priority": "High"
}
```

**Status Codes:**
- `200 OK` - Successfully toggled the todo item completion status
- `404 Not Found` - Todo item not found

**Example:**
```bash
curl -X PATCH http://localhost:5000/api/todo/1/toggle
```

---

## Data Models

### TodoItem

Represents a single todo item in the system.

| Field | Type | Required | Max Length | Description |
|-------|------|----------|-----------|-------------|
| `id` | Integer | Auto-generated | - | Unique identifier for the todo item |
| `title` | String | Yes | 200 | The title of the todo item |
| `description` | String | No | 1000 | Optional detailed description |
| `isCompleted` | Boolean | No | - | Completion status (default: false) |
| `priority` | String | No | 50 | Priority level: "Low", "Medium", "High" |
| `createdAt` | DateTime | Auto-generated | - | Creation timestamp (UTC) |
| `completedAt` | DateTime | Auto-generated | - | Completion timestamp (null if not completed) |
| `updatedAt` | DateTime | Auto-generated | - | Last updated timestamp (UTC) |

---

## Error Handling

The API returns error responses with appropriate HTTP status codes and error messages.

### Common Error Responses

**400 Bad Request**
```json
{
  "errors": {
    "Title": ["The Title field is required."],
    "Priority": ["The string has an invalid format."]
  }
}
```

**404 Not Found**
```json
{
  "message": "Todo item with ID 999 not found."
}
```

**500 Internal Server Error**
```json
{
  "message": "An unexpected error occurred. Please try again later."
}
```

---

## HTTP Status Codes

| Code | Description |
|------|-------------|
| `200` | OK - Request successful |
| `201` | Created - Resource successfully created |
| `400` | Bad Request - Invalid input or validation error |
| `404` | Not Found - Resource not found |
| `500` | Internal Server Error - Server-side error |

---

## Swagger UI

Once the backend is running in development mode, you can access the interactive Swagger/OpenAPI documentation at:

**URL:** `http://localhost:5000/`

The Swagger UI provides:
- Interactive API endpoints you can test
- Request/response examples
- Parameter descriptions
- Error code documentation
- Easy API exploration

---

## CORS (Cross-Origin Resource Sharing)

The backend is configured to accept requests from any origin (AllowAll policy).

**Configuration:**
- Allowed Origins: `*` (any origin)
- Allowed Methods: `*` (GET, POST, PUT, DELETE, PATCH, etc.)
- Allowed Headers: `*` (any header)

---

## Example Workflow

Here's a typical workflow to manage todo items:

### 1. Create a new todo item
```bash
POST /api/todo
{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "priority": "High"
}
```

### 2. Get all todo items
```bash
GET /api/todo
```

### 3. Mark a todo as completed
```bash
PATCH /api/todo/1/toggle
```

### 4. View only pending items
```bash
GET /api/todo/pending
```

### 5. Update the todo item
```bash
PUT /api/todo/1
{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation - Update pending",
  "isCompleted": true,
  "priority": "High"
}
```

### 6. Delete the todo item
```bash
DELETE /api/todo/1
```

---

## Database

The application uses **SQLite** as the database engine. The database file is automatically created on the first run.

- **Database File:** `ToDo.BackEnd/database/todo.db`
- **Auto-migrations:** Enabled - Database schema is automatically created and updated on startup

---

## Development

### Prerequisites
- .NET 10.0 SDK
- Visual Studio Code or Visual Studio 2022

### Setting Up the Development Environment

1. Navigate to the backend directory:
```bash
cd ToDo.BackEnd
```

2. Restore dependencies:
```bash
dotnet restore
```

3. Apply migrations:
```bash
dotnet ef database update
```

4. Run the application:
```bash
dotnet run
```

The API will be available at `http://localhost:5000`

---

## API Features

✅ **CRUD Operations** - Create, Read, Update, Delete todo items  
✅ **Filtering** - Get completed or pending items  
✅ **Status Toggle** - Quickly mark items complete/incomplete  
✅ **Timestamps** - Automatic creation, update, and completion tracking  
✅ **Priority Levels** - Organize todos by importance (Low, Medium, High)  
✅ **Validation** - Built-in data validation and error handling  
✅ **CORS Support** - Cross-origin requests enabled  
✅ **Swagger Documentation** - Interactive API documentation  

---

## Support

For issues, questions, or contributions, please refer to the project's GitHub repository or contact the development team.

**Version:** 1.0  
**Last Updated:** February 12, 2026
