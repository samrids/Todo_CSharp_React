# TODO List API Manual / คู่มือการใช้งาน API

## 📋 Overview / ภาพรวม

API นี้เป็นระบบจัดการรายการสิ่งที่ต้องทำ (Todo List) แบบ RESTful ที่สร้างด้วย .NET 10 และใช้ Repository Pattern

**Base URL**: `https://localhost:7xxx/api` (xxx คือพอร์ตที่ระบบกำหนดให้)

---

## 🔧 API Endpoints

### 1. Get All Todo Items / ดึงรายการ Todo ทั้งหมด

**Endpoint**: `GET /api/todo`

**Description**: ดึงรายการ Todo ทั้งหมดเรียงตามวันที่สร้างล่าสุด

**Response**:
```json
[
  {
    "id": 1,
    "title": "ซื้อของ",
    "description": "ซื้อนม ไข่ ขนมปัง",
    "isCompleted": false,
    "createdAt": "2026-02-11T02:30:00Z",
    "completedAt": null,
    "updatedAt": "2026-02-11T02:30:00Z",
    "priority": "High",
    "dueDate": "2026-02-12T00:00:00Z"
  },
  {
    "id": 2,
    "title": "ทำการบ้าน",
    "description": "ทำการบ้านคณิตศาสตร์",
    "isCompleted": true,
    "createdAt": "2026-02-10T08:00:00Z",
    "completedAt": "2026-02-11T01:00:00Z",
    "updatedAt": "2026-02-11T01:00:00Z",
    "priority": "Medium",
    "dueDate": null
  }
]
```

**Example cURL**:
```bash
curl -X GET "https://localhost:7xxx/api/todo"
```

---

### 2. Get Todo by ID / ดึงรายการ Todo ตาม ID

**Endpoint**: `GET /api/todo/{id}`

**Description**: ดึงรายการ Todo ที่ระบุด้วย ID

**Parameters**:
- `id` (path parameter) - ID ของ Todo ที่ต้องการดึง

**Response (Success - 200)**:
```json
{
  "id": 1,
  "title": "ซื้อของ",
  "description": "ซื้อนม ไข่ ขนมปัง",
  "isCompleted": false,
  "createdAt": "2026-02-11T02:30:00Z",
  "completedAt": null,
  "updatedAt": "2026-02-11T02:30:00Z",
  "priority": "High",
  "dueDate": "2026-02-12T00:00:00Z"
}
```

**Response (Not Found - 404)**:
```json
{
  "message": "Todo item with ID 999 not found."
}
```

**Example cURL**:
```bash
curl -X GET "https://localhost:7xxx/api/todo/1"
```

---

### 3. Get Completed Todos / ดึงรายการ Todo ที่เสร็จแล้ว

**Endpoint**: `GET /api/todo/completed`

**Description**: ดึงเฉพาะรายการ Todo ที่ทำเสร็จแล้ว (isCompleted = true)

**Response**:
```json
[
  {
    "id": 2,
    "title": "ทำการบ้าน",
    "description": "ทำการบ้านคณิตศาสตร์",
    "isCompleted": true,
    "createdAt": "2026-02-10T08:00:00Z",
    "completedAt": "2026-02-11T01:00:00Z",
    "updatedAt": "2026-02-11T01:00:00Z",
    "priority": "Medium",
    "dueDate": null
  }
]
```

**Example cURL**:
```bash
curl -X GET "https://localhost:7xxx/api/todo/completed"
```

---

### 4. Get Pending Todos / ดึงรายการ Todo ที่ยังไม่เสร็จ

**Endpoint**: `GET /api/todo/pending`

**Description**: ดึงเฉพาะรายการ Todo ที่ยังไม่ได้ทำ (isCompleted = false)

**Response**:
```json
[
  {
    "id": 1,
    "title": "ซื้อของ",
    "description": "ซื้อนม ไข่ ขนมปัง",
    "isCompleted": false,
    "createdAt": "2026-02-11T02:30:00Z",
    "completedAt": null,
    "updatedAt": "2026-02-11T02:30:00Z",
    "priority": "High",
    "dueDate": "2026-02-12T00:00:00Z"
  }
]
```

**Example cURL**:
```bash
curl -X GET "https://localhost:7xxx/api/todo/pending"
```

---

### 5. Create Todo / สร้างรายการ Todo ใหม่

**Endpoint**: `POST /api/todo`

**Description**: สร้างรายการ Todo ใหม่

**Request Body**:
```json
{
  "title": "ซื้อของ",
  "description": "ซื้อนม ไข่ ขนมปัง",
  "isCompleted": false,
  "priority": "High",
  "dueDate": "2026-02-12T00:00:00Z"
}
```

