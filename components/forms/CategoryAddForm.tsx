"use client"
import { addCategory } from "@/actions/collection.action";
import { ICategoryPayload } from "@/types/collection.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import toast from "react-hot-toast";

interface Props {
  onClose: () => void;
}

export default function CategoryAddForm({ onClose }: Props) {
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLFormElement>(null);

  // category add mutation
  const categoryAddMutation = useMutation({
    mutationFn: (category: ICategoryPayload) => addCategory(category),
    onSuccess: () => {
      toast.success("Category added successfully");

      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });

      onClose();
      formRef.current?.reset();
    },
    onError: () => {
      toast.error("Error adding category");
      onClose();
      formRef.current?.reset();
    },
  });

  // handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const category: ICategoryPayload = {
      name: formData.get("category_name") as string,
    };
    categoryAddMutation.mutate(category);
  };

  return (
    <form ref={formRef} action="" onSubmit={handleSubmit}>
      <div className="form_group">
        <label htmlFor="category_name">Category Name</label>
        <input type="text" id="category_name" name="category_name" />
      </div>

      <div className="form_group">
        <button type="submit">Add Category</button>
      </div>
    </form>
  );
}
