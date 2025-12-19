"use client";

import { AuthRedirect, useAuth } from "@/contexts/auth.context";
import LoginTheme from "@/components/loginTheme/loginTheme";
import TransitionWrapper from "../../components/transitionWrapper";
import { RegisterProvider } from "@/contexts/register.context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RegisterProvider>
      <AuthRedirect>
        <LoginTheme>{children}</LoginTheme>
      </AuthRedirect>
    </RegisterProvider>
  );
}
