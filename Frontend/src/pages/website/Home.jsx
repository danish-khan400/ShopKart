import React, { useEffect, useState } from "react";
import axios from "axios";
import HeroSection from "../../Components/HeroSection";
import ProductCard from "../../Components/ProductCard";
import toast, { Toaster } from 'react-hot-toast';


const Home = () => {
  const [products, setProducts] = useState([]);
   const notify = () => toast.success('Item Added To Cart !');
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data.data.slice(0, 8));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <HeroSection />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Latest Products</h2>
          <a href="/shop" className="text-blue-600 font-medium">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;