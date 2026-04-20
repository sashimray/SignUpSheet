# Offline Sign-Up Sheet

A self-contained, offline-first sign-up form designed for use at an event counter. No server, no login, no internet required to collect responses.

---

## Use Case 
### Ben Photography — APA Gala
This form is intended to run on a single laptop or desktop at an event counter. Attendees walk up, fill in their details, and hit Submit. The organiser does not need to be present — the form resets automatically after each submission.

**Collected fields:**
- Full Name
- Email Address
- Would you like a print? (Yes / No)
- If Yes — How many copies?

Responses are written directly to a CSV file on the computer's local disk. At the end of the event, the organiser can export the data to Excel or sync it to a Google Sheet.

---

## Setup

### 1. Files required

Place the following files in the same folder:

```
SignUp Sheet/
├── index.html          ← the sign-up form (open this in Chrome)
├── xlsx.full.min.js    ← SheetJS library (required for Excel export)
├── apps-script.gs      ← reference code for Google Sheets sync (optional)
└── README.md
```

### 2. Download SheetJS (one-time, requires internet)

SheetJS is needed for the **Export to Excel** feature. Download it once while online and place it in the same folder as `index.html`.

1. Visit: `https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js`
2. Save the file as `xlsx.full.min.js` into the `SignUp Sheet/` folder

Once downloaded, Excel export works fully offline.

### 3. Open the form

Open `index.html` in **Google Chrome** or **Microsoft Edge**.

> Safari and Firefox are not supported — they lack the File System Access API needed to save directly to disk.

### 4. Select a data file

On first use, click **Select Data File** in the banner at the top of the page.

- To start fresh: type a new filename (e.g. `gala_signups.csv`) and click Save
- To resume a previous session: select the existing CSV file

The banner turns green when a file is linked. Every submission is written to disk immediately.

**On page refresh:** the browser remembers the last file. The banner will prompt you to click **Resume Session** to re-grant access — no file picker re-appears.

### 5. Collect sign-ups

The form is ready to use. After each submission it resets automatically, ready for the next attendee.

### 6. Export data

Open the **Admin Panel** at the bottom of the page to view all submissions and access export options:

| Button | What it does |
|--------|-------------|
| Export to Excel | Downloads a `.xlsx` file of all submissions (works offline) |
| Sync to Google Sheets | Sends unsynced entries to a Google Sheet (requires internet + setup below) |

---

## Google Sheets Sync (Optional)

This requires a one-time setup and an active internet connection when syncing.

### Step 1 — Create a Google Sheet

Open Google Sheets and create a new spreadsheet.

### Step 2 — Add the Apps Script

1. In the spreadsheet, go to **Extensions > Apps Script**
2. Delete all existing code
3. Copy and paste the entire contents of `apps-script.gs`
4. Click **Save**

### Step 3 — Deploy as a Web App

1. Click **Deploy > New deployment**
2. Click the gear icon next to "Type" and select **Web app**
3. Set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, then **Authorise** when prompted
5. Copy the **Web App URL** shown at the end

### Step 4 — Paste the URL into the form

Open `index.html` in a text editor, find this line near the top of the `<script>` block:

```js
APPS_SCRIPT_URL: "",
```

Paste your URL between the quotes:

```js
APPS_SCRIPT_URL: "https://script.google.com/macros/s/YOUR_ID_HERE/exec",
```

Save the file. The **Sync to Google Sheets** button will now send entries to your sheet under a tab called **Sign-Ups**.

> Sync is safe to run multiple times — only entries not yet synced are sent. No duplicates.

---

## Limitations

### Browser support
Only **Google Chrome** and **Microsoft Edge** are supported. The file-saving feature relies on the File System Access API, which Safari and Firefox do not support. In unsupported browsers, submissions are held in memory only and will be lost on refresh.

### Requires a user gesture to resume
After a page refresh, the browser requires a single button click (**Resume Session**) before re-granting file access. This is a browser security requirement and cannot be bypassed.

### File System Access API is local only
The CSV file is saved on the computer running the form. It is not automatically backed up or shared. If the laptop is lost or the file is deleted before exporting, responses cannot be recovered.

### Google Sheets sync requires internet
The sync button only works when the computer has an active internet connection. Entries collected offline are queued and can be synced later.

### Google Apps Script URL is not secret
The Apps Script Web App URL is stored in plain text in `index.html`. Anyone who has access to the file can read the URL and post data to your sheet. This is acceptable for internal event use but the URL should not be shared publicly.

### Single device only
The form is designed to run on one device. Running the same `index.html` on multiple devices will produce separate CSV files — there is no automatic merging.

### No attendee-facing confirmation
This form is counter-operated. There is no confirmation email or receipt sent to attendees after submission.