**Required Fields**:
- `title` (string, max 200 characters) - **Required**

**Optional Fields**:
- `description` (string, max 1000 characters)
- `isCompleted` (boolean, default: false)
- `priority` (string, default: "Medium") - ค่าที่แนะนำ: "Low", "Medium", "High"
- `dueDate` (datetime, nullable)

**Response (Success - 201)**:
```json
{
  "id": 3,
  "title": "ซื้อของ",
  "description": "ซื้อนม ไข่ ขนมปัง",
  "isCompleted": false,
  "createdAt": "2026-02-11T02:37:00Z",
  "completedAt": null,
  "updatedAt": "2026-02-11T02:37:00Z",
  "priority": "High",
  "dueDate": "2026-02-12T00:00:00Z"
}
```

**Example cURL**:
```bash
curl -X POST "https://localhost:7xxx/api/todo" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "ซื้อของ",
    "description": "ซื้อนม ไข่ ขนมปัง",
    "priority": "High",
    "dueDate": "2026-02-12T00:00:00Z"
  }'
```

---

### 6. Update Todo / แก้ไขรายการ Todo

**Endpoint**: `PUT /api/todo/{id}`

**Description**: แก้ไขรายการ Todo ที่มีอยู่

**Parameters**:
- `id` (path parameter) - ID ของ Todo ที่ต้องการแก้ไข

**Request Body**:
```json
{
  "title": "ซื้อของที่ซุปเปอร์มาเก็ต",
  "description": "ซื้อนม ไข่ ขนมปัง น้ำผลไม้",
  "isCompleted": true,
  "priority": "Medium",
  "dueDate": "2026-02-12T00:00:00Z"
}
```

**Response (Success - 200)**:
```json
{
  "id": 1,
  "title": "ซื้อของที่ซุปเปอร์มาเก็ต",
  "description": "ซื้อนม ไข่ ขนมปัง น้ำผลไม้",
  "isCompleted": true,
  "createdAt": "2026-02-11T02:30:00Z",
  "completedAt": "2026-02-11T03:00:00Z",
  "updatedAt": "2026-02-11T03:00:00Z",
  "priority": "Medium",
  "dueDate": "2026-02-12T00:00:00Z"
}
```

**Response (Not Found - 404)**:
```json
{
  "message": "Todo item with ID 999 not found."
}
```

**Example cURL**:
```bash
curl -X PUT "https://localhost:7xxx/api/todo/1" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "ซื้อของที่ซุปเปอร์มาเก็ต",
    "description": "ซื้อนม ไข่ ขนมปัง น้ำผลไม้",
    "isCompleted": true,
    "priority": "Medium"
  }'
```

---

### 7. Delete Todo / ลบรายการ Todo

**Endpoint**: `DELETE /api/todo/{id}`

**Description**: ลบรายการ Todo

**Parameters**:
- `id` (path parameter) - ID ของ Todo ที่ต้องการลบ

**Response (Success - 200)**:
```json
{
  "message": "Todo item with ID 1 deleted successfully."
}
```

**Response (Not Found - 404)**:
```json
{
  "message": "Todo item with ID 999 not found."
}
```

**Example cURL**:
```bash
curl -X DELETE "https://localhost:7xxx/api/todo/1"
```

---

### 8. Toggle Todo Completion / สลับสถานะการทำงาน

**Endpoint**: `PATCH /api/todo/{id}/toggle`

**Description**: สลับสถานะ isCompleted (ถ้าเป็น false จะกลายเป็น true และในทางกลับกัน)

**Parameters**:
- `id` (path parameter) - ID ของ Todo ที่ต้องการสลับสถานะ

**Response (Success - 200)**:
```json
{
  "id": 1,
  "title": "ซื้อของ",
  "description": "ซื้อนม ไข่ ขนมปัง",
  "isCompleted": true,
  "createdAt": "2026-02-11T02:30:00Z",
  "completedAt": "2026-02-11T03:15:00Z",
  "updatedAt": "2026-02-11T03:15:00Z",
  "priority": "High",
  "dueDate": "2026-02-12T00:00:00Z"
}
```

**Example cURL**:
```bash
curl -X PATCH "https://localhost:7xxx/api/todo/1/toggle"
```

---

## 📊 Data Model

