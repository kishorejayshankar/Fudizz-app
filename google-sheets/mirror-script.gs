/**
 * Fudizz — Google Sheets mirror script (Apps Script)
 *
 * PURPOSE: Every dish post made in the Fudizz app is ALSO copied as one row
 * into this Google Sheet, so the founder can view/export data like Excel.
 * Supabase remains the real database; this Sheet is only a copy/mirror.
 *
 * SETUP (one time, ~3 minutes, in YOUR Google account):
 * 1. Go to https://sheets.google.com -> Create a spreadsheet named "Fudizz Posts Mirror"
 * 2. Menu: Extensions -> Apps Script. Delete any existing code and paste this whole file. Save.
 * 3. Click Deploy -> New deployment -> gear icon -> type "Web app"
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    - Click Deploy (allow permissions if Google asks)
 * 4. Copy the Web app URL (ends with /exec) and give it to the developer
 *    to add in Vercel as environment variable: NEXT_PUBLIC_SHEETS_MIRROR_URL
 *
 * After that, new Fudizz posts automatically appear as rows in "Posts" sheet.
 */

function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Posts";
  var sh = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

  if (sh.getLastRow() === 0) {
    sh.appendRow([
      "Date & Time",
      "Author",
      "Handle",
      "Dish",
      "Place",
      "Neighbourhood",
      "Cuisine",
      "Community",
      "Spice (1-5)",
      "Textures",
      "Flavours",
      "Price",
      "Portion",
      "Liked",
      "Would Change",
      "Order Again",
    ]);
  }

  var d = JSON.parse(e.postData.contents);
  sh.appendRow([
    new Date(),
    d.author || "",
    d.handle || "",
    d.dish || "",
    d.place || "",
    d.neighbourhood || "",
    d.cuisine || "",
    d.community || "",
    d.spice || "",
    (d.textures || []).join(", "),
    (d.flavours || []).join(", "),
    d.price || "",
    d.portion || "",
    d.liked || "",
    d.change || "",
    d.again ? "Yes" : "No",
  ]);

  return ContentService.createTextOutput("OK");
}
