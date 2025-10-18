# System Context — CMS Rendering Lab

High-level view of the playground. Users only hit **nginx**; the **Framework App** (React Router SSR for now) renders HTML from the **CMS**. The CMS can send webhooks to purge/update caches.

For now all the pages are publicly available

```mermaid
flowchart LR
User[End User]
Author[Content Editor]

subgraph CompanyInfra["Infra"]
    N[Nginx Reverse Proxy + Cache]
    App[Framework App]
end

CMS[(Headless CMS)]

User <--> N
N <--> App
App <--> CMS
Author --> CMS

CMS -. "Webhook: purge / revalidate" .-> N
CMS -. "Webhook: (optional) revalidate" .-> App
```
