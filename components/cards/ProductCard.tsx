import React from "react";
import Icon from "../icons/Icon";
import Image from "next/image";
import { IProductResponse } from "@/types/product.type";

interface Props {
  product: IProductResponse;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="product_card">
      <div className="head">
        <div className="imgbox_full">
          <Image src={product.image} alt="" width={500} height={500} />
        </div>
      </div>
      <div className="body">
        <div className="title_box">
          <h2 className="title">{product.name}</h2>
          <span className="tag">{product.collectionTag}</span>
        </div>

        <div className="price_box">
          <ul className="ratings">
            {[...Array(5)].map((_, i) => (
              <li key={i}>
                <Icon name={i < Number(product.rating) ? "star" : "star-outline"} />
              </li>
            ))}
          </ul>

          <span className="price">${product.price}</span>
        </div>
      </div>
    </div>
  );
}
