import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Header from "./layout/Header";
import PageContent from "./layout/PageContent";
import Footer from "./layout/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <PageContent />
        <Footer />
      </div>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;