# Dhenuh Cow Ghee - Backend

This is the NestJS backend API for the Dhenuh Cow Ghee E-commerce platform. It provides the core business logic, database management, and integrations with third-party services.

## Architecture Stack
- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL (managed via Prisma ORM)
- **Caching**: Redis
- **Search**: Elasticsearch
- **Storage**: AWS S3
- **Payments**: Razorpay

## Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- Docker & Docker Compose (for running infrastructure services)

### 2. Environment Variables
Copy the example environment file and fill in your actual values:
```bash
cp .env.example .env
```
Make sure you replace the AWS S3, Razorpay, and Database URLs with your actual credentials.

### 3. Infrastructure Setup (Docker)
The backend requires PostgreSQL, Redis, and Elasticsearch to be running.
Start these services using Docker Compose:
```bash
# from the root of the project
docker-compose up -d
```

### 4. Installation & Database Setup
Install dependencies and generate the Prisma client:
```bash
npm install
npx prisma generate
npx prisma db push
```

### 5. Running the API
Start the NestJS development server:
```bash
npm run start:dev
```
The API will be available at `http://localhost:3001`.

## Features
- **JWT Authentication**: Full user signup and login flow
- **Product Management**: Redis caching and Elasticsearch integration for fast, typo-tolerant searches
- **Order Processing**: Razorpay SDK integration for secure order generation
- **AWS S3 Uploads**: Direct S3 file streaming via Multer
