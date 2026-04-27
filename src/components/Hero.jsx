import { Box, Container, Typography, Button, Grid } from '@mui/material';
import couchImg from '../assets/images/couch.png';
import dotsLight from '../assets/icons/dots-light.svg';

const Hero = () => {
  return (
    <Box sx={{ bgcolor: 'primary.main', pt: { xs: 8, md: 10 }, pb: { xs: 0, md: 0 }, overflow: 'hidden' }}>
      <Container>
        <Grid container alignItems="center">
          {/* Text Content */}
          <Grid item xs={12} sm={5} md={5} sx={{ mb: { xs: 6, md: 0 }, zIndex: 2 , width: { xs: "100%", md: "80%", lg: "50%" }}}>
            <Typography 
              variant="h2" 
              component="h1" 
              sx={{ 
                color: 'white', 
                fontWeight: 600, 
                mb: 3,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                lineHeight: 1.2
              }}
            >
              Modern Interior <br /> Design Studio
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: 'rgba(255,255,255,0.6)', 
                mb: 4, 
                maxWidth: '450px' 
              }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button 
                variant="contained" 
                color="secondary"
                sx={{ 
                  color: '#2f2f2f',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  borderRadius: '30px',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#f8b810' }
                }}
              >
                Shop Now
              </Button>
              <Button 
                variant="outlined" 
                sx={{ 
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.4)',
                  borderWidth: '2px',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  borderRadius: '30px',
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: 'white',
                    borderWidth: '2px',
                    bgcolor: 'transparent'
                  }
                }}
              >
                Explore
              </Button>
            </Box>
          </Grid>

          {/* Image Content */}
          <Grid item xs={12} sm={7} md={7} sx={{ position: 'relative' , width: { xs: "100%", md: "80%", lg: "50%" }}}>
            <Box 
              sx={{ 
                position: 'relative', 
                mt: { xs: 0, md: -6 }, // Negative margin to align with header better if needed, or adjust based on design
                zIndex: 1,
                right: { xs: 0, md: '-50px' }, // Push image slightly to the right to match design
                width: { xs: '80%', md: '100%' }, // Fixed responsive width syntax
              }}
            >
              <Box
                component="img"
                src={dotsLight}
                alt=""
                sx={{
                  position: 'absolute',
                  top: { xs: '-10%', md: '-20%' }, // Restored dots position
                  right: { xs: '0', md: '10%' },
                  width: '250px',
                  zIndex: -1,
                  display: { xs: 'none', md: 'block' }
                }}
              />
              <Box
                component="img"
                src={couchImg}
                alt="Modern Couch"
                sx={{
                  width: '100%', // Restored to 100% so it fills the container properly
                  height: 'auto',
                  display: 'block',
                  position: 'relative',
                  zIndex: 2,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
