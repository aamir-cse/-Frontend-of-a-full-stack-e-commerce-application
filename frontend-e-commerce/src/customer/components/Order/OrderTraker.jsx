
import React from 'react'

import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
const steps =[
    "Placed",
    "Order Confirmed",
    "Shipped",
    "Out For Delivery",
    "Delivered"
]

const OrderTraker = (activeStep) => {
  return (
    <div className="w-full mb-4 mt-4">
        <Stepper activeStep={activeStep} alternativeLable >
           {steps.map((lable) =>
        <Step>
            <StepLabel sx={{color:"#4F46E5" , fontSize:"44px"}}>
                {lable}
            </StepLabel>
        </Step>)}
        </Stepper>
    </div>
  )
}

export default OrderTraker