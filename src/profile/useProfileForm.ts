import { type SyntheticEvent, useState } from "react";
import type { CurrentUser } from "../auth/AuthContext";
import { formFromUser, type ProfileField, type ProfileFormState } from "./saveProfile";

export function useProfileForm(user: CurrentUser) {
  const [form, setForm] = useState<ProfileFormState>(() => formFromUser(user));

  return {
    changeField: (name: ProfileField, value: string) => {
      setForm((previous) => ({ ...previous, [name]: value }));
    },
    form,
    submit: (event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault();
    },
  };
}
