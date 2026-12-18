---
title: Kubernetes with Docker Desktop
sidebar_label: Kubernetes with Docker Desktop
sidebar_class_name: sidebar-icon sidebar-icon--kubernetes
description: What Kubernetes is, what to know before starting, and how to run a local cluster with Docker Desktop.
tags:
  - kubernetes
  - kubectl
  - docker-desktop
  - containers
---

import Link from '@docusaurus/Link';

<Link id="kubernetes-with-docker-desktop" />

# Kubernetes with Docker Desktop

Kubernetes (K8s) is an open-source platform for **container orchestration**: it deploys, scales and manages containerized applications across machines, restarts what fails and spreads the load. It hides the underlying infrastructure, so the focus stays on the application, and it has become the standard way to run containers in the cloud. Docker Desktop comes with a local single-machine cluster, which is enough to learn and test.

This page assumes Docker Desktop is installed: see [Install Docker Desktop](./02-install-docker-desktop.md).

## Table of contents

- [Kubernetes with Docker Desktop](#kubernetes-with-docker-desktop)
  - [Table of contents](#table-of-contents)
  - [What to know before starting](#what-to-know-before-starting)
  - [Core concepts](#core-concepts)
  - [1. Install kubectl](#1-install-kubectl)
  - [2. Create the local cluster](#2-create-the-local-cluster)
  - [3. Check the cluster](#3-check-the-cluster)
  - [4. Deploy a first application](#4-deploy-a-first-application)
  - [Upgrade, reset and troubleshooting](#upgrade-reset-and-troubleshooting)
  - [How to keep learning](#how-to-keep-learning)
  - [Further reading](#further-reading)

## What to know before starting

| Topic | Why it matters |
| --- | --- |
| Containers | Kubernetes runs containers; images and `docker` basics come first: see [Docker Basics](./01-docker-basics.md) |
| Command line | everything goes through `kubectl` |
| YAML | Kubernetes resources are described in YAML files |
| Networking and storage | Kubernetes has its own models for both |
| Cloud computing | clusters usually run at a cloud provider |

Helpful but not required: the Kubernetes architecture (control plane and worker nodes), microservices, and DevOps practices such as CI/CD.

## Core concepts

| Resource | What it is |
| --- | --- |
| **Node** | a machine (VM or physical) that runs containers; locally, Docker Desktop's VM |
| **Pod** | the smallest unit: one or more containers that run together |
| **Deployment** | keeps a set number of identical pods running and rolls out new versions |
| **Service** | a stable network address in front of changing pods |
| **Namespace** | a separate area in the cluster to group resources |

## 1. Install kubectl

`kubectl` is the command-line tool for every Kubernetes cluster. On Linux, Docker Desktop expects it at `/usr/local/bin/kubectl`; I install the current stable release from the Kubernetes project:

```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
rm kubectl
kubectl version --client
```

## 2. Create the local cluster

In current versions of Docker Desktop:

1. Open the Docker Desktop Dashboard and select **Kubernetes**.
2. Select **Create cluster**.
3. Choose how the cluster is provisioned:
   - **Kubeadm**: always one node; Docker Desktop picks the Kubernetes version. Works with any image store.
   - **kind**: one or more nodes; I choose the Kubernetes version and the node count. Needs the containerd image store (**Settings › General › Use containerd for pulling and storing images**).
4. Select **Create** and wait until the cluster shows as running. The first start downloads the Kubernetes images and can take a few minutes.

For learning, **kind** with **one node** is a good choice: it starts fast and lets me pick the version.

:::note[Older versions]

In older versions of Docker Desktop, Kubernetes is in **Settings › Kubernetes**: tick **Enable Kubernetes**, then select **Apply & Restart**.

:::

## 3. Check the cluster

Docker Desktop adds the context `docker-desktop` to `~/.kube/config`. I make sure `kubectl` uses it, then check the cluster:

```bash
kubectl config get-contexts               # lists the contexts; * marks the current one
kubectl config use-context docker-desktop
kubectl version                           # client and server version
kubectl get nodes                         # docker-desktop   Ready   control-plane
```

With kind and several nodes, `kubectl get nodes` lists one line per node.

## 4. Deploy a first application

An NGINX web server as a first test:

```bash
kubectl create deployment hello --image=nginx     # Deployment with one pod
kubectl get pods                                  # wait for STATUS Running
kubectl expose deployment hello --port=80         # Service in front of the pod
kubectl port-forward service/hello 8080:80        # forwards localhost:8080 to the Service
```

In a second terminal, or in the browser at `http://localhost:8080`:

```bash
curl -I http://localhost:8080                     # HTTP/1.1 200 OK
```

Scaling is one command; Kubernetes starts the extra pods itself:

```bash
kubectl scale deployment hello --replicas=3
kubectl get pods
```

Clean up afterwards (stop the port forward with `Ctrl+C` first):

```bash
kubectl delete service hello
kubectl delete deployment hello
```

## Upgrade, reset and troubleshooting

- **Upgrade:** Docker Desktop updates don't upgrade the cluster. **Reset cluster** in the Kubernetes settings recreates it with the new version, and also clears broken or stuck resources.
- **Stop:** stopping the cluster removes its containers and `/usr/local/bin/kubectl`. Reinstall `kubectl` (step 1) after creating it again.
- **Doesn't start:** give the VM more CPU and memory under **Settings › Resources**.
- **kubectl errors:** check that the context is `docker-desktop` (step 3).

## How to keep learning

1. **Basics:** pods, services, deployments and namespaces in the [Kubernetes documentation](https://kubernetes.io/docs/home/).
2. **Experiment:** create, change and delete resources with `kubectl`, first by command, then as YAML files with `kubectl apply -f`.
3. **Own projects:** put one of my own apps in a container and deploy it to the local cluster.
4. **Stay current:** Kubernetes changes fast; the [Kubernetes blog](https://kubernetes.io/blog/) announces new releases.
5. **Certification (optional):** Certified Kubernetes Administrator (CKA) or Certified Kubernetes Application Developer (CKAD).

## Further reading

- [Docker Docs: Kubernetes in Docker Desktop](https://docs.docker.com/desktop/features/kubernetes/)
- [Kubernetes Docs: Install kubectl on Linux](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/)
- [kubectl Quick Reference](https://kubernetes.io/docs/reference/kubectl/quick-reference/)
- [Kubernetes Basics tutorial](https://kubernetes.io/docs/tutorials/kubernetes-basics/)
