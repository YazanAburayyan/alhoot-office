"use client";

import { useCallback, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import ServiceRequestModal from "./ServiceRequestModal";

type Props = {
  service: string;
  /** "page": large button with arrow (service detail pages). "card": 44px, fills its share of the card footer.
   *  "featured": 44px, sized to its label (featured cards on /services). */
  variant?: "page" | "card" | "featured";
};

/** «اطلب الخدمة» button that opens the service request dialog for one service; focus returns here on close. */
export default function RequestServiceButton({ service, variant = "page" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => ref.current?.focus());
  }, []);

  const size =
    variant === "card"
      ? "h-11 min-w-0 flex-1 whitespace-nowrap px-2 text-[15px]"
      : variant === "featured"
        ? "h-11 whitespace-nowrap px-6 text-[15px]"
        : "min-h-[48px] gap-2 px-[26px] text-base";

  return (
    <>
      <button
        ref={ref}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`btn btn-dark cursor-pointer border-0 font-sans ${size}`}
      >
        اطلب الخدمة
        <span className="sr-only">: {service}</span>
        {variant === "page" && <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" className="text-[13px]" />}
      </button>
      {open && <ServiceRequestModal service={service} onClose={close} />}
    </>
  );
}
