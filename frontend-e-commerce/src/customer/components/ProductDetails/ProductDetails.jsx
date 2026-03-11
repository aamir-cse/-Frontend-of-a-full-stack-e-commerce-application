import { useState } from "react";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import ProductReviewCard from "./ProductReviewCard";
import LinearProgress from "@mui/material/LinearProgress";
import mens_kurta from "../../../Datas/mens_kurta"; 
import HomeSectionCard from  "../HomeSectionCards/HomeSectionCard";
import {  useNavigate } from "react-router-dom"; 

import Box from "@mui/material/Box";
const product = {
  name: "Casual Puff Sleeves Solid Women White Top",
  price: "$192",
  href: "#",
  breadcrumbs: [
    { id: 1, name: "Men", href: "#" },
    { id: 2, name: "Clothing", href: "#" },
  ],
  images: [
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg",
      alt: "Two each of gray, white, and black shirts laying flat.",
    },
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg",
      alt: "Model wearing plain black basic tee.",
    },
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg",
      alt: "Model wearing plain gray basic tee.",
    },
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg",
      alt: "Model wearing plain white basic tee.",
    },
  ],
  colors: [
    {
      id: "white",
      name: "White",
      classes: "bg-white checked:outline-gray-400",
    },
    {
      id: "gray",
      name: "Gray",
      classes: "bg-gray-200 checked:outline-gray-400",
    },
    {
      id: "black",
      name: "Black",
      classes: "bg-gray-900 checked:outline-gray-900",
    },
  ],
  sizes: [
    { name: "S", inStock: true },
    { name: "M", inStock: true },
    { name: "L", inStock: true },
    { name: "XL", inStock: true },
  ],
  description:
    'The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.',
  highlights: [
    "Hand cut and sewn locally",
    "Dyed with our proprietary colors",
    "Pre-washed & pre-shrunk",
    "Ultra-soft 100% cotton",
  ],
  details:
    'The 6-Pack includes two black, two white, and two heather gray Basic Tees. Sign up for our subscription service and be the first to get new, exciting colors, like our upcoming "Charcoal Gray" limited release.',
};
export default function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const navigate = useNavigate();

  const handleAddToCart = () =>{
     navigate("/cart")
  }

  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-sm mb-6">
          {product.breadcrumbs.map((b) => (
            <span key={b.id} className="text-gray-500 mr-2">
              {b.name} /
            </span>
          ))}
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* IMAGE SECTION */}
          <div>
            {/* Main Image */}
            <div className="w-full overflow-hidden rounded-xl border">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-[420px] object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4 overflow-x-auto">
              {product.images.map((img) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  onClick={() => setSelectedImage(img)}
                  className={`h-20 w-20 rounded-md cursor-pointer border
                  ${
                    selectedImage.src === img.src
                      ? "border-indigo-600"
                      : "border-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* PRODUCT INFO */}
          <div>
            {/* Brand */}
            <p className="text-gray-500 text-sm">Universal Outfit</p>

            {/* Product Title */}
            <h1 className="text-2xl font-semibold text-gray-900 mt-1">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-4 mt-4">
              <p className="text-3xl font-bold text-gray-900">$199</p>
              <p className="text-gray-400 line-through">$211</p>
              <span className="text-green-600 font-semibold">5% Off</span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-3">
              <Rating value={4.5} readOnly size="small" />
              <span className="text-sm text-gray-500">
                56,789 Ratings | 3,579 Reviews
              </span>
            </div>

            {/* Size Selection */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Select Size</h3>

              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size.name}
                    disabled={!size.inStock}
                    className="border rounded-md py-2 text-sm font-medium
                    hover:border-indigo-600 hover:text-indigo-600
                    disabled:opacity-40"
                  >
                    {size.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              <Button
              onClick={handleAddToCart}
                variant="contained"
                color="warning"
                fullWidth
                sx={{
                  py: 1.4,
                  fontWeight: 600,
                  borderRadius: "8px",
                  textTransform: "none",
                }}
              >
                Add to Cart
              </Button>

              <Button
                variant="contained"
                color="success"
                fullWidth
                sx={{
                  py: 1.4,
                  fontWeight: 600,
                  borderRadius: "8px",
                  textTransform: "none",
                }}
              >
                Buy Now
              </Button>
            </div>

            {/* Description */}
            <div className="mt-10">
              <h3 className="font-semibold text-lg mb-3">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Highlights</h3>

              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Rating and reviews */}
        <section className="pt-10">
          <h1 className="font-semibold mb-3 text-center text-xl flex ">
            Recent Review & Rating
          </h1>

          <Grid container spacing={5} className="border p-5 rounded-lg" justifyContent="space-between">
            {/* LEFT SIDE REVIEWS */}
            <Grid item xs={12} md={7}>
              <div className="space-y-5">
                {[1, 2, 3, 4].map((item) => (
                  <ProductReviewCard key={item} />
                ))}
              </div>
            </Grid>

            {/* RIGHT SIDE RATINGS */}
            <Grid item xs={12} md={4} className="space-y-3 pb-2">
              <h1 className="text-xl font-semibold pb-3">Product Ratings</h1>

              <div className="flex items-center space-x-3 mb-5">
                <Rating value={4.6} precision={0.5} readOnly />
                <p className="opacity-60">85,769 Ratings</p>
              </div>

              <Box className="space-y-4 w-full">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-[90px] text-sm">Excellent</div>

                  <LinearProgress
                    variant="determinate"
                    value={80}
                    sx={{
                      flex: 1,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#22c55e",
                      },
                    }}
                  />
                </div>
              </Box>
              <Box className="space-y-4 w-full">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-[90px] text-sm">Very Good</div>

                  <LinearProgress
                    variant="determinate"
                    value={60}
                    sx={{
                      flex: 1,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#84cc16",
                      },
                    }}
                  />
                </div>
              </Box>
              <Box className="space-y-4 w-full">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-[90px] text-sm">Good</div>

                  <LinearProgress
                    variant="determinate"
                    value={40}
                    sx={{
                      flex: 1,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#eab308",
                      },
                    }}
                  />
                </div>
              </Box>
              <Box className="space-y-4 w-full">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-[90px] text-sm">Average</div>

                  <LinearProgress
                    variant="determinate"
                    value={20}
                    sx={{
                      flex: 1,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#f97316",
                      },
                    }}
                  />
                </div>
              </Box>
              <Box className="space-y-4 w-full">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-[90px] text-sm">Poor</div>

                  <LinearProgress
                    variant="determinate"
                    value={10}
                    sx={{
                      flex: 1,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#ef4444",
                      },
                    }}
                  />
                </div>
              </Box>
            </Grid>
          </Grid>
        </section>

        {/*Similar Products */}
        <sectoin className="pt-10">
         <h1 className="py-5 text-xl font-bold">Similar Products</h1>
         <div className="flex flex-wrap space-y-4">
           {
            mens_kurta.map((item) => <HomeSectionCard product={item} />)
           } 
         </div>
        </sectoin>
      </div>
    </div>
  );
}
