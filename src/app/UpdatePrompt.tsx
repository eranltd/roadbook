import { useRegisterSW } from "virtual:pwa-register/react";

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
      className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-50 flex items-center gap-3 rounded-tile border border-line-2 bg-surface-2 px-4 py-3 shadow-2xl"
    >
      <p className="flex-1 text-[14px] text-ink">יש גרסה חדשה של Roadbook.</p>
      <button type="button" onClick={() => setNeedRefresh(false)} className="min-h-11 px-2 text-[14px] text-ink-3">
        אחר כך
      </button>
      <button
        type="button"
        onClick={() => void updateServiceWorker(true)}
        className="min-h-11 rounded-[10px] border border-desk/50 bg-desk/10 px-3 text-[14px] font-semibold text-desk"
      >
        לרענן
      </button>
    </div>
  );
}
