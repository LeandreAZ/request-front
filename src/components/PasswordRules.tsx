import { PASSWORD_RULES } from "../auth/passwordRules";

interface PasswordRulesProps {
  id: string;
  password: string;
}

// Live checklist under the registration password: each rule turns green once it is met.
export default function PasswordRules({ id, password }: PasswordRulesProps) {
  return (
    <ul className="password-rules" id={id}>
      {PASSWORD_RULES.map((rule) => {
        const isMet = rule.isMet(password);

        return (
          <li className={isMet ? "password-rules__item password-rules__item--met" : "password-rules__item"} key={rule.label}>
            <span aria-hidden="true">{isMet ? "✓" : "•"}</span> {rule.label}
            <span className="visually-hidden">{isMet ? " (respecté)" : " (manquant)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
