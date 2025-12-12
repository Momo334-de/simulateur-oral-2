# Education Backend - Complete Setup Guide

This guide provides step-by-step instructions for setting up the Education Backend with PostgreSQL, Prisma, and the complete database schema with seed data.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Backend Installation](#backend-installation)
4. [Running Migrations](#running-migrations)
5. [Seeding the Database](#seeding-the-database)
6. [Verification](#verification)
7. [Development](#development)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

Before starting, ensure you have:

- **Node.js** 18 or higher
- **npm** or **yarn**
- **PostgreSQL** 12+ (or Docker for containerized setup)
- **Docker** (optional, recommended for easy PostgreSQL setup)

### Check Your Versions

```bash
node --version    # Should be v18.0.0 or higher
npm --version     # Should be 8.0.0 or higher
docker --version  # Optional: for containerized PostgreSQL
```

## Database Setup

### Option 1: Using Docker (Recommended for Development)

This is the easiest way to get PostgreSQL running without installing it locally.

#### 1a. Using docker-compose (Simplest)

```bash
# From the project root
docker-compose up -d

# Verify PostgreSQL is running
docker-compose ps
```

#### 1b. Using Docker CLI

```bash
docker run -d \
  --name postgres-education \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=education_db \
  -p 5432:5432 \
  postgres:15-alpine

# Verify it's running
docker ps | grep postgres
```

#### 1c. Stop the Container (When Done)

```bash
docker-compose down
# OR
docker stop postgres-education
```

### Option 2: Using Local PostgreSQL

If you have PostgreSQL installed locally:

```bash
# Start PostgreSQL service
sudo systemctl start postgresql

# Create the database
createdb education_db

# Verify connection
psql -U postgres -d education_db -c "SELECT 1;"
```

### Option 3: Cloud PostgreSQL

You can also use a cloud PostgreSQL service:

- **AWS RDS**: https://aws.amazon.com/rds/postgresql/
- **Heroku**: https://www.heroku.com/postgres
- **Railway**: https://railway.app

Update your `.env` file with the cloud connection string.

## Backend Installation

### Step 1: Navigate to Backend Directory

```bash
cd apps/backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- `@prisma/client`: Prisma Client for database access
- `prisma`: Prisma CLI for migrations
- `express`: Web framework
- `cors`: CORS middleware
- `dotenv`: Environment variable management
- `tsx`: TypeScript execution

### Step 3: Verify Installation

```bash
npm list
npx prisma --version
```

## Running Migrations

Migrations create the database schema.

### Step 1: Ensure PostgreSQL is Running

```bash
# For Docker
docker ps | grep postgres

# For local PostgreSQL
sudo systemctl status postgresql
```

### Step 2: Set Database Connection

Verify `.env` file contains:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/education_db"
```

Adjust if using different credentials or cloud database.

### Step 3: Run Migrations

```bash
npx prisma migrate dev --name init
```

This command:
1. Creates the `migrations` directory
2. Generates SQL migration files
3. Applies migrations to the database
4. Generates Prisma Client

**Output should include:**

```
Prisma schema loaded from prisma/schema.prisma
Datasource "db": PostgreSQL database "education_db"
Applying migration `20251212222433_init`
Your database is now in sync with your schema.
✔ Generated Prisma Client
```

### Verify Schema was Created

```bash
# Using Prisma Studio (GUI)
npx prisma studio

# Or using psql (CLI)
psql -U postgres -d education_db -c "\dt"
```

## Seeding the Database

The seed script populates the database with:

- **10 Pedagogy Modules**
  - Foundations of Pedagogy
  - Educational Psychology
  - Curriculum Design and Development
  - Assessment and Evaluation
  - Learning Theories and Frameworks
  - Classroom Management
  - Inclusive Education
  - Educational Technology and Digital Learning
  - Professional Development and Reflective Practice
  - Student Wellbeing and Mental Health

- **20 Lessons** (2 per module)

- **150 MCQ Questions**
  - Distributed across all modules
  - Difficulty: Easy, Medium, Hard
  - 4 choices each
  - Answer keys and explanations

- **30 Short Answer Questions**
  - Model answers
  - Difficulty levels
  - Detailed explanations

- **30 Essay Prompts**
  - Comprehensive grading rubrics
  - Multiple grading criteria with point distributions
  - Pedagogically aligned

- **2 Comprehensive Mock Exams**
  - **Exam 1**: 40 MCQ + 15 Short + 5 Essays (120 min)
    - Covers: Pedagogy, Psychology, Curriculum Design
  - **Exam 2**: 40 MCQ + 15 Short + 5 Essays (120 min)
    - Covers: Assessment, Learning Theories, Management, Inclusion

- **Sample User Accounts**
  - Learner: `learner@example.com`
  - Admin: `admin@example.com`

### Running the Seed

```bash
npm run seed
```

**Expected output:**

```
Starting database seeding...
Cleaning existing data...
Creating 10 pedagogy modules...
✓ Created 10 modules
Creating lessons for each module...
✓ Created lessons for all modules
Creating 150 MCQ questions...
✓ Created 150 MCQ questions
Creating 30 short answer questions...
✓ Created 30 short answer questions
Creating 30 essay questions with rubrics...
✓ Created 30 essay questions with rubrics
Creating mock exams...
✓ Created 2 mock exams with mixed question types
Creating sample users...
✓ Created sample users
✅ Database seeding completed successfully!
```

### Seeding Time

The seeding process typically takes 5-15 seconds depending on your database performance.

## Verification

### Check Database Contents

#### Using Prisma Studio (Recommended)

```bash
npx prisma studio
```

Opens an interactive GUI at `http://localhost:5555` where you can:
- Browse all tables
- View records
- Edit data
- Execute queries

#### Using psql (Command Line)

```bash
# Connect to database
psql -U postgres -d education_db

# List tables
\dt

# Count records in each table
SELECT 'users' as table_name, COUNT(*) FROM users
UNION ALL
SELECT 'modules', COUNT(*) FROM modules
UNION ALL
SELECT 'questions', COUNT(*) FROM questions
UNION ALL
SELECT 'exams', COUNT(*) FROM exams;

# View modules
SELECT id, slug, title FROM modules;

# View exam details
SELECT id, title, duration, (SELECT COUNT(*) FROM exam_questions eq WHERE eq."examId" = e.id) as question_count
FROM exams e;
```

### Using Node Script

```bash
node --import tsx -e "
import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
(async () => {
  console.log('Modules:', await p.module.count());
  console.log('Questions:', await p.question.count());
  console.log('Exams:', await p.exam.count());
  await p.\$disconnect();
})();
"
```

## Development

### Starting the Server

```bash
npm run dev
```

Server runs on `http://localhost:3000`

### API Endpoints

```bash
# Health check
curl http://localhost:3000/health

# Get all modules
curl http://localhost:3000/api/modules

# Get specific module
curl http://localhost:3000/api/modules/{id}

# Get all exams
curl http://localhost:3000/api/exams

# Get specific exam with all questions
curl http://localhost:3000/api/exams/{id}

# Get questions
curl http://localhost:3000/api/questions?type=MCQ&difficulty=HARD

# Get user
curl http://localhost:3000/api/users/{id}
```

### Making Schema Changes

When you need to modify the database schema:

1. **Edit** `prisma/schema.prisma`

2. **Create migration**:
   ```bash
   npx prisma migrate dev --name describe_change
   ```

3. **Review** the generated migration SQL

4. **Prisma Client** is automatically regenerated

5. **Update seed** data if needed

### Resetting Database

To clear all data and reseed (development only):

```bash
# Reset database (deletes all data!)
npx prisma migrate reset

# Then seed again
npm run seed
```

## Troubleshooting

### "Can't reach database server"

**Problem**: Error when running migrations or seed

**Solutions**:
```bash
# Verify PostgreSQL is running
docker ps | grep postgres

# Check connection string in .env
cat .env

# Test connection
psql -U postgres -d education_db -c "SELECT 1;"

# Restart PostgreSQL
docker restart postgres-education
```

### "No database selected"

**Problem**: Database doesn't exist

**Solutions**:
```bash
# Using Docker (auto-created)
docker logs postgres-education

# Using local PostgreSQL
createdb education_db

# Verify database exists
psql -l | grep education_db
```

### "relation does not exist"

**Problem**: Tables weren't created

**Solutions**:
```bash
# Rerun migrations
npx prisma migrate deploy

# Or reset and recreate
npx prisma migrate reset
npx prisma migrate dev
```

### "Seed script errors"

**Problem**: Seed script fails

**Solutions**:
```bash
# Check error message carefully
npm run seed 2>&1 | tail -20

# Ensure Prisma Client is generated
npx prisma generate

# Try resetting first
npx prisma migrate reset
npm run seed
```

### "Connection timeout"

**Problem**: Database takes too long to start

**Solutions**:
```bash
# For Docker, wait for health check
docker-compose up -d
sleep 10  # Wait for PostgreSQL to be ready

# Check logs
docker logs postgres-education

# Try reconnecting
npx prisma db execute --stdin < /dev/null
```

### Port Already in Use

**Problem**: Port 5432 already in use

**Solutions**:
```bash
# Find what's using port 5432
lsof -i :5432

# Kill the process
kill -9 <PID>

# Or use different port in .env
# DATABASE_URL="postgresql://postgres:postgres@localhost:5433/education_db"
```

### Prisma Client Generation Fails

**Problem**: Error generating Prisma Client

**Solutions**:
```bash
# Clear cache
rm -rf node_modules/.prisma/client

# Reinstall
npm install

# Regenerate
npx prisma generate
```

## Performance Tips

1. **Use Prisma Studio** for interactive database exploration
2. **Index frequently queried fields** in your queries
3. **Use pagination** for large result sets
4. **Cache database results** when appropriate
5. **Monitor slow queries** in PostgreSQL logs

## Next Steps

1. **Start the server**:
   ```bash
   npm run dev
   ```

2. **Connect your frontend** to API endpoints

3. **Build API endpoints** as needed

4. **Implement authentication** for user login

5. **Add more seed data** as your project grows

## Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Express.js Documentation](https://expressjs.com/)
- [Docker Documentation](https://docs.docker.com/)

## Support

For issues or questions:

1. Check the [troubleshooting section](#troubleshooting)
2. Review Prisma error messages carefully
3. Check PostgreSQL logs: `docker logs postgres-education`
4. Consult the [Prisma Community](https://www.prisma.io/community)
