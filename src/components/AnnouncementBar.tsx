"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Announcement } from "@/lib/cms/types";

export function AnnouncementBar({ announcement }: { announcement: Announcement }) {
  const storageKey = `announcement-dismissed:${announcement.id}`;
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey)) setHidden(true);
    } catch {
      /* storage unavailable */
    }
  }, [storageKey]);

  if (hidden) return null;

  return (
    <div className="no-print border-b border-brass/30 bg-brass-soft">
      <div className="container-page flex items-center gap-3 py-2 text-sm">
        <p className="flex-1 text-center text-teak">
          {announcement.message}
          {announcement.href && (
            <>
              {" "}
              <Link href={announcement.href} className="font-semibold text-kumkum underline underline-offset-2">
                {announcement.linkLabel || "Learn more"}
              </Link>
            </>
          )}
        </p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          className="rounded-full p-1.5 text-teak-soft hover:bg-white/60"
          onClick={() => {
            setHidden(true);
            try {
              localStorage.setItem(storageKey, "1");
            } catch {
              /* ignore */
            }
          }}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
