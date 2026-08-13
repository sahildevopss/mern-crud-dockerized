# Dockerized MERN CRUD Application

A MERN Stack CRUD application containerized and deployed using Docker, Docker Compose, Nginx, MongoDB, and Docker Hub.

![MERN User Management Application](FE-README.png)

## Project Overview

The application provides basic user management functionality:

- Create users
- View users
- Edit users
- Delete users

The original MERN CRUD application was based on the open-source project by MiladJoodi.

This repository focuses on the Dockerization and deployment work added to the application.

## Architecture

```text
                         Internet
                            |
                            v
                      EC2 :8080
                            |
                            v
                    +---------------+
                    |     Nginx     |
                    |   Frontend    |
                    +-------+-------+
                            |
                    Docker Network
                            |
                            v
                    +---------------+
                    |    Backend    |
                    |    :5080      |
                    +-------+-------+
                            |
                            v
                    +---------------+
                    |    MongoDB    |
                    |    :27017     |
                    +-------+-------+
                            |
                            v
                    mongodb_data
```

## Technologies

| Technology | Purpose |
|---|---|
| React | Frontend |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express | REST API |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| Nginx | Web server / reverse proxy |
| Docker | Containerization |
| Docker Compose | Container orchestration |
| Docker Hub | Image registry |
| AWS EC2 | Deployment |

## Project Structure

```text
mern-crud-dockerized/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── Dockerfile
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── screenshots/
│   ├── 01-frontend-app.png
│   ├── 02-frontend-dockerfile.png
│   ├── 03-backend-dockerfile.png
│   ├── 04-docker-compose.png
│   ├── 05-docker-compose-ps.png
│   └── 06-dockerhub-images.png
│
├── .env.example
├── .gitignore
├── docker-compose.yml
├── LICENSE
└── README.md
```

## Dockerization

### Frontend

The React frontend uses a multi-stage Docker build.

The first stage uses Node.js to install dependencies and build the React application.

The second stage uses Nginx Alpine to serve the production build.

This keeps the final frontend image smaller because the Node.js build environment is not included in the production image.

### Backend

The backend uses a multi-stage Docker build using Node.js Alpine images.

The production container:

- Runs the Express application
- Uses a non-root user
- Exposes the internal backend port `5080`

### MongoDB

MongoDB runs using the official MongoDB Docker image.

A named Docker volume is used to persist database data.

## Docker Compose

Docker Compose manages the complete application stack:

- Frontend
- Backend
- MongoDB

All services communicate through a custom Docker network.

## Network Communication

The backend connects to MongoDB using the Docker Compose service name:

```text
mongodb:27017
```

Nginx communicates with the backend using:

```text
backend:5080
```

The frontend uses relative API paths such as:

```javascript
axios.get("/users")
```

instead of connecting directly to `localhost:5080`.

This allows the same application to work without hard-coding an EC2 IP address into the frontend.

## MongoDB Persistence

MongoDB uses a named Docker volume:

```yaml
volumes:
  - mongodb_data:/data/db
```

This allows database data to persist when the MongoDB container is recreated.

## Port Configuration

| Service | Container Port | Host Port | Exposure |
|---|---:|---:|---|
| Frontend / Nginx | 80 | 8080 | Public |
| Backend | 5080 | Not published | Internal |
| MongoDB | 27017 | Not published | Internal |

The application is accessed through:

```text
http://<EC2-PUBLIC-IP>:8080
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
MONGO_URI=mongodb://mongodb:27017/mern_curd
```

The `.env` file is intentionally excluded from Git.

## Docker Commands

### Build Images

```bash
docker compose build --no-cache frontend backend
```

### Start Application

```bash
docker compose up -d
```

### Check Containers

```bash
docker compose ps
```

### View Logs

```bash
docker compose logs
```

### Pull Images from Docker Hub

```bash
docker compose pull frontend backend
```

### Start Without Rebuilding

```bash
docker compose up -d --no-build
```

### Stop Application

```bash
docker compose down
```

## Docker Hub Images

### Backend

```text
sahilsanadi/mern-backend:latest
```

### Frontend

```text
sahilsanadi/mern-frontend:latest
```

## Deployment Workflow

```text
Source Code
    |
    v
Dockerfile
    |
    v
Docker Image
    |
    v
Docker Hub
    |
    v
docker compose pull
    |
    v
Docker Containers
    |
    v
Running Application
```

The application was verified by pulling the published frontend and backend images from Docker Hub and starting the stack without rebuilding:

```bash
docker compose pull frontend backend
docker compose up -d --no-build
```

## Verification

The following functionality was tested:

- Frontend availability
- Backend connectivity
- MongoDB connectivity
- Creating users
- Viewing users
- Editing users
- Deleting users
- Docker network communication
- MongoDB persistent storage
- Docker Hub image deployment

## Screenshots

### Frontend Application

![Frontend Application](screenshots/01-frontend-app.png)

### Frontend Dockerfile

![Frontend Dockerfile](screenshots/02-frontend-dockerfile.png)

### Backend Dockerfile

![Backend Dockerfile](screenshots/03-backend-dockerfile.png)

### Docker Compose

![Docker Compose](screenshots/04-docker-compose.png)

### Running Containers

![Docker Compose PS](screenshots/05-docker-compose-ps.png)

### Docker Hub Images

![Docker Hub Images](screenshots/06-dockerhub-images.png)

## Source Attribution

The initial MERN CRUD application was based on the open-source project:

MiladJoodi/MERN_Stack_CRUD

The original project provided the base CRUD application.

This repository focuses on adapting the application for containerized deployment using Docker, Docker Compose, Nginx, MongoDB, Docker Hub, and EC2.

## License

The original application is distributed under the MIT License.

See `LICENSE` for details.
