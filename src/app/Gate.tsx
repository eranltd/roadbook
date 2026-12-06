import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { he } from "../copy/he";
import { basePhoto } from "../data/photos";
import { checkPassword, isUnlocked, rememberUnlock } from "../lib/gate";
import { Container } from "../ui/Container";
import { LockMark } from "../ui/icons";
import { PhotoImage } from "../ui/PhotoImage";
import { Logo, Wordmark } from "./shell/Logo";

/** How long the opening plays before the app replaces the lock screen (index.css: .gate-opening). */
const OPEN_MS = 680;
const OPEN_MS_REDUCED = 200;

type GateProps = {
  /** SHA-1 of the password. Undefined: nothing to unlock, the app shows at once. */
  hash: string | undefined;
  children: ReactNode;
};

export function Gate({ hash, children }: GateProps) {
  const [unlocked, setUnlocked] = useState(() => hash === undefined || isUnlocked(hash));
  if (hash === undefined || unlocked) return children;
  return <LockScreen hash={hash} onUnlock={() => setUnlocked(true)} />;
}

type LockScreenProps = { hash: string; onUnlock: () => void };

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

function LockScreen({ hash, onUnlock }: LockScreenProps) {
  const [password, setPassword] = useState("");
  const [problem, setProblem] = useState<"wrong" | "unavailable" | null>(null);
  const [checking, setChecking] = useState(false);
  const [opening, setOpening] = useState(false);
  /** A wrong try nudges the card once; the class comes off when the animation ends, so the next try replays it. */
  const [nudge, setNudge] = useState(false);
  const inputId = useId();
  const problemId = useId();
  const timer = useRef<number | undefined>(undefined);
  const photo = basePhoto("dolomites");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (opening) return;
    setChecking(true);
    const result = await checkPassword(password, hash);
    setChecking(false);
    if (result === "ok") {
      rememberUnlock(hash);
      setProblem(null);
      setOpening(true);
      timer.current = window.setTimeout(onUnlock, prefersReducedMotion() ? OPEN_MS_REDUCED : OPEN_MS);
      return;
    }
    setProblem(result);
    setNudge(true);
  };

  return (
    <div className={`min-h-dvh overflow-hidden ${opening ? "gate-opening" : ""}`}>
      <Container className="pt-[max(1.5rem,env(safe-area-inset-top))] pb-10">
        {/* An invitation card: a hairline frame inside the paper, an arched photo, a handwritten welcome. */}
        <div
          className={`gate-card card mx-auto max-w-sm px-7 py-8 text-center outline outline-line-2 -outline-offset-8 ${nudge ? "nudging" : ""}`}
          onAnimationEnd={() => setNudge(false)}
        >
          <div className="flex items-center justify-center gap-2.5">
            <Logo />
            <Wordmark />
          </div>
          {photo && (
            <PhotoImage
              photo={photo}
              width={1080}
              height={608}
              eager
              className="gate-photo mx-auto mt-6 aspect-[4/5] max-h-[34dvh] w-3/4 rounded-t-full rounded-b-tile"
            />
          )}
          <p className="hand ink-reveal mt-6 text-script">{he.gate.greeting}</p>
          <h1 className="headline mt-1 text-title">{he.gate.title}</h1>
          <div className="rule mx-auto mt-4 max-w-40" aria-hidden="true">
            <LockMark className="size-4 overflow-visible" />
          </div>
          <p className="mt-3 text-body text-ink-2">{he.gate.sub}</p>
          <form onSubmit={submit} className="mt-5 grid gap-3 text-start">
            <label htmlFor={inputId} className="text-small font-medium text-ink-2">
              {he.gate.label}
            </label>
            <input
              id={inputId}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={problem !== null}
              aria-describedby={problem ? problemId : undefined}
              className="min-h-12 w-full rounded-tile border border-line-2 bg-surface-2 px-3.5 text-control text-ink transition-colors duration-200 focus:border-brand"
            />
            {problem && (
              <p id={problemId} role="alert" className="text-small font-medium text-bad">
                {he.gate[problem]}
              </p>
            )}
            <button
              type="submit"
              disabled={checking || opening || password === ""}
              className="press mt-1 min-h-12 rounded-chip bg-brand px-5 text-body font-semibold text-on-brand transition-opacity duration-200 disabled:opacity-45"
            >
              {he.gate.submit}
            </button>
          </form>
        </div>
        {photo && (
          <p className="mt-4 text-center text-caption text-ink-3">
            {he.more.credits.photoBy("")}
            <bdi>{photo.artist}</bdi> · <bdi>{photo.license}</bdi>
          </p>
        )}
      </Container>
    </div>
  );
}
