import axiosInstance from "@/lib/axios-instance";

export const fetchProducts = async () => {
  const response = await axiosInstance.get("/products?populate=*");
  return response.data;
}
