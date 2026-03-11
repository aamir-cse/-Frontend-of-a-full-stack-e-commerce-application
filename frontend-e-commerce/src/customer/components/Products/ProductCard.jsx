import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {

 const navigate = useNavigate();
  
  return (
    <div onClick={()=>navigate(`/product/${5}`)} className="bg-white cursor-pointer rounded-lg overflow-hidden transition hover:shadow-lg">

      {/* Image */}
      <div className="aspect-[3/4] bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="p-3">

        <p className="text-sm font-semibold text-gray-700">
          {product.brand}
        </p>

        <p className="text-sm text-gray-500 truncate">
          {product.title}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">

          <p className="text-lg font-bold text-black">
            ${product.price}
          </p>

          <p className="line-through text-sm text-gray-400">
            $199
          </p>

          <p className="text-green-600 text-sm font-medium">
            50% off
          </p>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;