### TodoItem Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | int | Auto | รหัสอ้างอิง (Auto-generated) |
| `title` | string | ✅ | หัวข้อ (สูงสุด 200 ตัวอักษร) |
| `description` | string | ❌ | รายละเอียด (สูงสุด 1000 ตัวอักษร) |
| `isCompleted` | boolean | ❌ | สถานะการทำงาน (default: false) |
| `createdAt` | datetime | Auto | วันที่สร้าง (Auto-generated) |
| `completedAt` | datetime | Auto | วันที่ทำเสร็จ (Auto-set เมื่อ isCompleted = true) |
| `updatedAt` | datetime | Auto | วันที่แก้ไขล่าสุด (Auto-updated) |
| `priority` | string | ❌ | ระดับความสำคัญ (default: "Medium") |
| `dueDate` | datetime | ❌ | วันครบกำหนด |

---

## 🚀 Getting Started / วิธีเริ่มต้นใช้งาน

### 1. สร้าง Migration และ Database

```bash
# เข้าไปที่ folder ToDo.BackEnd
cd "c:\Users\atchari.wa\Desktop\todo project\ToDo.BackEnd"

# สร้าง Migration
dotnet ef migrations add AddTodoItemTable

# อัพเดท Database
dotnet ef database update
```

### 2. รันโปรเจกต์

```bash
dotnet run
```

หรือ

```bash
dotnet watch run
```

### 3. ทดสอบ API

เปิดเบราว์เซอร์ไปที่:
- `https://localhost:7xxx/api/todo` (xxx คือพอร์ตที่ระบบกำหนดให้)
- หรือใช้ Postman / Insomnia / Thunder Client

---

## ✅ HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 OK | สำเร็จ - ดึงข้อมูล, อัพเดท, ลบสำเร็จ |
| 201 Created | สำเร็จ - สร้างรายการใหม่สำเร็จ |
| 400 Bad Request | ข้อมูลที่ส่งมาไม่ถูกต้อง |
| 404 Not Found | ไม่พบรายการที่ต้องการ |
| 500 Internal Server Error | เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ |

---

## 📝 ตัวอย่างการใช้งาน

### สร้างรายการใหม่ 3 รายการ

```bash
# Todo 1
curl -X POST "https://localhost:7xxx/api/todo" \
  -H "Content-Type: application/json" \
  -d '{"title": "เรียน .NET", "priority": "High"}'

# Todo 2
curl -X POST "https://localhost:7xxx/api/todo" \
  -H "Content-Type: application/json" \
  -d '{"title": "ออกกำลังกาย", "priority": "Medium", "dueDate": "2026-02-15T00:00:00Z"}'

# Todo 3
curl -X POST "https://localhost:7xxx/api/todo" \
  -H "Content-Type: application/json" \
  -d '{"title": "อ่านหนังสือ", "description": "อ่านหนังสือเกี่ยวกับ Design Patterns", "priority": "Low"}'
```

### ดึงรายการทั้งหมด

```bash
curl -X GET "https://localhost:7xxx/api/todo"
```

### ทำเครื่องหมายว่าทำเสร็จแล้ว (Toggle)

```bash
curl -X PATCH "https://localhost:7xxx/api/todo/1/toggle"
```

### ดูรายการที่เสร็จแล้ว

```bash
curl -X GET "https://localhost:7xxx/api/todo/completed"
```

---

## 🔍 Notes / หมายเหตุ

1. **Repository Pattern**: โปรเจกต์นี้ใช้ Repository Pattern เพื่อแยก Business Logic ออกจาก Controller
2. **No Authentication**: API นี้ไม่มีระบบ Authentication เพื่อความง่ายในการทดสอบ
3. **CORS Enabled**: API รองรับการเรียกใช้จาก Frontend ที่ต่างโดเมน
4. **Auto Timestamps**: ระบบจะกำหนด CreatedAt, UpdatedAt, และ CompletedAt ให้อัตโนมัติ
5. **PostgreSQL**: โปรเจกต์นี้ใช้ PostgreSQL เป็น Database (ตรวจสอบ Connection String ใน appsettings.json)

---

## 📦 Project Structure / โครงสร้างโปรเจกต์

```
ToDo.BackEnd/
├── Controllers/
│   └── TodoController.cs          # REST API Endpoints
├── Models/
│   └── TodoItem.cs                # Entity Model
├── Repositories/
│   ├── ITodoRepository.cs         # Repository Interface
│   └── TodoRepository.cs          # Repository Implementation
├── Data/
│   └── DataContext.cs             # EF Core DbContext
└── Program.cs                     # App Configuration
```

---

## 🎯 Features / ฟีเจอร์

- ✅ CRUD Operations (Create, Read, Update, Delete)
- ✅ Filter by Completion Status (Completed/Pending)
- ✅ Toggle Completion Status
- ✅ Priority Levels (Low, Medium, High)
- ✅ Due Dates
- ✅ Auto Timestamps
- ✅ Repository Pattern
- ✅ CORS Support

---

**Happy Coding! 🚀**
