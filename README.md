# Today — To-Do List App

A clean, minimal to-do list application with a macOS-inspired UI. Add, edit, and manage your daily tasks with persistent storage powered by PostgreSQL.

---

## Features

- Add new tasks
- Edit existing tasks inline
- Mark tasks as complete — auto-deletes on completion
- Persistent storage with PostgreSQL — tasks saved across sessions
- macOS-inspired UI with dark grid background

---

## Tech Stack

| Layer    | Technology            |
|----------|-----------------------|
| Backend  | Node.js, Express.js   |
| Database | PostgreSQL            |
| Frontend | HTML, CSS, JavaScript |

---

## Database Schema

### todos

| Column | Type                   | Description |
|--------|------------------------|-------------|
| id     | integer (PK)           | Primary key |
| title  | character varying(100) | Task text   |

---

## Getting Started

### Prerequisites

- Node.js installed
- PostgreSQL installed and running

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/yourusername/to-do-list.git
cd to-do-list
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up the database**

Open PostgreSQL and run:

```sql
CREATE DATABASE permalist;

\c permalist

CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title CHARACTER VARYING(100)
);
```

**4. Set up environment variables**

Create a `.env` file in the root of the project:

```
DB_USER=your_postgres_username
DB_HOST= localhost
DB=permalist
DB_PASS=your_password
DB_PORT=5432
```

> Make sure `.env` is listed in your `.gitignore` so your credentials are never pushed to GitHub.

**5. Start the server**

```bash
node index.js
```

**6. Open in browser**

```
http://localhost:3000
```

---

## Screenshots

<img width="1568" height="752" alt="image" src="https://github.com/user-attachments/assets/271d8951-2470-4c59-9f56-73b8e2c8f6b2" />


---

## How It Works

1. Type a task in the input field and click Add
2. Task is saved to PostgreSQL and appears in the list
3. Click the pencil icon to edit a task
4. Check the checkbox to mark complete — task is automatically deleted

---

## Future Improvements

- [ ] Due dates and reminders
- [ ] Task categories or tags
- [ ] User accounts for multiple lists
- [ ] Drag to reorder tasks

---

## Author

**Md. Inzemam Khan**
B.Tech ECE, NIT Durgapur
kinzemam12@gmail.com
