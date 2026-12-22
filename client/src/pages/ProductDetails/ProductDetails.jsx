import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import ProductInfo from "../../components/pageProps/productDetails/ProductInfo";
import ProductsOnSale from "../../components/pageProps/productDetails/ProductsOnSale";
import { paginationItems } from "../../constants";

const ProductDetails = () => {
  const location = useLocation();
  const { _id: slug } = useParams();
  const [productInfo, setProductInfo] = useState(null);

  useEffect(() => {
    if (location.state?.item) {
      setProductInfo(location.state.item);
    } else {
      // Fallback lookup by param or default to first product
      const found = paginationItems.find(
        (p) => String(p.productName).toLowerCase().split(" ").join("") === slug
      );
      setProductInfo(found || paginationItems[0]);
    }
  }, [location, slug]);

  if (!productInfo) {
    return (
      <div className="max-w-container mx-auto px-4 py-20 text-center text-primeColor font-semibold">
        Loading product details...
      </div>
    );
  }

  return (
    <div className="w-full mx-auto border-b border-gray-200">
      <div className="max-w-container mx-auto px-4 pb-20">
        <Breadcrumbs title={productInfo.productName} />
        
        <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-8 bg-white border border-gray-200 rounded-2xl p-6 shadow-xs">
          <div className="xl:col-span-1 border-r border-gray-100 pr-4 hidden xl:block">
            <ProductsOnSale />
          </div>

          <div className="xl:col-span-2 flex items-center justify-center aspect-[4/5] min-h-[360px] max-h-[620px] bg-[#f7f5ef] rounded-xl p-4 sm:p-6 border border-[#e8e3da] overflow-hidden">
            <img
              className="w-full h-full max-h-[560px] object-contain rounded-lg hover:scale-[1.02] transition-transform duration-500"
              src={productInfo.img}
              alt={productInfo.productName}
            />
          </div>

          <div className="md:col-span-2 xl:col-span-3 flex flex-col justify-center">
            <ProductInfo productInfo={productInfo} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
