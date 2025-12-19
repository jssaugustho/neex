"use client";

import { useState, useEffect } from "react";
import styles from "./phoneInput.module.css";

type PhoneInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  countryCode: string; // Recebe o código do país, no caso, para o Brasil '55'
};

export const PhoneInput = ({
  label,
  name,
  countryCode,
  ...rest
}: PhoneInputProps) => {
  const [phone, setPhone] = useState<string>("");
  const [formattedPhone, setFormattedPhone] = useState<string>("");

  useEffect(() => {
    if (phone.length === 0) {
      setFormattedPhone("");
    } else if (phone.length >= 2 && phone.length <= 3) {
      setFormattedPhone(`(${phone.slice(0, 2)})`);
    } else if (phone.length >= 4 && phone.length <= 5) {
      setFormattedPhone(`(${phone.slice(0, 2)}) ${phone.slice(2)}`);
    } else if (phone.length >= 6 && phone.length <= 9) {
      setFormattedPhone(
        `(${phone.slice(0, 2)}) ${phone.slice(2, 7)}-${phone.slice(7)}`,
      );
    } else {
      setFormattedPhone(
        `(${phone.slice(0, 2)}) ${phone.slice(2, 7)}-${phone.slice(7, 11)}`,
      );
    }
  }, [phone]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.replace(/\D/g, ""); // Remove qualquer caractere não numérico
    setPhone(input);
  };

  return (
    <div className={styles.inputBox}>
      <div className={styles.labelBox}>
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      </div>
      <div className={styles.internalInputBox}>
        <span className={styles.countryCode}>+{countryCode} </span>
        <input
          type="tel"
          name={name}
          id={name}
          className={styles.input}
          value={formattedPhone}
          onChange={handlePhoneChange}
          maxLength={15} // Limite de caracteres para o formato de telefone
          {...rest}
        />
      </div>
    </div>
  );
};
