# DevFlow Technology — Multi-Geo Analytics & Market Tracking Framework

## 1. Market Segmentation (GA4 + Google Search Console)

| Market | GSC Filter / Dimension | GA4 Dimension | Key KPIs |
|---|---|---|---|
| **Ahmedabad** | Country = `IND`, Queries containing `ahmedabad`, Landing pages `/`, `/locations/ahmedabad`, `/services/seo` | City = `Ahmedabad` | Local organic impressions, GBP clicks/calls, local form submissions |
| **Gujarat** | Country = `IND`, Queries containing `gujarat` / `surat` / `vadodara` / `rajkot`, Landing page `/locations/gujarat` | Region = `Gujarat` | Regional impressions, organic sessions, qualified regional enquiries |
| **India (National)** | Country = `IND`, Non-branded service queries (`/services/*`, `/blog/*`) | Country = `India` | National organic clicks, service-page conversion rate, development & retainer leads |
| **International** | Countries `USA`, `GBR`, `ARE`, `AUS`, `CAN`, Landing pages `/markets/international`, `/offshore-development`, `/services/software-development` | Country != `India` | International organic traffic, `/markets/international` engagement, international proposal requests |

## 2. Conversion Events
- `generate_lead` / `contact_form_submit` (segmented by country/budget/service)
- `cta_click` on `"Discuss an International Project"` and `"Get Your Free SEO Audit"`
