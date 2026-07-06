import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import adminUserRoutes from "./routes/adminUserRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productAttributeRoutes from "./routes/productAttributeRoutes.js";
import attributeValueRoutes from "./routes/attributeValueRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import productImageRoutes from "./routes/productImageRoutes.js";
import productAttributeAssocRoutes from "./routes/productAttributeAssocRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentGatewayRoutes from "./routes/paymentGatewayRoutes.js";
import cmsRoutes from "./routes/cmsRoutes.js";
import emailTemplateRoutes from "./routes/emailTemplateRoutes.js";
import contactUsRoutes from "./routes/contactUsRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import configurationRoutes from "./routes/configurationRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import checkoutRoutes from "./routes/checkoutRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import cookieParser from "cookie-parser";
import footerRoutes from "./routes/footerRoutes.js";


dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT 1 + 1 AS result"
    );

    res.json({
      success: true,
      result: rows[0].result,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.use("/api/footer", footerRoutes);
app.use("/api/admin", adminUserRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/product-attributes", productAttributeRoutes);
app.use("/api/attribute-values", attributeValueRoutes);
app.use("/api/products", productRoutes);
app.use("/api/product-images", productImageRoutes);
app.use("/api/product-attribute-assoc", productAttributeAssocRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment-gateway", paymentGatewayRoutes);
app.use("/api/cms", cmsRoutes);
app.use("/api/email-templates", emailTemplateRoutes);
app.use("/api/contact-us", contactUsRoutes);
app.use("/api/users", userRoutes);
app.use("/api/configuration", configurationRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/wishlist", wishlistRoutes);


app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});