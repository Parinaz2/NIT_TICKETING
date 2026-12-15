# API Documentation

## 1. Introduction

This document describes the REST API of the NIT Ticketing System.

The API provides communication between the frontend and backend and supports student registration, user authentication, ticket management, expert management, department management, and category management.

## 2. General Information

- Backend Framework: Node.js and Express.js
- Database: PostgreSQL
- ORM: Prisma
- API Style: REST API
- Data Format: JSON
- Authentication: JWT (JSON Web Token)

### 2.1 Base URL

```text
http://localhost:3000/api
```

### 2.2 Authentication

Protected endpoints require a valid JWT token.

The token must be sent in the request header:

```text
Authorization: Bearer <token>
```

### 2.3 User Roles

The system supports three user roles:

- STUDENT
- EXPERT
- ADMIN

## 3. Authentication Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /auth/register | Register a new student | Public |
| POST | /auth/login | Authenticate a user | Public |

### 3.1 Student Registration

**Endpoint:** `POST /auth/register`

**Access:** Public

**Description:** Registers a new student account.

**Request Body:**

```json
{
  "fullName": "Student Name",
  "studentNumber": "40123456",
  "nationalCode": "1234567890",
  "password": "password123"
}
```

**Success Response (201 Created):**

```json
{
  "message": "Student registered successfully",
  "user": {
    "id": "user-uuid",
    "fullName": "Student Name",
    "studentNumber": "40123456",
    "role": "STUDENT"
  }
}
```

**Possible Status Codes:**

- `201 Created` – Account created successfully.
- `400 Bad Request` – Invalid or missing input.
- `409 Conflict` – Student number or national code already exists.

### 3.2 User Login

**Endpoint:** `POST /auth/login`

**Access:** Public

**Description:** Authenticates a student, expert, or administrator.

**Request Body:**

```json
{
  "identifier": "40123456",
  "password": "password123"
}
```

For students, the identifier is the student number. For experts and administrators, it is the username.

**Success Response (200 OK):**

```json
{
  "message": "Login successful",
  "token": "jwt-token",
  "user": {
    "id": "user-uuid",
    "fullName": "User Name",
    "role": "STUDENT"
  }
}
```

**Possible Status Codes:**

- `200 OK` – Login successful.
- `400 Bad Request` – Missing or invalid input.
- `401 Unauthorized` – Incorrect identifier or password.

## 4. Ticket Management Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /tickets | Create a ticket | STUDENT |
| GET | /tickets | Get accessible tickets | Authenticated users |
| GET | /tickets/:id | Get ticket details | Based on ownership and assignment |
| PATCH | /tickets/:id/status | Update ticket status | STUDENT / EXPERT / ADMIN |
| PATCH | /tickets/:id/assign | Assign a ticket | ADMIN |
| PATCH | /tickets/:id/clarification | Submit additional information | Ticket owner (STUDENT) |
| PATCH | /tickets/:id/reopen | Reopen a resolved ticket | Ticket owner (STUDENT) |

### 4.1 Create Ticket

**Endpoint:** `POST /tickets`

**Access:** STUDENT

**Description:** Creates a new ticket. The system generates a unique tracking code and associates the ticket with the authenticated student.

**Request Body:**

```json
{
  "title": "Internet Problem",
  "description": "The internet connection is not working.",
  "categoryId": "category-uuid"
}
```

**Success Response (201 Created):**

```json
{
  "message": "Ticket created successfully",
  "ticket": {
    "id": "ticket-uuid",
    "trackingCode": "TKT-10001",
    "title": "Internet Problem",
    "status": "SUBMITTED"
  }
}
```

**Possible Status Codes:**

- `201 Created` – Ticket created successfully.
- `400 Bad Request` – Invalid input.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not a student.
- `404 Not Found` – Category does not exist.

### 4.2 Get Tickets

**Endpoint:** `GET /tickets`

**Access:** STUDENT / EXPERT / ADMIN

**Description:** Returns tickets according to the authenticated user's role.

Access rules:

- STUDENT: Can view only their own tickets.
- EXPERT: Can view tickets assigned directly to them or assigned to their department.
- ADMIN: Can view all tickets.

**Success Response (200 OK):**

```json
[
  {
    "id": "ticket-uuid",
    "trackingCode": "TKT-10001",
    "title": "Internet Problem",
    "status": "IN_PROGRESS"
  }
]
```

