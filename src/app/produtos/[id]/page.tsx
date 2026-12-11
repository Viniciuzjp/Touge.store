"use client";

import { useParams } from "next/navigation";
import { useEffect, useMemo, useState, type PointerEvent } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import { Products } from "@/types/shopify";
import Suggestions from "@/components/product/Suggestions";
import { Text } from "@/components/ui/Text/Text";
import { Container, Flex, Grid, Section, Stack } from "@av-digital/components";
import { ProductDetailSkeleton } from "@/components/product/ProductDetailSkeleton";
import { formatPrice } from "@/lib/currency";

export default function ProductPage() {
  const { id } = useParams();
  const { AddItem } = useCart();

  const [product, setProduct] = useState<Products | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [added, setAdded] = useState(false);
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 });

  const ZOOM_SCALE = 2.5;

  function handleZoomMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({
      active: true,
      x: Math.min(100, Math.max(0, x)),
      y: Math.min(100, Math.max(0, y)),
    });
  }

  function handleZoomLeave() {
    setZoom((prev) => ({ ...prev, active: false }));
  }

  // Miniaturas: em telas menores, as que não cabem na altura da imagem
  // principal vão para uma linha horizontal abaixo dela.
  const THUMB_SIZE = 64; // w-16
  const THUMB_GAP = 12; // gap-3
  const [mainImageEl, setMainImageEl] = useState<HTMLDivElement | null>(null);
  const [mainImageHeight, setMainImageHeight] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!mainImageEl) return;
    const observer = new ResizeObserver(([entry]) => {
      setMainImageHeight(entry.contentRect.height);
    });
    observer.observe(mainImageEl);
    return () => observer.disconnect();
  }, [mainImageEl]);

  useEffect(() => {
    if (!id) {
      setError("ID do produto não fornecido");
      return;
    }

    async function fetchProduct() {
      try {
        const productId = encodeURIComponent(decodeURIComponent(String(id)));
        const response = await fetch(`/api/products/${productId}`);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data: Products = await response.json();
        setProduct(data);

        const initialVariant =
          data.variants.find((v) => v.availableForSale) || data.variants[0];
        const initialOptions: Record<string, string> = {};
        initialVariant?.selectedOptions.forEach((opt) => {
          initialOptions[opt.name] = opt.value;
        });
        setSelectedOptions(initialOptions);
      } catch (err) {
        console.error(err);
        setError("Erro ao buscar produto");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  const selectableOptions = useMemo(
    () => product?.options.filter((opt) => opt.values.length > 1) ?? [],
    [product]
  );

  const variant = useMemo(() => {
    if (!product) return undefined;
    return (
      product.variants.find((v) =>
        v.selectedOptions.every((opt) => selectedOptions[opt.name] === opt.value)
      ) ?? product.variants[0]
    );
  }, [product, selectedOptions]);

  function isValueAvailable(optionName: string, value: string) {
    if (!product) return false;
    const candidate = { ...selectedOptions, [optionName]: value };
    const match = product.variants.find((v) =>
      v.selectedOptions.every((opt) => candidate[opt.name] === opt.value)
    );
    return match?.availableForSale ?? false;
  }

  const handleAddToCart = () => {
    if (!product || !variant || !variant.availableForSale) return;

    AddItem({
      id: variant.id,
      variantId: variant.id,
      title: product.title,
      variantTitle: selectableOptions.length > 0 ? variant.title : undefined,
      image: product.images[0],
      price: variant.price.amount,
      currencyCode: variant.price.currencyCode,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <Text variant="h2">{error}</Text>
      </div>
    );
  }

  const currentImage = product?.images[currentImageIndex];

  const allThumbs = (product?.images ?? []).map((img, index) => ({ img, index }));
  const maxVerticalThumbs =
    isSmallScreen && mainImageHeight > 0
      ? Math.max(1, Math.floor((mainImageHeight + THUMB_GAP) / (THUMB_SIZE + THUMB_GAP)))
      : allThumbs.length;
  const verticalThumbs = allThumbs.slice(0, maxVerticalThumbs);
  const horizontalThumbs = allThumbs.slice(maxVerticalThumbs);

  function renderThumb(img: Products["images"][number], index: number) {
    return (
      <button
        key={img.src}
        type="button"
        onClick={() => setCurrentImageIndex(index)}
        className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-md border ${
          currentImageIndex === index
            ? "border-neutral-900"
            : "border-transparent hover:border-neutral-300"
        }`}
      >
        <Image
          src={img.src}
          alt={img.altText || "Imagem do produto"}
          fill
          sizes="64px"
          className="object-cover"
        />
      </button>
    );
  }

  return (
    <>
      {loading ? (
        <ProductDetailSkeleton />
      ) : (
        <Container size="xl">
          <Section>
            <Grid classname="min-w-0 lg:grid-cols-2">
              <div className="min-w-0 w-full lg:sticky lg:top-24 lg:self-start">
                <Flex
                  align="start"
                  justify="center"
                  className="w-full min-w-0 gap-4 lg:px-6"
                >
                  <Stack classname="w-16 shrink-0 gap-3">
                    {verticalThumbs.map(({ img, index }) => renderThumb(img, index))}
                  </Stack>

                  <Flex
                    align="center"
                    justify="center"
                    className="min-w-0 flex-1 "
                  >
                    {currentImage && (
                      <div
                        ref={setMainImageEl}
                        className={`relative max-sm:aspect-auto aspect-[7/10] overflow-hidden ${
                          zoom.active ? "cursor-zoom-out" : "cursor-zoom-in"
                        }`}
                        onPointerEnter={handleZoomMove}
                        onPointerMove={handleZoomMove}
                        onPointerLeave={handleZoomLeave}
                      >
                        <Image
                          src={currentImage.src}
                          alt={currentImage.altText || "Imagem do produto"}
                          width={700}
                          height={700}
                          sizes="(max-width: 1024px) calc(100vw - 5rem), 60vw"
                          className="max-md:h-auto h-full w-full max-w-full object-cover transition-transform duration-200 ease-out will-change-transform"
                          style={{
                            transformOrigin: `${zoom.x}% ${zoom.y}%`,
                            transform: zoom.active ? `scale(${ZOOM_SCALE})` : "scale(1)",
                          }}
                        />
                      </div>
                    )}
                  </Flex>
                </Flex>

                {horizontalThumbs.length > 0 && (
                  <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                    {horizontalThumbs.map(({ img, index }) => renderThumb(img, index))}
                  </div>
                )}
              </div>

              <Stack classname="min-w-0 w-full" gap="lg">
                <Text variant="h1">{product?.title}</Text>

                <hr />

                <Text variant="h2">
                  {variant
                    ? formatPrice(variant.price.amount, variant.price.currencyCode)
                    : "Indisponível"}
                </Text>

                {selectableOptions.map((option) => (
                  <Stack key={option.name} classname="gap-2">
                    <Text variant="label">{option.name}</Text>
                    <Flex className="flex-wrap gap-2">
                      {option.values.map((value) => {
                        const isSelected = selectedOptions[option.name] === value;
                        const available = isValueAvailable(option.name, value);
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((prev) => ({
                                ...prev,
                                [option.name]: value,
                              }))
                            }
                            className={`min-w-11 rounded-md border px-3 py-2 text-sm transition-colors ${
                              isSelected
                                ? "border-neutral-900 bg-neutral-900 text-white"
                                : "border-neutral-300 text-neutral-800 hover:border-neutral-500"
                            } ${!available ? "opacity-40" : ""}`}
                          >
                            {value}
                            {!available && " (esgotado)"}
                          </button>
                        );
                      })}
                    </Flex>
                  </Stack>
                ))}

                <Button
                  onClick={handleAddToCart}
                  disabled={!variant || !variant.availableForSale}
                >
                  {variant && !variant.availableForSale
                    ? "ESGOTADO"
                    : added
                      ? "ADICIONADO AO CARRINHO ✓"
                      : "ADICIONAR AO CARRINHO"}
                </Button>

                <Text variant="h2">ESPECIFICAÇÕES</Text>

                <article
                  className="product-description max-w-full overflow-hidden"
                  dangerouslySetInnerHTML={{
                    __html: product?.descriptionHtml || "",
                  }}
                />
              </Stack>
            </Grid>

            <Flex direction="column" justify="center" align="center" className="mt-15">
              <Text variant="h2" classname="mb-5">Você pode gostar</Text>
              <Suggestions />
            </Flex>
          </Section>
        </Container>
      )}
    </>
  );
}
