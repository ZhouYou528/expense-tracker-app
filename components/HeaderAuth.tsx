"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useTranslation } from "@/contexts/LocaleContext";
import Link from "next/link";

export function HeaderAuth() {
  const { data: session, status } = useSession();
  const { t } = useTranslation();

  if (status === "loading") {
    return <span className="text-sm text-gray-500">{t("common.loading")}</span>;
  }

  if (session?.user) {
    return (
      <>
        <Link
          href="/dashboard"
          className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
        >
          {t("nav.dashboard")}
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          {t("auth.signOut")}
        </button>
      </>
    );
  }

  return (
    <Link
      href="/login"
      className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
    >
      {t("auth.login")}
    </Link>
  );
}
