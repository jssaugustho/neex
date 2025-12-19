"use client";

import { startTransition, useEffect, useState } from "react";

import { Input } from "@/components/input";

import styles from "./password.module.css";
import Button from "@/components/button";

import { useAuth } from "@/contexts/auth.context";
import { useAppRouter } from "@/contexts/navigation.context";

import TransitionWrapper from "@/components/transitionWrapper";

import { useRegisterContext } from "@/contexts/register.context";
import z from "zod";
import { useVerifyEmailExists } from "@/hooks/useVerifyEmailExists";
import { GenderSelector } from "@/components/genderSelect";
import { PasswordInput } from "@/components/passwordInput";
import { PassRequirementKey, PasswordForce } from "@/components/passwdForce";

export default function Login() {
  const {
    passwd,
    setPasswd,
    confirmPasswd,
    setConfirmPasswd,
    msg,
    setMsg,
    resetRegister,
    updateStorage,
  } = useRegisterContext();

  const [level, setLevel] = useState<1 | 2 | 3 | null>(null);
  const [missing, setMissing] = useState<PassRequirementKey[]>([
    "lower",
    "min-lenght",
    "number",
    "special",
    "upper",
  ]);

  const equalPasswd = passwd === confirmPasswd;

  const { push, router } = useAppRouter();

  const { session } = useAuth();

  const { isPending, isError, isSuccess, data } = useVerifyEmailExists();

  useEffect(() => {
    if (session.signed) push("/");
  }, [router, session.signed]);

  function updatePasswd(passwd: string) {
    const hasMinLen = passwd.length >= 8;
    const hasLower = /[a-z]/.test(passwd);
    const hasUpper = /[A-Z]/.test(passwd);
    const hasNumber = /\d/.test(passwd);
    const hasSpecial = /[^A-Za-z0-9]/.test(passwd);

    const missing: PassRequirementKey[] = [];
    if (!hasMinLen) missing.push("min-lenght");
    if (!hasLower) missing.push("lower");
    if (!hasSpecial) missing.push("special");
    if (!hasUpper) missing.push("upper");
    if (!hasNumber) missing.push("number");

    const groups =
      Number(hasLower) +
      Number(hasUpper) +
      Number(hasNumber) +
      Number(hasSpecial);

    let level: 1 | 2 | 3 = 1;
    if (hasMinLen && groups === 4) level = 3;
    else if (hasMinLen && groups >= 3) level = 2;

    setLevel(level);
    setMissing(missing);
    setPasswd(passwd);
  }

  return (
    <TransitionWrapper motionKey={"register"}>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (passwd !== confirmPasswd) {
            return setMsg({
              status: "err",
              message: "Senhas diferentes.",
            });
          }

          if (level && level < 3) {
            return setMsg({
              status: "err",
              message: "Senha fraca.",
            });
          }

          updateStorage({ passwd });

          push("/register/phone");
        }}
        className={styles.form}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>Crie sua senha</h1>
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
            <PasswordInput
              name="passwd"
              id="passwd"
              placeholder="Digite sua senha"
              label="Senha"
              value={passwd}
              onChange={(e) => {
                setMsg({
                  status: null,
                  message: "",
                });
                updatePasswd(e.target.value);
              }}
            />

            <PasswordInput
              name="confirmPasswd"
              id="confirmPasswd"
              placeholder="Confirme sua senha."
              label="Confirme sua senha"
              value={confirmPasswd}
              onChange={(e) => {
                setMsg({
                  status: null,
                  message: "",
                });
                setConfirmPasswd(e.target.value);
              }}
            />
            <PasswordForce level={level} missing={missing} />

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
              disabled={isSuccess}
              background="gradient"
              className={`submit`}
              type="submit"
            >
              {"Próximo Passo"}
            </Button>
            <Button
              className="back"
              onClick={() => {
                push("/register/name");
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
