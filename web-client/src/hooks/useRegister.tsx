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
  email: string;
  passwd: string;
  phone: string;
  name: string;
  lastName: string;
  gender: string;
};

export const useRegister = () => {
  const { api, preAuth } = useAuth();

  return useMutation<SuccessType, ErrorType, RecoveryRequisition>({
    mutationKey: ["recoveryEmail"],
    mutationFn: async ({ email, passwd, phone, gender, name, lastName }) => {
      const response = await api.post("/user", {
        email,
        passwd,
        phone,
        name,
        lastName,
        gender,
      });

      if (!response?.data) throw new Error("Erro na requisição: POST /user");

      return response.data;
    },
    onSuccess: (response) => {
      return response;
    },
  });
};
