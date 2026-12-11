import { Container, Flex, Grid, Section, Stack } from "@av-digital/components";
import { ArrowRight } from "lucide-react";
import { Text } from "../ui/Text/Text";
import Link from "next/link";
import ProductCard from "../product/ProductCard";
import { getCollectionByHandle } from "@/lib/shopify";

export default async function Pilots() {
  const colecao = await getCollectionByHandle("pilotos", 6);

  if (!colecao || colecao.products.length === 0) return null;

  return (
    <>
      <img
        className="max-lg:hidden"
        src="/images/BannerPilotsV2.png"
        alt="Coleção Pilotos"
      />
      <img
        className="lg:hidden"
        src="/images/BannerPilotsMb.png"
        alt="Coleção Pilotos"
      />
      <Section spacing="lg">
        <Stack gap="lg">
          <Container size="xl">
            <Flex justify="between" >
              <Text variant="bodyLg">Seleção Especial</Text>

              <Link
                href="/categories/pilotos"
                className="group flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors mt-2"
              >
                <Text variant="bodyLg">Ver Tudo</Text>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Flex>
          </Container>

          <Container size="xl">
            <Grid
              gap="sm"
              classname="grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10"
            >
              {colecao.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Grid>
          </Container>
        </Stack>
      </Section>
    </>
  );
}
