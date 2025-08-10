import React from 'react';
import Header from './component/Header';
import SearchSection from './component/SearchSection';
import FeaturedBookSection from './component/FeaturedBookSection';
import Footer from './component/Footer';

const App = () => {
  return (
    <div>
      <Header />
      <SearchSection />
      <FeaturedBookSection />
      <Footer />
    </div>
  );
};

export default App;