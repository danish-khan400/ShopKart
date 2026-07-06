import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

// shopping page
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/website/Home";
import Shop from "./pages/website/Shop";
import ProductDetails from "./pages/website/ProductDetails";
import Cart from "./pages/website/Cart";
import Checkout from "./pages/website/Checkout";
import MyOrders from "./pages/website/MyOrders";
import Login from "./pages/website/login";
import Register from "./pages/website/register";
import MyOrderDetails from "./pages/website/MyOrderDetails";
import Contact from "./pages/website/Contact";
import Profile from "./pages/website/Profile";
import Wishlist from "./pages/website/Wishlist";

// Admin auth
import AdminLogin from "./pages/AdminLogin";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

// Components
import Sidebar from "./components/Sidebar";
import Header from "./components/Hearder";

// Admin Pages
import Dashboard from "./pages/Dashboard";

import AdminUsers from "./pages/AdminUsers";
import AddAdminUser from "./pages/AddAdminUser";
import EditAdminUser from "./pages/EditAdminUser";

import Configuration from "./pages/Configuration";

import Categories from "./pages/Categories";
import AddCategory from "./pages/AddCategory";
import EditCategory from "./pages/EditCategory";

import ProductAttributes from "./pages/ProductAttributes";
import AttributeValues from "./pages/AttributeValues";

import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

import Users from "./pages/Users";

import Orders from "./pages/Orders";
import ViewOrder from "./pages/ViewOrder";

import Customers from "./pages/Customers";
import ViewCustomer from "./pages/ViewCustomer";
import AddProductAttribute from "./pages/AddProductAttribute";
import EditProductAttribute from "./pages/EditProductAttribute";

import Coupons from "./pages/Coupons";
import AddCoupon from "./pages/AddCoupon";
import EditCoupon from "./pages/EditCoupon";

import AddAttributeValue from "./pages/AddAttributeValue";
import EditAttributeValue from "./pages/EditAttributeValue";

import Reports from "./pages/Reports";
import PaymentGateway from "./pages/PaymentGateway";
import EmailTemplates from "./pages/EmailTemplates";
import Settings from "./pages/Settings";

import AddPaymentGateway from "./pages/AddPaymentGateway";
import EditPaymentGateway from "./pages/EditPaymentGateway";

import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import ViewUser from "./pages/ViewUser";

import ContactUs from "./pages/ContactUs";
import ViewContactQuery from "./pages/ViewContactQuery";

import AddEmailTemplate from "./pages/AddEmailTemplate";
import EditEmailTemplate from "./pages/EditEmailTemplate";

import CMS from "./pages/CMS";
import AddCMS from "./pages/AddCMS";
import EditCMS from "./pages/EditCMS";

import ProductImages from "./pages/ProductImages";
import AdminProfile from "./pages/AdminProfile";
import FooterSettings from "./pages/FooterSettings";

const Layout = () => {
  return (
    <div>
      <Sidebar />

      <div className="ml-[260px]">
        <Header />

        <main className="p-5 bg-gray-50 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "cart", element: <Cart /> },
      { path: "contact", element: <Contact /> },
      { path: "checkout", element: <Checkout /> },
      { path: "my-orders", element: <MyOrders /> },
      { path: "my-orders/:id", element: <MyOrderDetails /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "profile", element: <Profile /> },
      { path: "wishlist", element: <Wishlist /> },
    ],
  },

  {
    path: "/admin/login",
    element: <AdminLogin />,
  },

  {
    path: "/admin",
    element: <AdminProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <Dashboard /> },

          { path: "profile", element: <AdminProfile /> },

          { path: "admin-users", element: <AdminUsers /> },
          { path: "admin-users/add", element: <AddAdminUser /> },
          { path: "admin-users/edit/:id", element: <EditAdminUser /> },

          { path: "footer-settings", element: <FooterSettings /> },

          { path: "configuration", element: <Configuration /> },

          { path: "categories", element: <Categories /> },
          { path: "categories/add", element: <AddCategory /> },
          { path: "categories/edit/:id", element: <EditCategory /> },

          { path: "product-attributes", element: <ProductAttributes /> },
          { path: "product-attributes/add", element: <AddProductAttribute /> },
          {
            path: "product-attributes/edit/:id",
            element: <EditProductAttribute />,
          },

          { path: "attribute-values", element: <AttributeValues /> },
          { path: "attribute-values/add", element: <AddAttributeValue /> },
          {
            path: "attribute-values/edit/:id",
            element: <EditAttributeValue />,
          },

          { path: "products", element: <Products /> },
          { path: "products/add", element: <AddProduct /> },
          { path: "products/edit/:id", element: <EditProduct /> },

          { path: "product-images", element: <ProductImages /> },

          { path: "users", element: <Users /> },
          { path: "users/add", element: <AddUser /> },
          { path: "users/edit/:id", element: <EditUser /> },
          { path: "users/view/:id", element: <ViewUser /> },

          { path: "orders", element: <Orders /> },
          { path: "orders/view/:id", element: <ViewOrder /> },

          { path: "customers", element: <Customers /> },
          { path: "customers/view/:id", element: <ViewCustomer /> },

          { path: "coupons", element: <Coupons /> },
          { path: "coupons/add", element: <AddCoupon /> },
          { path: "coupons/edit/:id", element: <EditCoupon /> },

          { path: "payment-gateway", element: <PaymentGateway /> },
          { path: "payment-gateway/add", element: <AddPaymentGateway /> },
          {
            path: "payment-gateway/edit/:id",
            element: <EditPaymentGateway />,
          },

          { path: "contact-us", element: <ContactUs /> },
          { path: "contact-us/view/:id", element: <ViewContactQuery /> },

          { path: "cms", element: <CMS /> },
          { path: "cms/add", element: <AddCMS /> },
          { path: "cms/edit/:id", element: <EditCMS /> },

          { path: "email-templates", element: <EmailTemplates /> },
          { path: "email-templates/add", element: <AddEmailTemplate /> },
          {
            path: "email-templates/edit/:id",
            element: <EditEmailTemplate />,
          },

          { path: "reports", element: <Reports /> },
          { path: "settings", element: <Settings /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}