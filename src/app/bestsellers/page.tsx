import { Container, Section, Stack } from "@av-digital/components";
import { Text } from "@/components/ui/Text/Text";
import { ProductGrid } from "@/components/product/ProductGrid";
import ProductCard from "@/components/product/ProductCard";
import { getProducts } from "@/lib/shopify";

export const metadata = {
  title: "Mais Vendidos | Touge",
};

export default async function BestsellersPage() {
  const products = await getProducts(8);

  return (
    <Container size="xl">
      <Section>
        <Stack gap="lg" classname="py-12">
          <Stack gap="sm">
            <Text variant="h1">Mais Vendidos</Text>
            <Text variant="bodyLg" classname="text-neutral-600">
              Ainda não temos histórico de vendas suficiente para montar um
              ranking real. Por enquanto, veja uma seleção do nosso catálogo.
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
