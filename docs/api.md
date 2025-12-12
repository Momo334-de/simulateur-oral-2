# Learning API Documentation

## Base URL
```
http://localhost:3000/api
```

## Response Format
All responses follow this format:
```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

## Authentication
Most endpoints require authentication via JWT Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

---

## Authentication Endpoints

### Register
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "LEARNER" // optional, defaults to LEARNER, can be ADMIN
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "LEARNER",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "accessToken": "jwt-access-token",
    "refreshToken": "jwt-refresh-token"
  }
}
```

### Login
**POST** `/auth/login`

Authenticate and receive tokens.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": { /* user object */ },
    "accessToken": "jwt-access-token",
    "refreshToken": "jwt-refresh-token"
  }
}
```

### Refresh Token
**POST** `/auth/refresh`

Get a new access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "jwt-refresh-token"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "accessToken": "new-jwt-access-token"
  }
}
```

### Logout
**POST** `/auth/logout`

Invalidate refresh token.

**Request Body:**
```json
{
  "refreshToken": "jwt-refresh-token"
}
```

**Response:** `200 OK`

---

## User Endpoints

### Get Profile
**GET** `/users/profile`

Get current user's profile.

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "LEARNER",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Update Profile
**PUT** `/users/profile`

Update current user's profile.

**Auth:** Required

**Request Body:**
```json
{
  "name": "New Name",
  "email": "newemail@example.com"
}
```

**Response:** `200 OK`

### Get Progress Stats
**GET** `/users/progress`

