# Finance Dashboard Backend

A scalable, modular backend system for a finance dashboard where multiple users with different roles can manage and access financial records. Built with strict access control, clean architecture, and proper validation.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ORM)
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Joi
- **Configuration:** dotenv

## Setup Steps
1. Clone the repository and navigate into the `finance-backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Update `.env` with your actual MongoDB URI and a random string for `JWT_SECRET`.
5. Start the server (Dev Mode):
   ```bash
   npm run dev
   ```

## Environment Variables
- `PORT`: Port the server runs on (Default 5000)
- `NODE_ENV`: Current environment ('development' | 'production')
- `MONGO_URI`: Your MongoDB connection string.
- `JWT_SECRET`: Secret key used to sign JSON Web Tokens.

## Role Permissions
- **VIEWER**: Can read records but cannot create, update, or delete. Cannot view dashboard.
- **ANALYST**: Can read records and view dashboard data.
- **ADMIN**: Can manage users, create, read, update, and soft-delete records. Can view dashboard data.

## API Endpoints Summary

### Authentication APIs
- `POST /api/auth/register`: Create a new user account.
- `POST /api/auth/login`: Authenticate and receive a JWT.

### User Management APIs (Admin Only)
- `GET /api/users`: Get list of all users.
- `PATCH /api/users/:id/role`: Update a user's role.
- `PATCH /api/users/:id/status`: Activate/Deactivate a user.

### Financial Records APIs
- `POST /api/records` *(Admin Only)*: Create a new financial record.
- `GET /api/records` *(Viewer, Analyst, Admin)*: Get records with optional filtering (`type`, `category`, `startDate`, `endDate`).
- `PUT /api/records/:id` *(Admin Only)*: Update an existing record.
- `DELETE /api/records/:id` *(Admin Only)*: Soft-delete a record.

### Dashboard APIs (Analyst, Admin)
- `GET /api/dashboard/summary`: Retrieves aggregated statistical summaries (total income, expenses, recent transactions, monthly trends).

## Example Requests & Responses

### 1. Register User (POST `/api/auth/register`)
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "strongPassword123",
  "role": "VIEWER"
}
```
**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "VIEWER",
    "token": "eyJhb..."
  }
}
```

### 2. Create Record (POST `/api/records`)
*Headers: `Authorization: Bearer <Admin_JWT>`*
**Request Body:**
```json
{
  "amount": 5000,
  "type": "INCOME",
  "category": "Salary",
  "date": "2026-04-05T00:00:00Z",
  "note": "April Salary"
}
```

### 3. Get Dashboard Summary (GET `/api/dashboard/summary`)
*Headers: `Authorization: Bearer <Admin_or_Analyst_JWT>`*
**Response:**
```json
{
  "success": true,
  "message": "Dashboard summary retrieved successfully",
  "data": {
    "totalIncome": 50000,
    "totalExpense": 20000,
    "netBalance": 30000,
    "categoryBreakdown": {
      "food": 5000,
      "Salary": 10000
    },
    "recentTransactions": [...],
    "monthlyTrend": [...]
  }
}
```

## Assumptions Made
- Users are created as `VIEWER` by default unless specified differently during registration (which can be protected later). Ideally, only admins should elevate someone to `ADMIN` or `ANALYST`.
- Soft deleted records (`isDeleted: true`) are filtered out globally from all aggregation and fetch queries.
- Dashboard views are restricted to `ANALYST` and `ADMIN` based on the provided table. Viewers can fetch raw records but don't see the summarized dashboard endpoints.
- Date filters are in ISO format (e.g. `2026-04-01T00:00:00Z`).
