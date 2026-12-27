"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CAMBA_CONTACT } from "@/data/camba";
import { CambaMark } from "@/components/brand/CambaLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface ContactModalContextValue {
  openContact: () => void;
  closeContact: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(
  null,
);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal debe usarse dentro de ContactModalProvider");
  }
  return ctx;
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect
        x="9"
        y="9"
        width="11"
        height="11"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M5 15H4V4H15V5"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M5 13L10 18L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const { copy } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(
    null,
  );
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const openContact = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeContact = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  const handleCopy = useCallback(
    async (value: string, field: "phone" | "email", label: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const area = document.createElement("textarea");
          area.value = value;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        setCopiedField(field);
        setAnnouncement(`${label} ${copy.contact.copiedSuffix}`);
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
          setCopiedField(null);
          setAnnouncement("");
        }, 2500);
      } catch {
        setAnnouncement(`${copy.contact.copyErrorPrefix} ${value}`);
      }
    },
    [copy.contact.copiedSuffix, copy.contact.copyErrorPrefix],
  );

  return (
    <ContactModalContext.Provider value={{ openContact, closeContact }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-dialog-title"
        aria-describedby="contact-dialog-desc"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeContact();
          }
        }}
        className="camba-dialog m-auto w-[min(calc(100%-2rem),34rem)] border-2 border-white bg-black p-0 text-white shadow-[10px_10px_0_0_#ea2e5a]"
      >
        <div className="relative p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-white/20 pb-5">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-[#ea2e5a]">
                <CambaMark decorative className="h-5 w-5" />
                <span className="text-xs font-bold tracking-[0.08em] text-[#fdd740] uppercase">
                  {copy.contact.eyebrow}
                </span>
              </div>
              <h2
                id="contact-dialog-title"
                className="text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-3xl"
              >
                {copy.contact.title}
              </h2>
              <p
                id="contact-dialog-desc"
                className="mt-2 text-sm leading-relaxed text-white/85"
              >
                {copy.contact.description}
              </p>
            </div>

            <button
              type="button"
              onClick={closeContact}
              aria-label={copy.contact.closeAriaLabel}
              className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center border border-white/30 bg-black text-white transition-colors hover:border-[#fdd740] hover:bg-[#fdd740] hover:text-black"
            >
              <CloseIcon />
            </button>
          </div>

          <dl className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-white/20 bg-white/[0.04] p-4">
              <div className="min-w-0">
                <dt className="text-xs font-bold tracking-[0.06em] text-[#82ebe7] uppercase">
                  {copy.contact.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={CAMBA_CONTACT.phoneHref}
                    className="text-base font-bold text-white underline-offset-4 hover:text-[#fdd740] hover:underline sm:text-lg"
                  >
                    {CAMBA_CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    CAMBA_CONTACT.phoneDisplay,
                    "phone",
                    copy.contact.phoneLabel,
                  )
                }
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-white/35 bg-black px-3.5 py-2 text-xs font-bold tracking-[0.04em] text-white uppercase transition-colors hover:border-[#82ebe7] hover:bg-[#82ebe7] hover:text-black"
              >
                {copiedField === "phone" ? (
                  <>
                    <CheckIcon />
                    <span>{copy.contact.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon />
                    <span>{copy.contact.copyLabel}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border border-white/20 bg-white/[0.04] p-4">
              <div className="min-w-0">
                <dt className="text-xs font-bold tracking-[0.06em] text-[#fdd740] uppercase">
                  {copy.contact.emailLabel}
                </dt>
                <dd className="mt-1 [overflow-wrap:anywhere]">
                  <a
                    href={CAMBA_CONTACT.emailHref}
                    className="break-all text-base font-bold text-white underline-offset-4 hover:text-[#fdd740] hover:underline sm:text-lg"
                  >
                    {CAMBA_CONTACT.email}
                  </a>
                </dd>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    CAMBA_CONTACT.email,
                    "email",
                    copy.contact.emailLabel,
                  )
                }
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-white/35 bg-black px-3.5 py-2 text-xs font-bold tracking-[0.04em] text-white uppercase transition-colors hover:border-[#fdd740] hover:bg-[#fdd740] hover:text-black"
              >
                {copiedField === "email" ? (
                  <>
                    <CheckIcon />
                    <span>{copy.contact.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon />
                    <span>{copy.contact.copyLabel}</span>
                  </>
                )}
              </button>
            </div>

            <div className="border border-white/20 bg-white/[0.04] p-4">
              <dt className="text-xs font-bold tracking-[0.06em] text-[#ea2e5a] uppercase">
                {copy.contact.locationLabel}
              </dt>
              <dd className="mt-1 text-base font-medium text-white">
                {CAMBA_CONTACT.address}
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-xs leading-relaxed text-white/70">
            {copy.contact.sourceNote}
          </p>

          <div
            role="status"
            aria-live="polite"
            className="visually-hidden"
          >
            {announcement}
          </div>
        </div>
      </dialog>
    </ContactModalContext.Provider>
  );
}
