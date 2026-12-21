// app/api/sites/[id]/route.ts — update a site (currently just gscSiteUrl)
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { getSession } from "@/lib/admin";
import Site from "@/models/Site";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();

  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as {
    gscSiteUrl?: string;
  };

  const update: Record<string, unknown> = {};
  if (typeof body.gscSiteUrl === "string") {
    const trimmed = body.gscSiteUrl.trim();
    update.gscSiteUrl = trimmed || null;
  }

  if (Object.keys(update).length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  const site = await Site.findByIdAndUpdate(id, { $set: update }, { new: true }).lean();
  if (!site) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { publishKey: _pk, gscRefreshToken: _gt, ...safe } = site as Record<
    string,
    unknown
  > & { publishKey?: string; gscRefreshToken?: string | null };

  return NextResponse.json({
    site: {
      ...safe,
      hasPublishKey: !!_pk,
      hasGscToken: !!_gt,
    },
  });
}