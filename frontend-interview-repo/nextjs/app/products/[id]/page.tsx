import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return { title: `Product ${id}` };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  return (
    <main>
      <h1>Product {id}</h1>
      <p>Server-rendered dynamic route example.</p>
    </main>
  );
}
