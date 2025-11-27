import { IProductPayload } from "@/types/product.type";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function addProduct(product: IProductPayload) {
  const formData = new FormData();
  formData.append("name", product.name);
  formData.append("price", product.price);
  formData.append("rating", product.rating);
  formData.append("collectionTag", product.collectionTag);
  formData.append("image", product.image); // file

  return fetch(`${baseUrl}/product`, {
    method: "POST",
    body: formData, // ❗ IMPORTANT: no headers here
  }).then((res) => res.json());
}


export async function getProducts() {
  return fetch(`${baseUrl}/product`).then((res) => res.json());
}
