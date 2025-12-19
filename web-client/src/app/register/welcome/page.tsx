"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";

import { useAppRouter } from "@/contexts/navigation.context";

import { useSendEmail } from "@/contexts/sendEmail.context";

import TransitionWrapper from "@/components/transitionWrapper";
import EmailVerification from "@/components/emailVerification";
import { useSendVerifySessionEmail } from "@/hooks/sendEmail/useSendVerifySessionEmail";
import { useAuth } from "@/contexts/auth.context";
import getStorage from "@/services/getStorage";

export default function VerifySession() {
  const { startTransition, push } = useAppRouter();

  const { isSuccess, isPending, error, mutate } = useSendVerifySessionEmail();

  const { sended, email, setEmail, resetTimeLeft } = useSendEmail();

  const message = error?.response?.data.message || null;

  const sendEmail = () => {
    if (email) {
      startTransition(() => {
        mutate(
          { email },
          {
            onSuccess: () => {
              localStorage.setItem("session@email", email);
            },
          },
        );
      });
    }
  };

  useLayoutEffect(() => {
    const storage = getStorage();

    if (storage && storage?.stage !== "welcome") push("/");

    if (storage.email) {
      setEmail(storage.email);
      mutate({ email: storage.email });
    }
  }, []);

  const title = <h1 className="title">Seja bem vindo à Neex Pay</h1>;

  const description = (
    <p className="paragraph">Clique no link enviado ao seu email.</p>
  );

  return (
    <TransitionWrapper motionKey="verify-session">
      <EmailVerification
        title={title}
        description={description}
        sendedTitle="Seja bem vindo à Neex Pay"
        sendedDescription={`Para ativar sua conta e começar a receber pagamentos clique no link que enviamos no seu email: ${email}.`}
        onSend={sendEmail}
        reset={resetTimeLeft}
        sendLabel={"Reenviar Link"}
        message={message}
        isLoading={false}
        isSuccess={true}
        locked={true}
      />
    </TransitionWrapper>
  );
}
