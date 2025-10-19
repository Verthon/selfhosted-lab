# Self-hosted playground

Testing server load reduction with nginx cache + Framework SSR. Starting with React Router, then Astro, then TanStack Start.
Architecture: User → Nginx (cache) → Framework App → CMS API
All pages public (no auth for now)

- Astro (TBD later once React Router example will work) [Latest version](https://docs.astro.build/llms.txt)
- Tanstack Start (SSR/SSG) (TBD later once Astro example will work) [Latest version](https://tanstack.com/start/latest/docs/framework/react/overview)

With following strategies:

- SSR
- SSG
- ISR (native or in-house solution)

Each framework will have dedicated repo in apps folder.

Webhooks: CMS → nginx (purge), CMS → app (revalidate)

## React Router Rules (Current Focus)

### MUST

- Use Framework mode SSR
- Pin images: node:24-alpine, nginx:1.29.2-alpine
Follow latest React Router patterns - React Router Framework mode [Latest version](https://gist.github.com/luiisca/14eb031a892163502e66adb687ba6728)

### NEVER

- Expose CMS port to host (internal only)
- Use latest tags
- Implement client-side data fetching for ISR

## Mock CMS Data

The mock CMS serves content for "WebSpeed Pro", a fictional web performance optimization company. Homepage data includes structured fields (no HTML): company info, services, performance metrics, benefits, technologies, and business stats.
