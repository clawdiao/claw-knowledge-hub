# Docker & Kubernetes: Containerização e Orquestração

## Docker: O que são containers?

Empacotamento de aplicação e dependencies em imagem leve, rodando isolado.

### Docker vs VM
| | Docker Container | Virtual Machine |
|---|-------------------|-----------------|
| OS | shared host kernel | own guest OS |
| Size | MBs | GBs |
| Boot | seconds | minutes |
| Density | high (run many) | low |

---

## Docker Basics

### Dockerfile
Define how to build image.

```
FROM node:18-alpine           # Base image
WORKDIR /app                  # Working dir
COPY package*.json ./         # Copy deps
RUN npm install               # Install deps
COPY . .                      # Copy source
EXPOSE 3000                   # Port documentation
CMD ["node", "server.js"]    # Run command
```

### Common Commands

```bash
# Build
docker build -t myapp:latest .

# Run
docker run -p 3000:3000 -d myapp:latest
# -p host:container, -d detach

# List
docker ps -a

# Stop/Remove
docker stop <id>
docker rm <id>

# Images
docker images
docker rmi myapp:latest

# Logs
docker logs -f <container>

# Exec into container
docker exec -it <container> sh

# Cleanup
docker system prune -a
```

---

## Docker Compose

Define multi-container apps in YAML.

**docker-compose.yml example:**
```
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://user:pass@db:5432/app
    depends_on:
      - db
  db:
    image: postgres:15
    environment:
      - POSTGRES_PASSWORD=pass
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

```bash
docker-compose up -d
docker-compose down
```

---

## Docker Concepts

### Images vs Containers
- **Image:** read-only template (layers)
- **Container:** runtime instance of image (writable layer on top)

### Layers & Cache
Each Dockerfile instruction creates a layer.
Docker caches layers; re-use if unchanged.
Order instructions from least to most frequently changing:
```
FROM (fixed)
COPY package.json before COPY .  (deps change less than code)
RUN npm install before code changes
COPY source code last
```

### Volumes & Bind Mounts
- **Volumes:** managed by Docker, persist data outside container
  ```
  docker volume create mydata
  docker run -v mydata:/data ...
  ```
- **Bind mounts:** host directory mounted into container (dev)
  ```
  docker run -v $(pwd):/app ...
  ```

---

## Best Practices

- Use **specific tags** for base images, not `:latest` (immutable)
  ```
  node:18-alpine@sha256:...
  ```
- Multi-stage builds to reduce final image size
  ```
  FROM node:18 AS builder
  WORKDIR /build
  COPY . .
  RUN npm run build

  FROM nginx:alpine
  COPY --from=builder /build/dist /usr/share/nginx/html
  ```
- Non-root user in container
  ```
  RUN addgroup -g 1001 -S nodejs
  RUN adduser -S nodejs -u 1001
  USER nodejs
  ```
- `.dockerignore` excludes unnecessary files (node_modules, .git, logs)

---

## Docker Registry

Store/share images.

- **Docker Hub** (public/private)
- **GitHub Container Registry** (ghcr.io)
- **AWS ECR**
- **Google Container Registry**
- **Azure Container Registry**

```
docker tag myapp:latest username/myapp:tag
docker push username/myapp:tag
docker pull username/myapp:tag
```

---

## Kubernetes (K8s): Container Orchestration

Manage containers at scale: scheduling, networking, storage, scaling, self-healing.

### Why K8s?
- Auto-scaling
- Rolling updates
- Service discovery
- Load balancing
- Secrets/config management
- Multi-cloud/on-prem hybrid

---

## K8s Core Concepts

### Pod
Smallest deployable unit — one or more containers that share network/storage.

```
apiVersion: v1
kind: Pod
metadata:
  name: myapp-pod
spec:
  containers:
  - name: web
    image: myapp:latest
    ports:
    - containerPort: 3000
```

### Deployment
Manages Pod replicas, rolling updates.

```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: web
        image: myapp:latest
        ports:
        - containerPort: 3000
```

### Service
Exposes Deployment internally/externally.

Types:
- **ClusterIP** (internal only)
- **NodePort** (high port on each node 30000-32767)
- **LoadBalancer** (cloud provider LB)
- **Ingress** (HTTP routing, host/path based)

```
apiVersion: v1
kind: Service
metadata:
  name: myapp-service
spec:
  selector:
    app: myapp
  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000
  type: LoadBalancer
