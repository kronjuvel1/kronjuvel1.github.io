---
category: "Infrastructure automation · DevOps"
order: 2
kind: "Personal project"
short: "A small ledger API, shipped the way a bank would run it."
detail: /projects/sentimo/
title: Sentimo
date: 2026-11-01
main: true
button: See the Sentimo project
summary: A small ledger API, shipped the way a bank would run it. The app is deliberately simple; the platform around it is the point.
highlights:
  - Every change is linted, tested, scanned with Trivy, and deployed to a throwaway cluster before it can ship
  - Zero-downtime Kubernetes rollouts that roll back on their own if the smoke test fails
  - Terraform builds the AWS node, Ansible hardens the OS, and Prometheus and Grafana watch it
tagline: A small ledger API, shipped the way a bank would run it. The name is Filipino for centavo, since every amount is stored in centavos. The app is deliberately simple. The platform around it is the point.
headline: From git push to a hardened Kubernetes node
repo: https://github.com/kronjuvel1/sentimo
showcase: https://sentimo-ledger.vercel.app
diagram: sentimo
video: /media/sentimo-demo.mp4
poster: /media/sentimo-demo-poster.jpg
image: /media/sentimo-landing.jpg
imageAlt: The Sentimo landing page — a pixel-art SENTIMO title with a gold coin and the headline "A ledger API that never moves money twice, and the platform that ships it safely."
stack:
  - Python / FastAPI
  - PostgreSQL
  - Docker
  - Kubernetes (k3s, kind)
  - Kustomize
  - Terraform
  - AWS EC2
  - Ansible
  - GitHub Actions
  - Trivy
  - Prometheus
  - Grafana
decisions:
  - title: Retries never double-charge
    body: Every transfer carries an Idempotency-Key. A retried request returns the original result instead of moving money twice.
  - title: Money in centavos
    body: Amounts are stored as integers. Floating-point rounding errors in a ledger are bugs.
  - title: No deadlocks
    body: Transfers lock both account rows in a fixed order, so A→B and B→A can run at the same time.
  - title: Zero-downtime rollouts
    body: New pods must pass readiness before old ones stop. Separate liveness and readiness checks prevent restart storms during a database outage.
  - title: Locked down by default
    body: Non-root containers, a read-only filesystem, default-deny network policies, IMDSv2, an encrypted disk, and SSH open only to my IP.
  - title: Runbook for every alert
    body: Four golden-signal alerts, each linked to on-call steps and a rollback procedure.
---

Every change is linted, tested, scanned for vulnerabilities, and deployed to a throwaway cluster before it can ship. Production deploys need approval and roll back on their own if the smoke test fails. Terraform builds the AWS node, Ansible hardens the RHEL-family OS, and Prometheus and Grafana watch it.
