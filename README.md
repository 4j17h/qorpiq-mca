# QorpIQ MCA API: CIN Lookup, DIN Lookup & Company Verification in India

Official QorpIQ repository for MCA API guides, examples, and developer resources for working with structured company and director data in India.

QorpIQ helps teams use MCA-linked company and director data for workflows such as company verification, CIN lookup, DIN lookup, KYB, onboarding, vendor due diligence, and internal corporate intelligence.

## What this repository is for

This repository is the public developer resource hub for QorpIQ MCA.

It is designed for:

- engineering teams building verification and onboarding workflows
- compliance and KYB teams
- legal, diligence, and risk teams
- procurement and vendor-review teams
- data teams working on enrichment and internal systems

## Common MCA API use cases

QorpIQ is useful for workflows such as:

- company verification using CIN or LLPIN
- DIN-based director lookup and review
- KYB and business onboarding
- vendor due diligence and supplier verification
- company search and internal enrichment
- MCA-linked workflow automation for India-focused teams

## Why teams use QorpIQ

The MCA ecosystem is valuable, but manual portal journeys are slow and difficult to operationalize at scale.

QorpIQ helps teams:

- search company and director records faster
- organize MCA-linked data into cleaner workflows
- review directors and related entities with better context
- support repeated KYB, diligence, and vendor-review processes
- move from manual lookup to structured delivery over time

## Quickstart pattern

QorpIQ access is discussed based on workflow and integration needs. Once access is provisioned, the examples in this repository can be adapted using the base URL, endpoint path, and credentials shared for your account.

Typical environment variables:

- `QORPIQ_API_BASE_URL`
- `QORPIQ_API_KEY`
- `QORPIQ_API_PATH`

You can start from:

- `examples/curl/cin-lookup-template.sh`
- `examples/node/company-verification-template.mjs`
- `examples/python/din-lookup-template.py`

## Repository structure

- `README.md` — overview, positioning, and links
- `examples/curl/` — curl templates for MCA-linked workflows
- `examples/node/` — JavaScript / Node request templates
- `examples/python/` — Python request templates

## Related QorpIQ resources

- MCA API page: https://qorpiq.com/mca-api
- Learn hub: https://qorpiq.com/learn
- Company due diligence guide: https://qorpiq.com/learn/how-to-use-mca-data-for-company-due-diligence
- KYB guide: https://qorpiq.com/learn/how-to-use-mca-data-for-kyb
- Vendor due diligence guide: https://qorpiq.com/learn/how-to-use-mca-data-for-vendor-due-diligence
- Contact: mailto:team@qorpiq.com

## Repository status

This is the initial public repository for QorpIQ MCA resources.

Core examples and reference material are being added. If you want API access, managed delivery, or a workflow-specific discussion, contact the QorpIQ team at team@qorpiq.com.

## FAQ

### Is QorpIQ the official MCA portal?

No. QorpIQ is not the official MCA portal. QorpIQ is a workflow-friendly layer for teams that need structured company and director data for verification, diligence, and operational use cases.

### Does QorpIQ support CIN, LLPIN, and DIN workflows?

Yes. QorpIQ supports company and director workflows involving CIN, LLPIN, DIN, and company-name-based lookup.

### Can QorpIQ be used for KYB and vendor onboarding?

Yes. QorpIQ is designed for business verification workflows such as KYB, onboarding, vendor due diligence, legal review, compliance operations, and internal research.

### Are the example files production-ready SDKs?

No. The example files in this repository are starter templates. Exact endpoint shapes, authentication details, and workflow-specific guidance are shared as part of access setup.

### Is API access publicly self-serve?

Access is discussed based on workflow, expected usage, and integration needs. If you want to explore access, contact team@qorpiq.com.

## Maintainer

**QorpIQ**  
Website: https://qorpiq.com  
API page: https://qorpiq.com/mca-api