```

### Ingress (HTTP router)
```
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: myapp-ingress
spec:
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: myapp-service
            port:
              number: 80
```

### ConfigMap & Secret
Externalize configuration/secrets.

```
apiVersion: v1
kind: ConfigMap
metadata:
  name: myapp-config
data:
  DATABASE_URL: "postgres://..."
  NODE_ENV: "production"
```

```
apiVersion: v1
kind: Secret
metadata:
  name: myapp-secret
type: Opaque
data:
  password: cGFzc3dvcmQ=  # base64
```

Pod uses as env vars or volume mount.

---

## Namespaces

Virtual clusters inside physical cluster.

- `default`
- `kube-system`
- `monitoring`
- `production`
- `staging`

Isolate resources, RBAC, quotas.

---

## kubectl (CLI)

```bash
# Cluster info
kubectl cluster-info
kubectl get nodes

# Pods/Deployments/Services
kubectl get pods
kubectl get deployments
kubectl get services
kubectl get all

# Create/Delete
kubectl apply -f deployment.yaml
kubectl delete -f deployment.yaml

# Describe (logs, events)
kubectl describe pod myapp-pod
kubectl logs myapp-pod -f  # tail logs

# Exec into pod
kubectl exec -it myapp-pod -- sh

# Port forward (local testing)
kubectl port-forward pod/myapp-pod 8080:3000

# Scaling
kubectl scale deployment myapp-deployment --replicas=5
```

---

## Helm: Package Manager for K8s

Charts = packaged applications.

```
helm install myapp ./myapp-chart/
helm upgrade myapp ./myapp-chart/
helm uninstall myapp
```

---

## Minikube / Kind / K3s (Local Dev)

- **Minikube:** single-node K8s cluster on laptop (VM)
- **Kind:** K8s IN Docker (lightweight)
- **K3s:** lightweight K8s for edge/IoT

---

## Cloud Managed K8s

- **EKS** (AWS Elastic Kubernetes Service)
- **AKS** (Azure Kubernetes Service)
- **GKE** (Google Kubernetes Engine)
- **DigitalOcean** Kubernetes

Managed control plane, you manage worker nodes.

---

## CI/CD with K8s

### Flow
1. Build Docker image (CI pipeline)
2. Push to registry
3. Update image tag in K8s manifest (or Helm values)
4. `kubectl set image deployment/myapp-deployment myapp=myrepo/myapp:newtag`
5. K8s performs rolling update (gradual replacement)
6. Health checks ensure availability
7. Rollback on failure: `kubectl rollout undo deployment/myapp-deployment`

---

## Monitoring & Logging

### Monitoring
- **Prometheus** metrics collection
- **Grafana** dashboards
- **Kubernetes Metrics Server** for basic (CPU, memory)
- **Alertmanager** for alerts

### Logging
- **EFK stack:** Elasticsearch + Fluentd + Kibana
- **Loki** (Grafana) for log aggregation (lightweight)

---

## Common Commands Cheatsheet

```bash
# Pod troubleshooting
kubectl get pods -o wide
kubectl describe pod <pod>
kubectl logs <pod> -p        # previous container if restarted
kubectl logs -f <pod> --container <container-name>

# Exec commands
kubectl exec <pod> -- ls /app
kubectl exec -it <pod> -- bash

# Port forward
kubectl port-forward svc/my-service 8080:80

# Resource usage
kubectl top pods
kubectl top nodes

# Delete everything
kubectl delete all --all
```

---

## When to Use K8s vs Simpler

**Use K8s if:**
- Multiple services/microservices
- Need auto-scaling
- Complex deployments (blue-green, canary)
- Multi-cloud/hybrid
- Large team (DevOps practices established)

**Use simpler if:**
- Single service
- Small team/project
- No need for complex orchestration
- Heroku/Render/Vercel sufficient

---

## Security Considerations

- Run containers as non-root
- Minimal images (alpine, distroless)
- Scan images for vulnerabilities (Trivy, Clair)
- Network policies (segmentation)
- Secrets management (not in images!)
- RBAC (role-based access control) for K8s API

---

## Learning Resources

- **Docker docs** (excellent)
- **Kubernetes.io/docs** (comprehensive)
- **Katacoda** (interactive scenarios, now by O'Reilly)
- **"Kubernetes Up & Running"** (Kelsey Hightower)
- **kube.academy** (VMware free video courses)
- **Play with Kubernetes** (free labs)

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
