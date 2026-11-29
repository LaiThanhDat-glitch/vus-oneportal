import { ForgotPasswordPage } from "@/components/auth/ForgotPasswordPage";

export default async function LocalizedForgotPassword({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ForgotPasswordPage locale={locale} />;
}
