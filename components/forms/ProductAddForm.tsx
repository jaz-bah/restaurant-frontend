import { addProduct } from "@/actions/product.action";
import { IProductPayload } from "@/types/product.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../others/Loader";

interface Props {
  onClose: () => void;
}

export default function ProductAddForm({ onClose }: Props) {
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  

  // add product mutation
  const addProductMutation = useMutation({
    mutationFn: (payload: IProductPayload) => addProduct(payload),
    onSuccess: () => {
      toast.success("Product added successfully");
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
      setIsSubmitting(false);
      onClose();
      formRef.current?.reset();
    },
    onError: () => {
      toast.error("Error adding product");
      setIsSubmitting(false);
      onClose();
      formRef.current?.reset();
    }
  });

  // handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const payload: IProductPayload = {
      name: formData.get("product_name") as string,
      price: formData.get("price") as string,
      rating: formData.get("rating") as string,
      collectionTag: formData.get("collection_name") as string,
      image: formData.get("file") as File
    };
    addProductMutation.mutate(payload);
  };
  return (
    <form ref={formRef} action="" onSubmit={handleSubmit}>
      <div className="form_group">
        <label htmlFor="product_name">Product Name</label>
        <input type="text" id="product_name" name="product_name" />
      </div>

      <div className="form_group">
        <label htmlFor="collection_name">Collection Name</label>
        <input type="text" id="collection_name" name="collection_name" />
      </div>

      <div className="form_group">
        <label htmlFor="price">Price ($)</label>
        <input type="number" id="price" name="price" step="0.01" />
      </div>

      <div className="form_group">
        <label htmlFor="image">Image</label>
        <input type="file" id="file" name="file" />
      </div>

      <div className="form_group">
        <label htmlFor="rating">
          Rating - <span id="ratingValue">3</span>
        </label>
        <input
          type="range"
          id="rating"
          name="rating"
          min="1"
          max="5"
          step="0.1"
          onInput={(e) => {
            const target = e.target as HTMLInputElement;
            const ratingSpan = document.getElementById("ratingValue");
            if (ratingSpan) ratingSpan.textContent = target.value;
          }}
        />
      </div>

      <div className="form_group">
        <button type="submit">
          {isSubmitting ? <Loader /> : "Add Product"}
        </button>
      </div>
    </form>
  );
}
