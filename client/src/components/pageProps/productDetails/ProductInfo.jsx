import React, { useState } from "react";
import { FaShoppingCart, FaCheck } from "react-icons/fa";
import { useOrebiStore } from "../../../store/useOrebiStore";
import { toast } from "react-toastify";

const ProductInfo = ({ productInfo }) => {
  const addToCartStore = useOrebiStore((state) => state.addToCart);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCartStore({
      _id: productInfo._id || productInfo.id,
      productName: productInfo.productName,
      quantity: 1,
      img: productInfo.img,
      badge: productInfo.badge,
      price: productInfo.price,
      color: productInfo.color,
      cat: productInfo.cat,
      brand: productInfo.brand,
    });

    setAdded(true);
    toast.success(`${productInfo.productName} added to cart!`, { icon: "🛒" });
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Category & Brand Badges */}
      <div className="flex items-center gap-3">
        {productInfo.cat && (
          <span className="bg-gray-100 text-primeColor text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {productInfo.cat}
          </span>
        )}
        {productInfo.brand && (
          <span className="text-xs text-secondary font-semibold">
            Weave: <strong className="text-primeColor">{productInfo.brand}</strong>
          </span>
        )}
      </div>

      <h2 className="text-3xl font-bold font-titleFont text-primeColor">
        {productInfo.productName}
      </h2>

      {/* Price */}
      <div className="flex items-baseline gap-3 my-1">
        <span className="text-3xl font-bold font-titleFont text-primeColor">
          ₹{productInfo.price}
        </span>
        <span className="text-xs text-green-600 font-semibold bg-green-50 px-2.5 py-1 rounded-md border border-green-200">
          In Stock • Express Shipping
        </span>
      </div>

      <p className="text-sm text-secondary leading-relaxed border-t border-b border-gray-100 py-3">
        {productInfo.des || "Premium quality lifestyle essential crafted for maximum durability and timeless aesthetic."}
      </p>

      {/* Product Options */}
      {productInfo.color && (
        <p className="text-sm font-medium text-primeColor">
          Color: <span className="font-normal text-secondary">{productInfo.color}</span>
        </p>
      )}

      {/* Add to Cart CTA */}
      <button
        type="button"
        onClick={handleAdd}
        className={`w-full py-3.5 rounded-xl font-bold font-titleFont text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer ${
          added
            ? "bg-green-600 text-white"
            : "bg-primeColor text-white hover:bg-black"
        }`}
      >
        {added ? (
          <>
            <FaCheck /> Added to Cart!
          </>
        ) : (
          <>
            <FaShoppingCart /> Add to Cart
          </>
        )}
      </button>

    </div>
  );
};

export default ProductInfo;
