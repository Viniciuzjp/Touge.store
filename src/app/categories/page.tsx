import { Container, Section, Stack } from "@av-digital/components";
import { Text } from "@/components/ui/Text/Text";
import { ProductGrid } from "@/components/product/ProductGrid";
import ProductCard from "@/components/product/ProductCard";
import { getProducts } from "@/lib/shopify";

export const metadata = {
  title: "Categorias | Touge",
};

export default async function CategoriesPage() {
  const products = await getProducts(8);

  return (
    <Container size="xl">
      <Section>
        <Stack gap="lg" classname="py-12">
          <Stack gap="sm">
            <Text variant="h1">Categorias</Text>
            <Text variant="bodyLg" classname="text-neutral-600">
              Ainda estamos organizando nosso catálogo em categorias. Enquanto
              isso, confira alguns dos produtos disponíveis na loja.
            </Text>
          </Stack>

          <ProductGrid gap="lg">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>
        </Stack>
      </Section>
    </Container>
  );
}
