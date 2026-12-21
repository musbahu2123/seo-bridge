// components/GscCell.tsx — GSC connection cell with edit + connect
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  siteId: string;
  gscSiteUrl: string;
  hasToken: boolean;
};

export function GscCell({ siteId, gscSiteUrl, hasToken }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [url, setUrl] = useState(gscSiteUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/sites/${siteId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gscSiteUrl: url.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || `HTTP ${res.status}`);
        return;
      }
      setEditing(false);
      startTransition(() => router.refresh());
    } catch (e) {
      setError(String((e as Error)?.message ?? e));
    } finally {
      setBusy(false);
    }
  }

  function connect() {
    window.location.href = `/api/oauth/google?site=${siteId}`;
  }

  // ── Connected ──
  if (hasToken) {
    return (
      <div className="space-y-1">
        <Badge variant="secondary">Connected</Badge>
        <div className="break-all text-xs text-muted-foreground">
          {gscSiteUrl || "—"}
        </div>
      </div>
    );
  }

  // ── Editing property URL ──
  if (editing) {
    return (
      <div className="space-y-1">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.resumetailorapp.com/  or  sc-domain:example.com"
          className="h-7 text-xs"
        />
        <div className="flex gap-1">
          <Button size="sm" onClick={save} disabled={busy}>
            {busy ? "Saving…" : "Save"}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setEditing(false);
              setUrl(gscSiteUrl);
              setError(null);
            }}
          >
            Cancel
          </Button>
        </div>
        {error && <div className="break-all text-xs text-red-600">{error}</div>}
      </div>
    );
  }

  // ── Has URL, not yet connected → ready to Connect ──
  if (gscSiteUrl) {
    return (
      <div className="space-y-1">
        <div className="break-all text-xs text-muted-foreground">
          {gscSiteUrl}
        </div>
        <div className="flex gap-1">
          <Button size="sm" onClick={connect}>
            Connect GSC
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
            Edit
          </Button>
        </div>
      </div>
    );
  }

  // ── No URL yet ──
  return (
    <div className="space-y-1">
      <Badge variant="outline">Not set</Badge>
      <div>
        <Button size="sm" onClick={() => setEditing(true)}>
          Set GSC property
        </Button>
      </div>
    </div>
  );
}