import { type SyntheticEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isStrongPassword } from "../auth/passwordRules";
import PageBanner from "../components/PageBanner";
import PasswordField from "../components/PasswordField";
import PasswordRules from "../components/PasswordRules";

const API_URL = import.meta.env.VITE_API_URL;

const HTTP_CREATED = 201;
const HTTP_UNPROCESSABLE_CONTENT = 422;

const FIELD_NAMES = ["firstName", "lastName", "email", "plainPassword"] as const;

type FieldName = (typeof FIELD_NAMES)[number];

type FormState = Record<FieldName, string>;

type FieldErrors = Record<FieldName, string | null>;

interface FormErrors {
  fields: FieldErrors;
  form: string | null;
}

interface SubmitResult {
  created: boolean;
  errors: FormErrors;
}

interface Violation {
  message: string;
  propertyPath: string;
}

const EMPTY_FORM: FormState = { email: "", firstName: "", lastName: "", plainPassword: "" };

const NO_FIELD_ERRORS: FieldErrors = { email: null, firstName: null, lastName: null, plainPassword: null };

const NO_ERRORS: FormErrors = { fields: NO_FIELD_ERRORS, form: null };

// The API checks the rules too, this only spares a round trip for an obvious mistake.
const WEAK_PASSWORD_RESULT: SubmitResult = {
  created: false,
  errors: { fields: { ...NO_FIELD_ERRORS, plainPassword: "Le mot de passe ne respecte pas toutes les règles ci-dessous." }, form: null },
};

function isFieldName(path: string): path is FieldName {
  return (FIELD_NAMES as readonly string[]).includes(path);
}

function readViolations(violations: Violation[]): FormErrors {
  const fields: FieldErrors = { ...NO_FIELD_ERRORS };
  const others: string[] = [];

  for (const violation of violations) {
    if (isFieldName(violation.propertyPath)) {
      fields[violation.propertyPath] ??= violation.message;
    } else {
      others.push(violation.message);
    }
  }

  return { fields, form: others.length === 0 ? null : others.join(" ") };
}

async function submitRegistration(form: FormState): Promise<SubmitResult> {
  const response = await fetch(`${API_URL}/api/users`, {
    body: JSON.stringify(form),
    headers: { Accept: "application/ld+json", "Content-Type": "application/ld+json" },
    method: "POST",
  });

  if (response.status === HTTP_CREATED) {
    return { created: true, errors: NO_ERRORS };
  }

  if (response.status === HTTP_UNPROCESSABLE_CONTENT) {
    const body = (await response.json()) as { violations?: Violation[] };
    return { created: false, errors: readViolations(body.violations ?? []) };
  }

  return { created: false, errors: { fields: NO_FIELD_ERRORS, form: "Impossible de créer le compte pour le moment. Réessayez plus tard." } };
}

function toFailure(caught: unknown): SubmitResult {
  const message = caught instanceof TypeError ? "Impossible de joindre le serveur. Réessayez plus tard." : "Une erreur inattendue est survenue.";
  return { created: false, errors: { fields: NO_FIELD_ERRORS, form: message } };
}

interface TextFieldProps {
  autoComplete: string;
  error: string | null;
  label: string;
  name: FieldName;
  onChange: (name: FieldName, value: string) => void;
  type?: string;
  value: string;
}

function TextField({ autoComplete, error, label, name, onChange, type = "text", value }: TextFieldProps) {
  const errorId = `${name}-error`;

  return (
    <>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        autoComplete={autoComplete}
        required
        value={value}
        aria-describedby={error === null ? "" : errorId}
        aria-invalid={error !== null}
        onChange={(event) => {
          onChange(name, event.target.value);
        }}
      />
      {error !== null && (
        <p className="auth-form__field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </>
  );
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>(NO_ERRORS);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrors(NO_ERRORS);
    setIsLoading(true);

    const result = isStrongPassword(form.plainPassword) ? await submitRegistration(form).catch(toFailure) : WEAK_PASSWORD_RESULT;

    setIsLoading(false);
    setErrors(result.errors);

    if (result.created) {
      await navigate("/login?created=1");
    }
  }

  function handleSubmitEvent(event: SyntheticEvent<HTMLFormElement>) {
    handleSubmit(event).catch(() => {
      setErrors(toFailure(null).errors);
    });
  }

  function handleFieldChange(name: FieldName, value: string) {
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <>
      <PageBanner breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Créer un compte" }]} caption="Compte" title="Créer un compte" />
      <section className="page auth-page">
        <form className="auth-form" onSubmit={handleSubmitEvent}>
          {errors.form !== null && (
            <p className="auth-form__error" role="alert">
              {errors.form}
            </p>
          )}

          <TextField
            autoComplete="given-name"
            error={errors.fields.firstName}
            label="Prénom"
            name="firstName"
            onChange={handleFieldChange}
            value={form.firstName}
          />
          <TextField autoComplete="family-name" error={errors.fields.lastName} label="Nom" name="lastName" onChange={handleFieldChange} value={form.lastName} />
          <TextField
            autoComplete="email"
            error={errors.fields.email}
            label="Adresse e-mail"
            name="email"
            onChange={handleFieldChange}
            type="email"
            value={form.email}
          />
          <PasswordField
            autoComplete="new-password"
            describedBy={errors.fields.plainPassword === null ? "password-rules" : "plainPassword-error password-rules"}
            id="plainPassword"
            invalid={errors.fields.plainPassword !== null}
            label="Mot de passe"
            onChange={(value) => {
              handleFieldChange("plainPassword", value);
            }}
            value={form.plainPassword}
          />
          {errors.fields.plainPassword !== null && (
            <p className="auth-form__field-error" id="plainPassword-error" role="alert">
              {errors.fields.plainPassword}
            </p>
          )}
          <PasswordRules id="password-rules" password={form.plainPassword} />

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Création…" : "Créer mon compte"}
          </button>
        </form>

        <p className="auth-page__switch">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </>
  );
}
