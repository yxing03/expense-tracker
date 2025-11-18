# Data Export - User Guide

> **For Developers:** Technical details at [Technical Documentation](../dev/data-export.md)

## What is Data Export?

The Data Export feature lets you download your expense data so you can:
- **Back up your records** - Keep a safe copy of your financial data
- **Use in other programs** - Open in Excel, Google Sheets, or accounting software
- **Share with others** - Send to your accountant, spouse, or financial advisor
- **Analyze your spending** - Create custom reports and visualizations
- **Prepare taxes** - Generate reports for tax filing

## Available Versions

We offer three different export experiences to match your needs:

| Version | Best For | Key Features |
|---------|----------|--------------|
| **Simple** | Quick backups | One-click CSV download |
| **Advanced** | Detailed reports | Multiple formats, filters, preview |
| **Cloud** | Collaboration | Email, sharing, cloud integration |

Choose the version that matches your workflow!

---

## Version 1: Simple Export (Quick & Easy)

Perfect for: Quick backups, simple CSV downloads

![Simple export button](../assets/screenshots/data-export-v1-button.png)
<!-- TODO: Add screenshot of green "Export CSV" button -->

### How to Use

**Step 1:** Click the green **"Export CSV"** button in the top right

**Step 2:** Your browser will download the file (usually goes to your Downloads folder)

**Step 3:** Open the file in Excel, Google Sheets, or Numbers

**That's it!** Your expenses are now in a spreadsheet.

### What You Get

