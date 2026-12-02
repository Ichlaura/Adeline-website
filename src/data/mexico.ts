import { colombiaInvitations } from "./colombia";

export const mexicoInvitations = colombiaInvitations.map((invitation) => ({
  ...invitation,
  country: "mx" as const,
}));
