// Only internal paths are accepted, so the link cannot send the player to another site.
export function safeRedirect(target: string | null): string {
  if (target === null || !target.startsWith("/") || target.startsWith("//") || target.startsWith("/\\")) {
    return "/";
  }
  return target;
}
