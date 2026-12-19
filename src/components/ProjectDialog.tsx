"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";

type Props = { id: string; name: string; status: string; label: string; close: string; children: React.ReactNode };

export function ProjectDialog({ id, name, status, label, close, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="view" aria-haspopup="dialog" aria-label={`${label}: ${name}`}
        onClick={() => {
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}>
        {label}<ArrowUpRight size={18} aria-hidden />
      </button>
      <dialog ref={dialog} aria-labelledby={`dialog-${id}`}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="dialog-content">
          <div className="dialog-bar">
            <p className="period">{status}</p>
            <button type="button" className="close" aria-label={close} onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
