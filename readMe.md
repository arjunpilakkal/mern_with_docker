
```markdown
# 🚀 MERN Stack with Docker Compose

This project is a **MERN (MongoDB, Express, React, Node.js)** stack application running inside **Docker containers**.  
It uses **Docker Compose** to orchestrate multiple services together.

---

## 📂 Project Structure

```text
.
├── backend/                # Express + Node.js backend
│   ├── server.js           # Entry point for backend API
│   ├── package.json        # Backend dependencies and scripts
│   ├── Dockerfile          # Docker image for backend
│
├── frontend/               # React frontend
│   ├── src/                # React components and logic
│   ├── public/             # Static files (index.html lives here)
│   ├── package.json        # Frontend dependencies and scripts
│   ├── Dockerfile          # Docker image for frontend
│
├── docker-compose.yml      # Defines and runs all services together
└── README.md               # Project documentation (this file)

---
````
## 📦 Services

- **Frontend (React)** → [http://localhost:3000](http://localhost:3000)  
- **Backend (Express + Node.js)** → [http://localhost:3001](http://localhost:3001)  
- **MongoDB** → Internal service, accessible at `mongodb://mongo:27017/mern-db`  

---

## ⚙️ Prerequisites

- [Docker](https://docs.docker.com/get-docker/)  
- [Docker Compose](https://docs.docker.com/compose/install/)  
- Git (to clone this repo)

---

## 🚀 Run the Project

Clone the repo:
```bash
git clone <your-repo-url>
cd <your-repo-folder>
````

Build and start all services in **detached mode**:

```bash
docker-compose up --build -d
```

Check running containers:

```bash
docker ps
```

Stop containers:

```bash
docker-compose stop
```

Remove containers, networks, and volumes:

```bash
docker-compose down -v
```

---

## 🔗 Access the App

* Frontend (React): [http://localhost:3000](http://localhost:3000)
* Backend (Express): [http://localhost:3001](http://localhost:3001)

---

## 📜 Logs

* View logs for all services:

```bash
docker-compose logs -f
```

* View logs for a single service (e.g., backend):

```bash
docker-compose logs -f backend
```

---

## 💾 Data Persistence

MongoDB data is stored in a Docker **volume** (`mongo_data`).
This ensures data is not lost when containers are restarted.

---

## ✅ Workflow Recap

1. **React frontend** runs on port **3000**.
2. **Express backend** runs on port **3001** and connects to MongoDB.
3. **MongoDB** stores application data and is shared via Docker volume.

---

## 🔍 Usage Examples

### Test Backend API

* Open [http://localhost:3001](http://localhost:3001) → returns `"Hello from Express Backend!"`

### Create a User

```bash
curl -X POST http://localhost:3001/users \
     -H "Content-Type: application/json" \
     -d '{"name": "Alice"}'
```

### Get Users

```bash
curl http://localhost:3001/users
```

Response:

```json
[
  { "_id": "64a7...", "name": "Alice" }
]
```

---

## 👨‍💻 Development Notes

* Make sure ports **3000 (frontend)** and **3001 (backend)** are free on your machine.
* If you update code, re-run:

  ```bash
  docker-compose up --build -d
  ```
* To debug, check logs:

  ```bash
  docker-compose logs -f
  ```

---

```

