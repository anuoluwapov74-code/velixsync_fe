import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Email",
  description: "Verify your email address to activate your VelifyTradesPro account and start copy trading.",
  alternates: { canonical: "https://velifytradespro.com/verify-email" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Verify Your VelifyTradesPro Email",
    description: "Activate your VelifyTradesPro account by verifying your email address.",
    url: "https://velifytradespro.com/verify-email",
  },
};

export default function VerifyEmailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
