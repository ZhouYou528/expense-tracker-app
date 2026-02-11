"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useTranslation } from "@/contexts/LocaleContext";

export default function HomePage() {
  const { data: session, status } = useSession();
  const { t } = useTranslation();

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold">{t("dashboard.title")}</h1>
      {status === "authenticated" ? (
        <p className="mt-2">
          <Link href="/dashboard" className="text-blue-600 hover:underline dark:text-blue-400">
            → {t("nav.dashboard")}
          </Link>
        </p>
      ) : (
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          <Link href="/login" className="text-blue-600 hover:underline dark:text-blue-400">
            {t("auth.login")}
          </Link>{" "}
          {t("dashboard.noTarget")}
        </p>
      )}
    </div>
  );
}
