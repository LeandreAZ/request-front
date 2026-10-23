export interface PasswordRule {
  isMet: (password: string) => boolean;
  label: string;
}

export const PASSWORD_MIN_LENGTH = 12;

// Same rules as the API: the form shows them live and refuses to send a weak password.
export const PASSWORD_RULES: PasswordRule[] = [
  { isMet: (password) => password.length >= PASSWORD_MIN_LENGTH, label: `${String(PASSWORD_MIN_LENGTH)} caractères minimum` },
  { isMet: (password) => /\p{Lu}/u.test(password), label: "Une lettre majuscule" },
  { isMet: (password) => /[^\p{L}\p{N}\s]/u.test(password), label: "Un caractère spécial (! ? @ # …)" },
];

export function isStrongPassword(password: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.isMet(password));
}
