// ============================================================
// Ben Photography APA Gala — Google Apps Script
// ============================================================
// HOW TO SET UP:
//
// 1. Open your Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Delete all existing code and paste this entire file
// 4. Click Save (disk icon or Ctrl+S)
// 5. Click Deploy > New deployment
// 6. Click the gear icon next to "Type" and select "Web app"
// 7. Set:
//      Description:   APA Gala Sign-Up
//      Execute as:    Me
//      Who has access: Anyone
// 8. Click Deploy, then Authorize when prompted
// 9. Copy the Web App URL shown at the end
// 10. Open index.html in a text editor, find CONFIG.APPS_SCRIPT_URL
//     and paste the URL there (between the quotes)
//
// The script will auto-create a tab called "Sign-Ups" with
// bold headers the first time a row is written.
// ============================================================

const SHEET_TAB_NAME = "Sign-Ups";

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    var ss    = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_TAB_NAME);

    // Create the tab if it doesn't exist yet
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_TAB_NAME);
    }

    // Add bold header row on first use
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Print?", "Copies"]);
      sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name      || "",
      data.email     || "",
      data.print     || "",
      data.copies    || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handles browser test visits and preflight checks
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "APA Gala Sign-Up endpoint is active." }))
    .setMimeType(ContentService.MimeType.JSON);
}
