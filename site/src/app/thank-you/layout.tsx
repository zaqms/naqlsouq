import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شكراً لك | نقل سوق",
  robots: { index: false, follow: false },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
