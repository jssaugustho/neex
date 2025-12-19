"use client";

import { startTransition, useEffect, useLayoutEffect, useState } from "react";

import { Input } from "@/components/input";

import styles from "./register.module.css";
import Button from "@/components/button";

import { useAuth } from "@/contexts/auth.context";
import { useAppRouter } from "@/contexts/navigation.context";

import TransitionWrapper from "@/components/transitionWrapper";
import { useSendEmail } from "@/contexts/sendEmail.context";

import { useRegisterContext } from "@/contexts/register.context";
import z from "zod";
import { useVerifyEmailExists } from "@/hooks/useVerifyEmailExists";

// Definindo o schema de validação com zod
const emailValidationSchema = z.object({
  email: z.string().email("Email inválido"),
});

export default function Login() {
  const { msg, setMsg, updateStorage } = useRegisterContext();

  const { push, router } = useAppRouter();

  const { session } = useAuth();

  const { setEmail, email } = useSendEmail();

  const { mutateAsync, isPending, isError, isSuccess, data } =
    useVerifyEmailExists();

  useEffect(() => {
    if (session.signed) push("/");
  }, [router, session.signed]);

  return (
    <TransitionWrapper motionKey={"register"}>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (!email) {
            setMsg({
              status: "err",
              message: "Informe seu email.",
            });
            return;
          }

          localStorage.setItem("session@email", email);

          startTransition(async () => {
            await mutateAsync({ email })
              .then((response) => {
                setMsg({
                  status: null,
                  message: "",
                });
                push("/register/name");
              })
              .catch(() => {
                setMsg({
                  status: "err",
                  message: "Email em uso.",
                });
              });
          });
        }}
        className={styles.form}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>Crie sua conta na Neex Pay.</h1>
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
            <Input
              type="email"
              name="email"
              id="email"
              placeholder="Digite seu email"
              label="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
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
          </div>
        </div>
      </form>
    </TransitionWrapper>
  );
}
