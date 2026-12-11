'use client'
import { Card, Stack } from "@av-digital/components";
import { Products } from "@/types/shopify";
import Link from "next/link";
import Image from "next/image";
import { Text } from "@/components/ui/Text/Text";
import { formatPrice } from "@/lib/currency";
import { useState } from "react";

type Props = {
  product: Products;
};

export default function ProductCard({ product }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const image = product.images[currentIndex];
  const variant = product.variants[0];

  return (
    <div className="group bg-white transition-colors ">
      <Link
        href={`/produtos/${encodeURIComponent(product.id)}`}
        className="flex flex-col h-full mb-10"
      >
        <div className="relative aspect-[8/10] overflow-hidden rounded-md bg-neutral-100">
          <Image
            src={image?.src || "/placeholder.svg"}
            alt={image?.altText || product.title}
            fill
            onMouseEnter={() => setCurrentIndex(1)}
            onMouseLeave={() => setCurrentIndex(0)}
            sizes="(max-width:768px) 50vw, (max-width:1280px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <Stack gap="sm" classname="items-start py-5">
          <Text
            variant="productTitle"
          >
            {product.title}
          </Text>

          <Text
            variant="productPrice"
          >
            {variant
              ? formatPrice(variant.price.amount, variant.price.currencyCode)
              : "Indisponível"}
          </Text>
        </Stack>
      </Link>
    </div>
  );
}
