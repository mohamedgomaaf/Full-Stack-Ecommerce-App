import React from "react";
import ProductCard from "@/components/ProductCard";
import { Grid } from "@chakra-ui/react";
import { useProducts } from "@/hooks/useProducts";

function ProductsPage() {
  const { data: products, isLoading, error } = useProducts();
  return (
    <Grid
      margin={30}
      templateColumns="repeat(auto-fill, minmax(250px, 1fr))"
      gap={6}
    >
      {products?.data?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Grid>
  );
}

export default ProductsPage;
