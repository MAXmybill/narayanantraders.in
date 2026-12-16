import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/data/products";
import { sendEnquiryEmail } from "@/lib/mailer";
import { enquiryPayloadSchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const requestLog = new Map<string, number[]>();
const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = requestLog.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

function generateEnquiryRef(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `NT-${randomDigits}`;
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many enquiries submitted recently. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Silent success for bot honeypot triggers
    if (
      typeof body?.honeypot === "string" &&
      body.honeypot.trim().length > 0
    ) {
      return NextResponse.json({
        success: true,
        enquiryRef: generateEnquiryRef(),
      });
    }

    const parsed = enquiryPayloadSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          success: false,
          error: firstIssue?.message || "Invalid enquiry details.",
        },
        { status: 400 }
      );
    }

    // Reconcile submitted items against canonical static catalog
    const verifiedItems = parsed.data.items.map((item) => {
      const canonical = productMap.get(item.id);
      if (!canonical) {
        return item;
      }
      return {
        ...item,
        name: canonical.name,
        category: canonical.category,
      };
    });

    const enquiryRef = generateEnquiryRef();

    await sendEnquiryEmail(
      {
        ...parsed.data,
        items: verifiedItems,
      },
      enquiryRef
    );

    return NextResponse.json({
      success: true,
      enquiryRef,
      message: "Enquiry sent successfully.",
    });
  } catch (error) {
    console.error("Failed to send enquiry email:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Unable to send enquiry right now. Please try again later.";

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
