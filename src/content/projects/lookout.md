---
category: "IBM i Monitoring & Observability Platform"
title: Lookout for i
order: 1
kind: Independent project, in use at work
short: Observability for IBM i (AS/400), running at work against a live IBM i 7.4 partition.
date: 2026-12-01
main: true
detail: /projects/lookout/
summary: A monitoring and observability stack for IBM i (AS/400), now running at work against a live IBM i 7.4 partition.
highlights:
  - Read-only by design. It only runs SELECT against IBM i SQL services
  - 30+ Prometheus metric families and 15 built-in alert rules, including SLO burn-rate alerts
  - One container image on a laptop, a RHEL office server, k3s, and AWS EKS
button: See the Lookout for i project
tagline: Observability for IBM i (AS/400), now running at work against a live IBM i 7.4 partition. One container image, deployed from a laptop and an office VM to AWS EKS, and read-only by design so it can watch a partition without ever changing it.
headline: From an AS/400 SQL query to Prometheus, Grafana and GitOps
repo: https://github.com/kronjuvel1/lookout
showcase: https://lookout-one-pi.vercel.app
image: /media/lookout/dashboard-light.jpg
imageDark: /media/lookout/dashboard-dark.jpg
imageAlt: The Lookout for i Overview — CPU, system ASP, and active jobs beside what is blocked on a person, a Needs attention feed with a fix-it link per alert, and the jobs using the most CPU.
stack:
  - Node.js
  - IBM i / Db2 SQL services (ODBC)
  - Prometheus
  - Grafana
  - Alertmanager
  - Docker
  - Kubernetes (k3s, EKS)
  - Helm
  - Terraform
  - Ansible
  - Argo CD
  - GitHub Actions
  - Trivy
decisions:
  - title: Read-only by design
    body: Lookout for i only ever reads the IBM i through its SQL services. It can watch a production partition without the risk of changing anything on the system.
  - title: One image, four ways to run it
    body: The same multi-arch container runs on a laptop, a single office server (Docker Compose and Ansible), a free single-node k3s box, or AWS EKS with Terraform and Argo CD.
  - title: GitOps, not kubectl
    body: CI never touches the cluster. It commits the new image tag and Argo CD deploys that commit and reverts any drift, so the running state always matches Git.
  - title: It watches itself
    body: Lookout for i measures its own collections against service level objectives with burn-rate alerts, so a failing collector pages before the dashboard ever goes stale.
  - title: Proven on a live partition
    body: Lookout for i runs on an always-on RHEL 9 VM in the office, behind Caddy TLS and sign-in, watching a real IBM i 7.4 partition. Running it for real drove release-aware query fallbacks and alert rules that ignore inactive install-media subsystems.
  - title: Locked down from the SQL profile to the browser
    body: A least-privilege IBM i user, scrypt password hashing with server-side roles and an audit log, and a hash-locked Content-Security-Policy with no unsafe-inline.
---

Lookout for i reads an IBM i partition through its SQL services and turns it into a live operator dashboard, Prometheus metrics with alert rules and runbooks, Excel and PDF reports, capacity forecasts, and a self-monitored service with its own SLOs. It now runs at work on an office VMware VM (RHEL 9, Docker Compose), checking a live partition every 15 seconds so the team can open a web page instead of a 5250 session. The dashboard is vanilla ES modules with no build step; the platform around it — one container image, Helm, Terraform, Ansible, and Argo CD — is the point.
