import { google } from "googleapis";
import { NextResponse } from "next/server";

/* CRM Forwarding Config (commented out while updating CRM tracker):
const CRM_KEY =
  process.env.CRM_LANDING_PAGE_KEY ||
  "bcl_pub_holistic-health-optimization-90d758-hq_new-testing-139005";
const CRM_API_URL =
  process.env.CRM_API_URL ||
  process.env.NEXT_PUBLIC_CRM_API_URL ||
  "https://dev-tws-crm-system.vercel.app/api/public/leads";
*/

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

    // Active Previous Full-Form Validation (restored)
    if (!name?.trim() || !email?.trim() || !phone?.trim() || !city?.trim() || !gender?.trim()) {
      return NextResponse.json(
        { error: "Name, email, phone, city, and gender are required." },
        { status: 400 }
      );
    }
    /* New 3-field form validation (uncomment if switching back to 3-field form + TWS Form System):
    if (!name?.trim() || !email?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { error: "Full Name, Email Address, and WhatsApp Number are required." },
        { status: 400 }
      );
    }
    */

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    // 2. Google Sheets writer
    const saveToGoogleSheets = async (): Promise<{
      connected: boolean;
      error?: string;
    }> => {
      const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
      const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
      const sheetId = process.env.GOOGLE_SHEET_ID;
      const sheetRange = process.env.GOOGLE_SHEET_RANGE || "Sheet1!A:I";

      if (
        !clientEmail ||
        !privateKey ||
        !sheetId ||
        sheetId === "your_google_sheet_id_here"
      ) {
        console.warn(
          "[Google Sheets]: GOOGLE_SHEET_ID or Service Account credentials not configured."
        );
        return { connected: false };
      }

      const auth = new google.auth.JWT({
        email: clientEmail,
        key: privateKey,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
      });

      const sheets = google.sheets({ version: "v4", auth });

      await sheets.spreadsheets.values.append({
        spreadsheetId: sheetId,
        range: sheetRange,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [
            [
              new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
              trimmedName,
              trimmedEmail,
              trimmedPhone,
              city?.trim() || "—",
              gender?.trim() || "—",
              profession || "—",
              preferredTime || "—",
              challenge || "—",
            ],
          ],
        },
      });

      return { connected: true };
    };

    /* 3. Server-side CRM forwarding (commented out while updating CRM tracker):
    const forwardToCRM = async (): Promise<{
      forwarded: boolean;
      status?: number;
      leadId?: string | null;
      error?: string;
    }> => {
      try {
        const crmRes = await fetch(CRM_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            landingPageKey: CRM_KEY,
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            city: city?.trim() || undefined,
            formData: {
              ...(profession ? { profession } : {}),
              ...(preferredTime ? { preferredTime } : {}),
              ...(challenge ? { challenge } : {}),
              ...(gender ? { gender } : {}),
            },
            landingPageUrl:
              request.headers.get("referer") || "http://localhost:3005",
          }),
        });

        if (!crmRes.ok) {
          const errText = await crmRes.text().catch(() => "");
          console.warn("[CRM Forward Warning]:", crmRes.status, errText);
          return { forwarded: false, status: crmRes.status, leadId: null, error: errText };
        }

        const crmJson = await crmRes.json().catch(() => null);
        const leadId = crmJson?.leadId ? String(crmJson.leadId) : null;

        return { forwarded: true, status: crmRes.status, leadId };
      } catch (crmErr) {
        const errMsg =
          crmErr instanceof Error ? crmErr.message : "Unknown CRM error";
        console.warn("[CRM Forward Warning]:", errMsg);
        return { forwarded: false, leadId: null, error: errMsg };
      }
    };

    const [sheetResult, crmResult] = await Promise.allSettled([
      saveToGoogleSheets(),
      forwardToCRM(),
    ]);

    const sheetOk =
      sheetResult.status === "fulfilled" && sheetResult.value.connected;
    const crmOk =
      crmResult.status === "fulfilled" && crmResult.value.forwarded;
    const crmStatus =
      crmResult.status === "fulfilled" ? crmResult.value.status : undefined;
    const leadId =
      crmResult.status === "fulfilled" ? (crmResult.value.leadId ?? null) : null;

    if (sheetResult.status === "rejected") {
      console.error(
        "[Google Sheets API Error]:",
        sheetResult.reason?.message || sheetResult.reason
      );
    }

    if (sheetResult.status === "rejected" && !crmOk) {
      return NextResponse.json(
        { error: "Failed to submit form. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        sheetConnected: sheetOk,
        crmForwarded: crmOk,
        crmStatus,
        leadId,
      },
      { status: 200 }
    );
    */

    const sheetResult = await saveToGoogleSheets();

    return NextResponse.json(
      {
        success: true,
        sheetConnected: sheetResult.connected,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[Contact API Error]:", message);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again later." },
      { status: 500 }
    );
  }
}
