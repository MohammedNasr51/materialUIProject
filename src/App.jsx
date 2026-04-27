import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ModernDesignSection from './components/ModernDesignSection';
import PopularProductsSection from './components/PopularProductsSection';
import { Box } from '@mui/material';

function App() {
  return (
    <Box>
      <Navbar />
      <Hero />
      <ProductsSection />
      <WhyChooseUsSection />
      <ModernDesignSection />
      <PopularProductsSection />
    </Box>
  );
}

export default App;
