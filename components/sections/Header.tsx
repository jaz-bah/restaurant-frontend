"use client"
import Image from "next/image";
import Link from "next/link";
import Icon from "../icons/Icon";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/actions/product.action";
import { IProductResponse } from "@/types/product.type";
import { useState } from "react";

export default function Header() {
  // states
  const [results, setResults] = useState<IProductResponse[]>([]);

  // get all products
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => getProducts(),
  });

  // handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    if (query) {
      setResults(data?.filter((product: IProductResponse) => product.name.toLowerCase().includes(query.toLowerCase())) || []);
    } else {
      setResults([]);
    }
  };
  return (
    <header className="jb_navbar">
      <div className="container">
        <div className="content_wrapper">
          <a href="/" className="logo_box">
            <h2 className="logo">Restaurant</h2>
          </a>

          <div className={`search_box ${results.length ? "show" : ""}`}>
            <div className="icon_box">
              <Icon name="search" />
            </div>

            <input onChange={handleSearch} type="text" placeholder="Search...." />

            <div className={`result_box`}>
              <ul className="results">
                {results.map((item, index) => (
                  <li key={index}>
                    <Link href="/">
                      <div className="imgbox">
                        <Image src={item.image} alt="" width={200} height={200} />
                      </div>
                      <p className="text">{item.name}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
