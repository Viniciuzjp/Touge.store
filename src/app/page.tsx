import Category from "@/components/home/Category";
import Hero from "@/components/home/Hero";
import Info from "@/components/home/Info";
import Offer from "@/components/home/Offers";
import ProductsSkeleton from "@/components/product/ProductsSkeleton";
import Releases from "@/components/home/Release";
import Newsletter from "@/components/home/Newsletter";
import VideoBanner from "@/components/home/VideoBanner";
import { Suspense } from "react";
import { Container } from "@av-digital/components";
import Pilots from "@/components/home/Pilots";

export default function Home() {
  return (
    <>
      <main className="min-h-screen">
        <Hero />
        
        <Container size="xl">
          <Info />
        </Container>

        <Suspense fallback={<ProductsSkeleton />}>
          <Offer />
        </Suspense>

        <Container size="xl">
          <Category />
        </Container>
        <Suspense fallback={<ProductsSkeleton />}>
          <Releases />
        </Suspense>
        <Pilots />
        <VideoBanner />
        <Newsletter />
      </main>
    </>
  );
}
