"use client";
import { Container } from "@av-digital/components";
import CartSummary from "@/components/cart/CartSummary";
import CartItems from "@/components/cart/CartItems";
import CartShipping from "@/components/cart/CartShipping";

export default function Cart() {
  return (
    <Container size="xl">
      <main className="min-h-screen xl:p-5 xl:flex gap-10">
        <div className="xl:flex xl:w-1/2">
          <CartItems />
        </div>
        <div className="xl:flex-col xl:w-1/2">
          <CartShipping />
          <CartSummary />
        </div>
      </main>
    </Container>
  );
}
