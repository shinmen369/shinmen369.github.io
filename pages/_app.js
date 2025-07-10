// pages/_app.js
import '../styles/globals.css'
import Navbar from '../components/Navbar'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Footer from "../components/Footer";

export default function App({ Component, pageProps }) {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />
      <Component {...pageProps} />
      <Footer />
    </div>
  );
}
