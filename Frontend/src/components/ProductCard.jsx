import React, { useContext } from "react";
import { Heart, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router";
import WishlistContext from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

const ProductCard = ({ product }) => {
  const {
    wishlist,
    removeFromWishlist,
    addToWishlist,
    processing,
  } = useContext(WishlistContext);

  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const isWishlisted = wishlist.some(
    (item) => String(item.productId) === String(product._id)
  );

  const handleWishlist = () => {
    // User is not logged in
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    // Prevent multiple clicks while processing
    if (processing[product._id]) return;

    const wishlistItem = wishlist.find(
      (item) => String(item.productId) === String(product._id)
    );

    if (wishlistItem) {
      removeFromWishlist(wishlistItem._id, product._id);
    } else {
      addToWishlist(product._id);
    }
  };

  return (
    <div className="h-fit w-full relative group rounded-xl flex flex-col cursor-pointer overflow-hidden">

      {/* Heart */}
      <div
        onClick={handleWishlist}
        className="absolute top-2 opacity-80 hover:opacity-100 right-2 w-10 h-10 border flex items-center justify-center rounded-full hover:bg-black/5 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-200 ease-in-out select-none"
      >
        <Heart
          className={
            isWishlisted
              ? "fill-red-600 text-red-700"
              : "text-white drop-shadow-[1px_1px_1px_gray]"
          }
          strokeWidth={2}
        />
      </div>

      {/* Product */}
      <Link to={`/product/${product._id}`}>
        <div className="h-35 w-full overflow-hidden rounded-t-lg">
          <img
            src={product.images?.[0] || "/placeholder.jpg"}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu"
          />
        </div>

        <div className="bg-[#0D151E]">
          <div className="flex flex-col p-3 text-white gap-1">

            <p className="text-sm line-clamp-1">
              {product.title}
            </p>

            <p className="text-sm font-semibold">
              Rs {product.price}
            </p>

            <p className="line-clamp-2 text-sm font-medium text-gray-300 flex items-center gap-2">
              <MapPin size={18} />
              {product.location}
            </p>

          </div>
        </div>
      </Link>

    </div>
  );
};

export default ProductCard;