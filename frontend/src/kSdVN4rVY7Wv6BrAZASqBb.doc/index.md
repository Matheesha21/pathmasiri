```
Catalogue & Admin Architecture
```

## How the catalogue is built today

<table><thead><tr><th>Layer</th><th>What it holds</th></tr></thead><tbody><tr><td><code>data/lefongFilters</code></td><td>23 machine rows extracted from all 8 pages of <em>QUOTATION from LEFONG FILTER.pdf</em> — brand, model, engine, and every filter part number (air, oil, fuel, fuel-water separator, hydraulic, suction, pilot, cabin, breather). Blank cells are left blank.</td></tr><tr><td><code>data/brands</code>, <code>data/categories</code></td><td>Brand registry (7 brands) and 15 part categories (9 filter types + engine, hydraulic components, electrical, undercarriage, transmission, other).</td></tr><tr><td><code>data/company</code></td><td>Editable phone, WhatsApp, email, address, Facebook.</td></tr><tr><td><code>lib/catalogue</code></td><td>The only way pages read products: <code>searchParts</code>, <code>searchMachines</code>, <code>brandStats</code>. Swap its source for an API and no page changes.</td></tr></tbody></table>

## Data decisions to confirm

- **Supplier prices are not in the website.** They were left out of the public bundle on purpose and belong in the private admin database.
  
- **Rows 14–20 (SK120-5 … SK200-8)** have a blank brand cell in the PDF, sitting after SUMITOMO. They are listed under **Kobelco** by SK-series naming — please confirm.
  
- **"SUMITAMO"** in the PDF is shown as SUMITOMO. **"ZX2005G"** is shown as ZX200-5G; searching the original spelling still finds it.
  
- SK120-5 / SK120-6 / SK135SR list **FJ-3018** in the _fuel filter_ column — kept exactly as written.
  
- Product images are representative per category until real photos are uploaded.
  

## Admin (next phase)

- **Parts**: add / edit / delete, part number, category, description, availability, images.
  
- **Brands & models**: add brands, models and engines; link parts to models.
  
- **Import**: CSV / Excel upload mapped to `brand, model, engine, category, part_number` (same shape as the PDF extraction).
  
- **Pricing**: supplier cost stays admin-only; optional public price per part.
  
- **Inquiries**: form submissions and WhatsApp-tagged leads, with status.
  

Suggested backend: a Postgres database (e.g. Supabase) with tables `brands`, `machine_models`, `categories`, `parts`, `part_fitments`, `supplier_prices` (private), `inquiries`.

## Placeholders to replace

Phone, WhatsApp number, email and address are placeholders — set them in the Contact screen's controls or in `data/company`.
