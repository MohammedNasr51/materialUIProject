import { Box, Container, Typography, Grid } from "@mui/material";
import truckIcon from "../assets/icons/truck.svg";
import bagIcon from "../assets/icons/bag.svg";
import supportIcon from "../assets/icons/support.svg";
import returnIcon from "../assets/icons/return.svg";
import whyChooseUsImg from "../assets/images/why-choose-us-img.jpg";
import dotsYellow from "../assets/icons/dots-yellow.svg";

const features = [
  {
    icon: truckIcon,
    title: "Fast & Free Shipping",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    icon: bagIcon,
    title: "Easy to Shop",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    icon: supportIcon,
    title: "24/7 Support",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    icon: returnIcon,
    title: "Hassle Free Returns",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#eff2f1" }}>
      <Container maxWidth="lg">
        <Grid container spacing={0} alignItems="center">
          {/* Left Content */}
          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            lg={6}
            sx={{ maxWidth: { xs: "100%", md: "80%", lg: "50%" } }}
          >
            <Typography
              variant="h2"
              sx={{
                mb: 3,
                fontSize: { xs: "1.8rem", md: "2rem" },
                fontWeight: 500,
              }}
            >
              Why Choose Us
            </Typography>
            <Typography
              variant="body1"
              sx={{ mb: 5, color: "text.secondary", maxWidth: "400px" }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} key={index} md={6}>
                  <Box sx={{ mb: 2, position: "relative" }}>
                    <Box
                      sx={{
                        position: "relative",
                        width: 45,
                        height: 45,
                        mb: 1,
                      }}
                    >
                      {/* Offset Background Circle */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: 35,
                          height: 35,
                          bgcolor: "#dce5e4",
                          borderRadius: "50%",
                          zIndex: 0,
                        }}
                      />
                      {/* Icon */}
                      <Box
                        component="img"
                        src={feature.icon}
                        alt={feature.title}
                        sx={{
                          position: "absolute",
                          top: -10,
                          left: -10,
                          width: 38,
                          zIndex: 1,
                        }}
                      />
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{ mb: 1, fontSize: "1rem", fontWeight: 600 }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", maxWidth: "250px" }}
                    >
                      {feature.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Right Image */}
          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            lg={6}
            sx={{ maxWidth: { xs: "100%", md: "20%", lg: "50%" } }}
          >
            <Box
              sx={{ position: "relative", px: { xs: 0, md: 4 }, width: "100%" }}
            >
              <Box
                component="img"
                src={dotsYellow}
                alt=""
                sx={{
                  position: "absolute",
                  top: "-15%",
                  left: { xs: 0, md: "-5%" },
                  width: "150px",
                  zIndex: 0,
                  display: { xs: "none", md: "block" },
                }}
              />
              <Box
                component="img"
                src={whyChooseUsImg}
                alt="Why Choose Us"
                sx={{
                  width: "100%",
                  borderRadius: 4,
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 15px 30px -10px rgba(0,0,0,0.1)",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyChooseUsSection;
