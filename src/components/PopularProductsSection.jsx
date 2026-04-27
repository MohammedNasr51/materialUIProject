import { Box, Container, Typography, Grid, Link } from "@mui/material";
import product1 from "../assets/images/product-1.png";
import product2 from "../assets/images/product-2.png";
import product3 from "../assets/images/product-3.png";

const products = [
  {
    image: product1,
    title: "Nordic Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
  },
  {
    image: product2,
    title: "Kruzo Aero Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
  },
  {
    image: product3,
    title: "Ergonomic Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
  },
];

const PopularProductsSection = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#eff2f1" }}>
      <Container>
        <Grid container spacing={4}>
          {products.map((product, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}>
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    bgcolor: '#dce5e4',
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    position: "relative",
                    overflow: "visible",
                    mt: 2,
                  }}
                >
                  <Box
                    component="img"
                    src={product.image}
                    alt={product.title}
                    sx={{
                      height:110,
                      position: "absolute",
                      bottom: 5,
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  />
                </Box>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ mb: 1, fontSize: "1rem", fontWeight: 600 }}
                  >
                    {product.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ mb: 1, color: "text.secondary", maxWidth: "220px" }}
                  >
                    {product.description}
                  </Typography>
                  <Link
                    href="#"
                    underline="none"
                    sx={{
                      color: "text.primary",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    Read More
                  </Link>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default PopularProductsSection;
