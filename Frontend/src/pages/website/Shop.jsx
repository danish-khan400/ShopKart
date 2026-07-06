import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../../Components/ProductCard";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const filteredProducts = products.filter((product) => {
    const name = product.product_name?.toLowerCase() || "";
    const desc = product.description?.toLowerCase() || "";
    const category = product.category_name?.toLowerCase() || "";

    const searchText = search.toLowerCase();

    const matchSearch =
      name.includes(searchText) ||
      desc.includes(searchText) ||
      category.includes(searchText);

    const matchCategory =
      selectedCategory === "" ||
      String(product.category_id) === String(selectedCategory);

    return matchSearch && matchCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Shop Products</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 border p-3 rounded-lg outline-none"
        />
      </div>

      <div className="flex gap-3 overflow-x-auto mb-8">
        <button
          onClick={() => setSelectedCategory("")}
          className={`px-5 py-2 rounded-full whitespace-nowrap ${
            selectedCategory === ""
              ? "bg-black text-white"
              : "bg-gray-100"
          }`}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-5 py-2 rounded-full whitespace-nowrap ${
              String(selectedCategory) === String(category.id)
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            {category.category_name}
          </button>
        ))}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-500">
          No products found
        </div>
      )}
    </div>
  );
};

export default Shop;