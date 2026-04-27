import { Box, Container, Typography, Button, Grid, IconButton } from '@mui/material';
import product1 from '../assets/images/product-1.png';
import product2 from '../assets/images/product-2.png';
import product3 from '../assets/images/product-3.png';
import crossIcon from '../assets/icons/cross.svg';

const products = [
  { id: 1, name: 'Nordic Chair', price: '$50.00', image: product1 },
  { id: 2, name: 'Kruzo Aero Chair', price: '$78.00', image: product2 },
  { id: 3, name: 'Ergonomic Chair', price: '$43.00', image: product3 },
];

const ProductsSection = () => {

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container>
        <Grid container spacing={4}>
          {/* Left Text Column */}
          <Grid item xs={12} md={3} sx={{ mb: { xs: 4, md: 0 } }}>
            <Typography variant="h3" sx={{ mb: 3, fontSize: { xs: '1.8rem', md: '2rem' }, fontWeight: 500 }} element="h3">
              Crafted with <br /> excellent material.
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', maxWidth: {xs: '100%', md: '240px'}}}>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>
            <Button 
              variant="contained" 
              sx={{ 
                bgcolor: '#2f2f2f', 
                color: 'white',
                '&:hover': { bgcolor: '#222' },
                px: 4,
                py: 1.5,
                borderRadius: '30px',
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Explore
            </Button>
          </Grid>

          {/* Right Products Columns */}
          {products.map((product) => (
            <Grid item xs={12} sm={4} md={3} key={product.id}>
              <Box 
                sx={{ 
                  position: 'relative',
                  textAlign: 'center',
                  width: {xs: '100%', md: '250px'},
                  p: 2,
                  pb: 6, // extra padding at bottom to allow button overlap
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '25%', // Starts lower down
                      left: 0,
                      right: 0,
                      bottom: '20px', // Stops before the extra padding
                      backgroundColor: '#dce5e4', // The specific gray-green color
                      borderRadius: '10px',
                      zIndex: 0,
                    },
                    '& .add-btn': {
                      opacity: 1,
                      bottom: '0px', // Pulls it to overlap the bottom edge of the gray box
                    },
                    '& .product-img': {
                      transform: 'translateY(-10px)',
                    }
                  }
                }}
              >
                <Box 
                  component="img" 
                  src={product.image} 
                  alt={product.name}
                  className="product-img"
                  sx={{ 
                    width: '100%', 
                    height: 'auto', 
                    mb: 2, 
                    position: 'relative', 
                    zIndex: 1,
                    transition: 'transform 0.3s ease'
                  }} 
                />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, position: 'relative', zIndex: 1, fontSize: '1rem' }}>
                  {product.name}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: 'text.primary', position: 'relative', zIndex: 1 }}>
                  {product.price}
                </Typography>

                <Box
                  className="add-btn"
                  sx={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    opacity: 0,
                    transition: 'all 0.3s ease',
                    zIndex: 2,
                  }}
                >
                  <IconButton 
                    sx={{ 
                      bgcolor: '#2f2f2f',
                      color: 'white',
                      '&:hover': { bgcolor: '#222' },
                      width: 35,
                      height: 35,
                    }}
                  >
                    <img src={crossIcon} alt="Add" width="14" style={{ filter: 'brightness(0) invert(1)' }} />
                  </IconButton>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ProductsSection;
