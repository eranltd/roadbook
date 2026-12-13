import { useRegisterSW } from "virtual:pwa-register/react";
import { he } from "../copy/he";

/**
 * A new version waits until the family taps reload, so a deploy never
 * refreshes the app in the middle of a day.
 */
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!needRefresh) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] lg:inset-x-auto lg:bottom-6 lg:start-6 lg:max-w-md z-50 flex items-center gap-3 rounded-tile border border-line-2 bg-surface-2 px-4 py-3 shadow-2xl"
    >
      <p className="flex-1 text-small text-ink">{he.update.message}</p>
      <button type="button" onClick={() => setNeedRefresh(false)} className="min-h-11 px-2 text-small text-ink-3">
        {he.update.later}
      </button>
      <button
        type="button"
        onClick={() => void updateServiceWorker(true)}
        className="min-h-11 rounded-tile border border-brand/50 bg-brand/10 px-3 text-small font-semibold text-brand"
      >
        {he.update.reload}
      </button>
    </div>
  );
}
