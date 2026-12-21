import { notFound } from "next/navigation";
import CollectionView from "@/features/collection/CollectionView";
import { COLLECTIONS } from "@/lib/collection-pages";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();
  return <CollectionView key={collection.slug} collection={collection} />;
}
