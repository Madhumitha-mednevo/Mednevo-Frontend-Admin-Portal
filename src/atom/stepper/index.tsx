import React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";

export const StepperComp = (()=>{
    const steps = [
        "Select Patient",
        "Confirm Appointment Details",
        "Complete Booking",
      ];
    
    return(
        <div className="stepper-container"> 
       <div className="stepper-wrapper">
                 <Box sx={{ width: "100%" }}>
                   <Stepper activeStep={1} alternativeLabel>
                     {steps.map((label, index) => (
                       <Step key={index}>
                         <StepLabel>{label}</StepLabel>
                       </Step>
                     ))}
                   </Stepper>
                 </Box>
               </div>
        </div>
    )
})