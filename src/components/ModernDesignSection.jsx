import { Box, Container, Typography, Button, Grid } from "@mui/material";
import imgGrid1 from "../assets/images/img-grid-1.jpg";
import imgGrid2 from "../assets/images/img-grid-2.jpg";
import imgGrid3 from "../assets/images/img-grid-3.jpg";
import dotsGreen from "../assets/icons/dots-green.svg";

const ModernDesignSection = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#eff2f1" }}>
      <Container>
        <Grid container alignItems="center">
          {/* Left Images Grid */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ width: { xs: "100%", md: "80%", lg: "50%" } }}
          >
            <Box
              sx={{
                position: "relative",
                display: "flex",
                pr: { xs: 0, md: 4 },
              }}
            >
              <Box
                component="img"
                src={dotsGreen}
                alt=""
                sx={{
                  position: "absolute",
                  top: "-10%",
                  left: "-10%",
                  width: "250px",
                  zIndex: 0,
                  display: { xs: "none", md: "block" },
                }}
              />
              <Box sx={{ width: "65%", zIndex: 1, position: "relative" }}>
                <Box
                  component="img"
                  src={imgGrid1}
                  alt="Modern Design 1"
                  sx={{
                    width: "100%",
                    height: "auto",
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />
              </Box>
              <Box
                sx={{
                  width: "45%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                  zIndex: 2,
                  ml: "-10%",
                  mt: "10%",
                }}
              >
                <Box
                  component="img"
                  src={imgGrid2}
                  alt="Modern Design 2"
                  sx={{
                    width: "100%",
                    borderRadius: "20px",
                  }}
                />
                <Box
                  component="img"
                  src={imgGrid3}
                  alt="Modern Design 3"
                  sx={{
                    width: "100%",
                    borderRadius: "20px",
                    ml: "-25%", // Pull it further left to overlap both the top image and the left image
                    mt: "5%",
                  }}
                />
              </Box>
            </Box>
          </Grid>

          {/* Right Content */}
          <Grid item xs={12} md={6} sx={{ width: { xs: "100%", md: "50%" } }}>
            <Typography
              variant="h2"
              sx={{
                mb: 3,
                fontSize: { xs: "2rem", md: "2.5rem" },
                fontWeight: 500,
              }}
            >
              We Help You Make Modern Interior Design
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: "text.secondary" }}>
              Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
              vulputate velit imperdiet dolor tempor tristique. Pellentesque
              habitant morbi tristique senectus et netus et malesuada.
            </Typography>

            <Grid container spacing={2} sx={{ mb: 5 }}>
              {[
                "Donec vitae odio quis nisl dapibus malesuada",
                "Donec vitae odio quis nisl dapibus malesuada",
                "Donec vitae odio quis nisl dapibus malesuada",
                "Donec vitae odio quis nisl dapibus malesuada",
              ].map((text, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box
                    sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        border: "2px solid #3b5d50",
                        mt: 1,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {text}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Button
              variant="contained"
              sx={{
                bgcolor: "#2f2f2f",
                color: "white",
                "&:hover": { bgcolor: "#222" },
                px: 4,
                py: 1.5,
                borderRadius: "30px",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Explore
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ModernDesignSection;
