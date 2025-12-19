"use client";

import { startTransition, useEffect, useLayoutEffect, useState } from "react";

import { Input } from "@/components/input";

import styles from "./name.module.css";
import Button from "@/components/button";

import { useAuth } from "@/contexts/auth.context";
import { useAppRouter } from "@/contexts/navigation.context";

import TransitionWrapper from "@/components/transitionWrapper";

import { useRegisterContext } from "@/contexts/register.context";
import z from "zod";
import { useVerifyEmailExists } from "@/hooks/useVerifyEmailExists";
import { GenderSelector } from "@/components/genderSelect";

// Definindo o schema de validação com zod
const nameSchema = z.object({
  name: z
    .string()
    .min(1, "O nome é obrigatório.")
    .max(50, "Nome muito grande."),

  lastName: z
    .string()
    .min(1, "O sobrenome é obrigatório.")
    .max(90, "Sobrenome muito grande."),
});

export default function Login() {
  const {
    gender,
    setGender,
    name,
    setName,
    lastName,
    setLastName,
    msg,
    setMsg,
    resetRegister,
    updateStorage,
  } = useRegisterContext();

  const { push, router } = useAppRouter();

  const { session } = useAuth();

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

          startTransition(async () => {
            const result = nameSchema.safeParse({
              name,
              lastName,
            });

            if (result.success) {
              updateStorage({ name, lastName, gender });
              push("/register/password");
            } else {
              // Exibindo os erros no front-end
              setMsg({
                status: "err",
                message: result.error.issues.map((error) => error.message)[0],
              });
            }
          });
        }}
        className={styles.form}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>Dados Pessoais</h1>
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
              type="text"
              name="name"
              id="name"
              placeholder="Digite seu nome"
              label="Nome"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />

            <Input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Digite seu sobrenome"
              label="Sobrenome"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
              }}
            />

            <GenderSelector
              value={gender}
              setValue={setGender}
              label="Selecione seu gênero:"
              config={[
                {
                  slug: "Male",
                  label: "Masculino",
                },
                {
                  slug: "Female",
                  label: "Feminino",
                },
                {
                  slug: "Non",
                  label: "Não-Binário",
                },
              ]}
            />

            {isError ||
              (msg.status && (
                <div className={styles.msgBox}>
                  <i className="fi fi-rr-info"></i>
                  {msg.message}
                </div>
              ))}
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
                push("/register");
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
