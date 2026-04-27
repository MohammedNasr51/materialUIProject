import { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Container, Drawer, List, ListItem, ListItemText, useTheme, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import userIcon from '../assets/icons/user.svg';
import cartIcon from '../assets/icons/cart.svg';

const navItems = ['Home', 'Shop', 'About Us', 'Services', 'Blog', 'Contact us'];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', bgcolor: 'primary.main', height: '100%', color: 'white' }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: 700 }}>
        Furni.
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemText 
              primary={item} 
              sx={{ 
                textAlign: 'center',
                color: item === 'Home' ? 'white' : 'rgba(255,255,255,0.5)'
              }} 
              // hover effect

            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: 'primary.main', py: 1 }}>
      <Container>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography
            variant="h4"
            component="div"
            sx={{ fontWeight: 600, color: 'white', letterSpacing: '-0.5px' }}
          >
            Furni.
          </Typography>

          {isMobile ? (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ color: 'white' }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Box sx={{ display: 'flex', gap: 3 }}>
                {navItems.map((item) => (
                  <Button
                    key={item}
                    sx={{
                      color: item === 'Home' ? 'white' : 'rgba(255, 255, 255, 0.5)',
                      fontWeight: 500,
                      textTransform: 'none',
                      fontSize: '1rem',
                      minWidth: 'auto',
                      p: 0,
                      position: 'relative',
                      '&::after': item === 'Home' ? {
                        content: '""',
                        position: 'absolute',
                        bottom: -8,
                        left: 0,
                        right: 0,
                        height: '4px',
                        backgroundColor: 'secondary.main',
                      } : {},
                      // add the same after effect to any link i hover over it 
                      '&:hover::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: -8,
                        left: 0,
                        right: 0,
                        height: '4px',
                        backgroundColor: 'secondary.main',
                      },
                      '&:hover':{
                        color: 'white',
                      }
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton sx={{ color: 'white' }}>
                  <img src={userIcon} alt="User" width="20" height="20" />
                </IconButton>
                <IconButton sx={{ color: 'white' }}>
                  <img src={cartIcon} alt="Cart" width="20" height="20" />
                </IconButton>
              </Box>
            </Box>
          )}
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240, bgcolor: 'primary.main' },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
