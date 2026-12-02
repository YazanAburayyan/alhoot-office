"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { links } from "@/lib/site";
import { normalizeSaudiMobile } from "@/lib/phone";

type Props = {
  service: string;
  onClose: () => void;
};

export default function ServiceRequestModal({ service, onClose }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const errorId = useId();

  const ready = name.trim() !== "" && phone.trim() !== "";

  // Focus first field, lock body scroll, close on Escape, keep Tab inside the dialog.
  useEffect(() => {
    nameRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href]'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;

    const cleanName = name.trim();
    const cleanPhone = normalizeSaudiMobile(phone);
    if (!cleanPhone) {
      setError("اكتب رقم جوال سعودي صحيح يبدأ بـ 05 ومكوّن من ١٠ أرقام.");
      return;
    }
    setError("");

    // Save the request first. keepalive lets it finish even after the tab loses focus,
    // and not awaiting it keeps window.open inside the click so it isn't popup-blocked.
    fetch("/api/service-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service, name: cleanName, phone: cleanPhone }),
      keepalive: true,
    }).catch(() => {});

    const msg = `السلام عليكم، أبغى خدمة: ${service}\nالاسم: ${cleanName}\nالجوال: ${cleanPhone}`;
    window.open(`${links.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,30,14,0.55)] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-full w-full max-w-[420px] flex-col gap-4 overflow-y-auto rounded-[20px] bg-white p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm text-muted-2">طلب خدمة</span>
            <h2 id={titleId} className="m-0 text-[22px] font-extrabold">
              {service}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-tint text-base text-ink transition-colors hover:bg-placeholder"
          >
            <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            الاسم
            <input
              ref={nameRef}
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اسمك"
              autoComplete="name"
              maxLength={100}
              className="rounded-xl border border-border bg-white px-3.5 py-[13px] font-sans text-base font-normal text-ink placeholder:text-muted-2"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            رقم الجوال
            <input
              type="tel"
              name="phone"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error) setError("");
              }}
              placeholder="05XXXXXXXX"
              autoComplete="tel"
              inputMode="tel"
              dir="ltr"
              maxLength={20}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="rounded-xl border border-border bg-white px-3.5 py-[13px] text-right font-sans text-base font-normal text-ink placeholder:text-muted-2 aria-[invalid=true]:border-[#B42318]"
            />
          </label>
          {error && (
            <p id={errorId} role="alert" className="-mt-2 text-sm font-semibold text-[#B42318]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!ready}
            className="btn min-h-[50px] cursor-pointer gap-2.5 border-0 p-3.5 font-sans text-base enabled:bg-green-900 enabled:text-white enabled:hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-placeholder disabled:text-muted-2"
          >
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-xl" />
            أرسل الطلب
          </button>
          <span className="text-center text-[13px] text-muted-2">
            بيفتح واتساب برسالة جاهزة فيها طلبك، وبنرد عليك بأقرب وقت.
          </span>
        </form>
      </div>
    </div>
  );
}
