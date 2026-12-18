---
title: "CI/CD Pipeline Security"
sidebar_label: "CI/CD Security"
sidebar_class_name: sidebar-icon sidebar-icon--document
description: "The build pipeline has access to code, secrets and production, which makes it a prime target."
---

# CI/CD Pipeline Security

The build pipeline has access to code, secrets and production, which makes it a prime target. Good practice: least-privilege tokens, protected branches, pinned and reviewed third-party actions, and OIDC so the pipeline gets short-lived cloud credentials instead of stored keys.

## Further reading

- [OWASP Top 10 CI/CD Security Risks](https://owasp.org/www-project-top-10-ci-cd-security-risks/)
- [GitLab: How to secure the software supply chain](https://about.gitlab.com/topics/software-supply-chain-security/)

[← Back to the overview](../index.mdx)
