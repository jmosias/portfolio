import { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import DefaultLayout from "./layouts/DefaultLayout";

function App() {
  const [variant, setVariant] = useState<"default" | "semi" | "none">(
    "default"
  );

  return (
    <div className="p-4 md:p-8 lg:p-12 h-screen">
      <div className="rounded-2xl md:rounded-4xl lg:rounded-6xl bg-[url('./assets/images/portfolio_banner.jpg')] bg-cover bg-center h-full flex items-center justify-center bg-no-repeat">
        <DefaultLayout variant={variant}>
          {variant === "default" ? (
            <Home setVariant={setVariant}></Home>
          ) : (
            <About setVariant={setVariant}></About>
          )}
        </DefaultLayout>
      </div>
    </div>
  );
}

export default App;
