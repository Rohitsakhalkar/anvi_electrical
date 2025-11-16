import Navigation from "./component/navigation";
import "./globals.css";
import Footer from "./component/footer";
import Hero from "./component/hero";
import Main from "./component/main";
export default function Home() {
  return (
   <>
   <Navigation/>
   <Hero/>
   <Main/>
   <Footer/>
   </>
  );
}
