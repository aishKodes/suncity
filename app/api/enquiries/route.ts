import { NextResponse } from "next/server";
import { z } from "zod";

const enquirySchema = z.object({
  kind: z.enum(["contact", "venue"]).default("venue"),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(24),
  email: z.union([z.literal(""), z.email()]).optional(),
  eventType: z.string().trim().min(2).max(80),
  expectedGuests: z.coerce.number().int().positive().max(10000),
  preferredDate: z.iso.date(),
  message: z.string().trim().max(2000).optional(),
  companyWebsite: z.string().max(0).optional(),
  startedAt: z.coerce.number().finite().positive(),
});

export function GET() {
  return NextResponse.json(
    { online: Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim()) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please complete the required fields correctly." },
      { status: 400 },
    );
  }

  if (Date.now() - parsed.data.startedAt < 1_500) {
    return NextResponse.json(
      { message: "Please wait a moment, then submit again." },
      { status: 429 },
    );
  }

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  if (parsed.data.kind === "venue" && parsed.data.preferredDate < today) {
    return NextResponse.json(
      { message: "Please choose today or a future date for your occasion." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        message:
          "Your enquiry could not be delivered online. Please call the hotel or send the details by email.",
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        type:
          parsed.data.kind === "contact" ? "contact-enquiry" : "venue-enquiry",
        submittedAt: new Date().toISOString(),
        ...parsed.data,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        message:
          "We could not send your enquiry just now. Please call or email the hotel instead.",
      },
      { status: 502 },
    );
  }
}
