import { createAdminClient } from "@/integrations/supabase/admin";
import { createClient } from "@/integrations/supabase/server";
import { sendPushToSubscriptions } from "@/services/notification.service";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title, body, url } = await request.json();

    if (!title || !body) {
      return NextResponse.json(
        { error: "Title and body are required" },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();
    const { data: subscriptions, error } = await adminClient
      .from("push_subscriptions")
      .select("endpoint, p256dh, auth")
      .eq("user_id", user.id);

    if (error) {
      console.error("Failed to fetch subscriptions:", error);
      return NextResponse.json(
        { error: "Failed to fetch subscriptions" },
        { status: 500 }
      );
    }

    if (!subscriptions.length) {
      return NextResponse.json({
        success: true,
        sent: 0,
        message: "No subscriptions found for this user",
      });
    }

    const payload = {
      title,
      body,
      data: url ? { url } : undefined,
    };

    const results = await sendPushToSubscriptions(subscriptions, payload);

    // Clean up expired subscriptions
    const expiredEndpoints = results
      .filter((r) => r.expired)
      .map((r) => r.endpoint);

    if (expiredEndpoints.length > 0) {
      await adminClient
        .from("push_subscriptions")
        .delete()
        .in("endpoint", expiredEndpoints);
    }

    const successful = results.filter((r) => r.success).length;

    return NextResponse.json({
      success: true,
      sent: successful,
      failed: results.length - successful,
      expired: expiredEndpoints.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
