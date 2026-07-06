import React, { useEffect, useState } from "react";
import axios from "axios";

const FooterSettings = () => {
  const [formData, setFormData] = useState({
    company_name: "",
    description: "",
    quick_links: [],
    categories: [],
    email: "",
    phone: "",
    working_hours: "",
    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
    copyright: "",
  });

  const fetchFooter = async () => {
    const res = await axios.get("http://localhost:5000/api/footer");
    setFormData(res.data.data);
  };

  useEffect(() => {
    fetchFooter();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuickLinkChange = (index, field, value) => {
    const updated = [...formData.quick_links];
    updated[index][field] = value;
    setFormData({ ...formData, quick_links: updated });
  };

  const handleCategoryChange = (index, value) => {
    const updated = [...formData.categories];
    updated[index] = value;
    setFormData({ ...formData, categories: updated });
  };

  const updateFooter = async (e) => {
    e.preventDefault();

    await axios.put("http://localhost:5000/api/footer", formData);

    alert("Footer updated successfully");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Footer Settings</h2>

      <form onSubmit={updateFooter} className="space-y-5">
        <input name="company_name" value={formData.company_name} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Company Name" />

        <textarea name="description" value={formData.description} onChange={handleChange} className="w-full border p-3 rounded-lg" rows="3" placeholder="Description" />

        <h3 className="font-semibold text-lg">Quick Links</h3>
        {formData.quick_links?.map((link, index) => (
          <div key={index} className="grid grid-cols-2 gap-3">
            <input value={link.label} onChange={(e) => handleQuickLinkChange(index, "label", e.target.value)} className="border p-3 rounded-lg" placeholder="Label" />
            <input value={link.url} onChange={(e) => handleQuickLinkChange(index, "url", e.target.value)} className="border p-3 rounded-lg" placeholder="URL" />
          </div>
        ))}

        <h3 className="font-semibold text-lg">Categories</h3>
        {formData.categories?.map((category, index) => (
          <input key={index} value={category} onChange={(e) => handleCategoryChange(index, e.target.value)} className="w-full border p-3 rounded-lg" placeholder="Category" />
        ))}

        <input name="email" value={formData.email} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Email" />
        <input name="phone" value={formData.phone} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Phone" />
        <input name="working_hours" value={formData.working_hours} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Working Hours" />

        <input name="facebook" value={formData.facebook} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Facebook URL" />
        <input name="instagram" value={formData.instagram} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Instagram URL" />
        <input name="twitter" value={formData.twitter} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Twitter URL" />
        <input name="youtube" value={formData.youtube} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="YouTube URL" />

        <input name="copyright" value={formData.copyright} onChange={handleChange} className="w-full border p-3 rounded-lg" placeholder="Copyright Text" />

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Save Footer
        </button>
      </form>
    </div>
  );
};

export default FooterSettings;