Get user's progress statistics.

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalModules": 10,
    "completedModules": 3,
    "totalLessons": 50,
    "completedLessons": 15,
    "completionPercentage": 30.0,
    "totalTimeSpent": 450,
    "averageScore": 85.5,
    "totalAttempts": 12,
    "passedAttempts": 10,
    "accuracy": 85.5
  }
}
```

### Get Notifications
**GET** `/users/notifications`

Get user's notifications feed.

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "title": "Exam Passed!",
      "message": "You scored 90/100 on Test Exam",
      "type": "success",
      "isRead": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Mark Notification as Read
**PATCH** `/users/notifications/:id/read`

Mark a notification as read.

**Auth:** Required

**Response:** `200 OK`

---

## Module Endpoints

### List Modules
**GET** `/modules?page=1&limit=10&sortBy=order&sortOrder=asc`

List all modules (published only for learners, all for admins).

**Auth:** Required

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10, max: 100)
- `sortBy` (optional)
- `sortOrder` (optional: asc/desc)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Introduction to Biology",
      "description": "Basic concepts of biology",
      "level": "1AC",
      "domain": "Biologie",
      "order": 1,
      "isPublished": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

### Get Module by ID
**GET** `/modules/:id`

Get a specific module with its lessons.

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Introduction to Biology",
    "description": "Basic concepts of biology",
    "level": "1AC",
    "domain": "Biologie",
    "order": 1,
    "isPublished": true,
    "lessons": [
      {
        "id": "uuid",
        "moduleId": "uuid",
        "title": "Cell Structure",
        "content": "Lesson content...",
        "order": 1,
        "durationMinutes": 30,
        "objectives": ["Understand cell structure"],
        "isPublished": true,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Create Module (Admin Only)
**POST** `/modules`

Create a new module.

**Auth:** Required (ADMIN)

**Request Body:**
```json
{
  "title": "New Module",
  "description": "Module description",
  "level": "1AC",
  "domain": "Biologie",
  "order": 5,
  "isPublished": false
}
```

**Response:** `201 Created`

### Update Module (Admin Only)
**PUT** `/modules/:id`

Update an existing module.

**Auth:** Required (ADMIN)

**Request Body:** (all fields optional)
```json
{
  "title": "Updated Title",
  "isPublished": true
}
```

**Response:** `200 OK`

### Delete Module (Admin Only)
**DELETE** `/modules/:id`

Delete a module (fails if it has lessons).

**Auth:** Required (ADMIN)

**Response:** `200 OK`

---

## Lesson Endpoints

### Get Lesson by ID
**GET** `/lessons/:id`

Get a specific lesson.

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "moduleId": "uuid",
    "title": "Cell Structure",
    "content": "Detailed lesson content...",
    "order": 1,
    "durationMinutes": 30,
    "objectives": ["Understand cell structure", "Identify organelles"],
    "isPublished": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Create Lesson (Admin Only)
**POST** `/lessons`

Create a new lesson.

**Auth:** Required (ADMIN)

**Request Body:**
```json
{
  "moduleId": "uuid",
  "title": "Lesson Title",
  "content": "Lesson content...",
  "order": 1,
  "durationMinutes": 45,
  "objectives": ["Objective 1", "Objective 2"],
  "isPublished": false
}
```

**Response:** `201 Created`

### Update Lesson (Admin Only)
**PUT** `/lessons/:id`

Update an existing lesson.

**Auth:** Required (ADMIN)

**Request Body:** (all fields optional)
```json
{
  "title": "Updated Title",
  "isPublished": true
}
```

**Response:** `200 OK`

### Delete Lesson (Admin Only)
**DELETE** `/lessons/:id`

Delete a lesson (fails if it has questions).

**Auth:** Required (ADMIN)

**Response:** `200 OK`

### Record Progress
**POST** `/lessons/:lessonId/progress`

Record user's progress on a lesson.

**Auth:** Required

**Request Body:**
```json
{
  "timeSpentMinutes": 15,
  "completed": true
}
```

**Response:** `200 OK`

---

## Question Endpoints (Admin Only)

### List All Questions
**GET** `/questions?page=1&limit=10`

List all questions in the bank.

**Auth:** Required (ADMIN)

**Response:** `200 OK` (paginated)

### Get Questions by Lesson
**GET** `/questions/lesson/:lessonId`

Get all questions for a specific lesson.

**Auth:** Required (ADMIN)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "lessonId": "uuid",
      "type": "MCQ",
      "text": "What is the powerhouse of the cell?",
      "options": ["Nucleus", "Mitochondria", "Ribosome", "Golgi"],
      "correctAnswer": 1,
      "points": 10,
      "explanation": "Mitochondria produce ATP...",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Question by ID
**GET** `/questions/:id`

Get a specific question.

**Auth:** Required (ADMIN)

**Response:** `200 OK`

### Create Question
**POST** `/questions`

Create a new question.

**Auth:** Required (ADMIN)

**Request Body (MCQ):**
```json
{
  "lessonId": "uuid",
  "type": "MCQ",
  "text": "Question text?",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": 1,
  "points": 10,
  "explanation": "Explanation text"
}
```

**Request Body (Short Answer):**
```json
{
  "lessonId": "uuid",
  "type": "SHORT_ANSWER",
  "text": "Explain photosynthesis.",
  "correctAnswer": "Process by which plants convert light into energy",
  "keywords": ["plants", "light", "energy", "chlorophyll"],
  "points": 15,
  "explanation": "Photosynthesis is..."
}
```

**Response:** `201 Created`

### Update Question
**PUT** `/questions/:id`

Update an existing question.

**Auth:** Required (ADMIN)

**Request Body:** (all fields optional)

**Response:** `200 OK`

### Delete Question
**DELETE** `/questions/:id`

Delete a question.

**Auth:** Required (ADMIN)

**Response:** `200 OK`

---

## Exam Endpoints

### List Exams
**GET** `/exams?page=1&limit=10`

List all exams (published only for learners).

**Auth:** Required

**Response:** `200 OK` (paginated)
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Biology Midterm",
      "description": "Covers chapters 1-5",
      "moduleId": "uuid",
      "lessonIds": ["uuid1", "uuid2"],
      "duration": 60,
      "passingScore": 70,
      "isPublished": true,
      "isMock": false,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": { /* ... */ }
}
```

### Get Exam by ID
**GET** `/exams/:id`

Get a specific exam.

**Auth:** Required

**Response:** `200 OK`

### Create Exam (Admin Only)
**POST** `/exams`

Create a new exam.

**Auth:** Required (ADMIN)

**Request Body:**
```json
{
  "title": "Final Exam",
  "description": "Comprehensive final exam",
  "moduleId": "uuid",
  "lessonIds": ["uuid1", "uuid2", "uuid3"],
  "duration": 120,
  "passingScore": 75,
  "isPublished": false,
  "isMock": false
}
```

**Response:** `201 Created`

### Update Exam (Admin Only)
**PUT** `/exams/:id`

Update an existing exam.

**Auth:** Required (ADMIN)

**Request Body:** (all fields optional)

**Response:** `200 OK`

### Delete Exam (Admin Only)
**DELETE** `/exams/:id`

