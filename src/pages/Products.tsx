import React from "react";
import { Link, Outlet, useLocation, useSearchParams } from "react-router";

const Products = () => {
  const [searchParams, setSearchParmas] = useSearchParams();

  const location = useLocation();

  console.log(location, "location");

  const products = [
    {
      id: crypto.randomUUID(),
      title: "mobile1",
      path: "/products/mobile1",
    },
    {
      id: crypto.randomUUID(),
      title: "mobile2",
      path: "/products/mobile2",
    },
    {
      id: crypto.randomUUID(),
      title: "mobile3",
      path: "/products/mobile3",
    },
  ];

  return (
    <div>
      <h1>List Products:</h1>

      <Outlet />

      {searchParams.get("showProduct") === "true" && (
        <ul>
          {products
            .sort((a, b) => {
              if (searchParams.get("sort") === "asc") {
                return a.title.localeCompare(b.title);
              } else {
                return b.title.localeCompare(a.title);
              }
            })
            .map((item) => (
              <li key={item.id}>
                <Link to={item.path}>{item.title}</Link>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
};

export default Products;
