"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import {
  SITE_CONFIG,
  type ActionDestinationKey,
} from "@/config/site";
import { buttonSizeClasses, buttonVariantClasses } from "./Button";

interface ConfigurableActionButtonProps {
  configKey: ActionDestinationKey;
  label: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

const CONFIG_DESCRIPTIONS: Record<ActionDestinationKey, string> = {
  PRODUCT_PURCHASE_URL:
    "Direct checkout / marketplace URL for \"15 AI Marketing Workflows for HVAC Companies\" ($9) has not been connected yet.",
  FREE_WORKFLOW_URL:
    "Direct access link for \"2 Free AI Marketing Workflows for HVAC Companies\" has not been connected yet.",
  CHECKUP_URL:
    "Direct booking / request link for \"Free Website & Online Marketing Checkup\" has not been connected yet.",
};

export function ConfigurableActionButton({
  configKey,
  label,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: ConfigurableActionButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const destination = SITE_CONFIG[configKey];
  const hasDestination = Boolean(destination && destination.trim().length > 0);

  const buttonClasses = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 cursor-pointer text-center ${
    buttonVariantClasses[variant]
  } ${buttonSizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if (hasDestination) {
    const isExternal =
      destination.startsWith("http://") || destination.startsWith("https://");
    return (
      <a
        href={destination}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={buttonClasses}
      >
        <span>{label}</span>
        {isExternal ? (
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
      </a>
    );
  }

  return (
    <div className={fullWidth ? "w-full" : "inline-block"}>
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-expanded={showNotice}
        className={buttonClasses}
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>

      {showNotice && (
        <div
          role="status"
          className="mt-3 max-w-md rounded-lg border border-slate-700 bg-[#0b1423] p-3.5 text-left text-xs text-slate-300 shadow-xs"
        >
          <div className="flex items-start gap-2">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-100">
                Access Destination Pending Configuration
              </p>
              <p>{CONFIG_DESCRIPTIONS[configKey]}</p>
              <p className="text-slate-400">
                Site owner setup: configure{" "}
                <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-slate-200">
                  {configKey}
                </code>{" "}
                in{" "}
                <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-slate-200">
                  src/config/site.ts
                </code>{" "}
                (or via environment variable) before live launch.
              </p>
              <p>
                <Link
                  href="/contact/"
                  className="font-semibold text-blue-400 underline underline-offset-2 hover:text-blue-300"
                >
                  Visit the Contact page
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
