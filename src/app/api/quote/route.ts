import { NextResponse } from "next/server";
import { validateQuoteForm, type QuoteFormValues } from "@/lib/quoteValidation";

export const runtime = "nodejs";

// Quote intake endpoint. This is intentionally not wired to a live email
// service or CRM yet — set QUOTE_WEBHOOK_URL (or add a provider integration
// below, e.g. Resend/SendGrid/HubSpot) to forward submissions for real.
// Until then this route validates and logs the submission server-side and
// tells the client honestly that it was not delivered, rather than
// pretending the request succeeded.
export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Could not read the submitted form data." },
      { status: 400 }
    );
  }

  const values: QuoteFormValues = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    propertyType: String(formData.get("propertyType") ?? ""),
    service: String(formData.get("service") ?? ""),
    location: String(formData.get("location") ?? ""),
    description: String(formData.get("description") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    preferredContact: String(formData.get("preferredContact") ?? ""),
  };

  const errors = validateQuoteForm(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const photos = formData.getAll("photos").filter((p): p is File => p instanceof File && p.size > 0);
  const photoNames = photos.map((p) => p.name);

  const webhookUrl = process.env.QUOTE_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, photoNames, receivedAt: new Date().toISOString() }),
      });
      if (!forwardRes.ok) throw new Error(`Webhook responded ${forwardRes.status}`);
      return NextResponse.json({ ok: true, delivered: true });
    } catch (err) {
      console.error("[quote] failed to forward submission to webhook:", err);
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          message:
            "We received your request but could not forward it automatically. Please call or email us directly.",
        },
        { status: 502 }
      );
    }
  }

  // No delivery channel configured yet — log rather than silently drop, and
  // tell the caller the truth about delivery status.
  console.info("[quote] submission received (no delivery channel configured):", {
    ...values,
    photoNames,
  });

  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      message:
        "Thanks — your request was captured, but our online quote system isn't connected to email yet. Please call or email us directly and we'll help right away.",
    },
    { status: 200 }
  );
}
