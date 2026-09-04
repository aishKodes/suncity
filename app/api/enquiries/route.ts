import { NextResponse } from "next/server";
import { z } from "zod";

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(24),
  email: z.union([z.literal(""), z.email()]).optional(),
  eventType: z.string().trim().min(2).max(80),
  expectedGuests: z.coerce.number().int().positive().max(10000),
  preferredDate: z.iso.date(),
  message: z.string().trim().max(2000).optional(),
  companyWebsite: z.string().max(0).optional(),
  startedAt: z.coerce.number(),
});

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ message: "Please check the form and try again." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please complete the required fields correctly." }, { status: 400 });
  }

  if (Date.now() - parsed.data.startedAt < 1_500) {
    return NextResponse.json({ message: "Please wait a moment, then submit again." }, { status: 429 });
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { message: "Online delivery is being connected. Please call or WhatsApp the hotel and the team will help immediately." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "venue-enquiry", submittedAt: new Date().toISOString(), ...parsed.data }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: "We could not send your enquiry just now. Please call or WhatsApp the hotel instead." },
      { status: 502 },
    );
  }
}
