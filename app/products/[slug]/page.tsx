import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetail from "@/features/product/ProductDetail";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

type Props = { params: Promise<{ slug: string }> };

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <ShowProduct params={params} />
    </Suspense>
  );
}

async function ShowProduct({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
