"use client";

import { Flex, Stack } from "@av-digital/components";
import { Heart, ShoppingCart, User, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Dropdown from "@/components/ui/Dropdown/Dropdown";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const tickerItems = Array.from(
    { length: 8 },
    () => "SIGA-NOS NAS REDES SOCIAIS",
  );

  return (
    <>
      <div className="flex h-8
       w-full shrink-0 items-center overflow-hidden border-b border-white/10 bg-black text-white">
        <div className="flex w-max shrink-0 animate-[marquee_28s_linear_infinite] items-center gap-6 whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={index} className="flex shrink-0 items-center gap-6">
              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {item}
              </span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-red-600" />
            </span>
          ))}
        </div>
      </div>
      <header className="sticky top-0 w-full z-10 px-5 py-4 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
        <Flex align="center" justify="between">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Touge"
              width={1828}
              height={860}
              priority
              className="h-10 w-auto"
            />
          </Link>

          <Flex justify="between" align="center" gap="sm">
            <Link
              href="/products"
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              Produtos
            </Link>
            <Stack>
              <Dropdown></Dropdown>
            </Stack>
          </Flex>

          <Flex justify="center" align="center" gap="sm">
            <Link href="/wishlist" className="hidden">
              <Heart className="h-5 w-5 text-gray-700" />
            </Link>
            <Link
              href="/Cart"
              aria-label={`Carrinho (${itemCount} itens)`}
              className="relative"
            >
              <ShoppingCart className="h-5 w-5 text-gray-700" />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-semibold leading-none text-white">
                  {itemCount}
                </span>
              )}
            </Link>
            <a href="https://shopify.com/78258995418/account/profile">
              <User className="h-5 w-5 text-gray-700" />
            </a>
            <a href="https://shopify.com/78258995418/account/orders">
              <Wallet className="h-5 w-5 text-gray-700" />
            </a>
          </Flex>
        </Flex>
      </header>
    </>
  );
}
