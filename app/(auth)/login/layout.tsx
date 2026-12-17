import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your VelifyTradesPro account and start copying expert traders in real time. Access your portfolio, manage positions, and grow with VelifyTradesPro.",
  alternates: { canonical: "https://velifytradespro.com/login" },
  robots: { index: true, follow: false },
  openGraph: {
    title: "Log In to VelifyTradesPro",
    description: "Access your VelifyTradesPro copy trading account.",
    url: "https://velifytradespro.com/login",
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
