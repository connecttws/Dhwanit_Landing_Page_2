import { google } from "googleapis";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Validate required fields
    const {
      name,
      email,
      phone,
      city,
      gender,
      profession,
      preferredTime,
      challenge,
    } = body;

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !city?.trim() || !gender?.trim()) {
      return NextResponse.json(
        { error: "Name, email, phone, city, and gender are required." },
        { status: 400 }
      );
    }

    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const sheetRange = process.env.GOOGLE_SHEET_RANGE || "Sheet1!A:I";

    // If Google Sheet ID or credentials are not configured yet, succeed gracefully
    if (!clientEmail || !privateKey || !sheetId || sheetId === "your_google_sheet_id_here") {
      console.warn(
        "[Google Sheets]: GOOGLE_SHEET_ID or Service Account credentials not configured in .env.local. Lead not written to Sheets."
      );
      return NextResponse.json(
        {
          success: true,
          sheetConnected: false,
          message: "Consultation received. Configure GOOGLE_SHEET_ID in .env.local to sync with Google Sheets.",
        },
        { status: 200 }
      );
    }

    // 2. Authenticate with Google using Service Account
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // 3. Append a new row to the Google Sheet (Columns A to I)
    // Columns: Timestamp | Name | Email | Phone | City | Gender | Profession | Preferred Time | Primary Health Challenge
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: sheetRange,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            name.trim(),
            email.trim(),
            phone.trim(),
            city.trim(),
            gender.trim(),
            profession || "—",
            preferredTime || "—",
            challenge || "—",
          ],
        ],
      },
    });

    return NextResponse.json({ success: true, sheetConnected: true }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[Google Sheets API Error]:", message);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again later." },
      { status: 500 }
    );
  }
}