- **Filename:** `expenses-2025-10-27.csv` (includes today's date)
- **Columns:** Date, Category, Description, Amount
- **All expenses:** Every record you've entered

### Tips

💡 **Open in Excel:** Double-click the downloaded file
💡 **Open in Google Sheets:** Upload to Google Drive, then open
💡 **Quick backup:** Do this monthly to keep archives

---

## Version 2: Advanced Export (Power User)

Perfect for: Filtered reports, multiple formats, professional analysis

![Advanced export modal](../assets/screenshots/data-export-v2-modal.png)
<!-- TODO: Add screenshot of export modal -->

### How to Use

#### Quick Start

**Step 1:** Click **"Advanced Export"** button (gradient blue button in header)

![Advanced export button](../assets/screenshots/data-export-v2-button.png)
<!-- TODO: Add screenshot -->

**Step 2:** Choose your export format

![Format selection](../assets/screenshots/data-export-v2-formats.png)
<!-- TODO: Add screenshot of CSV/JSON/PDF options -->

- **CSV** - For Excel and Google Sheets
- **JSON** - For developers and data analysis
- **PDF** - For printable reports

**Step 3:** (Optional) Customize your export with filters

**Step 4:** Click the **"Export [FORMAT]"** button

**Step 5:** Find your file in Downloads folder

### Advanced Features

#### 1. Date Range Filtering

Export only expenses from a specific time period:

![Date range filter](../assets/screenshots/data-export-v2-date-range.png)
<!-- TODO: Add screenshot -->

1. Click on **"Start Date"** to pick a start date
2. Click on **"End Date"** to pick an end date
3. Only expenses in this range will be exported

**Example:** Export only January 2025 expenses for tax purposes

#### 2. Category Filtering

Export only specific spending categories:

![Category filter](../assets/screenshots/data-export-v2-categories.png)
<!-- TODO: Add screenshot -->

1. **Select All** - Includes all categories (default)
2. **Deselect All** - Uncheck everything, then pick specific ones
3. **Individual selection** - Check/uncheck categories you want

**Example:** Export only "Food" and "Entertainment" for budgeting

#### 3. Custom Filename

Give your export a descriptive name:

![Filename input](../assets/screenshots/data-export-v2-filename.png)
<!-- TODO: Add screenshot -->

1. Type your desired filename (e.g., "january-2025-expenses")
2. The file extension (.csv, .json, .pdf) is added automatically

#### 4. Data Preview

See exactly what will be exported before downloading:

![Preview table](../assets/screenshots/data-export-v2-preview.png)
<!-- TODO: Add screenshot -->

1. Click **"Show Preview"**
2. Review the first 10 records
3. Verify your filters are working correctly

#### 5. Export Summary

Real-time stats about your export:

- **Records to Export:** How many expenses match your filters
- **Total Amount:** Sum of all filtered expenses

If you see "0 records", adjust your filters!

### Export Format Guide

#### CSV (Recommended for Most Users)

**Best for:**
- Opening in Excel or Google Sheets
- Creating pivot tables
- Basic analysis

**Contains:**
- Date, Category, Description, Amount
- One expense per row
- Headers in first row

**Example use:** "I want to create a monthly budget spreadsheet"

#### JSON (For Developers)

**Best for:**
- Custom data analysis
- Integration with other tools
- Preserving metadata

**Contains:**
- All expense data
- Export date and time
- Filter settings used
- Summary statistics

**Example use:** "I want to import this into my custom dashboard"

#### PDF (For Printing/Sharing)

**Best for:**
- Printable reports
- Sharing with non-technical people
- Professional documentation

**Contains:**
- Formatted table with all data
- Export date
- Summary totals
- Professional styling

**Example use:** "I need a report for my accountant"

### Common Workflows

#### Monthly Budget Review

1. Set **Start Date** to first of the month
2. Set **End Date** to last of the month
3. Choose **PDF** format
4. Export and review spending

#### Tax Preparation

1. Set date range to tax year (e.g., Jan 1 - Dec 31, 2024)
2. Select tax-deductible categories
3. Choose **CSV** to open in Excel
4. Add tax calculations in spreadsheet

#### Quarterly Business Report

1. Filter by quarter dates
2. Choose **PDF** for professional look
3. Review summary totals
4. Share with stakeholders

---

## Version 3: Cloud Export Hub (Enterprise)

Perfect for: Teams, automation, cloud integration, sharing

![Cloud export hub](../assets/screenshots/data-export-v3-hub.png)
<!-- TODO: Add screenshot of cloud hub modal -->

### How to Use

**Step 1:** Click **"Cloud Export Hub"** button (purple-blue-cyan gradient)

**Step 2:** Choose from five powerful tabs:

- 📧 **Quick Share** - Email reports or create shareable links
- ☁️ **Integrations** - Export to Google Sheets, Dropbox, etc.
- 📑 **Templates** - Pre-built reports for specific purposes
- ⏰ **Auto Backup** - Schedule automatic exports
- 📜 **History** - See all your past exports

### Quick Share Tab

#### Send via Email

![Email export](../assets/screenshots/data-export-v3-email.png)
<!-- TODO: Add screenshot -->

1. Enter your email address
2. Click **"Send"**
3. Check your inbox in a few minutes

**What you'll receive:** A formatted expense report as an attachment

#### Create a Shareable Link

![Shareable link](../assets/screenshots/data-export-v3-link.png)
<!-- TODO: Add screenshot -->

1. Click **"Generate Link"**
2. Wait 1 second for link to be created
3. Click **"Copy"** to copy to clipboard
4. Share the link with anyone

**Security:** Links expire after 7 days

#### QR Code Sharing

![QR code](../assets/screenshots/data-export-v3-qr.png)
<!-- TODO: Add screenshot -->

1. Generate a shareable link first
2. Click **"Show QR Code"**
3. Scan with phone camera to open the data

**Great for:** Quickly viewing on mobile, sharing in presentations

### Cloud Integrations Tab

Export directly to your favorite cloud services:

#### Google Sheets (Connected)

![Google Sheets integration](../assets/screenshots/data-export-v3-sheets.png)
<!-- TODO: Add screenshot -->

1. Click **"Export Now"** on Google Sheets card
2. Wait 2 seconds
3. Your data syncs to a live spreadsheet

**Benefits:**
- Always up-to-date
- Collaborate with others
- Use Google Sheets formulas

#### Dropbox (Connected)

![Dropbox integration](../assets/screenshots/data-export-v3-dropbox.png)
<!-- TODO: Add screenshot -->

1. Click **"Export Now"** on Dropbox card
2. File saves to `/Expenses/` folder
3. Access from any device

**Benefits:**
- Automatic backup
- Version history
- Cross-device sync

#### OneDrive & Notion (Setup Required)

Click **"Connect Account"** to set up these integrations.

### Templates Tab

Pre-configured reports for specific purposes:

![Export templates](../assets/screenshots/data-export-v3-templates.png)
<!-- TODO: Add screenshot -->

#### 💰 Tax Report

**Format:** PDF
**Best for:** Annual tax filing
**Includes:** IRS-ready expense report with categories and totals

**How to use:**
1. Click **"Generate Report"** on Tax Report card
2. Wait for PDF to generate
3. Download and give to your accountant

#### 📈 Monthly Summary

**Format:** PDF + Charts
**Best for:** Executive overviews
**Includes:** Month-by-month breakdown with trends and insights

#### 🥧 Category Analysis

**Format:** Excel + Charts
**Best for:** Deep spending analysis
**Includes:** Category totals, counts, averages, percentages

#### 📋 Budget Review

**Format:** PDF
**Best for:** Budget planning
**Includes:** Actual spending vs budget with variance analysis

### Auto Backup Tab

Set up automatic exports to never lose data:

![Auto backup](../assets/screenshots/data-export-v3-schedule.png)
<!-- TODO: Add screenshot -->

**Step 1:** Toggle **"Enable Automatic Backups"** to ON

**Step 2:** Choose frequency:
- Daily at 11:00 PM
- Weekly on Sunday
- Monthly on 1st
- Real-time (every change)

**Step 3:** Select destinations:
- ✅ Google Sheets
- ✅ Dropbox
- ☐ Email me a copy

**Step 4:** Click **"Save Backup Settings"**

**What happens next:** Your expenses automatically export on schedule!

### History Tab

View all your past exports:

![Export history](../assets/screenshots/data-export-v3-history.png)
<!-- TODO: Add screenshot -->

**For each export, see:**
- Export type (Google Sheets, Email, etc.)
- Destination (where it went)
- When it happened
- How many records
- Status (completed, processing, failed)

**Statistics shown:**
- Total exports
- Successful exports
- Total records exported

---

## Troubleshooting

### "No expenses to export"

**Problem:** Button is disabled or showing this message

**Solutions:**
- Add at least one expense first
- Check that you're on the correct page
- Refresh the page and try again

### "No expenses match the current filters" (V2)

**Problem:** Your filters are too restrictive

**Solutions:**
- Clear date range filters
- Select more categories
- Click "Select All" for categories
- Adjust date range to include more data

### File won't open in Excel

**Problem:** CSV file shows garbled data or won't open

**Solutions:**
1. Right-click the file → "Open with" → Choose Excel
2. In Excel: File → Import → Text File → Select the CSV
3. Make sure file extension is `.csv` (not `.txt`)

### PDF looks wrong

**Problem:** PDF formatting is off or incomplete

**Solutions:**
- Try with fewer records (split into smaller exports)
- Check if you have the latest browser version
- Try a different browser (Chrome recommended)

### Shareable link doesn't work (V3)

**Problem:** Link shows error or won't load

**Solutions:**
- Check if link has expired (7-day limit)
- Copy the entire link (don't cut off characters)
- Try generating a new link

### Cloud integration not working (V3)

**Problem:** Export to Google Sheets/Dropbox fails

**Solutions:**
- Click "Connect Account" if showing "Setup Required"
- Check your internet connection
- Try disconnecting and reconnecting the service

---

## Frequently Asked Questions

### Which format should I use?

- **Excel/Sheets analysis** → CSV
- **Custom programming** → JSON
- **Printing/sharing** → PDF
- **Tax filing** → PDF (Tax Report template)

### Can I export the same data multiple times?

Yes! Export as many times as you want in any format.

### Will my data be private?

- **V1 & V2:** Everything stays on your device (no cloud)
- **V3:** Only you can access your data via secure authentication

### Can I export someone else's data?

No. You can only export your own expenses that you've entered.

### How do I import the data back?

Currently, this is export-only. You cannot re-import data.
See [Technical Documentation](../dev/data-export.md) for API details if you need this feature.

### What's the difference between versions?

- **V1:** Fastest, simplest, CSV only
- **V2:** More formats, filters, preview
- **V3:** Cloud features, sharing, automation

Use the version that matches your needs! They all export the same core data.

### Can I schedule automatic exports?

Yes, in **Version 3** (Cloud Export Hub) → **Auto Backup** tab

### Is there a limit to how much I can export?

No hard limit, but very large exports (10,000+ records) may be slow.
For best performance, use filters to export smaller chunks.

### Can I customize the columns in CSV?

Not currently. CSV always includes: Date, Category, Description, Amount.
See [Technical Documentation](../dev/data-export.md#extending-the-feature) if you're a developer and want to add this.

---

## Tips & Best Practices

### 💡 Backup Regularly

Set up automatic monthly backups using V3's Auto Backup feature or manually export at the end of each month.

### 💡 Use Descriptive Filenames

Instead of `expense-export.csv`, use `2025-01-january-expenses.csv` for better organization.

### 💡 Filter Before Large Exports

For large datasets, use date range and category filters to create focused reports rather than exporting everything.

### 💡 Preview Before Exporting

Always check the preview (V2) to make sure your filters are working correctly before clicking export.

### 💡 Keep Multiple Formats

For important reports, export both CSV (for analysis) and PDF (for archiving/printing).

### 💡 Use Templates for Specific Tasks

V3 templates are pre-configured for common scenarios (taxes, budgeting, etc.) - use them instead of custom exports.

### 💡 Share Links Instead of Files

Use V3's shareable links instead of emailing files - they're easier to update and more secure.

---

## Need More Help?

- **Technical questions:** See [Developer Documentation](../dev/data-export.md)
- **Report a bug:** [GitHub Issues](https://github.com/your-repo/issues)
- **Feature requests:** Contact the development team
- **General support:** Check the main application FAQ

---

*Last Updated: October 27, 2025*
*User Guide Version: 1.0*