**Possible Status Codes:**

- `200 OK` – Tickets retrieved successfully.
- `401 Unauthorized` – Authentication required.

### 4.3 Get Ticket Details

**Endpoint:** `GET /tickets/:id`

**Access:** Based on ownership and assignment permissions.

**Description:** Returns the details of a specific ticket.

Access rules:

- STUDENT: Can view only their own tickets.
- EXPERT: Can view tickets assigned directly to them or their department.
- ADMIN: Can view all tickets.

**Success Response (200 OK):**

```json
{
  "id": "ticket-uuid",
  "trackingCode": "TKT-10001",
  "title": "Internet Problem",
  "description": "The internet connection is not working.",
  "studentResponse": null,
  "expertRequest": null,
  "status": "SUBMITTED",
  "resolution": null,
  "categoryId": "category-uuid",
  "departmentId": "department-uuid",
  "assignedExpertId": "expert-uuid"
}
```

**Possible Status Codes:**

- `200 OK` – Ticket details retrieved successfully.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User does not have permission to access this ticket.
- `404 Not Found` – Ticket does not exist.

### 4.4 Update Ticket Status

**Endpoint:** `PATCH /tickets/:id/status`

**Access:** STUDENT, EXPERT, ADMIN

**Description:** Updates the status of a ticket. Experts can update tickets assigned to them or tickets belonging to their department when no specific expert is assigned. Admins can update any ticket.

**Request Body:**

```json
{
  "status": "WAITING_FOR_STUDENT",
  "expertRequest": "Please provide your student number and the exact date of the issue."
}
```

The `expertRequest` field is required when changing the status to `WAITING_FOR_STUDENT`.

When changing the status to `RESOLVED`, the `resolution` field is required.


**Access Rules:**

- STUDENT: Can only change the status of their own `RESOLVED` tickets to `CLOSED`.
- EXPERT: Can update tickets assigned directly to them, or tickets belonging to their department when no specific expert is assigned.
- ADMIN: Can update the status of any ticket.

**Allowed Status Transitions through this endpoint:**

Experts and admins can perform the following transitions:

- `SUBMITTED` → `IN_PROGRESS`
- `IN_PROGRESS` → `WAITING_FOR_STUDENT`
- `IN_PROGRESS` → `RESOLVED`

Students can perform the following transition:

- `RESOLVED` → `CLOSED`

The following transitions are handled by separate endpoints:

- `WAITING_FOR_STUDENT` → `IN_PROGRESS` through the clarification endpoint.
- `RESOLVED` → `IN_PROGRESS` through the reopen endpoint.


**Success Response (200):**

```json
{
  "message": "Ticket status updated successfully",
  "ticket": {
    "id": "ticket_id",
    "status": "WAITING_FOR_STUDENT",
    "expertRequest": "Please provide your student number and the exact date of the issue."
  }
}
```
**Possible Status Codes:**

- `200 OK` – Ticket status updated successfully.
- `400 Bad Request` – Invalid status or missing required information.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User does not have permission to update this ticket.
- `404 Not Found` – Ticket does not exist.
- `409 Conflict` – Invalid status transition. 

### 4.5 Assign Ticket

**Endpoint:** `PATCH /tickets/:id/assign`

**Access:** ADMIN

**Description:** Assigns a ticket to a university department and optionally to a specific expert.

**Request Body:**

```json
{
  "departmentId": "department-uuid",
  "assignedExpertId": "expert-uuid"
}
```

`assignedExpertId` is optional.

**Assignment Rules:**

- Every assigned ticket must belong to a university department.
- All experts belonging to that department can view the ticket.
- If a specific expert is assigned, that expert is responsible for handling the ticket.
- Other experts in the same department can still view the ticket.
- If no specific expert is assigned, the department's experts can view and handle the ticket.
- If an expert is selected, the backend must verify that the expert belongs to the selected department.

**Success Response (200 OK):**

```json
{
  "message": "Ticket assigned successfully",
  "ticket": {
    "id": "ticket-uuid",
    "departmentId": "department-uuid",
    "assignedExpertId": "expert-uuid"
  }
}
```

**Possible Status Codes:**

- `200 OK` – Ticket assigned successfully.
- `400 Bad Request` – Invalid assignment data.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not an administrator.
- `404 Not Found` – Ticket, department, or expert does not exist.

