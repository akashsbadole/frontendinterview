import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { interviewProblems } from "../../../lib/interviewCatalog";
import InterviewLibrary from "../../InterviewLibrary";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const problem = interviewProblems.find((item) => item.id === id);
  return { title: problem ? `${problem.title} | Frontend Interview` : "Problem" };
}

export default async function ProblemPage({ params }: PageProps) {
  const { id } = await params;
  if (!interviewProblems.some((problem) => problem.id === id)) notFound();

  return <InterviewLibrary initialId={id} />;
}
