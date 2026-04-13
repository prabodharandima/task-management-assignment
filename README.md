# Task Management Application

A simple task management application built with ASP.NET Core Web API and Angular.

## Features

- Basic authentication with username and password
- Task CRUD operations
- Mark task as completed
- Sorting and filtering
- Side-by-side task list and add/edit form
- Validation and error handling

## Tech Stack

### Backend
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server / LocalDB
- Basic Authentication

### Frontend
- Angular
- TypeScript
- Reactive Forms
- HTTP Interceptor

## Project Structure

- `TaskManagement.Api` - backend Web API
- `task-management-ui` - Angular frontend
- `database/TaskManagementDb.sql` - database creation script

## Default Login

- Username: `admin`
- Password: `1234`

## How to Run

### Backend
1. Open `TaskManagement.Api` in Visual Studio
2. Update connection string in `appsettings.json` if needed
3. Run database script or execute migrations
4. Run the API

### Frontend
1. Open terminal inside `task-management-ui`
2. Run `npm install`
3. Run `ng serve`
4. Open `http://localhost:4200`

## API Base URL

Update Angular service URLs if backend runs on a different port.

## Notes

- This project uses simple Basic Authentication as required by the assignment.
- JWT authentication was intentionally not used.