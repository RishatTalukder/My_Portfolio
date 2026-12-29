import { lazy, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
  ComputersCanvas,
} from "./components";
import ComputerShowcase from "./components/ComputerShowcase";

const WebClassifier = lazy(() => import("./components/WebClassifier"));

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <div className="relative">
          <Navbar />
          <Hero />
        </div>
        <ComputerShowcase />
        <Suspense fallback={null}>
          <WebClassifier />
        </Suspense>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />

        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
