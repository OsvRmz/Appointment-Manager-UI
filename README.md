# AppointmentManagerUI

Web application to manage and schedule service appointments in Angular. This application consumes the API available at: https://github.com/OsvRmz/Appointment-Manager-API.git

## Technology implemented

- Angular 17+ (standalone components)

- Bootstrap 5

- Angular HttpClient with interceptors
- Angular CLI

## FUNCTIONALITY

- User registration and login (Client only)

- JWT authentication (token stored in localStorage)

- Basic role and permission management

- View available time slots

- Appointment booking 

- Appointment cancellations
## Prerequisites

- Node.js and npm

- Angular CLI (npm install -g @angular/cli)

## HOW TO RUN

1. Install dependencies


```bash
npm install
```
3. Run the API 

This application consumes the API which i developped at: https://github.com/OsvRmz/Appointment-Manager-API.git, so you must execute this API and install SQL SERVER (follow instructions in readme), it already contains initial data on the database via SeedData

```bash
dotnet run
```



2. Configure the API URL

Edit src/environments/environment.ts (Adjust the port if needed):

```ts
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7036/api'   
};
```

3. Run the application
```bash
ng serve
```

Frontend will be available at http://localhost:4200