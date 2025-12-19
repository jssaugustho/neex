"use client";

import { loadFingrerprint } from "@/services/api";

type iConfig = {
  locale: string;
  timeZone: string;
  fingerprint: string;
};

export async function getFingerprint(): Promise<iConfig> {
  const locale = navigator.language || "pt-br";

  const timeZone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Sao_Paulo";

  const fingerprint = await loadFingrerprint();

  return {
    locale,
    timeZone,
    fingerprint,
  };
}
