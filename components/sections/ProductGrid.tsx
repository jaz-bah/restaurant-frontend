"use client"
import { useState, useEffect } from "react";
import ProductCard from "../cards/ProductCard";
import FormModal from "../others/FormModal";
import ProductAddForm from "../forms/ProductAddForm";
import CategoryAddForm from "../forms/CategoryAddForm";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/actions/product.action";
import { IProductResponse } from "@/types/product.type";
import { getCategories } from "@/actions/collection.action";
import { ICategoryResponse } from "@/types/collection.type";
import Loader from "../others/Loader";

export default function ProductGrid() {

  // states
  const [modalType, setModalType] = useState<"product" | "category" | null>(null);
  const [lastModalType, setLastModalType] = useState<"product" | "category">("product");
  const [products, setProducts] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("all");


  // Remember last non-null modal
  useEffect(() => {
    if (modalType !== null) {
      setLastModalType(modalType);
    }
  }, [modalType]);

  // get all products
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => getProducts(),
  });

  // get all categories
  const { data: categories, isLoading: isLoadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });


  // set products
  useEffect(() => {
    if (data) {
      setProducts(data);
    }
  }, [data]);

  // handle filter
  const handleFilter = (category: string) => {
    setSelectedFilter(category);
    if (category === "all") {
      setProducts(data || []);
    } else {
      setProducts(data?.filter((product: IProductResponse) => product.collectionTag === category) || []);
    }
  };



  return (
    <section className="product_grid_section">
      <div className="container">
        <div className="heading_box">
          <h2 className="jb_heading">Our best Seller Dishes</h2>
          <div className="rte jb_paragraph">
            <p>
              Our fresh garden salad is a light and refreshing option. It
              features a mix of crisp lettuce, juicy tomatoe all tossed in your
              choice of dressing.
            </p>
          </div>
        </div>

        <div className="filter_box">
          <ul className="tags">
            <li className={selectedFilter === "all" ? "active" : ""} onClick={() => handleFilter("all")}>All</li>
            {categories?.length && categories.map((category: ICategoryResponse) => (
                <li className={selectedFilter === category.name ? "active" : ""} key={category._id} onClick={() => handleFilter(category.name)}>{category.name}</li>
              ))
            }
          </ul>

          <div className="buttons">
            <button onClick={() => setModalType("product")}>Add Food</button>
            <button onClick={() => setModalType("category")}>Add Category</button>
          </div>
        </div>

        {isLoading ? (
          <Loader/>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-[25px]">
            {products?.length && products.map((product: IProductResponse) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      <FormModal
        modalType={lastModalType}
        isOpen={modalType !== null}
        onClose={() => setModalType(null)}
      >
        {
          lastModalType === "product"
            ? <ProductAddForm onClose={() => setModalType(null)} />
            : <CategoryAddForm onClose={() => setModalType(null)} />
        }
      </FormModal>
    </section>
  );
}
