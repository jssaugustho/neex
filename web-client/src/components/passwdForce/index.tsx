"use client";

import React from "react";
import { useState } from "react";
import styles from "./passwdForce.module.css";

export type PassRequirementKey =
  | "min-lenght" // (mantive assim porque é o que você está enviando no missing)
  | "lower"
  | "upper"
  | "number"
  | "special";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  level: 1 | 2 | 3 | null; // 1..3 (se você ainda estiver passando string, troca pra number ou faz Number(level))
  missing: PassRequirementKey[];
};

type ListOption = {
  message: string;
};

const OPTIONS: Record<PassRequirementKey, ListOption> = {
  "min-lenght": { message: "8 caracteres" },
  lower: { message: "Minúsculas" },
  upper: { message: "Maiúsculas" },
  number: { message: "Números" },
  special: { message: "Caracteres especiais" },
};

export const PasswordForce = ({ level, missing }: InputProps) => {
  const isMissing = (key: PassRequirementKey) => missing.includes(key);

  return (
    <div className={styles.passwdForceBox}>
      <div className={styles.passwdForceBar}>
        <span
          className={styles.passwdForceSpan}
          data-level={level}
          aria-label={`Password strength level ${level}`}
        />
      </div>

      <div className={styles.passwdInfoBox}>
        <ul className={styles.missingList}>
          {level &&
            level < 3 &&
            (Object.keys(OPTIONS) as PassRequirementKey[]).map((key) => {
              const missingThis = isMissing(key);

              return missingThis ? (
                <li key={key} className={styles.missingItem}>
                  <span className={styles.missingIcon}>
                    <i className={"fi fi-rr-cross-small"} />
                  </span>

                  <p className={styles.missingText}>{OPTIONS[key].message}</p>
                </li>
              ) : (
                <li key={key} className={styles.okItem}>
                  <span className={styles.okIcon}>
                    <i className="fi fi-br-check" />
                  </span>

                  <p className={styles.missingText}>{OPTIONS[key].message}</p>
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
};
