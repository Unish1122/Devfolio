import React from 'react';
import { ChakraProvider } from '@chakra-ui/react';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';

function App() {
  return (
    <ChakraProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-dark-bg text-text-primary">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
          <ThemeSwitcher />
        </div>
      </ThemeProvider>
    </ChakraProvider>
  );
}

export default App;

