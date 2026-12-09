# Asbury Solutions portfolio

Asbury AI Solutions LLC builds software in Asbury Park, New Jersey. This portfolio covers incoming calls, sales and parts desks, commercial vehicle leasing, and document review.

![Desktop portfolio preview](review/desktop.webp)

[Watch the 20-second portfolio film (MP4)](site/assets/asbury-portfolio-film.mp4)

## Featured products

- [Asbury Answers](https://asburyaisolutions.com/products/answers/) answers a business line, confirms callback details, and passes the message to the team.
- [Asbury Visibility](https://asburyaisolutions.com/products/visibility/) checks a public domain and pairs its findings with page evidence and a prioritized repair plan.

## Selected builds

| Project | Workflow |
| --- | --- |
| [Asbury CRM](asbury-crm/) | A team can move a deal across a shared board, keep the contact history with it, and turn a quote into an invoice. A separate desktop edition keeps a single user’s workspace on their own machine. |
| [Agentic OS](agentic-os/) | An operator can schedule tasks for software agents, keep a record of their work, and inspect the state of registered services. |
| PartsDesk | A parts counter can receive a purchase order and update the quantity and cost on the shelf. Workstations share inventory across the local network, including when internet access is unavailable. |
| Gold Horse Leasing | A shopper can compare trucks and estimate payments. The operator console follows the same unit through quoting, lease scheduling, and return. |
| Asbury Dealership Rooftop OS | Rooftop connects department views through a common history of dealership events. A service or parts desk can build its view from the same recorded activity. |
| OfferLane | A seller walks through describing a vehicle. A companion staff demo shows how a dealership could review and assign a lead. |
| Asbury Document Engine | Read a scan or PDF locally, locate the words behind an extracted field, and send conflicting values to a reviewer. |
| [PermitPilot](permitpilot/) | Prepare a New Jersey construction permit packet by mapping job and equipment information into forms and assembling the resulting PDF. |
| [Trim Match](trim-match/) | Normalize vehicle trim records so a dealership can compare equipment on a consistent basis. |

The December 2026 selection describes capabilities verified against product materials, source, or project notes. OfferLane is a fictional-data demo, Rooftop is in development, and Document Engine is a developer preview.

## View the site locally

Open [site/index.html](site/index.html) in a browser after downloading the repository, or run the following from the repository root and visit [the local preview](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

The site is static HTML and CSS. JavaScript adds category filters. All product notes open without it. The repository has no deployment workflow.

## Earlier project notes

The September catalog also includes [Automation layer](automation-layer/), [Dealer Command Center](dealer-command-center/), [Dealership chatbot](dealership-chatbot/), [Dealership MCP](dealership-mcp/), [Deckclear Pro](deckclear-pro/), [Lead Engine](lead-engine/), [LineWatch](linewatch-hows-the-q/), [Local opportunity engine](local-opportunity-engine/), [Missed-call recovery](missed-call-recovery/), [Must-Luv-Dogs](must-luv-dogs/), [Quote-to-invoice](quote-to-invoice/), [Reputation CSI](reputation-csi/), [Twilio voice agent](twilio-voice-agent/), and [VeilTrace](veiltrace/).

[Asbury Solutions](https://asburyaisolutions.com/) · [Contact Peter Byrnes](mailto:peterbyrnes@asburyaisolutions.com)

© Asbury AI Solutions LLC (DBA Asbury Solutions).
