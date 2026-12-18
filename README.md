# CSE343 – Lab 10: Docker & GitHub Actions (CI/CD)

**Student:** Mahmoud Mohamed Abdelsadek – 2400669

The Course Management API from Lab 9, packaged with **Docker** and tested automatically with **GitHub Actions**.

## Docker files
| File | Purpose |
|---|---|
| `Dockerfile` | Instructions to build the image: Node 20 Alpine base, `npm ci`, copy the code, run `node server.js` |
| `.dockerignore` | Files left out of the image (`node_modules`, `.env`, `.git`, …) |
| `compose.yaml` | Runs two containers: `server` (our image) and `mongo` (MongoDB 7) with a volume |
| `README.Docker.md` | How to build and run with Docker |

Dockerfile → `docker build` → **image** → `docker run` → **container**

```bash
docker build -t course-api .
docker compose up --build
```

## GitHub Actions workflow (`.github/workflows/ci.yml`)
Runs on every push and pull request to `main`:

1. **test** job: checks out the code, sets up Node 20, runs `npm ci`, starts a MongoDB service container, seeds data, starts the server and calls every endpoint.
2. **docker** job (runs after `test` passes): builds the Docker image, starts the app with Docker Compose, seeds and tests it inside the containers, then shuts everything down.

If any step fails, the run turns red and GitHub notifies the developer. That is the **Continuous Integration** part of CI/CD.

## Deployment
`DEPLOY_AWS.md` lists the steps to run this on an AWS EC2 instance.
