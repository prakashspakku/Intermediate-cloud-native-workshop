#!/usr/bin/env bash
set -euo pipefail
NAMESPACE=${1:-workshop}

kubectl delete namespace "$NAMESPACE" --ignore-not-found
echo "Namespace $NAMESPACE deleted."
