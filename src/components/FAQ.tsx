"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

interface FAQProps {
  items: FaqItem[];
  allowMultiple?: boolean;
}

export function FAQ({ items, allowMultiple = false }: FAQProps) {
  const [openIds, setOpenIds] = useState<string[]>(
    items.length > 0 ? [items[0].id] : []
  );

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  }

  return (
    <div className="divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-[#121e31]">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id} className="px-5 py-4 sm:px-6 sm:py-5">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-slate-100 hover:text-blue-400 sm:text-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                    isOpen ? "rotate-180 text-blue-400" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                <p>{item.answer}</p>
                {item.linkHref && item.linkLabel && (
                  <p className="mt-2.5">
                    <Link
                      href={item.linkHref}
                      className="font-semibold text-blue-400 underline underline-offset-4 hover:text-blue-300"
                    >
                      {item.linkLabel}
                    </Link>
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
