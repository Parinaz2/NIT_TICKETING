
# Database ERD – NIT Ticketing System

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ Ticket : registers
    User o|--o{ Ticket : handles
    Department o|--o{ Ticket : receives
    Category ||--o{ Ticket : classifies

    User {
        String id PK
        String fullName
        String studentNumber UK
        String nationalCode UK
        String username UK
        String passwordHash
        Role role
        DateTime createdAt
    }

    Department {
        String id PK
        String name UK
        DateTime createdAt
    }

    Category {
        String id PK
        String name UK
        DateTime createdAt
    }

    Ticket {
        String id PK
        String trackingCode UK
        String title
        String description
        TicketStatus status
        String resolution
        String studentId FK
        String categoryId FK
        String departmentId FK
        String assignedExpertId FK
        DateTime createdAt
        DateTime updatedAt
    }
```

## Relationships

- A student can create multiple tickets.
- An expert can handle multiple tickets.
- A department can receive multiple tickets.
- A category can be assigned to multiple tickets.

## Notes

- Each ticket belongs to one student.
- Each ticket has one category.
- Department and assigned expert are optional until assignment.
- Each ticket has a unique tracking code.
- User roles are STUDENT, EXPERT, and ADMIN.
- Ticket statuses are SUBMITTED, IN_PROGRESS, WAITING_FOR_STUDENT, RESOLVED, and CLOSED.
