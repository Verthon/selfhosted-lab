# selfhosted-lab

Testing server load reduction with nginx cache + Framework SSR.

## Docker Setup

### Containers

This project uses 4 Docker containers:

1. **cms-mock** - Mock CMS API (Hono) serving JSON:API content
   - Port: `8080` (host) → `3000` (container)

2. **web-client** - SSR web application (React Router)
   - Port: `3001` (host) → `3001` (container)

3. **nginx** - Reverse proxy with HTTP caching
   - Port: `80` (host) → `80` (container)

4. **k6** - Load and stress testing tool for nginx performance testing
   - Used for measuring cache efficiency and server load

### Running with Docker

#### Step 1: Copy environment variables

```bash
cp .env.example .env.local
cp .env.example .env
```

#### Step 2: Build and start all containers

```bash
docker-compose up --build
```

#### Step 3: Verify services are running

```bash
# Check all containers are up
docker-compose ps

# Test CMS API directly
curl http://localhost:8080/api/homepage

# Test web client directly
curl http://localhost:3001

# Test nginx (with caching)
curl -I http://localhost
```

#### Step 4: Test cache behavior

```bash
# First request (cache MISS)
curl -I http://localhost
# Look for: X-Cache-Status: MISS

# Second request (cache HIT)
curl -I http://localhost
# Look for: X-Cache-Status: HIT
```

#### Stop containers

```bash
docker-compose down
```

#### Stop and remove volumes

```bash
docker-compose down -v
```

#### Run stress tests

- make sure the containers are running
- run the stress tests

```shell
docker compose run --rm load-tests run /scripts/main.js
```
