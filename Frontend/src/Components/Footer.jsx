import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const [footer, setFooter] = useState(null);

  const fetchFooter = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/footer");
      setFooter(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFooter();
  }, []);

  if (!footer) return null;

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              {footer.company_name}
            </h2>
            <p className="text-sm leading-6">
              {footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {footer.quick_links?.map((link, index) => (
                <li key={index}>
                  <a href={link.url} className="hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Categories
            </h3>

            <ul className="space-y-2">
              {footer.categories?.map((category, index) => (
                <li key={index}>{category}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Customer Support
            </h3>

            <ul className="space-y-2">
              <li>Email: {footer.email}</li>
              <li>Phone: {footer.phone}</li>
              <li>{footer.working_hours}</li>
            </ul>

            <div className="flex gap-4 mt-5 text-xl">
              {footer.facebook && (
                <a href={footer.facebook} target="_blank" rel="noreferrer">
                  <FaFacebookF className="hover:text-white" />
                </a>
              )}

              {footer.instagram && (
                <a href={footer.instagram} target="_blank" rel="noreferrer">
                  <FaInstagram className="hover:text-white" />
                </a>
              )}

              {footer.twitter && (
                <a href={footer.twitter} target="_blank" rel="noreferrer">
                  <FaTwitter className="hover:text-white" />
                </a>
              )}

              {footer.youtube && (
                <a href={footer.youtube} target="_blank" rel="noreferrer">
                  <FaYoutube className="hover:text-white" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;