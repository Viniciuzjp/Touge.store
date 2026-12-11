"use client";

import { useEffect, useMemo, useState } from "react";

import Button from "@/components/ui/Button";
import InputForm from "@/components/ui/Input/InputForm";

import { ProductGrid } from "@/components/product/ProductGrid";
import ProductCard from "@/components/product/ProductCard";
import { Skeleton } from "@/components/ui/Skeleton";

import { Text } from "@/components/ui/Text/Text";
import { Container, Section, Stack } from "@av-digital/components";

import { getProducts } from "@/lib/shopify";
import type { Products } from "@/types/shopify";

type SortOption = "featured" | "price-asc" | "price-desc";

export default function Products() {
  const [products, setProducts] = useState<Products[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts(50);
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (search.trim()) {
      list = list.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort(
          (a, b) =>
            Number(a.variants[0].price.amount) -
            Number(b.variants[0].price.amount),
        );
        break;

      case "price-desc":
        list.sort(
          (a, b) =>
            Number(b.variants[0].price.amount) -
            Number(a.variants[0].price.amount),
        );
        break;
    }

    return list;
  }, [products, search, sort]);

  return (
    <Container size="xl">
      <Section>
        <Stack gap="lg">

          <div className="flex w-full items-end justify-between border-b border-neutral-200 pb-6">
            <Stack gap="sm">
              <Text variant="h1">Produtos</Text>

              <Text variant="body" classname="text-neutral-500">
                {filteredProducts.length} produtos
              </Text>
            </Stack>

            {/* xl:hidden fica no wrapper: o CSS da lib (display:flex) vence as classes do Tailwind no próprio Button */}
            <div className="xl:hidden">
              <Button
                aria-expanded={filtersOpen}
                aria-controls="product-filters"
                onClick={() => setFiltersOpen((open) => !open)}
              >
                {filtersOpen ? "Fechar filtros" : "Filtros"}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-12">

            <aside
              id="product-filters"
              className={`
                ${filtersOpen ? "block" : "hidden"}
                xl:block
              `}
            >
              <Stack gap="lg" classname="sticky top-28">
                <Text variant="h3">Filtros</Text>

                <Stack gap="sm">
                  <Text variant="label">Buscar</Text>

                  <InputForm
                    type="text"
                    placeholder="Nome do produto"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </Stack>

                <hr className="border-neutral-200" />

                <Stack gap="sm">
                  <Text variant="label">Ordenar</Text>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={sort === "featured"}
                      onChange={() => setSort("featured")}
                    />

                    <Text variant="body">Relevância</Text>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={sort === "price-asc"}
                      onChange={() => setSort("price-asc")}
                    />

                    <Text variant="body">Menor preço</Text>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={sort === "price-desc"}
                      onChange={() => setSort("price-desc")}
                    />

                    <Text variant="body">Maior preço</Text>
                  </label>
                </Stack>

                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearch("");
                    setSort("featured");
                  }}
                >
                  Limpar filtros
                </Button>
              </Stack>
            </aside>

            <ProductGrid gap="lg">
              {loading
                ? Array.from({ length: 8 }).map((_, index) => (
                    <Stack key={index} gap="sm">
                      <Skeleton className="aspect-[4/5]" />

                      <Skeleton className="h-5 w-3/4" />

                      <Skeleton className="h-5 w-24" />
                    </Stack>
                  ))
                : filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
            </ProductGrid>
          </div>
        </Stack>
      </Section>
    </Container>
  );
}
