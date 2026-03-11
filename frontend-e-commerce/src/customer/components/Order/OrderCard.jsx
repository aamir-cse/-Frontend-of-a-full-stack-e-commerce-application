import React from "react";
import { Grid } from "@mui/material";
import AdjustIcon from '@mui/icons-material/Adjust';
import { useNavigate } from "react-router-dom";
const OrderCard = () => {
  const navigate = useNavigate();

  return (
    <div onClick={()=>navigate(`/account/order/${5}`)}
    className="p-5 shadow-md shadow-black hover:shadow-2xl border">
      <Grid container  spacing={25} sx={{ justifyContent: "space-between" }}>
        <Grid item xs={6}>
          <div className="flex cursor-pointer">
            <img
              className="w-[5rem] h-[5rem] object-cover object-top"
              src="https://rukminim2.flixcart.com/image/332/326/xif0q/salwar-kurta-dupatta/x/r/f/m-women-kurta-palazzo-dupatta-set-samiksha-textile-original-imahkxdmhmzgkfdu.jpeg?q=60&crop=false"
            />

            <div className="ml-5 space-y-2">
              <p className="">Men Slim Mid Rise Black jeans</p>
              <p className="opacity-50 text-xs font-semibold">Size: M</p>
              <p className="opacity-50 text-xs font-semibold">Color: Black</p>
            </div>
          </div>
        </Grid>
        <Grid item xs={2}>
          <p>$1000</p>
        </Grid>
        <Grid item xs={4}>
          {true && (
            <div>
              <p>
                <AdjustIcon sx={{width:"15px" , height:"15px"}} className="text-green-600 mr-2 text-sm" />
              <span>Delivered on March 03</span>
              
            </p>
            <div>
                <p className="text-xs">Your Item Has been Delivered</p>
            </div>
            </div>
            
          )}
          {false && (
            <p>
              <span>Expected Delivery on Mar 03</span>
            </p>
          )}
        </Grid>
      </Grid>
    </div>
  );
};

export default OrderCard;