### 4.6 Submit Additional Information

**Endpoint:** `PATCH /tickets/:id/clarification`

**Access:** STUDENT (ticket owner only)

**Description:** Allows a student to provide additional information in response to an expert's request when a ticket is in `WAITING_FOR_STUDENT` status.

**Request Body:**

```json
{
  "studentResponse": "The problem still exists after checking the connection."
}
```

**Business Rules:**

- The ticket must belong to the authenticated student.
- The ticket status must be `WAITING_FOR_STUDENT`.
- The `studentResponse` field is required.
- After submission, `studentResponse` is saved, `expertRequest` is cleared, and the ticket status changes to `IN_PROGRESS`.

**Success Response (200 OK):**

```json
{
  "message": "Additional information submitted successfully",
  "ticket": {
    "id": "ticket-uuid",
    "studentResponse": "The problem still exists after checking the connection.",
    "expertRequest": null,
    "status": "IN_PROGRESS"
  }
}
```

**Possible Status Codes:**

- `200 OK` – Additional information submitted successfully.
- `400 Bad Request` – Invalid input or ticket is not waiting for student information.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not the ticket owner.
- `404 Not Found` – Ticket does not exist.

### 4.7 Reopen Ticket

**Endpoint:** `PATCH /tickets/:id/reopen`

**Access:** STUDENT (ticket owner only)

**Description:** Allows a student to reopen a resolved ticket when the issue has not actually been resolved.

**Access Rules:**
- Only the student who created the ticket can reopen it.
- Only tickets with `RESOLVED` status can be reopened.
- The student must provide an explanation in `studentResponse`.
- After reopening, the ticket status changes to `IN_PROGRESS`.
- The previous `resolution` is cleared because the issue is not considered resolved anymore.
- The previous `expertRequest` is cleared.
- If a specific expert was previously assigned, that expert remains responsible for handling the ticket.
- If no specific expert was assigned, experts belonging to the ticket's department can handle it.

**Request Body:**

```json
{
  "studentResponse": "The issue is still occurring."
}
```

**Success Response (200 OK):**

```json
{
  "message": "Ticket reopened successfully",
  "ticket": {
    "id": "ticket-uuid",
    "status": "IN_PROGRESS",
    "studentResponse": "The issue is still occurring.",
    "expertRequest": null,
    "resolution": null
  }
}
```

**Possible Status Codes:**
- `200 OK` – Ticket reopened successfully.
- `400 Bad Request` – Missing explanation or invalid request.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – Student is not the owner of the ticket.
- `404 Not Found` – Ticket does not exist.
- `409 Conflict` – Ticket is not in `RESOLVED` status.

## 5. User Management Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /users/experts | Create an expert account | ADMIN |
| GET | /users | Get users | ADMIN |

### 5.1 Create Expert Account

**Endpoint:** `POST /users/experts`

**Access:** ADMIN

**Description:** Creates an expert account and assigns the expert to a university department.

**Request Body:**

```json
{
  "fullName": "Expert Name",
  "username": "expert.username",
  "password": "password123",
  "departmentId": "department-uuid"
}
```

The backend automatically sets the role to EXPERT and securely hashes the password.

**Success Response (201 Created):**

```json
{
  "message": "Expert account created successfully",
  "expert": {
    "id": "expert-uuid",
    "fullName": "Expert Name",
    "username": "expert.username",
    "role": "EXPERT",
    "departmentId": "department-uuid"
  }
}
```

**Possible Status Codes:**

- `201 Created` – Expert account created successfully.
- `400 Bad Request` – Invalid or missing input.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not an administrator.
- `404 Not Found` – Department does not exist.
- `409 Conflict` – Username already exists.

### 5.2 Get Users

**Endpoint:** `GET /users`

**Access:** ADMIN

**Description:** Returns the list of system users for administrative purposes.

**Success Response (200 OK):**

```json
[
  {
    "id": "user-uuid",
    "fullName": "User Name",
    "role": "STUDENT"
  }
]
```

**Possible Status Codes:**

- `200 OK` – Users retrieved successfully.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not an administrator.

## 6. Department Management Endpoints

### 6.1 Create Department

**Endpoint:** `POST /departments`

**Access:** ADMIN

**Description:** Creates a university department.

