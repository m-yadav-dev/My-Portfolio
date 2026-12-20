/**
 * @file components/ui/Input.jsx
 * @description Reusable, stateless text input with glassmorphism styling.
 *
 * Features:
 *  - Linked <label> for accessibility (can be visually hidden or styled).
 *  - `aria-invalid` + `aria-describedby` wired automatically when `error` is truthy.
 *  - Accepts all standard <input> props via rest spread.
 */

import { cn } from "@/lib/utils";

/**
 * @param {object}  props
 * @param {string}  props.id          - HTML id (also links the label).
 * @param {string}  props.label       - Visible label text.
 * @param {string}  [props.error]     - Inline error message (falsy = no error).
 * @param {string}  [props.className] - Additional wrapper classes.
 * @param {boolean} [props.srOnlyLabel] - If true, label is visually hidden.
 * @param {import("react").InputHTMLAttributes<HTMLInputElement>} props
 */
export default function Input({
  id,
  label,
  error,
  className,
  srOnlyLabel = false,
  ...rest
}) {
  const errorId = `${id}-error`;

  return (
    <div className={cn("form-field", className)}>
      {/* Label */}
      <label
        htmlFor={id}
        className={cn(
          "field-label",
          srOnlyLabel && "sr-only",
        )}
      >
        {label}
      </label>

      {/* Input */}
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className="form-control"
        {...rest}
      />

      {/* Inline error */}
      {error && (
        <p id={errorId} role="alert" className="field-error animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
}
