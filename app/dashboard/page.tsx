"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTranslation } from "@/contexts/LocaleContext";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-gray-500">{t("common.loading")}</p>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold">{t("dashboard.title")}</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        {t("dashboard.noTarget")}
      </p>
    </div>
  );
}
