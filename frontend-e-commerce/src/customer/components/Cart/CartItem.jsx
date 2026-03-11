import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import Button from "@mui/material/Button";

const CartItem = () => {

  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="p-5 shadow-lg border rounded-md">
      <div className="flex items-start gap-5">
        
        {/* Product Image */}
        <div className="w-[5rem] h-[5rem] lg:w-[9rem] lg:h-[9rem] flex-shrink-0">
          <img
            className="w-full h-full object-cover object-top rounded-md"
            src="https://rukminim2.flixcart.com/image/1348/1348/xif0q/watch/q/g/v/-original-imahh2hqvtffnmd4.jpeg?q=90"
            alt="product"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col items-start gap-1">
          <p className="font-semibold text-lg text-gray-900">
            Men Slim Mid Rise Black Jeans
          </p>

          <p className="text-sm text-gray-700">
            Size: <span className="font-medium">L</span>, White
          </p>

          <p className="text-sm text-gray-700">
            Seller:{" "}
            <span className="font-medium text-gray-900">
              Cristaliyo 2 Fashion
            </span>
          </p>

          <div className="flex items-center gap-4 pt-2">
            <p className="text-2xl font-bold text-gray-900">$199</p>
            <p className="text-gray-400 line-through">$211</p>
            <span className="text-green-600 font-semibold">5% Off</span>
          </div>
        </div>
      </div>

      {/* Quantity + Remove */}
      <div className="lg:flex items-center lg:space-x-10 pt-4">
        
        <div className="flex items-center space-x-2">
          
          <IconButton
            sx={{ color: "#104ED5" }}
            onClick={decreaseQty}
          >
            <RemoveCircleOutlineIcon />
          </IconButton>

          <span className="py-1 px-7 border rounded-sm">
            {quantity}
          </span>

          <IconButton
            sx={{ color: "#104ED5" }}
            onClick={increaseQty}
          >
            <AddCircleOutlineIcon />
          </IconButton>

        </div>

        <div>
          <Button
            sx={{ backgroundColor: "#AD0000", color: "white" }}
          >
            Remove
          </Button>
        </div>

      </div>
    </div>
  );
};

export default CartItem;