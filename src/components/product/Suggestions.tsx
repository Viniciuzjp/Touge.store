import { useEffect, useState } from "react";
import { Products } from "@/types/shopify";
import { getProducts } from "@/lib/shopify";
import { ProductGrid } from "@/components/product/ProductGrid";
import ProductCard from "@/components/product/ProductCard";

export default function Suggestions() {
  const [product, setProuct] = useState<Products[] | null>(null);
  useEffect(() => {
    async function GET() {
      const datashopify: Products[] = await getProducts(4);
      setProuct(datashopify);
    }
    GET();
  }, []);

  return (
    <>
    <ProductGrid>
      {product?.map((product)=> (
        <ProductCard key={product.id} product={product}/>
      ))}
      </ProductGrid>
    </>
  );
}
