# Event Registration Application

A simple full-stack Event Registration Application built using:

- ASP.NET Core Web API (.NET 10)
- Angular (Standalone)
- In-memory storage (List<T>)

---

## Features

### Backend (ASP.NET Core Web API)

- Create new event
- View all events
- Register participants
- Seat availability validation
- Proper HTTP methods (GET, POST)
- In-memory data storage (No database)

### Frontend (Angular)

- Display list of events
- Show available seats
- Register participants
- Real-time seat updates
- Error handling

---

## Project Structure

Event-Registration-App  
├── Backend  
│   └── EventRegistrationAPI  
└── Frontend  
    └── event-registration-frontend  

---

## How to Run

### Backend

1. Open EventRegistrationAPI in Visual Studio
2. Run the project
3. Swagger will open at:
   https://localhost:xxxx/swagger

### Frontend

1. Open terminal inside event-registration-frontend
2. Run:
   ng serve
3. Open:
   http://localhost:4200

---

## Notes

- Uses in-memory storage.
- Data resets when backend restarts.
- CORS enabled for Angular integration.

---

## Author

Sanya Shukla
