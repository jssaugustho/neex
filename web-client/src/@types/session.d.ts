import { iUser } from "@/@types/user";

declare interface iSession {
  fingerprint?: string;
  signed: boolean;
  empty?: boolean;
  remember?: boolean;
  emailVerified?: boolean;
  email?: string;
  token?: string;
  theme: "dark" | "light" | null;
  stage?: null | "welcome";
}
