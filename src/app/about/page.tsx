import type { Metadata } from "next";
import { Workpieces } from "@/features/Workpieces";


export const metadata: Metadata = {
  title: "Workpieces",
};


export default function AboutPage() {
    return <Workpieces/>;
  }