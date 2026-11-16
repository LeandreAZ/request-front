import type { CurrentUser } from "../auth/AuthContext";
import { isStrongPassword } from "../auth/passwordRules";

const HTTP_UNPROCESSABLE_CONTENT = 422;

export const PROFILE_FIELDS = ["firstName", "lastName", "email", "plainPassword"] as const;

export type ProfileField = (typeof PROFILE_FIELDS)[number];

export type ProfileFormState = Record<ProfileField, string>;

type FieldErrors = Record<ProfileField, string | null>;

export interface ProfileErrors {
  fields: FieldErrors;
  form: string | null;
}

export type SaveResult = { errors: ProfileErrors; status: "invalid" } | { status: "saved"; user: CurrentUser };

interface Violation {
  message: string;
  propertyPath: string;
}

type AuthenticatedFetch = (path: string, init?: RequestInit) => Promise<Response>;

const NO_FIELD_ERRORS: FieldErrors = { email: null, firstName: null, lastName: null, plainPassword: null };

export const NO_ERRORS: ProfileErrors = { fields: NO_FIELD_ERRORS, form: null };

export function formFromUser(user: CurrentUser): ProfileFormState {
  return { email: user.email, firstName: user.firstName, lastName: user.lastName, plainPassword: "" };
}

function invalid(form: string | null, fields: Partial<FieldErrors> = {}): SaveResult {
  return { errors: { fields: { ...NO_FIELD_ERRORS, ...fields }, form }, status: "invalid" };
}

function isProfileField(path: string): path is ProfileField {
  return (PROFILE_FIELDS as readonly string[]).includes(path);
}

function readViolations(violations: Violation[]): SaveResult {
  const fields: FieldErrors = { ...NO_FIELD_ERRORS };
  const others: string[] = [];

  for (const violation of violations) {
    if (isProfileField(violation.propertyPath)) {
      fields[violation.propertyPath] ??= violation.message;
    } else {
      others.push(violation.message);
    }
  }

  return invalid(others.length === 0 ? null : others.join(" "), fields);
}

// mot de passe vide : on ne l'envoie pas, l'api garde l'actuel
function requestBody(form: ProfileFormState): string {
  const { email, firstName, lastName, plainPassword } = form;
  return JSON.stringify(plainPassword === "" ? { email, firstName, lastName } : { email, firstName, lastName, plainPassword });
}

export async function saveProfile(authenticatedFetch: AuthenticatedFetch, form: ProfileFormState): Promise<SaveResult> {
  if (form.plainPassword !== "" && !isStrongPassword(form.plainPassword)) {
    return invalid(null, { plainPassword: "Le mot de passe ne respecte pas toutes les règles ci-dessous." });
  }

  const response = await authenticatedFetch("/api/me", {
    body: requestBody(form),
    headers: { Accept: "application/ld+json", "Content-Type": "application/merge-patch+json" },
    method: "PATCH",
  });

  if (response.ok) {
    return { status: "saved", user: (await response.json()) as CurrentUser };
  }

  if (response.status === HTTP_UNPROCESSABLE_CONTENT) {
    const body = (await response.json()) as { violations?: Violation[] };
    return readViolations(body.violations ?? []);
  }

  return invalid("Impossible d'enregistrer vos informations pour le moment. Réessayez plus tard.");
}

export function saveFailure(caught: unknown): SaveResult {
  return invalid(caught instanceof TypeError ? "Impossible de joindre le serveur. Réessayez plus tard." : "Une erreur inattendue est survenue.");
}
