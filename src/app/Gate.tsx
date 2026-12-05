import { useId, useState, type FormEvent, type ReactNode } from "react";
import { he } from "../copy/he";
import { checkPassword, isUnlocked, rememberUnlock } from "../lib/gate";
import { Container } from "../ui/Container";
import { Panel } from "../ui/Panel";
import { Backdrop } from "./shell/Backdrop";
import { Logo, Wordmark } from "./shell/Logo";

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

function LockScreen({ hash, onUnlock }: LockScreenProps) {
  const [password, setPassword] = useState("");
  const [problem, setProblem] = useState<"wrong" | "unavailable" | null>(null);
  const [checking, setChecking] = useState(false);
  const inputId = useId();
  const problemId = useId();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setChecking(true);
    const result = await checkPassword(password, hash);
    setChecking(false);
    if (result === "ok") {
      rememberUnlock(hash);
      onUnlock();
      return;
    }
    setProblem(result);
  };

  return (
    <>
      <Backdrop />
      <Container className="flex min-h-dvh flex-col justify-center gap-6 py-10">
        <div className="flex items-center gap-2.5">
          <Logo />
          <Wordmark />
        </div>
        <Panel hero title={he.gate.title} sub={he.gate.sub}>
          <form onSubmit={submit} className="grid gap-3">
            <label htmlFor={inputId} className="text-small text-ink-2">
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
              className="min-h-12 w-full rounded-tile border border-line-2 bg-surface-2 px-3 text-control text-ink"
            />
            {problem && (
              <p id={problemId} role="alert" className="text-small text-warn">
                {he.gate[problem]}
              </p>
            )}
            <button
              type="submit"
              disabled={checking || password === ""}
              className="min-h-12 rounded-tile border border-brand/50 bg-brand/10 px-4 text-body font-semibold text-brand disabled:opacity-50"
            >
              {he.gate.submit}
            </button>
          </form>
        </Panel>
      </Container>
    </>
  );
}
