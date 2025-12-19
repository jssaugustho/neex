"use client";

import { useAuth } from "@/contexts/auth.context";
import styles from "./loginTheme.module.css";

export default function LoginTheme({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.loginContainer}>
        <img
          className={styles.logo}
          src={`https://cloud.luxcrm.space/neex-logo.png`}
          alt="logo"
        />
        <div className={styles.login}>{children}</div>
      </div>
    </div>
  );
}
