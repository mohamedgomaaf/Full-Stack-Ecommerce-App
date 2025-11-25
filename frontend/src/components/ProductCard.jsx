import { Button, Card, Image, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  console.log(`${import.meta.env.VITE_API_URL}${product.thumbnail?.formats?.thumbnail?.url}`)
  return (
    <Card.Root overflow="hidden" border={"solid 1px #a8b5c8"} bg="none">
      <Image
        src={`${import.meta.env.VITE_API_URL}${product.thumbnail?.formats?.thumbnail?.url}`}
        alt={product.title}
        boxSize="200px"
        borderRadius="full"
        mx={"auto"}
        mt={4}
        objectFit="cover"
      />
      <Card.Body gap="2" alignItems={"center"}>
        <Card.Title>{product.title}</Card.Title>
        <Card.Description color={"white"} textAlign="center" fontSize="sm">
          {product.description}
        </Card.Description>
        <Text textStyle="2xl" fontWeight="medium" mt="2" color="purple.400">
          ${product.price}
        </Text>
        <Button
          as={Link}
          to={`/product/${product.id}`}
          mt={5}
          colorScheme="blue"
          width={"100%"}
        >
          View Details
        </Button>
      </Card.Body>
    </Card.Root>
  );
}

export default ProductCard;
