import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your VelifyTradesPro account.",
  alternates: { canonical: "https://velifytradespro.com/reset-password" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Set a New VelifyTradesPro Password",
    description: "Create a new password for your VelifyTradesPro copy trading account.",
    url: "https://velifytradespro.com/reset-password",
  },
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
