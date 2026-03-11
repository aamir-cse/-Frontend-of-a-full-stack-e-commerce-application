import * as React from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Paper,
  Container,
  Grid,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import DeliveryAddressForm from "./DeliveryAddressForm";
import OrderSummery from "./OrderSummery";

const steps = ["Login", "Delivery Address", "Order Summary", "Payment"];

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const querySearch = new URLSearchParams(location.search);

  const step = Number(querySearch.get("step")) || 0;

  const handleBack = () => {
    if (step > 0) {
      navigate(`?step=${step - 1}`);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={3}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              mb: 4,
              textAlign: "center",
            }}
          >
            Checkout Process
          </Typography>

          <Stepper
            activeStep={step}
            alternativeLabel
            sx={{
              mb: 5,
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {step === steps.length ? (
            <Typography sx={{ mt: 2, textAlign: "center" }}>
              All steps completed - you're finished 🎉
            </Typography>
          ) : (
            <>
              <Box sx={{ mb: 4 }}>
                {step === 2 ? (
                  <Grid container justifyContent="center">
                    <Grid item xs={12} md={10} lg={9}>
                      <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
                        <DeliveryAddressForm />
                      </Paper>
                    </Grid>
                  </Grid>
                ) : (
                  <OrderSummery />
                )}
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Button
                  variant="outlined"
                  disabled={step === 0}
                  onClick={handleBack}
                >
                  Back
                </Button>

                <Box sx={{ flexGrow: 1 }} />

                {/* Future Next Button */}
                {/* 
                <Button variant="contained">
                  {step === steps.length - 1 ? "Finish" : "Next"}
                </Button>
                */}
              </Box>
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
