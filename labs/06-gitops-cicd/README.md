# Lab 6: GitOps (Argo CD) & CI/CD (Tekton)

- **Argo CD**: Points to this repo path and syncs the app.
- **Tekton**: Builds container image with Kaniko and updates manifests.

```bash
# Argo CD Application
kubectl apply -f argocd/application.yaml

# Tekton Pipeline
kubectl apply -f tekton/
```
