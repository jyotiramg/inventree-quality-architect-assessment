# Docker Setup and Sandbox Guide

This guide walks you through setting up a local sandboxed instance of **InvenTree** for testing purposes.

---

## 🛠 Prerequisites

Ensure you have the following installed on your machine:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows/macOS/Linux)
- [Git](https://git-scm.com/)

---

## 🚀 Running the Stack

1. **Navigate to the docker directory**:
   ```bash
   cd docker
   ```

2. **Start the containers**:
   ```bash
   docker-compose up -d
   ```
   This will spin up:
   - `inventree-db` (PostgreSQL)
   - `inventree-redis` (Cache & Task Broker)
   - `inventree-server` (Web server listening on port 8000)
   - `inventree-worker` (Background tasks execution worker)

3. **Verify the container status**:
   ```bash
   docker-compose ps
   ```
   Ensure all containers show `Up` or `healthy`.

---

## ⚙️ Initial Setup & Seeding

After the containers start for the first time, you must run migrations and create a superuser to access the UI and API.

1. **Perform database migrations**:
   InvenTree handles this automatically on startup, but you can manually trigger it to ensure the schema is updated:
   ```bash
   docker-compose exec inventree-server inventree-manage migrate
   ```

2. **Create a Superuser (Admin account)**:
   Run the following command to create an administrator account. You will be prompted to enter a username, email, and password:
   ```bash
   docker-compose exec inventree-server inventree-manage createsuperuser
   ```
   *Suggested credentials for test automation execution:*
   - **Username**: `admin`
   - **Password**: `inventree` (or `admin12345`)

3. **Check the Web Interface**:
   Open your browser and navigate to `http://localhost:8000`. Log in with your newly created admin credentials.

---

## 🛑 Stopping the Environment

To stop and remove containers while preserving data (stored in volumes):
```bash
docker-compose down
```

To wipe the database and start with a completely fresh state:
```bash
docker-compose down -v
```
