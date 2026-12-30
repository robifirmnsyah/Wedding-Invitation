import { isAdmin } from "@/lib/require-admin";
import { NextResponse } from "next/server";
import { syncExistingWishesToRsvp } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";

export async function POST() {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const result = await syncExistingWishesToRsvp();
    return NextResponse.json({ success: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyinkronkan RSVP." },
      { status: 500 },
    );
  }
}
