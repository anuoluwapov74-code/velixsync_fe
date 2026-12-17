import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Leader Trader — VelifyTradesPro",
  description: "Share your trading expertise on VelifyTradesPro and earn from your followers. Apply to become a Leader Trader, set your strategy, and let others copy your success.",
  alternates: { canonical: "https://velifytradespro.com/leader" },
  openGraph: {
    title: "Become a Leader Trader on VelifyTradesPro",
    description: "Share your trades, earn from followers, and grow your reputation on VelifyTradesPro.",
    url: "https://velifytradespro.com/leader",
  },
};

export default function LeaderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
