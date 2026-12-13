# Customer Lead Management and Sales Analysis

A responsive CRM-style dashboard built with **HTML, CSS and JavaScript**. It helps a training institute or small sales team record customer enquiries, track follow-ups, monitor the sales pipeline and understand conversion performance.

## Features

- Dashboard with total leads, interested leads, converted leads, pending follow-ups and conversion rate.
- Lead management: add, edit, delete, search and filter customer records.
- Sales pipeline with stages: New, Interested, Qualified, Proposal, Negotiation, Converted and Lost.
- Reports and charts for lead status, sources, courses and monthly lead activity.
- Lead source performance table and CSV export.
- Sample data to explore the dashboard immediately.
- Browser `localStorage` persistence: changes remain in the same browser on the same device.
- Responsive layout for desktop, tablet and mobile.

## Project structure

```text
customer-lead-management-sales-analysis/
├── index.html       # Dashboard layout and pages
├── style.css        # Responsive dashboard styling
├── script.js        # Sample data, CRUD, filters, charts and CSV export
└── README.md        # Project documentation
```

## Run locally

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension (optional).
4. Right-click `index.html` and select **Open with Live Server**.
5. The dashboard opens in your browser.

You can also double-click `index.html` to open it, although Live Server is recommended while editing.

## Deploy using GitHub Pages (free for a public repository)

1. Sign in to [GitHub](https://github.com/).
2. Create a new repository named `customer-lead-management-sales-analysis`.
3. Keep it Public if you want to use GitHub Pages on the free plan.
4. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository's root folder.
5. Open the repository **Settings**.
6. Select **Pages** from the left sidebar.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait for GitHub Pages to publish. Refresh the Pages settings page and open the published URL shown there. It will usually look like:
   `https://YOUR-USERNAME.github.io/customer-lead-management-sales-analysis/`

Every time you push changes to the selected branch, GitHub Pages republishes the site.

## Push updates from VS Code

Open the project folder in VS Code, then use Terminal:

```bash
git init
git add .
git commit -m "Initial customer lead management project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/customer-lead-management-sales-analysis.git
git push -u origin main
```

For later updates:

```bash
git add .
git commit -m "Update CRM dashboard"
git push
```

If the repository already contains files and is already connected to Git, do not repeat `git init` or `git remote add origin`.

## How the project works

1. The user opens the dashboard and reviews the KPI cards and charts.
2. The user selects **Add new lead** and enters customer name, contact, interested course, lead source, status, follow-up date, assigned person and estimated value.
3. JavaScript validates the required fields and saves the record in the browser's local storage.
4. The dashboard recalculates lead totals, interested and converted counts, pending follow-ups and conversion percentage.
5. The lead appears in the CRM table and in the matching sales-pipeline stage.
6. The user can search, filter, edit or delete records and export the lead list as a CSV file for Excel.

**Conversion rate formula**

`Conversion Rate = (Number of Converted Leads / Total Leads) × 100`

## Important limitations

This is a front-end demonstration project. GitHub Pages serves static files; it does not provide a database, secure login or shared multi-user storage. Data is stored only in the browser's local storage. It will not automatically sync between different browsers or devices, and clearing browser data can remove saved leads. For a production CRM, add a backend API, database, authentication, authorization and server-side validation.

The charts use Chart.js from a CDN, so an internet connection is needed for chart rendering. Google Fonts is also loaded online.

## Technologies

- HTML5
- CSS3 (Grid, Flexbox and responsive media queries)
- JavaScript (DOM manipulation, array methods, localStorage, CSV Blob download)
- Chart.js
- Git and GitHub Pages

## Resume description

**Customer Lead Management and Sales Analysis | HTML, CSS, JavaScript, Chart.js**

- Developed a responsive CRM dashboard to manage customer enquiries, track lead status and organize follow-up activities.
- Implemented add, edit, delete, search and filter operations with browser local storage for lead record persistence.
- Created interactive sales analytics charts to visualize lead distribution, lead sources, course interest and conversion performance.
- Added KPI calculations and CSV export to support basic sales reporting and data analysis.
