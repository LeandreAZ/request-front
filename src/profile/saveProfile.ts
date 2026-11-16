import type { CurrentUser } from "../auth/AuthContext";

export const PROFILE_FIELDS = ["firstName", "lastName", "email", "plainPassword"] as const;

export type ProfileField = (typeof PROFILE_FIELDS)[number];

export type ProfileFormState = Record<ProfileField, string>;

export function formFromUser(user: CurrentUser): ProfileFormState {
  return { email: user.email, firstName: user.firstName, lastName: user.lastName, plainPassword: "" };
}
