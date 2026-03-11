import React from 'react'
import Grid from '@mui/material/Grid'
import { Box } from '@mui/system'
import Avatar from '@mui/material/Avatar'
import Rating from '@mui/material/Rating'
const ProductReviewCard = () => {
  return (
    <div >
        <Grid  container spacing={2} gap={3}>
            <Grid item xs={1}>
                <Box>
                    <Avatar className="text-white" sx={{width:56,height:56,bgcolor:"#9155fd"}}>R</Avatar>
                </Box>
            </Grid>


            <Grid item xs={9}>
                <div className="space-y-2">
                      <div>
                        <p className="font-semibold text-lg">Raam</p>
                        <p className="opacity-70">April 5 , 2023</p>
                      </div>
                </div>
            </Grid>
            
            <Rating value={4.5} name='half-rating' readOnly precision={0.5 } />
             <p >Nice Product , I love this shirt</p>

        </Grid>
    </div>
  )
}

export default ProductReviewCard