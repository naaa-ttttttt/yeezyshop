import { Suspense } from "react";
import { notFound } from "next/navigation";
import CollectionView from "@/features/collection/CollectionView";
import { COLLECTIONS } from "@/lib/collection-pages";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default function CollectionPage({ params }: Props) {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <ShowCollection params={params} />
    </Suspense>
  );
}

async function ShowCollection({ params }: Props) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();
  return <CollectionView key={collection.slug} collection={collection} />;
}
