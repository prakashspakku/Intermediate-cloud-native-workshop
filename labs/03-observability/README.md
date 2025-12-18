# Lab 3: Observability
Deploy Prometheus, Grafana, Alertmanager, Node Exporter (DaemonSet) and cAdvisor.

> Note: For production, prefer the kube-prometheus-stack Helm chart. Here we use simple manifests for clarity.

```bash
kubectl apply -f prometheus/
kubectl apply -f grafana/
kubectl apply -f node-exporter/
kubectl apply -f cadvisor/
kubectl apply -f alertmanager/
```
