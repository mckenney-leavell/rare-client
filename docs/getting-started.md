# Getting Started with RARE

RARE is a content publishing platform with a React frontend (port 3000) and a Django REST API backend (port 8088), backed by PostgreSQL.

---

## Prerequisites

Install the following before you begin:

- **Python 3.x** — [python.org](https://www.python.org/downloads/)
- **Pipenv** — `pip install pipenv`
- **Node.js & npm** — [nodejs.org](https://nodejs.org/) (LTS recommended)
- **Docker Desktop** — [docker.com](https://www.docker.com/products/docker-desktop/) (used to run PostgreSQL)

---

## 1. Clone the Repositories

RARE is split across two repos. Create a parent directory and clone both into it:

```bash
mkdir rare-project
cd rare-project
git clone git@github.com:<your-username>/rare-client.git
git clone git@github.com:<your-username>/rare-api.git
```

Your directory structure should look like this:

```
rare-project/
├── rare-client/
└── rare-api/
```

---

## 2. Install Dependencies

### Frontend

```bash
cd rare-client
npm install
```

### Backend

```bash
cd rare-api
pipenv install
```

---

## 3. Start the Database

The project uses PostgreSQL 16 via Docker Compose. From the `rare-api` directory:

```bash
docker compose up -d
```

This starts a PostgreSQL container with:

| Setting  | Value          |
|----------|----------------|
| Database | `rare`         |
| User     | `rare_user`    |
| Password | `rare_password`|
| Port     | `5432`         |

To stop the database later: `docker compose down`

---

## 4. Apply Migrations

From the `rare-api` directory, activate the virtual environment and run Django migrations:

```bash
pipenv shell
python manage.py migrate
```

---

## 5. Seed the Database

Load the initial fixture data (users, posts, categories, tags, comments, reactions):

```bash
python manage.py loaddata rareapi/fixtures/initial_data.json
```

---

## 6. Start the Servers

Open two terminal tabs — one for each server.

### Backend (Django API)

From the `rare-api` directory (inside the `pipenv shell`):

```bash
python manage.py runserver 0.0.0.0:8088
```

The API will be available at `http://localhost:8088`.

### Frontend (React)

From the `rare-client` directory:

```bash
npm start
```

The app will open at `http://localhost:3000`.

---

## 7. Log In

Use any of the seeded accounts to log in. All accounts share the password:

**Password: `Starfish11#`**

| Username       | Role  | Email                     |
|----------------|-------|---------------------------|
| admin_sarah    | Admin | sarah.chen@rare.com       |
| admin_marcus   | Admin | marcus.j@rare.com         |
| dev_diana      | User  | diana.r@devblog.io        |
| wanderlust_joe | User  | joe.n@travelblog.com      |
| chef_maya      | User  | maya.p@foodieblog.net     |
| bookworm_alex  | User  | —                         |
| fit_jordan     | User  | —                         |
| gamer_priya    | User  | —                         |
| eco_oliver     | User  | —                         |
| music_luna     | User  | —                         |
| startup_raj    | User  | —                         |
| photo_emma     | User  | —                         |

Admin accounts have access to post approval and user management features.

---

## Further Reading

- [API Architecture](../../rare-api/docs/architecture.md)
- [Database Schema](../../rare-api/docs/schema.md)
- [Create Post Sequence](../../rare-api/docs/create-post-sequence.md)
