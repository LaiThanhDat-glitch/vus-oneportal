import { RegisterPage } from "@/components/auth/RegisterPage";

export default async function LocalizedRegister({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <RegisterPage locale={locale} />;
}
