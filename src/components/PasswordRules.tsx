import { faCheck, faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PASSWORD_RULES } from "../auth/passwordRules";

interface PasswordRulesProps {
  id: string;
  password: string;
}

// A check once the rule is met, a small dot while it is missing.
function RuleIcon({ isMet }: { isMet: boolean }) {
  if (isMet) {
    return <FontAwesomeIcon icon={faCheck} />;
  }

  return <FontAwesomeIcon icon={faCircle} size="2xs" />;
}

// Live checklist under the registration password: each rule turns green once it is met.
export default function PasswordRules({ id, password }: PasswordRulesProps) {
  return (
    <ul className="password-rules" id={id}>
      {PASSWORD_RULES.map((rule) => {
        const isMet = rule.isMet(password);

        return (
          <li className={isMet ? "password-rules__item password-rules__item--met" : "password-rules__item"} key={rule.label}>
            <RuleIcon isMet={isMet} /> {rule.label}
            <span className="visually-hidden">{isMet ? " (respecté)" : " (manquant)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