**Request Body:**

```json
{
  "name": "Education"
}
```

**Success Response (201 Created):**

```json
{
  "message": "Department created successfully",
  "department": {
    "id": "department-uuid",
    "name": "Education"
  }
}
```

**Possible Status Codes:**

- `201 Created` – Department created successfully.
- `400 Bad Request` – Invalid input.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not an administrator.
- `409 Conflict` – Department name already exists.

### 6.2 Get Departments

**Endpoint:** `GET /departments`

**Access:** All authenticated users

**Description:** Retrieves the list of university departments.

**Success Response (200 OK):**

```json
[
  {
    "id": "department-uuid",
    "name": "Education"
  },
  {
    "id": "department-uuid-2",
    "name": "Information Technology"
  }
]
```

**Possible Status Codes:**

- `200 OK` – Departments retrieved successfully.
- `401 Unauthorized` – Authentication required.

## 7. Category Management Endpoints

### 7.1 Create Category

**Endpoint:** `POST /categories`

**Access:** ADMIN

**Description:** Creates a new ticket category.

**Request Body:**

```json
{
  "name": "University Portal"
}
```

**Success Response (201 Created):**

```json
{
  "message": "Category created successfully",
  "category": {
    "id": "category-uuid",
    "name": "University Portal"
  }
}
```

**Possible Status Codes:**

- `201 Created` – Category created successfully.
- `400 Bad Request` – Invalid input.
- `401 Unauthorized` – Authentication required.
- `403 Forbidden` – User is not an administrator.
- `409 Conflict` – Category name already exists.

### 7.2 Get Categories

**Endpoint:** `GET /categories`

**Access:** All authenticated users

**Description:** Retrieves the list of available ticket categories.

**Success Response (200 OK):**

```json
[
  {
    "id": "category-uuid",
    "name": "University Portal"
  },
  {
    "id": "category-uuid-2",
    "name": "Cafeteria"
  }
]
```

**Possible Status Codes:**

- `200 OK` – Categories retrieved successfully.
- `401 Unauthorized` – Authentication required.

## 8. Ticket Status Values

The system uses the following ticket statuses:

| Status | Description |
|---|---|
| SUBMITTED | Ticket has been created by a student. |
| IN_PROGRESS | Ticket is being reviewed or processed. |
| WAITING_FOR_STUDENT | Additional information is required from the student. |
| RESOLVED | The issue has been resolved by the responsible expert. |
| CLOSED | The ticket process has been completed and closed. |

## 9. Access Control

### STUDENT

- Register and login.
- Create tickets.
- View their own tickets.
- View details of their own tickets.
- Submit additional information when requested.
- Close their own resolved tickets by changing the status from `RESOLVED` to `CLOSED`.
- Reopen their own resolved tickets if the issue has not been resolved.

### EXPERT

- Login.
- View tickets assigned directly to them.
- View all tickets assigned to their department.
- Handle tickets assigned directly to them.
- Handle tickets assigned to their department when no specific expert is assigned.
- Update the status of tickets they are authorized to handle.
- Add resolution information.

### ADMIN

- Login.
- View all tickets.
- Manage expert accounts.
- Manage departments.
- Manage ticket categories.
- Assign tickets to departments and experts.
- View system users.
- Manage ticket statuses.

## 10. Error Handling

The API uses standard HTTP status codes to indicate the result of requests.

| Status Code | Meaning |
|---|---|
| 200 | OK – Request completed successfully. |
| 201 | Created – Resource created successfully. |
| 400 | Bad Request – Invalid request data. |
| 401 | Unauthorized – Authentication required or invalid. |
| 403 | Forbidden – User does not have permission. |
| 404 | Not Found – Requested resource does not exist. |
| 409 | Conflict – Resource already exists or conflicts with existing data. |
| 500 | Internal Server Error – Unexpected server error. |

## 11. Notes

- All request and response data are exchanged in JSON format.
- Protected endpoints require JWT authentication.
- Passwords are stored as secure hashes and are never returned in API responses.
- The backend is responsible for validating user roles and access permissions.
- Students can access only their own tickets.
- Experts can access tickets assigned to them or their department.
- Administrators have access to all tickets.
- Internal messaging and file uploads are not included in the initial version.
- API responses and implementation details must remain consistent with the database schema and backend business logic.