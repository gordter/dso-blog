---
title: Kubernetes mit Docker Desktop
sidebar_label: Kubernetes mit Docker Desktop
sidebar_class_name: sidebar-icon sidebar-icon--kubernetes
description: Was Kubernetes ist, was man vor dem Start wissen sollte und wie ein lokaler Cluster mit Docker Desktop läuft.
tags:
  - kubernetes
  - kubectl
  - docker-desktop
  - containers
---

import Link from '@docusaurus/Link';

<Link id="kubernetes-mit-docker-desktop" />

# Kubernetes mit Docker Desktop

Kubernetes (K8s) ist eine Open-Source-Plattform zur **Container-Orchestrierung**: Sie verteilt, skaliert und verwaltet containerisierte Anwendungen über mehrere Maschinen, startet Ausgefallenes neu und verteilt die Last. Die darunterliegende Infrastruktur bleibt verborgen, der Fokus liegt auf der Anwendung, und Kubernetes ist zum Standard für Container in der Cloud geworden. Docker Desktop bringt einen lokalen Cluster auf einer Maschine mit, der zum Lernen und Testen reicht.

Diese Seite setzt ein installiertes Docker Desktop voraus: siehe [Docker Desktop installieren](./02-install-docker-desktop.md).

## Inhaltsverzeichnis

