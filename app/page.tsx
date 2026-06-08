import type { Metadata } from "next";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata: Metadata = {
  title: "Michal Hammer — Coming Soon",
  description:
    "Multidisciplinary Designer & Futurist. Something considered is on its way.",
};

export default function Home() {
  return <ComingSoonPage />;
}
