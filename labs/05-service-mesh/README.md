# Lab 5: Service Mesh (Istio)
Demonstrate canary using DestinationRule and VirtualService.

```bash
kubectl label namespace workshop istio-injection=enabled --overwrite
kubectl apply -f istio/
```
