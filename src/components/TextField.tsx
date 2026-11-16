interface TextFieldProps {
  autoComplete: string;
  error: string | null;
  id: string;
  label: string;
  maxLength?: number;
  onChange: (value: string) => void;
  type?: "email" | "text";
  value: string;
}

export default function TextField({ autoComplete, error, id, label, maxLength, onChange, type = "text", value }: TextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        maxLength={maxLength}
        required
        value={value}
        aria-describedby={error === null ? "" : errorId}
        aria-invalid={error !== null}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
      {error !== null && (
        <p className="auth-form__field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
