# CoolSaga — Business & Feature Inventory (Phase 2)

## 1. Brand & Positioning
- **Brand Name**: CoolSaga
- **Tagline**: "Cool Air. Clean Ducts. Total Peace of Mind."
- **Domain**: `https://www.coolsaga.in`
- **Positioning**: Complete Air Conditioning, HVAC Solutions & Professional Duct Cleaning Services (equipment supply, trading, import/export, distribution, installation, repair, maintenance, robotic & normal duct cleaning, kitchen exhaust cleaning, pipeline/chilled-water cleaning, AHU cleaning, DG stack cleaning, IAQ testing, technical consultancy).
- **Non-Manufacturing Rule**: Strictly no manufacturing, factory production, or plant production claims.

## 2. Contact & Location (Single Source of Truth: `src/config/company.js`)
- **Email**: `coolsaga@zohomail.in`
- **Phones**: `+91 8604359887`, `+91 8639123062`
- **Address**: Shop 27 & 28, 1st Floor, Satyam Arcade Building, Rajkot Highway, Tal Sanand, Moraiya, Ahmedabad - 382213, Gujarat, India.

## 3. Capabilities Synthesized from Approved Reference Websites
- **From `vrfhomes.com`**:
  - Whole-home & commercial VRF/VRV central air conditioning, concealed ducted systems, smart multi-zone controls, inverter technology, equipment supply & brand partnerships, residential & commercial installation/AMC.
- **From `roboticductcleaning.com`**:
  - Robotic CCTV duct inspection & robotic duct cleaning, normal HVAC duct cleaning, commercial kitchen exhaust & hood degreasing (NFPA 96 guidance), industrial pipeline hydro-cleaning, chilled water system flushing, AHU coil/chamber cleaning, DG exhaust stack cleaning, Indoor Air Quality (IAQ) testing, before/after visual documentation.
- **From `keralamaircon.com`**:
  - Integrated HVAC product trading/distribution + engineering installation + preventive maintenance + indoor air hygiene across healthcare, hospitality, IT parks, pharma, malls, corporate offices, and residential buildings.

## 4. Complete Route & Feature Map
- **Homepage (`/`)**: 13 sections (Hero Banner, Company Introduction, 4 Business Divisions, 12 Core Services, 9 Featured Product Categories, Why Choose CoolSaga, 12 Industries Served, Featured Projects, HVAC Brands, Verified Customer Highlights, Latest Blogs, Final CTA, Footer).
- **About Us (`/about`)**: Overview, Vision, Mission, Business Activities, HVAC & Air Quality Expertise, Safety & Quality Approach, Why Choose CoolSaga (no fabricated stats/awards).
- **HVAC Solutions (`/hvac-solutions` + 9 dedicated pages)**: Residential AC, Commercial AC, VRF/VRV Systems, Central Air Conditioning, HVAC Installation, HVAC Maintenance, Ventilation, Chillers, AHU & FCU.
- **Products Catalogue (`/products`, `/product-category/:slug`, `/products/:slug`)**: 12 categories, filterable catalogue, technical specifications, features, applications, and direct Product Enquiry / WhatsApp integration (no e-commerce checkout).
- **Services (`/services` + 10 dedicated pages)**: Robotic Duct Cleaning, Normal Duct Cleaning, CCTV Duct Inspection, Kitchen Exhaust Cleaning, Pipeline Cleaning, Chilled Water Cleaning, AHU Cleaning, DG Stack Cleaning, Indoor Air Quality Testing, Annual Maintenance Contracts.
- **Industries (`/industries`, `/industries/:slug`)**: 12 dedicated industry pages.
- **Projects (`/projects`, `/projects/:slug`)**: Project portfolio with before/after visual comparisons and scope/methodology.
- **Blog (`/blog`, `/blog/:slug`)**: Searchable, category-filterable articles with reading time and social sharing.
- **Contact & Legal (`/contact`, `/request-a-quote`, `/privacy-policy`, `/terms-and-conditions`, `*` 404)**.

## 5. Forms, Database & Notifications
- **5 Validated Forms**: General Contact, Request a Quote, Product Enquiry, Duct Cleaning Enquiry (with optional file attachment), HVAC Installation Enquiry.
- **Backend**: Supabase PostgreSQL (`enquiries`, `contact_messages`, `product_enquiries`, `service_enquiries`) with strict Row Level Security (anonymous INSERT only; no public SELECT/UPDATE/DELETE) + Web3Forms email delivery to `coolsaga@zohomail.in` (independent error handling so DB records are never lost).
- **No Admin Dashboard**: Public-facing corporate website only.
