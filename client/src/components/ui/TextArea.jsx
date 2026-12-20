/**
 * @file components/ui/TextArea.jsx
 * @description Reusable, stateless textarea with glassmorphism styling.
 *
 * Mirrors the API of <Input> (label, error, aria attributes) so both
 * can be used interchangeably inside forms.
 */

import { cn } from "@/lib/utils";

/**
 * @param {object}  props
 * @param {string}  props.id          - HTML id (also links the label).
 * @param {string}  props.label       - Visible label text.
 * @param {string}  [props.error]     - Inline error message (falsy = no error).
 * @param {string}  [props.className] - Additional wrapper classes.
 * @param {boolean} [props.srOnlyLabel] - If true, label is visually hidden.
 * @param {import("react").TextareaHTMLAttributes<HTMLTextAreaElement>} props
 */
export default function TextArea({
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

      {/* Textarea */}
      <textarea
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
