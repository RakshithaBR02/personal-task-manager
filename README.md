# Personal Task Manager

A full-stack MERN application designed to help users organize, manage, and track their daily tasks through a simple and interactive dashboard.

## 1. Project Overview

Managing daily activities can become difficult when tasks are not properly organized.

The Personal Task Manager provides a simple platform where users can add tasks, update task details, delete tasks, and track their completion status.

The application uses React.js for the frontend, Node.js and Express.js for backend API development, and MongoDB for storing task information.

## 2. Features

- Add new tasks with a title and description.
- View all added tasks.
- Edit existing tasks.
- Delete tasks with confirmation.
- Mark tasks as completed or pending.
- Filter tasks by All, Pending, and Completed.
- Automatic numbering of tasks.
- Dashboard displaying task statistics.
- Frontend validation for title and description.
- Backend validation and error handling.
- Loading feedback while adding tasks.
- Persistent storage using MongoDB Atlas.
- Responsive dashboard interface.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| Axios | API communication |
| Git | Version control |
| GitHub | Source code hosting |
| CodeZero AI IDE | AI-assisted development |

## 4. System Architecture

The application follows a three-layer architecture.

### Frontend
- Developed using React.js.
- Displays the task management dashboard.
- Handles user interactions.
- Uses Axios to communicate with backend APIs.

### Backend
- Developed using Node.js and Express.js.
- Handles HTTP requests.
- Performs input validation.
- Manages CRUD operations.
- Communicates with MongoDB using Mongoose.

### Database
- MongoDB Atlas stores task information.
- Mongoose defines the task schema and manages database operations.

### Application Workflow

1. The user performs an action through the React interface.
2. Axios sends an HTTP request to the Express backend.
3. The backend validates the incoming data.
4. Mongoose communicates with MongoDB.
5. The backend sends a response.
6. React updates the displayed task information.

## 5. Project Structure

```text
task-manager-mern/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/RakshithaBR02/personal-task-manager.git
cd personal-task-manager
```

### Step 2: Backend Setup

Open a terminal and execute:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the MongoDB connection string with your own MongoDB Atlas connection string.

Start the backend server:

```bash
npm run dev
```

The backend runs on port 5000.

The root API test endpoint is:

`http://localhost:5000/`

### Step 3: Frontend Setup

Open another terminal from the project root.

Execute:

```bash
cd frontend
npm install
npm run dev
```

Vite will provide a local development URL. Open that URL in your browser to access the application.

### Important

The frontend API configuration is located in:

`frontend/src/services/api.js`

The default backend URL is:

`http://localhost:5000/api`

If the backend runs on a different address or port, update this configuration.

## 7. API Endpoints

Base URL:

`http://localhost:5000/api/tasks`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all tasks |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update an existing task |
| DELETE | `/:id` | Delete a task |

### Task Data Model

| Field | Type | Description |
|---|---|---|
| title | String | Task title (required) |
| description | String | Task description |
| completed | Boolean | Task completion status |
| createdAt | Date | Task creation timestamp |
| updatedAt | Date | Last update timestamp |

## 8. Validation and Error Handling

The application implements validation at both frontend and backend levels.

### Frontend Validation

- Task title cannot be empty.
- Title cannot exceed 100 characters.
- Description cannot exceed 1,000 characters.
- Input values are trimmed before submission.
- Loading feedback is displayed during task creation.

### Backend Validation

- Validates title and description data types.
- Rejects empty task titles.
- Checks maximum character limits.
- Rejects unsupported request fields.
- Validates MongoDB ObjectIds.
- Returns appropriate HTTP status codes.

### Error Responses

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Task created successfully |
| 400 | Invalid request data |
| 404 | Task not found |
| 500 | Internal server error |

## 9. Testing

The following application workflows were manually tested:

- Creating a new task.
- Retrieving all tasks.
- Editing task details.
- Deleting tasks.
- Marking tasks as completed.
- Marking completed tasks as pending.
- Filtering tasks by status.
- Checking task persistence after refreshing the browser.
- Rejecting empty task titles.
- Testing invalid task IDs.
- Rejecting unsupported request fields.

### Build Verification

Frontend production build:

```bash
npm run build
```

Backend syntax verification:

```bash
node --check server.js
node --check routes/taskRoutes.js
node --check models/Task.js
```

The frontend production build completed successfully, and backend syntax checks passed.

## 10. AI-Assisted Development Using CodeZero

CodeZero AI IDE, developed by Frigga Labs, was used as an AI development assistant during the project.

The following development activities were performed:

### Activity 1: Backend Repository Analysis

- Used CodeZero to analyze the backend project structure.
- Reviewed Express routes, Mongoose models, and server configuration.
- Identified areas for improvement.

### Activity 2: Backend Code Review

- Asked CodeZero to review the task API routes.
- Received suggestions for input validation, ObjectId validation, and error handling.
- Reviewed the suggestions before implementation.

### Activity 3: Backend Improvements

- Used CodeZero to implement request validation.
- Added checks for invalid task IDs and unsupported fields.
- Improved error handling.
- Independently verified the changes through API testing.

### Activity 4: Frontend Code Review

- Asked CodeZero to review React hooks, Axios integration, CRUD operations, and filtering.
- Received suggestions for improving validation, loading feedback, and API configuration.
- Evaluated the suggestions and implemented selected improvements.
- Independently verified the frontend through manual testing and a successful production build.

### Independent Verification

CodeZero was used as an assistance tool. Its suggestions were reviewed, selected changes were implemented, and the resulting application was tested independently.

## 11. Limitations

- User authentication is not implemented.
- Tasks are not separated by individual user accounts.
- The application is currently configured for local development.
- Cloud deployment has not been implemented.

## 12. Future Enhancements

- User authentication and authorization.
- Task deadlines and reminders.
- Task priority levels.
- Search functionality.
- Task categories and labels.
- Cloud deployment.

## 13. Author

**Rakshitha B R**

Personal Task Manager – MERN Stack Project

GitHub Repository:

https://github.com/RakshithaBR02/personal-task-manager