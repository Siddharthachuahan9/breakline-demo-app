# Breakline Demo App

Sample production SaaS backend used to demo **Breakline** at ContextCon Build.

## Architecture
- Support triage agent runs on `claude-3-5-sonnet-20240620`
- Invoice summarizer runs on `gpt-4-turbo-preview`
- Billing uses Stripe `/v1/charges` endpoint
- Company enrichment calls `api.crustdata.com`
