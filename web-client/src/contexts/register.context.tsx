"use client";

import {
  createContext,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import z from "zod";

type iRegister = {
  name: string;
  setName: React.Dispatch<SetStateAction<string>>;
  lastName: string;
  setLastName: React.Dispatch<SetStateAction<string>>;
  phone: string;
  setPhone: React.Dispatch<SetStateAction<string>>;
  passwd: string;
  setPasswd: React.Dispatch<SetStateAction<string>>;
  confirmPasswd: string;
  setConfirmPasswd: React.Dispatch<SetStateAction<string>>;
  gender: string;
  setGender: React.Dispatch<SetStateAction<string>>;
  msg: {
    status: "err" | "msg" | null;
    message: string;
  };
  setMsg: React.Dispatch<
    SetStateAction<{
      status: "err" | "msg" | null;
      message: string;
    }>
  >;
  resetRegister: () => void;
  updateStorage: (props: Partial<iRegister>) => void;
};

export const Register = createContext<iRegister | null>(null);

export const RegisterProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [msg, setMsg] = useState<{
    status: "err" | "msg" | null;
    message: string;
  }>({
    status: null,
    message: "",
  });
  const [passwd, setPasswd] = useState<string>("");
  const [confirmPasswd, setConfirmPasswd] = useState("");
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<string>("");

  function getStorage() {
    const loaded = localStorage.getItem("user@register");

    let user = JSON.parse(loaded || "{}");

    if (user.passwd) setPasswd(user.passwd);
    if (user.confirmPasswd) setConfirmPasswd(user.confirmPasswd);
    if (user.name) setName(user.name);
    if (user.lastName) setLastName(user.lastName);
    if (user.phone) setPhone(user.phone);
    if (user.gender) setGender(user.gender);

    return user;
  }

  useEffect(() => {
    getStorage();
  }, []);

  function updateStorage(props: Partial<iRegister>) {
    let loaded = getStorage();

    let user = {
      ...loaded,
      ...props,
    };

    localStorage.setItem("user@register", JSON.stringify(user));
  }

  function resetRegister() {
    setPasswd("");
    setName("");
    setLastName("");
    setPhone("");
    setGender("");
    localStorage.removeItem("user@register");
  }

  return (
    <Register.Provider
      value={{
        updateStorage,
        passwd,
        setPasswd,
        confirmPasswd,
        setConfirmPasswd,
        name,
        setName,
        lastName,
        setLastName,
        phone,
        setPhone,
        gender,
        setGender,
        msg,
        setMsg,
        resetRegister,
      }}
    >
      {children}
    </Register.Provider>
  );
};

export function useRegisterContext() {
  const context = useContext(Register);

  if (!context)
    throw new Error("O contexto deve ser importando dentro do provider.");

  return context as iRegister;
}
