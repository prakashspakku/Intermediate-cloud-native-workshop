#!/usr/bin/env bash
set -euo pipefail
NAMESPACE=${1:-workshop}

kubectl create namespace "$NAMESPACE" || true
kubectl label namespace "$NAMESPACE" istio-injection=disabled --overwrite

echo "Namespace $NAMESPACE prepared."
