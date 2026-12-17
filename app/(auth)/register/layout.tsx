import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Sign up for VelifyTradesPro and start copy trading futures, options, and contracts from expert traders. Create your free account in minutes — zero commission.",
  alternates: { canonical: "https://velifytradespro.com/register" },
  robots: { index: true, follow: false },
  openGraph: {
    title: "Create a VelifyTradesPro Account",
    description: "Join VelifyTradesPro and start copy trading from expert traders — zero commission.",
    url: "https://velifytradespro.com/register",
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
