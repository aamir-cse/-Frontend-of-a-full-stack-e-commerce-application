import React from "react";
import AddressCard from "../AddressCard/AddressCard";
import OrderTraker from "./OrderTraker";
import  Grid  from "@mui/material/Grid";
import { deepPurple } from "@mui/material/colors";
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { Box } from "@mui/material";

const OrderDetails = () => {
  return (
    <div className="px-5 lg:px-20">
      <div>
       <h1 className="font-semibold text-xl py-7">Delivery Address</h1>
       <AddressCard />
      </div>
      <div>
        <OrderTraker activeStepo={3}/>
      </div>

      <Grid container className="space-x-5 space-y-5">
           {[1,1,1,1,1,1].map((item)=><Grid item container className="shadow-xl rounde-md p-5  border" sx={{alignItems:"center" , justifyContent:"space-between" }}>
                <Grid item xs={12}>
                    <div className="flex items-center space-x-4">
                        <img className="w-[5rem] h-[5rem] object-cover object-top" src="https://rukminim2.flixcart.com/image/332/326/xif0q/salwar-kurta-dupatta/h/o/u/m-kb-249-sems-collection-original-imahhcv7tsu7wjxj.jpeg?q=60&crop=false" alt="" />
                        
                        <div className="space-y-2 ml-5">
                            <p className="font-semibold">Men Slim Mid Rise Balck Jeans</p>

                            <p className="space-x-5 opacity-50 text-xs font-semibold">
                                <span>Color: Pink</span>
                                <span>Size:M</span>
                            </p>
                            <p>Seller: Linaria</p>
                            <p>$1099</p>


                        </div>
                    </div>
                </Grid>

                <Grid item>
                     <Box sx={{color:deepPurple[500]}}>
                        <StarBorderIcon sx={{fontSize:"2rem"}} className="px-2 " />
                        <span>Rate & Review Product</span>
                     </Box>
                </Grid>
            </Grid>)}
            
      </Grid>

    </div>
  );
};

export default OrderDetails;
