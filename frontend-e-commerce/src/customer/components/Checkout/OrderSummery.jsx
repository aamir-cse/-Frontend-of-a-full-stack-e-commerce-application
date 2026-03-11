import React from 'react'
import AddressCard from '../AddressCard/AddressCard'
import CartItem from "../Cart/CartItem";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";

const OrderSummery = () => {
  return (
    <div>
        <div className="p-5 shadow-lg rounded-s-md border">
          <AddressCard />

        </div>
        <div>
          <div>
      <div className="lg:grid grid-cols-3  relative">
        <div className="col-span-2">
            {[1,1,1,1].map((item) => <CartItem/>)}
          <CartItem />
        </div>

        <div>
          <div className="px-5 sticky top-0 h-[100vh] mt-5 lg:mt-0">
            <div className="border mb-10"> 
                <p className="uppercase font-bold opacity-60 pb-4">Price details</p>
                <Divider/>
                <div className="space-y-3 font-semibold">
                    <div className="flex justify-between pt-3  ">
                           <span>Deiscount</span>
                           <span className="text-green-600">$4658</span>
                    </div>
                     <div className="flex justify-between pt-3">
                           <span>Delivery Charge</span>
                           <span className="text-green-600">Free</span>
                    </div>
                     <div className="flex justify-between pt-3 text-black font-bold">
                           <span>Total Amount</span>
                           <span className="text-green-600">$1278</span>
                    </div>
                </div>

            </div>
            <Button variant="contained" className="w-full mt-5" sx={{px:"2.2rem",py:".7rem",bgcolor:"#9155fd"}}>
                Checkout
            </Button>
          </div>
        </div>

      </div>
    </div>
        </div>
    </div>
  )
}

export default OrderSummery