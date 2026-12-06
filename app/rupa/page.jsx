import RupaInvitation from "@/components/Rupa/RupaInvitation";

export const metadata = {
  title: "A Little Question for Rupa",
  description: "A little note, wrapped in gold, just for Rupa.",
  robots: { index: false, follow: false },
};

export default function RupaPage() {
  return <RupaInvitation />;
}
