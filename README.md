# Cloud Native Workshop (Intermediate) 🚀

A full-day, hands-on workshop covering Kubernetes, Helm, Observability (Prometheus, Grafana, Alertmanager, Node Exporter, cAdvisor), Security (RBAC, NetworkPolicies), Service Mesh (Istio), GitOps (Argo CD), CI/CD (Tekton), and Resilience (LitmusChaos). Includes a sample microservices app (Gateway + Orders) with Helm charts and Kubernetes manifests.

## 🎯 Audience & Outcomes
**Audience:** Developers, DevOps/SREs, Platform Engineers with basic Kubernetes experience.
**By the end, you'll be able to:**
- Deploy microservices to Kubernetes using Helm
- Apply autoscaling with HPA and define Pod Disruption Budgets
- Wire up Prometheus/Grafana/Alertmanager with Node Exporter & cAdvisor
- Lock down clusters with RBAC, Service Accounts, and NetworkPolicies
- Perform canary traffic shifting via Istio
- Automate delivery using GitOps (Argo CD) and CI/CD (Tekton + Kaniko)
- Run chaos experiments with LitmusChaos to validate resilience

## 🗓️ Agenda (8 hours)
1. **Cloud Native recap & Kubernetes deep dive** (60 min)
2. **Intermediate K8s features** (60 min) – ConfigMaps, Secrets, HPA/VPA, PDBs, rolling updates
3. **Lab 1: K8s Basics** (60 min)
4. **Lab 2: Helm** (45 min)
5. **Lab 3: Observability** (75 min)
6. **Security** (30 min)
7. **Lab 4: Service Mesh (Istio)** (60 min)
8. **Lab 5: GitOps (Argo CD) & CI/CD (Tekton)** (60 min)
9. **Lab 6: Chaos Engineering (LitmusChaos)** (30 min)
10. **Wrap-up & Q&A** (30 min)

## ⚙️ Prerequisites
- Kubernetes v1.27+ cluster (Kind/Minikube/AKS/EKS/GKE)
- Tools: `kubectl` ≥ 1.27, `helm` ≥ 3.12, `istioctl` (for Istio), `argocd` CLI, `tkn` (Tekton)
- Docker/Podman for building images
- Optional: Ingress Controller (NGINX), Storage class

> Tip: Use `setup/kind-cluster.yaml` to spin up a local Kind cluster.

## 🧪 Labs Overview
- **Lab 1:** Kubernetes Basics – Deployments, Services, ConfigMaps, Secrets, HPA, PDB, Ingress, NetworkPolicy
- **Lab 2:** Helm – Package & deploy the sample app
- **Lab 3:** Observability – Prometheus + Grafana + Alertmanager; Node Exporter & cAdvisor DaemonSets
- **Lab 4:** Security – RBAC, Service Accounts, NetworkPolicies
- **Lab 5:** Service Mesh – Istio canary using `VirtualService` & `DestinationRule`
- **Lab 6:** GitOps & CI/CD – Argo CD Application sync + Tekton Pipeline (Kaniko)
- **Lab 7:** Chaos – LitmusChaos experiment

## 📦 Project Structure
```
cloud-native-workshop/
├─ README.md
├─ LICENSE
├─ .gitignore
├─ setup/
│  ├─ kind-cluster.yaml
│  ├─ setup.sh
│  └─ cleanup.sh
├─ labs/
│  ├─ 01-k8s-basics/
│  ├─ 02-helm-deploy/
│  ├─ 03-observability/
│  ├─ 04-security/
│  ├─ 05-service-mesh/
│  ├─ 06-gitops-cicd/
│  ├─ 07-chaos/
│  └─ 08-microservices-app/
```

## 🔗 Quick Start
```bash
# 0) Kind cluster (optional)
kind create cluster --config setup/kind-cluster.yaml

# 1) Lab 1 - K8s basics
kubectl apply -f labs/01-k8s-basics/k8s/

# 2) Lab 2 - Helm chart
helm upgrade --install sample-app labs/02-helm-deploy/charts/sample-app -n workshop --create-namespace

# 3) Lab 3 - Observability
kubectl apply -f labs/03-observability/

# 4) Lab 5 - Istio (assumes Istio installed)
kubectl label namespace workshop istio-injection=enabled
kubectl apply -f labs/05-service-mesh/istio/

# 5) Lab 6 - Argo CD (assumes Argo CD installed)
kubectl apply -f labs/06-gitops-cicd/argocd/application.yaml

# 6) Lab 6 - Tekton pipeline (assumes Tekton installed)
kubectl apply -f labs/06-gitops-cicd/tekton/

# 7) Lab 7 - Chaos (assumes Litmus installed)
kubectl apply -f labs/07-chaos/litmus/
```

## 🧰 Notes
- Manifests are tuned for a `workshop` namespace; update image names if pushing to your own registry.
- Observability stack includes Node Exporter & cAdvisor scraping to visualize CPU/memory/disk/network.
- Canary demo uses weights via Istio `VirtualService`.

## 🛡️ Production Readiness Checklist
- Resource requests/limits set, QoS classes
- Liveness/Readiness probes defined
- PDBs for graceful upgrades
- RBAC least privilege & NetworkPolicies
- Centralized logging & metrics (Prometheus/Grafana)
- GitOps continuous reconciliation (Argo CD)
- CI/CD hardening (signed images, SBOM)
- Chaos tests in staging

---

> Maintainers: Please open issues/PRs for improvements. Happy shipping! 🚢
