export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        <h2 className="font-semibold">API Keys & Configuration</h2>
        <p className="text-sm text-muted-foreground">
          All API keys and configuration are managed via the{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-xs">.env.local</code> file in
          the project root. Edit that file and restart the dev server to apply changes.
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Google Calendar</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">GOOGLE_CLIENT_ID / SECRET</code>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Steam</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">STEAM_API_KEY / USER_ID</code>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Reddit</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">REDDIT_CLIENT_ID / SECRET</code>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">YouTube</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">YOUTUBE_API_KEY</code>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Weather</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">OPENWEATHER_API_KEY</code>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">News</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">NEWS_API_KEY</code>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">iMessages (macOS only)</span>
            <code className="text-xs bg-muted px-2 py-0.5 rounded">IMESSAGES_PYTHON_PATH</code>
          </div>
        </div>
      </div>
    </div>
  );
}
