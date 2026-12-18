# Running with Docker

Build and start the API and MongoDB together:

```bash
docker compose up --build
```

The API is available at http://localhost:5000/api/courses.

Load sample data into the running container:

```bash
docker compose exec server node seed.js
```

Build and run only the image (MongoDB must be reachable at `MONGO_URI`):

```bash
docker build -t course-api .
docker run -p 5000:5000 -e MONGO_URI=mongodb://host.docker.internal:27017/coursesdb course-api
```

Stop everything:

```bash
docker compose down
```
