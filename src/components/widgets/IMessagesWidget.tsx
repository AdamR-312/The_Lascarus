import { IMessagesData } from "@/types/imessages";
import { timeAgo } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

async function getMessages(): Promise<IMessagesData> {
  try {
    const res = await fetch(
      `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/api/widgets/imessages`,
      { cache: "no-store" }
    );
    return res.json();
  } catch {
    return { messages: [], error: "Failed to fetch" };
  }
}

export async function IMessagesWidget() {
  const data = await getMessages();

  if (data.error && data.messages.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-1">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2 mb-2">
          <MessageCircle size={14} /> iMessages
        </h2>
        <p className="text-xs text-muted-foreground">{data.error}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-1 space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
        <MessageCircle size={14} /> iMessages
      </h2>
      <ul className="divide-y divide-border">
        {data.messages.slice(0, 8).map((msg, i) => (
          <li key={i} className="py-2 space-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">{msg.contact}</span>
              <span className="text-xs text-muted-foreground">{timeAgo(new Date(msg.date * 1000))}</span>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {msg.is_from_me ? "You: " : ""}{msg.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
