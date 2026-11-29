import { LoginPage } from "@/components/auth/LoginPage";

export default async function LocalizedLogin({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LoginPage locale={locale} />;
}
