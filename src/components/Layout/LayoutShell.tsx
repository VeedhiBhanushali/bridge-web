"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { AuthProvider } from "@/context/AuthContext";
import ErrorBoundary from "@/components/ErrorBoundary";
import ToasterContext from "@/app/api/contex/ToasetContex";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDashboardPage =
    pathname?.startsWith("/dashboard") ||
    pathname === "/profile" ||
    pathname === "/login" ||
    pathname === "/login.html";

  return (
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider attribute="class" enableSystem={false} defaultTheme="light">
          {!isDashboardPage && <Header />}
          <main>{children}</main>
          {!isDashboardPage && <Footer />}
          <ScrollToTop />
          <ToasterContext />
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
