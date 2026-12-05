import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { he } from "../copy/he";
import { UNLOCK_KEY, sha1Hex } from "../lib/gate";
import { Gate } from "./Gate";

const PASSWORD = "correct horse";

async function renderGate(hash: string | undefined) {
  render(
    <Gate hash={hash}>
      <p>the app</p>
    </Gate>,
  );
}

const lockedHash = () => sha1Hex(PASSWORD).then((hash) => hash ?? "");

describe("Gate", () => {
  it("shows the app at once when no password is configured", async () => {
    await renderGate(undefined);
    expect(screen.getByText("the app")).toBeInTheDocument();
  });

  it("keeps the app hidden until the right password, then remembers it for the next visit", async () => {
    const hash = await lockedHash();
    const user = userEvent.setup();
    await renderGate(hash);
    expect(screen.queryByText("the app")).toBeNull();

    await user.type(screen.getByLabelText(he.gate.label), "wrong");
    await user.click(screen.getByRole("button", { name: he.gate.submit }));
    expect(await screen.findByRole("alert")).toHaveTextContent(he.gate.wrong);
    expect(screen.queryByText("the app")).toBeNull();

    await user.clear(screen.getByLabelText(he.gate.label));
    await user.type(screen.getByLabelText(he.gate.label), `${PASSWORD} `);
    await user.click(screen.getByRole("button", { name: he.gate.submit }));
    expect(await screen.findByText("the app")).toBeInTheDocument();
    expect(localStorage.getItem(UNLOCK_KEY)).toBe(hash);
  });

  it("stays unlocked on a device that already unlocked with this password", async () => {
    const hash = await lockedHash();
    localStorage.setItem(UNLOCK_KEY, hash);
    await renderGate(hash);
    expect(screen.getByText("the app")).toBeInTheDocument();
  });

  it("locks again when the password changes", async () => {
    localStorage.setItem(UNLOCK_KEY, "an older hash");
    await renderGate(await lockedHash());
    expect(screen.queryByText("the app")).toBeNull();
  });
});