- [Kubernetes mit Docker Desktop](#kubernetes-mit-docker-desktop)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Was man vor dem Start wissen sollte](#was-man-vor-dem-start-wissen-sollte)
  - [Grundbegriffe](#grundbegriffe)
  - [1. kubectl installieren](#1-kubectl-installieren)
  - [2. Lokalen Cluster anlegen](#2-lokalen-cluster-anlegen)
  - [3. Cluster prüfen](#3-cluster-prüfen)
  - [4. Erste Anwendung ausrollen](#4-erste-anwendung-ausrollen)
  - [Upgrade, Reset und Fehlersuche](#upgrade-reset-und-fehlersuche)
  - [Wie es weitergeht](#wie-es-weitergeht)
  - [Weiterführende Links](#weiterführende-links)

## Was man vor dem Start wissen sollte

| Thema | Warum es wichtig ist |
| --- | --- |
| Container | Kubernetes betreibt Container; Images und `docker`-Grundlagen kommen zuerst: siehe [Docker-Grundlagen](./01-docker-basics.md) |
| Kommandozeile | alles läuft über `kubectl` |
| YAML | Kubernetes-Ressourcen werden in YAML-Dateien beschrieben |
| Netzwerk und Speicher | Kubernetes hat für beides eigene Modelle |
| Cloud Computing | Cluster laufen meist bei einem Cloud-Anbieter |

Hilfreich, aber nicht nötig: die Kubernetes-Architektur (Control Plane und Worker Nodes), Microservices und DevOps-Praktiken wie CI/CD.

## Grundbegriffe

| Ressource | Was es ist |
| --- | --- |
| **Node** | eine Maschine (VM oder physisch), die Container ausführt; lokal die VM von Docker Desktop |
| **Pod** | die kleinste Einheit: ein oder mehrere Container, die zusammen laufen |
| **Deployment** | hält eine feste Zahl gleicher Pods am Laufen und rollt neue Versionen aus |
| **Service** | eine feste Netzwerkadresse vor wechselnden Pods |
| **Namespace** | ein eigener Bereich im Cluster, um Ressourcen zu gruppieren |

## 1. kubectl installieren

`kubectl` ist das Kommandozeilen-Tool für jeden Kubernetes-Cluster. Unter Linux erwartet Docker Desktop es unter `/usr/local/bin/kubectl`; ich installiere die aktuelle stabile Version vom Kubernetes-Projekt:

```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
rm kubectl
kubectl version --client
```

## 2. Lokalen Cluster anlegen

In aktuellen Versionen von Docker Desktop:

1. Das Docker-Desktop-Dashboard öffnen und **Kubernetes** wählen.
2. **Create cluster** wählen.
3. Festlegen, wie der Cluster angelegt wird:
   - **Kubeadm**: immer ein Node; Docker Desktop wählt die Kubernetes-Version. Funktioniert mit jedem Image Store.
   - **kind**: ein oder mehrere Nodes; ich wähle Kubernetes-Version und Anzahl der Nodes. Braucht den containerd Image Store (**Settings › General › Use containerd for pulling and storing images**).
4. **Create** wählen und warten, bis der Cluster als laufend angezeigt wird. Beim ersten Start werden die Kubernetes-Images heruntergeladen, das kann ein paar Minuten dauern.

Zum Lernen ist **kind** mit **einem Node** eine gute Wahl: Es startet schnell, und die Version lässt sich wählen.

:::note[Ältere Versionen]

In älteren Versionen von Docker Desktop liegt Kubernetes unter **Settings › Kubernetes**: **Enable Kubernetes** anhaken, dann **Apply & Restart** wählen.

:::

## 3. Cluster prüfen

Docker Desktop trägt den Kontext `docker-desktop` in `~/.kube/config` ein. Ich stelle sicher, dass `kubectl` ihn nutzt, und prüfe dann den Cluster:

```bash
kubectl config get-contexts               # listet die Kontexte; * markiert den aktuellen
kubectl config use-context docker-desktop
kubectl version                           # Client- und Server-Version
kubectl get nodes                         # docker-desktop   Ready   control-plane
```

Mit kind und mehreren Nodes zeigt `kubectl get nodes` eine Zeile pro Node.

## 4. Erste Anwendung ausrollen

Ein NGINX-Webserver als erster Test:

```bash
kubectl create deployment hello --image=nginx     # Deployment mit einem Pod
kubectl get pods                                  # warten, bis STATUS Running ist
kubectl expose deployment hello --port=80         # Service vor dem Pod
kubectl port-forward service/hello 8080:80        # leitet localhost:8080 an den Service weiter
```

In einem zweiten Terminal oder im Browser unter `http://localhost:8080`:

```bash
curl -I http://localhost:8080                     # HTTP/1.1 200 OK
```

Skalieren ist ein Befehl; die zusätzlichen Pods startet Kubernetes selbst:

```bash
kubectl scale deployment hello --replicas=3
kubectl get pods
```

Danach aufräumen (vorher das Port-Forwarding mit `Strg+C` beenden):

```bash
kubectl delete service hello
kubectl delete deployment hello
```

## Upgrade, Reset und Fehlersuche

- **Upgrade:** Updates von Docker Desktop aktualisieren den Cluster nicht. **Reset cluster** in den Kubernetes-Einstellungen legt ihn mit der neuen Version neu an und räumt dabei auch defekte oder hängende Ressourcen auf.
- **Stoppen:** Beim Stoppen des Clusters werden seine Container und `/usr/local/bin/kubectl` entfernt. Nach dem erneuten Anlegen `kubectl` wieder installieren (Schritt 1).
- **Startet nicht:** der VM unter **Settings › Resources** mehr CPU und Arbeitsspeicher geben.
- **Fehler bei kubectl:** prüfen, ob der Kontext `docker-desktop` ist (Schritt 3).

## Wie es weitergeht

1. **Grundlagen:** Pods, Services, Deployments und Namespaces in der [Kubernetes-Dokumentation](https://kubernetes.io/docs/home/).
2. **Experimentieren:** Ressourcen mit `kubectl` anlegen, ändern und löschen, erst per Befehl, dann als YAML-Dateien mit `kubectl apply -f`.
3. **Eigene Projekte:** eine eigene App in einen Container packen und im lokalen Cluster ausrollen.
4. **Am Ball bleiben:** Kubernetes entwickelt sich schnell; der [Kubernetes-Blog](https://kubernetes.io/blog/) kündigt neue Versionen an.
5. **Zertifizierung (optional):** Certified Kubernetes Administrator (CKA) oder Certified Kubernetes Application Developer (CKAD).

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Docker Docs: Kubernetes in Docker Desktop](https://docs.docker.com/desktop/features/kubernetes/)
- [Kubernetes Docs: kubectl unter Linux installieren](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/)
- [kubectl Quick Reference](https://kubernetes.io/docs/reference/kubectl/quick-reference/)
- [Kubernetes-Basics-Tutorial](https://kubernetes.io/docs/tutorials/kubernetes-basics/)
