import { ICategoryPayload } from "@/types/collection.type";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function addCategory(category: ICategoryPayload) {
  return fetch(`${baseUrl}/collection`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(category),
  });
}

export async function getCategories() {
  return fetch(`${baseUrl}/collection`).then((res) => res.json());
}