"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { format } from "date-fns";

export function Header() {
  const { data: session } = useSession();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6 shrink-0">
      <div className="text-sm text-muted-foreground">
        {format(time, "EEEE, MMMM d yyyy")} &mdash;{" "}
        <span className="font-mono">{format(time, "h:mm:ss a")}</span>
      </div>
      {session?.user && (
        <div className="flex items-center gap-2">
          {session.user.image && (
            <Image
              src={session.user.image}
              alt={session.user.name ?? "User"}
              width={28}
              height={28}
              className="rounded-full"
            />
          )}
          <span className="text-sm text-muted-foreground">{session.user.name}</span>
        </div>
      )}
    </header>
  );
}
