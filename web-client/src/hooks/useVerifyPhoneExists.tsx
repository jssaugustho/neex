"use client";

import { useAuth } from "@/contexts/auth.context";
import { useSendEmail } from "@/contexts/sendEmail.context";
import { useMutation } from "@tanstack/react-query";

import { useRouter } from "next/navigation";

type SuccessType = {
  status: "Ok";
  message: string;
};

type ErrorType = {
  status:
    | "AuthError"
    | "UserError"
    | "TokenError"
    | "SessionError"
    | "InternalServerError";
  message: string;
  info?: {
    timeLeft?: number;
  };
};

type RecoveryRequisition = {
  phone: string;
};

export const useVerifyPhoneExists = () => {
  const { api } = useAuth();

  return useMutation<SuccessType, ErrorType, RecoveryRequisition>({
    mutationKey: ["recoveryEmail"],
    mutationFn: async ({ phone }) => {
      const response = await api.post("/phone-exists", {
        phone,
      });

      if (!response?.data)
        throw new Error("Erro na requisição: POST /phone-exists");

      return response.data;
    },
  });
};
