import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useOrebiStore } from "../../../store/useOrebiStore";

const Product = (props) => {
  const addToCart = useOrebiStore((state) => state.addToCart);
  const { _id, productName, img, price, color, badge } = props;
  const to = `/product/${productName.toLowerCase().split(" ").join("")}`;
  const add = () => {
    addToCart({ _id, productName, img, price, color, badge, quantity: 1 });
    toast.success(`${productName} added to cart!`);
  };
  return (
    <article className="w-full group text-center">
      <Link to={to} state={{ item: props }} className="block overflow-hidden bg-gray-100 aspect-[3/4]">
        <img src={img} alt={productName} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </Link>
      <h3 className="mt-3 font-titleFont text-lg text-primary">{productName}</h3>
      <p className="text-sm text-secondary">₹{Number(price).toLocaleString("en-IN")}</p>
      <button type="button" onClick={add} className="mt-2 w-full border border-primary text-primary py-2 text-xs uppercase tracking-widest hover:bg-primary hover:text-white cursor-pointer">Add to cart</button>
    </article>
  );
};
export default Product;
