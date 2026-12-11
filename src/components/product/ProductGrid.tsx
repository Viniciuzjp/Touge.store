import type { ReactNode } from "react";
import { Grid } from "@av-digital/components";

type ProductGridProps = {
  children: ReactNode;
  gap?: "sm" | "md" | "lg";
};

/** Grade padrão de produtos (2 colunas no celular, 3 a partir do sm), feita com o Grid da lib. */
export const ProductGrid = ({ children, gap = "sm" }: ProductGridProps) => {
  return (
    <Grid responsive gap={gap} classname="grid-cols-2 sm:grid-cols-3">
      {children}
    </Grid>
  );
};
