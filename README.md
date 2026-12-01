# Consommi.tn

A full-stack web application that lets users check whether a product is boycotted and discover alternative products.

## Features

- Search a product and see whether it is on the boycott list
- Get alternative product recommendations
- REST API consumed by an Angular frontend

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java, Spring Boot |
| Database | PostgreSQL |
| Frontend | Angular 17+ |
| Styling | SCSS |
| API | REST |

## Project Structure

```
consummi-tn/
├── backend/     # Spring Boot REST API
└── frontend/    # Angular application
```

## Getting Started

### Prerequisites

- Java <version>
- Maven
- PostgreSQL
- Node.js and Angular CLI (for the frontend)

### Backend

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE <database_name>;
   ```
2. Configure the connection in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/<database_name>
   spring.datasource.username=<username>
   spring.datasource.password=<password>
   server.port=8000
   ```
3. Run the API:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   The API runs on `http://localhost:8000`.

### Frontend

```bash
cd frontend
npm install
ng serve
```
The app runs on `http://localhost:4200`.

## Design

The application was modeled with UML before development (class and use case diagrams), with a focus on keeping the implementation consistent with the design.

## Status

- [x] Backend (Spring Boot + PostgreSQL)
- [ ] Angular frontend (in progress)

## Author

**Ghofrane Jabou**: Information Systems Development student, ISET Charguia
[LinkedIn](https://www.linkedin.com/in/ghofrane-jabou) · [GitHub](https://github.com/ghofrane108)
