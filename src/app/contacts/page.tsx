import type { Metadata } from "next";
import { TestProjectCreation } from "@/features/ProjectCreation/tests/TestProjectCreation";


export const metadata: Metadata = {
  title: "TestProjectCreation",
};


export default function ContactsPage() {
    return <TestProjectCreation/>;
  }