"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";

const pieceLabel = "Piece or design:";
const template = `Hi Kraftllie! I’d like to ask about a custom crochet piece.

${pieceLabel}
Colors:
Quantity:
Preferred date:`;

type Draft = { text: string; reference: string; status: string };
const DraftContext = createContext<{
  draft: Draft;
  setDraft: React.Dispatch<React.SetStateAction<Draft>>;
} | null>(null);

// The layout keeps the draft across gallery visits without saving personal notes to storage.
export function RequestProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState({ text: template, reference: pieceLabel, status: "" });
  return <DraftContext.Provider value={{ draft, setDraft }}>{children}</DraftContext.Provider>;
}

function useDraft() {
  const context = useContext(DraftContext);
  if (!context) throw new Error("Request controls need a RequestProvider.");
  return context;
}

export function AskAboutPiece({ name }: { name: string }) {
  const { setDraft } = useDraft();
  const router = useRouter();

  function selectPiece() {
    setDraft(({ text, reference }) => {
      // Replace the suggested name, keeping notes added to the same line.
      const empty = !text.trim();
      const lines = (empty ? template : text).split("\n");
      const previous = empty ? pieceLabel : reference;
      const index = lines.findIndex((line) => line.startsWith(previous));
      const next = `${pieceLabel} ${name}`;
      if (index === -1) {
        lines.unshift(next);
      } else {
        const notes = lines[index].slice(previous.length);
        lines[index] = previous === pieceLabel && notes.trim()
          ? `${next} — ${notes.trimStart()}`
          : next + notes;
      }
      return { text: lines.join("\n"), reference: next, status: "" };
    });
    router.push("/#contact");
  }

  return (
    <button
      type="button"
      onClick={selectPiece}
      className="min-h-11 cursor-pointer font-bold text-[#8625A5] underline underline-offset-4 hover:text-[#691B83]"
    >
      Ask about this piece<span className="sr-only"> — {name}</span>
    </button>
  );
}

export default function CopyRequest({ children }: { children: ReactNode }) {
  const { draft, setDraft } = useDraft();
  const editor = useRef<HTMLTextAreaElement>(null);

  async function copy() {
    const textarea = editor.current;
    if (!textarea) return;

    const text = textarea.value;
    let status: string;
    try {
      await navigator.clipboard.writeText(text);
      status = "Copied. Open Facebook or Instagram and paste your request into a message.";
    } catch {
      textarea.focus();
      textarea.select();
      status = "Use your device’s Copy command on the selected text, then paste it into a message.";
    }
    setDraft((current) => current.text === text ? { ...current, status } : current);
  }

  return (
    <div>
      <label htmlFor="request-draft" className="block font-bold">
        Your request
      </label>
      <textarea
        id="request-draft"
        ref={editor}
        value={draft.text}
        rows={7}
        onChange={(event) => setDraft({ ...draft, text: event.target.value, status: "" })}
        className="mt-2 block w-full rounded-xl border border-[#8625A5] bg-white p-4 caret-[#8625A5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8625A5] max-sm:min-h-60"
      />
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <button
          type="button"
          onClick={copy}
          disabled={!draft.text.trim()}
          className="cursor-pointer rounded-full bg-[#8625A5] px-5 py-3 font-bold text-white hover:bg-[#691B83] disabled:cursor-default disabled:opacity-60"
        >
          Copy request
        </button>
        <div className="flex flex-wrap items-center gap-x-5">{children}</div>
      </div>
      <p role="status" className="mt-2 text-sm">{draft.status}</p>
    </div>
  );
}
