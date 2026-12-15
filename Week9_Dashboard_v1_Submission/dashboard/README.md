# B2B Marketplace Analytics Dashboard v1

A standalone, responsive dashboard built from the supplied B2B order, customer-profile and product-catalogue datasets.

## Dashboard contents
- Filterable order KPIs (year and order category)
- GMV, order count, unique buyers/sellers, AOV, on-time delivery, average delivery days, repeat-buyer share and return-unit rate
- Product gross margin and aggregate inventory cover
- Monthly GMV trend and category GMV comparison
- RFM buyer segments and quarterly cohort repeat activity
- Payment-term performance and low-stock product view
- Eight statistical tests with Benjamini-Hochberg adjusted q-values
- Data-quality warnings and lead-scoring readiness statement
- Complete baseline and deep-dive KPI definition registers

## Open locally
Open `index.html` in a modern browser. The dashboard is self-contained and does not require a server or external chart library.

## Publish with GitHub Pages
1. Upload the **contents** of the project folder to the root of a GitHub repository. Ensure `index.html` is in the repository root.
2. In the repository, open **Settings -> Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Wait for GitHub Pages deployment to finish. The public URL will be:
   `https://<github-username>.github.io/<repository-name>/`

Use that actual URL in the internship milestone's **Live URL / Repository Link** field.

## Data and interpretation notes
- Order history spans 2023-01-02 to 2024-12-31 (600 records, 187 buyers, 80 sellers).
- GMV is the sum of `total_value_inr` in the order extract. It is not a revenue-recognition or profit measure.
- Product gross margin is an unweighted mean across 50 catalogued SKUs because unit sales linked to the product catalogue are not provided.
- Customer profile churn has only six positive labels out of 200, and 42 purchase-date sequence anomalies. Do not use this field as a lead-conversion label.
- Lead-level predictor fields (industry, company size, enquiry type, response time, RFQ count) and a verified lead-conversion target are absent. Lead-model AUC and false-positive rate are therefore not calculable.
- Cohort cells marked with an em dash are not observable because the order extract ends at 2024-12-31; these are not zero-retention values.
- No exploratory statistical test was significant at 5% after Benjamini-Hochberg correction. Differences shown in the dashboard are descriptive.

## Version
Dashboard v1.0 | Prepared 2026-12-15
