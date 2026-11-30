import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps extends BaseProps {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-500 border border-blue-500 shadow-xs",
  secondary:
    "bg-blue-600 text-white hover:bg-blue-500 border border-blue-500 shadow-xs",
  outline:
    "bg-slate-800/80 text-slate-100 hover:bg-slate-700 border border-slate-600 shadow-xs",
  ghost:
    "bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent",
};

export const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed text-center";

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
  } = props;

  const combined = `${baseClasses} ${buttonVariantClasses[variant]} ${buttonSizeClasses[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={combined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-expanded={props["aria-expanded"]}
      aria-controls={props["aria-controls"]}
      className={combined}
    >
      {children}
    </button>
  );
}
