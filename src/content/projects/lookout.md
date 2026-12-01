---
title: Lookout
date: 2026-12-01
main: true
button: See the Lookout project
tagline: Observability for IBM i (AS/400) — the monitoring stack a bank's operations team would actually run. One container image, deployed from a laptop to AWS EKS, and read-only by design so it can watch a production partition without ever changing it.
headline: From an AS/400 SQL query to Prometheus, Grafana and GitOps
repo: https://github.com/kronjuvel1/lookout
showcase: https://lookout-one-pi.vercel.app
image: /media/lookout-dashboard.png
imageAlt: The Lookout dashboard — a status summary with vital-sign gauges for CPU, system ASP and error budget, and tiles for active jobs, operator messages and storage.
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
    body: Lookout only ever reads the IBM i through its SQL services. It can watch a production partition without the risk of changing anything on the system.
  - title: One image, four ways to run it
    body: The same multi-arch container runs on a laptop, a single office server (Docker Compose and Ansible), a free single-node k3s box, or AWS EKS with Terraform and Argo CD.
  - title: GitOps, not kubectl
    body: CI never touches the cluster. It commits the new image tag and Argo CD deploys that commit and reverts any drift, so the running state always matches Git.
  - title: It watches itself
    body: Lookout measures its own collections against service level objectives with burn-rate alerts, so a failing collector pages before the dashboard ever goes stale.
  - title: Capacity you can act on
    body: A least-squares forecast turns system ASP growth into days-to-threshold for 80, 90 and 95 percent, shown with the data period and fit confidence and never as a guarantee.
  - title: Locked down from the SQL profile to the browser
    body: A least-privilege IBM i user, scrypt password hashing with server-side roles and an audit log, and a hash-locked Content-Security-Policy with no unsafe-inline.
---

Lookout reads an IBM i partition through its SQL services and turns it into a live operator dashboard, Prometheus metrics with alert rules and runbooks, Excel and PDF reports, and a self-monitored service with its own SLOs. The dashboard is vanilla ES modules with no build step; the platform around it — one container image, Helm, Terraform, Ansible and Argo CD — is the point.
