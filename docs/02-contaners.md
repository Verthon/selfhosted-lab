# Container Diagram — CMS Rendering Lab

Runtime building blocks on a single Docker host (or compose network).  
Nginx fronts the Framework App; the app pulls content from the CMS.  
CMS can notify nginx/app via webhooks. All pages are public for now.

```mermaid
flowchart TB
Browser[End User]

subgraph DockerHost["Docker Host / Compose Network"]
    NginxC[Nginx Container\nReverse Proxy + Cache]
    AppC[Framework App Container]
    CMSC[CMS Container JSON API / GraphQL]
end

Browser --> NginxC
NginxC <--> AppC
AppC <--> CMSC

CMSC -. "Webhook: purge / revalidate" .-> NginxC
CMSC -. "Webhook: (optional) revalidate" .-> AppC