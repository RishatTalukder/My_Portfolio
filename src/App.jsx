import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Hero,
  Navbar,
  Works,
  StarsCanvas,
  ComputersCanvas,
} from "./components";
import ComputerShowcase from "./components/ComputerShowcase";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <div className="relative">
          <Navbar />
          <Hero />
        </div>
        <ComputerShowcase />
        <Works />
        <About />
        {/* Temporarily removed from the simplified portfolio:
        <Experience />
        <Tech />
        <Feedbacks /> */}

        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
