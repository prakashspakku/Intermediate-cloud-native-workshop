# Lab 8: Microservices App (Gateway + Orders)
Build two services and deploy to Kubernetes.

- Gateway (Node.js Express)
- Orders (Python Flask)

```bash
# Build (example)
docker build -t yourrepo/gateway:latest gateway/
docker build -t yourrepo/orders:latest orders/

# Push images, then deploy manifests
kubectl apply -f k8s/
```
