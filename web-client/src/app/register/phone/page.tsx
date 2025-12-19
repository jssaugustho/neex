"use client";

import { startTransition, useEffect, useLayoutEffect, useState } from "react";

import { Input } from "@/components/input";

import styles from "./phone.module.css";
import Button from "@/components/button";

import { useAuth } from "@/contexts/auth.context";
import { useAppRouter } from "@/contexts/navigation.context";

import TransitionWrapper from "@/components/transitionWrapper";
import { useSendEmail } from "@/contexts/sendEmail.context";

import { useRegisterContext } from "@/contexts/register.context";
import z from "zod";
import { useVerifyEmailExists } from "@/hooks/useVerifyEmailExists";
import { PhoneInput } from "@/components/phoneInput";
import { useVerifyPhoneExists } from "@/hooks/useVerifyPhoneExists";
import { useRegister } from "@/hooks/useRegister";

// Definindo o schema de validação com zod
const emailValidationSchema = z.object({
  email: z.string().email("Email inválido"),
});

export default function Login() {
  const {
    updateStorage,
    msg,
    setMsg,
    phone,
    setPhone,
    passwd,
    name,
    lastName,
    gender,
  } = useRegisterContext();

  const { push, router } = useAppRouter();

  const { session } = useAuth();

  const { email } = useSendEmail();

  const {
    mutateAsync: registerMutateAsync,
    isPending: isRegisterPending,
    isError: isRegisterError,
    isSuccess: isRegisterSuccess,
    data: registerData,
  } = useRegister();

  const {
    mutateAsync: verifyPhoneMutateAsync,
    isPending: isVerifyPhonePending,
    isError: isVerifyPhoneError,
    isSuccess: isVerifyPhoneSuccess,
  } = useVerifyPhoneExists();

  let isError = isVerifyPhoneError || isRegisterError;
  let isPending = isVerifyPhonePending || isRegisterPending;
  let isSuccess = isVerifyPhoneSuccess || isRegisterSuccess;

  useEffect(() => {
    if (session.signed) push("/");
  }, [router, session.signed]);

  return (
    <TransitionWrapper motionKey={"register"}>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (!phone) {
            setMsg({
              status: "err",
              message: "Informe seu número.",
            });
            return;
          }

          updateStorage({
            phone,
          });

          startTransition(async () => {
            const verify = await verifyPhoneMutateAsync({ phone })
              .then(async (response) => {
                setMsg({
                  status: null,
                  message: "",
                });

                return true;
              })
              .catch(() => {
                return setMsg({
                  status: "err",
                  message: "Número em uso.",
                });
              });

            if (verify) {
              await registerMutateAsync({
                email: email as string,
                passwd,
                phone,
                gender,
                name,
                lastName,
              })
                .then(() => {
                  setMsg({
                    status: null,
                    message: "",
                  });
                  localStorage.setItem("session@stage", "welcome");
                  push("/register/welcome");
                })
                .catch((err) => {
                  setMsg({
                    status: "err",
                    message: err.response.data.message || "Erro desconhecido.",
                  });
                });
            }
          });
        }}
        className={styles.form}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>Número de Celular</h1>
          <p className={styles.linkParagraph}>
            Já tem conta?{" "}
            <span
              className={styles.link}
              onClick={() => {
                push("/login");
              }}
            >
              Faça login.
            </span>
          </p>
        </div>
        <div className={styles.inputBox}>
          <div className={styles.inputs}>
            <PhoneInput
              countryCode="55"
              name="phone"
              id="phone"
              placeholder="Digite seu número"
              label="Número"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
              }}
            />

            {isError && msg.status && (
              <div className={styles.msgBox}>
                <i className="fi fi-rr-info"></i>
                {msg.message}
              </div>
            )}
          </div>
          <div className={styles.passwdBox}>
            <Button
              disabled={isPending || isSuccess}
              background="gradient"
              className={`submit`}
              type="submit"
            >
              {isPending
                ? "Verificando..."
                : isSuccess
                ? "Verificando..."
                : "Próximo Passo"}
            </Button>
            <Button
              className="back"
              onClick={() => {
                push("/register/password");
              }}
              background={"transparent"}
              type="button"
            >
              Voltar
            </Button>
          </div>
        </div>
      </form>
    </TransitionWrapper>
  );
}