Delete an exam (fails if it has attempts).

**Auth:** Required (ADMIN)

**Response:** `200 OK`

---

## Exam Attempt Endpoints

### Start Exam Attempt
**POST** `/exams/attempts/start`

Start a new exam attempt or resume existing in-progress attempt.

**Auth:** Required

**Request Body:**
```json
{
  "examId": "uuid"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "userId": "uuid",
    "examId": "uuid",
    "status": "IN_PROGRESS",
    "startedAt": "2024-01-01T00:00:00.000Z",
    "maxScore": 100,
    "answers": [],
    "exam": { /* exam object */ },
    "questions": [
      {
        "id": "uuid",
        "lessonId": "uuid",
        "type": "MCQ",
        "text": "Question text?",
        "options": ["Option 1", "Option 2"],
        "points": 10
        // correctAnswer and keywords are hidden during attempt
      }
    ]
  }
}
```

### Save Answer
**POST** `/exams/attempts/save-answer`

Save or update an answer during an attempt (autosave).

**Auth:** Required

**Request Body:**
```json
{
  "attemptId": "uuid",
  "questionId": "uuid",
  "answer": 1  // or "text answer" for short answer
}
```

**Response:** `200 OK`

### Submit Attempt
**POST** `/exams/attempts/submit`

Submit an attempt for grading.

**Auth:** Required

**Request Body:**
```json
{
  "attemptId": "uuid"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "userId": "uuid",
    "examId": "uuid",
    "status": "GRADED",
    "startedAt": "2024-01-01T00:00:00.000Z",
    "submittedAt": "2024-01-01T01:00:00.000Z",
    "score": 85,
    "maxScore": 100,
    "passed": true,
    "percentage": 85,
    "answers": [
      {
        "questionId": "uuid",
        "answer": 1,
        "isCorrect": true,
        "pointsEarned": 10,
        "feedback": "Correct!"
      }
    ],
    "questions": [ /* full questions with correct answers */ ],
    "evaluationData": {
      "gradedAt": "2024-01-01T01:00:00.000Z",
      "autoGraded": true
    }
  }
}
```

### Get My Attempts
**GET** `/exams/attempts/my-attempts?page=1&limit=10`

Get current user's exam attempts.

**Auth:** Required

**Response:** `200 OK` (paginated)

### Get Attempt by ID
**GET** `/exams/attempts/:id`

Get a specific attempt (own attempts or any for admin).

**Auth:** Required

**Response:** `200 OK`

---

## Grading System

### MCQ Auto-Grading
- Deterministic: answer index must exactly match `correctAnswer`
- Correct: full points
- Incorrect: 0 points

### Short Answer Auto-Grading
- **Exact match**: Full points if answer matches `correctAnswer` (case-insensitive)
- **Keyword-based**: Partial credit based on matched keywords
  - 3/4 keywords matched: 75% of points
  - 2/4 keywords matched: 50% of points
  - 1/4 keywords matched: 25% of points
  - Must match ≥60% keywords to be considered "correct"

---

## Role-Based Access Control

### LEARNER Role
- Can view published modules, lessons, and exams
- Can take exams and view own attempts
- Can track own progress
- Cannot access admin endpoints

### ADMIN Role
- Full CRUD access to modules, lessons, questions, and exams
- Can view all user attempts
- Can view all questions with answers
- Can manage question bank

### Protected Admin Endpoints
- `POST/PUT/DELETE /modules`
- `POST/PUT/DELETE /lessons`
- All `/questions` endpoints
- `POST/PUT/DELETE /exams`

**Authorization Error:** Returns `403 Forbidden` with message "Insufficient permissions"

---

## Error Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## Pagination

Endpoints that support pagination accept these query parameters:
- `page` (integer, default: 1)
- `limit` (integer, default: 10, max: 100)
- `sortBy` (string, optional)
- `sortOrder` ("asc" | "desc", default: "asc")

Paginated responses include:
```json
{
  "data": [ /* items */ ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 95,
    "totalPages": 10
  }
}
```

---

## Testing

Run integration tests:
```bash
npm test
```

Tests cover:
- ✅ Auth flows (register, login, refresh, logout)
- ✅ Exam submission happy path
- ✅ MCQ auto-grading (deterministic)
- ✅ Short answer keyword-based grading
- ✅ Role-guarded admin routes
- ✅ Validation errors
- ✅ Unauthorized access attempts
