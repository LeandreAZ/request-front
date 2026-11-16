import { useState } from "react";

interface PasswordFieldProps {
  autoComplete: "current-password" | "new-password";
  describedBy?: string;
  id: string;
  invalid?: boolean;
  label: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  value: string;
}

// Password input with a button that shows or hides what the player is typing.
export default function PasswordField({
  autoComplete,
  describedBy,
  id,
  invalid = false,
  label,
  onChange,
  placeholder,
  required = true,
  value,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="password-field">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          value={value}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          onChange={(event) => {
            onChange(event.target.value);
          }}
        />
        <button
          className="password-field__toggle"
          type="button"
          aria-controls={id}
          aria-pressed={isVisible}
          onClick={() => {
            setIsVisible((previous) => !previous);
          }}
        >
          {isVisible ? "Masquer" : "Afficher"}
        </button>
      </div>
    </>
  );
}
