"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { faqs } from "@/lib/site";

/** The FAQ questions: one open at a time. */
export default function FaqAccordion() {
  const [open, setOpen] = useState(-1);

  return (
    <div className="min-w-0 flex-[2_1_560px] border-t border-border">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-border">
            <h3 className="m-0">
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="row-hover flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-2 py-5 text-right font-sans text-[17px] font-bold text-ink sm:text-lg"
              >
                {f.q}
                <FontAwesomeIcon
                  icon={isOpen ? faMinus : faPlus}
                  aria-hidden="true"
                  className="flex-none text-sm text-green-700"
                />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen}>
              <p className="m-0 px-2 pb-5 text-base leading-[1.9] text-muted">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
