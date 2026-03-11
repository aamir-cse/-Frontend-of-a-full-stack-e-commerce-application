import React from "react";
import { Grid } from "@mui/material";
import OrderCard from "./OrderCard";

const orderStatus = [
  { label: "On The Way", value: "on_the_way" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Returned", value: "returned" },
];

const Order = () => {
  return (
    <div className="px-5 py-10 lg:px-20 ">
      <Grid container spacing={5}>
        
        {/* Filter Section */}
        <Grid item xs={12} md={3} lg={3}>
          <div className="bg-white shadow-lg rounded-lg p-5 sticky top-5">

            <h1 className="font-bold text-lg border-b pb-3">Filters</h1>

            <div className="space-y-4 mt-5">
              <h2 className="font-semibold text-gray-700">ORDER STATUS</h2>

              {orderStatus.map((option, index) => (
                <div key={index} className="flex items-center">
                  <input
                    id={option.value}
                    value={option.value}
                    type="checkbox"
                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />

                  <label
                    htmlFor={option.value}
                    className="ml-3 text-sm text-gray-600"
                  >
                    {option.label}
                  </label>
                </div>
              ))}
            </div>

          </div>
          
        </Grid>

        <Grid item xs={9} >
            <div className="space-y-5 ">
                {[1,1,1,1,1,].map((item)=> <OrderCard/>)}
            
            </div>
           
        </Grid>

        
      </Grid>
    </div>
  );
};

export default Order;