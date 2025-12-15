# Job Distributor (WIP)

A backend **background job distribution system** built using **Node.js, Express, and MongoDB**.  
This project demonstrates **asynchronous task execution** using a producer–consumer architecture, where jobs are enqueued through an API and processed by a separate worker process.

> Status: Incomplete

---

## Overview

In real-world backend systems, certain operations (such as sending emails, generating reports, or performing heavy computations) should not block API responses.  
This project explores how such tasks can be executed asynchronously using a database-backed job queue.

---

## Tech Stack

- Node.js  
- Express.js  
- MongoDB  
- Mongoose  

---

## Architecture

```
Client (Postman)
      |
      v
API Server (Express)
      |
      v
MongoDB (Job Queue)
      |
      v
Worker Process (Node.js)
```

- The API server acts as a **job producer**.
- MongoDB acts as a **persistent job queue**.
- The worker process acts as a **job consumer**.
- Jobs are processed asynchronously without blocking client requests.

---

## Current Features

- REST API for creating background jobs
- MongoDB-backed job storage
- Separate worker process for job execution
- Basic job lifecycle tracking (`pending`, `processing`, `completed`)
- Non-blocking request handling

---

## API Endpoints

### Create Job
```
POST /jobs
```

**Request Body**
```json
{
  "type": "test",
  "payload": {
    "msg": "hello"
  }
}
```

**Response**
```json
{
  "message": "Job created",
  "jobId": "<job_id>"
}
```

---

### Get Job Status
```
GET /jobs/:id
```

Returns the current job data and status.

---

## Running the Project Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env` file in the root directory:
```env
MONGO_URI=mongodb://127.0.0.1:27017/jobqueue
PORT=5000
```

### 3. Start the API server
```bash
npm start
```

### 4. Start the worker (in a new terminal)
```bash
node worker.js
```

---

## Known Limitations

This project is intentionally incomplete and currently lacks:

- Job prioritization
- Retry limits and exponential backoff
- Dead-letter queue for failed jobs
- Authentication and authorization
- Concurrency-safe job locking
- Monitoring and metrics

---

## Planned Improvements

- Atomic job locking to avoid race conditions
- Configurable retry strategy with backoff
- Priority-based job scheduling
- Dead-letter queue implementation
- JWT-based authentication
- Logging and observability support

---

## Learning Objectives

- Understanding asynchronous backend systems
- Designing producer–consumer architectures
- Separating API and worker responsibilities
- Building scalable backend services

---

## Notes

This project focuses entirely on **backend system design** and intentionally avoids frontend implementation.  
It is designed to evolve over time as additional reliability and scalability features are introduced.

---

## License

MIT (subject to change)

