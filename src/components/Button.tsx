"use client";
import { ReactNode, useEffect, useRef, useState } from "react";
import { Check, type LucideIcon } from "lucide-react";

type Props = {
  children: ReactNode;
  icon?: LucideIcon;
  /** cta is orange and reserved for calls to action. */
  variant?: "cta" | "solid" | "quiet";
  /** Shows only the icon; children become the accessible name. */
  iconOnly?: boolean;
  href?: string;
  external?: boolean;
  type?: "button" | "submit";
  /** Return false (or a promise of false) when the action failed, so no success state is shown. */
  onPress?: () => void | boolean | Promise<void | boolean>;
  /** Text shown while the success state is visible. */
  successLabel?: string;
  /** Set this to control the state from outside (used by the contact form). */
  state?: "idle" | "success" | "error";
  pressed?: boolean;
  disabled?: boolean;
  className?: string;
};

/** The only button in the site. Hover, press and success styles live in globals.css under .btn. */
export default function Button({
  children,
  icon: Icon,
  variant = "quiet",
  iconOnly = false,
  href,
  external = false,
  type = "button",
  onPress,
  successLabel,
  state,
  pressed,
  disabled,
  className = "",
}: Props) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handle = async () => {
    const result = await onPress?.();
    if (result === false || type === "submit") return;
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
  };

  const current = state ?? (done ? "success" : "idle");
  const text = current === "success" && successLabel ? successLabel : children;
  const props = {
    className: `btn btn-${variant} ${iconOnly ? "btn-icon" : ""} ${className}`,
    "data-state": current,
    onClick: handle,
  };
  const body = (
    <>
      {iconOnly ? <span className="sr-only">{children}</span> : <span aria-live={successLabel ? "polite" : undefined}>{text}</span>}
      {Icon && (
        <span className="btn-glyph" aria-hidden="true">
          <Icon className="btn-glyph-idle size-5" />
          <Check className="btn-glyph-done size-5" strokeWidth={3} />
        </span>
      )}
    </>
  );

  return href ? (
    <a href={href} {...props} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {body}
    </a>
  ) : (
    <button type={type} disabled={disabled} aria-pressed={pressed} {...props}>
      {body}
    </button>
  );
}
