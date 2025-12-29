import Home from "./pages/Home";

function App() {
  return (
    <div className="p-4 md:p-8 lg:p-12 h-screen">
      <div className="rounded-2xl md:rounded-4xl lg:rounded-6xl bg-[url('./assets/images/portfolio_banner.jpg')] bg-cover bg-center h-full flex items-center justify-center bg-no-repeat">
        <Home></Home>
      </div>
    </div>
  );
}

export default App;
