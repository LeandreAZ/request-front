import { type SyntheticEvent, useState } from "react";
import type { CurrentUser } from "../auth/AuthContext";
import { useAuth } from "../auth/useAuth";
import { formFromUser, NO_ERRORS, type ProfileErrors, type ProfileField, type ProfileFormState, saveFailure, saveProfile } from "./saveProfile";

type Phase = "idle" | "saved" | "saving";

export function useProfileForm(user: CurrentUser) {
  const { authenticatedFetch, updateUser } = useAuth();
  const [form, setForm] = useState<ProfileFormState>(() => formFromUser(user));
  const [errors, setErrors] = useState<ProfileErrors>(NO_ERRORS);
  const [phase, setPhase] = useState<Phase>("idle");

  function applySaved(saved: CurrentUser) {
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
      setForm((previous) => ({ ...previous, [name]: value }));
    },
    errors,
    form,
    isSaved: phase === "saved",
    isSaving: phase === "saving",
    submit: (event: SyntheticEvent<HTMLFormElement>) => {
      handleSubmit(event).catch(() => {
        setPhase("idle");
        setErrors({ ...NO_ERRORS, form: "Une erreur inattendue est survenue." });
      });
    },
  };
}
