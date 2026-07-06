import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductImages = () => {
  const [images, setImages] = useState([]);
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    product_id: "",
    image_url: "",
  });

  const fetchImages = async () => {
    const res = await axios.get("http://localhost:5000/api/product-images");
    setImages(res.data.data);
  };

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data.data);
  };

  useEffect(() => {
    fetchImages();
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/product-images", formData);

    setFormData({
      product_id: "",
      image_url: "",
    });

    fetchImages();
  };

  const deleteImage = async (id) => {
    if (!window.confirm("Delete this image?")) return;

    await axios.delete(`http://localhost:5000/api/product-images/${id}`);
    fetchImages();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-5">Add Product Image</h2>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
          <select
            name="product_id"
            value={formData.product_id}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          >
            <option value="">Select Product</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.product_name}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="image_url"
            placeholder="File Name"
            value={formData.image_url}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
            Save Image
          </button>
        </form>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-5">Product Images</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">ID</th>
              <th>Product</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {images.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-4">#{item.id}</td>
                <td>{item.product_name}</td>
                <td>{item.image_url}</td>
                <td>
                  <button
                    onClick={() => deleteImage(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {images.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-5 text-gray-500">
                  No product images found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductImages;