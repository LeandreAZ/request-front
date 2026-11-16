import { type SyntheticEvent, useState } from "react";
import type { CurrentUser } from "../auth/AuthContext";
import { useAuth } from "../auth/useAuth";
import { formFromUser, NO_ERRORS, type ProfileErrors, type ProfileField, type ProfileFormState, saveFailure, saveProfile } from "./saveProfile";

type Phase = "idle" | "saved" | "saving";

// le jwt contient l'e-mail : après un changement on recharge la page pour forcer une reconnexion
const EMAIL_CHANGED_PATH = `/login?email_changed=1&redirect=${encodeURIComponent("/profile")}`;

function isUnchanged(form: ProfileFormState, user: CurrentUser): boolean {
  const initial = formFromUser(user);
  return form.firstName === initial.firstName && form.lastName === initial.lastName && form.email === initial.email && form.plainPassword === "";
}

export function useProfileForm(user: CurrentUser) {
  const { authenticatedFetch, logout, updateUser } = useAuth();
  const [form, setForm] = useState<ProfileFormState>(() => formFromUser(user));
  const [errors, setErrors] = useState<ProfileErrors>(NO_ERRORS);
  const [phase, setPhase] = useState<Phase>("idle");

  function applySaved(saved: CurrentUser) {
    if (saved.email !== user.email) {
      logout();
      window.location.replace(EMAIL_CHANGED_PATH);
      return;
    }
    updateUser(saved);
    setForm(formFromUser(saved));
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setPhase("saving");

    const result = await saveProfile(authenticatedFetch, form).catch(saveFailure);

    setErrors(result.status === "invalid" ? result.errors : NO_ERRORS);
    setPhase(result.status === "saved" ? "saved" : "idle");
    if (result.status === "saved") applySaved(result.user);
  }

  return {
    changeField: (name: ProfileField, value: string) => {
      setPhase((current) => (current === "saved" ? "idle" : current));
      setForm((previous) => ({ ...previous, [name]: value }));
    },
    errors,
    form,
    isSaved: phase === "saved",
    isSaving: phase === "saving",
    isUnchanged: isUnchanged(form, user),
    submit: (event: SyntheticEvent<HTMLFormElement>) => {
      handleSubmit(event).catch(() => {
        setPhase("idle");
        setErrors({ ...NO_ERRORS, form: "Une erreur inattendue est survenue." });
      });
    },
  };
}
