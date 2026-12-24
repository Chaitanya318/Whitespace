
import RightImage from "./common/RightImage";
import Navbar from "./Navbar";
import Home from "./pages/Home";
import Management from "../src/pages/Management";
import Extension from "../src/pages/Extension";
import Customise from "../src/pages/Customise";
import Plan from "../src/pages/Plan";
import YourWork from "../src/pages/Customise";
import YourData from "../src/pages/YourData";
import Sponsors from "../src/pages/Sponsors";
import WorkWithApps from "../src/pages/WorkWithApps"
import Clients from "../src/pages/Clients"
import Why from "../src/pages/Why"
import Footer from "./Footer";

function App() {
  return (
      <section className="min-h-130 bg-[#0B3C70] ">
        <Navbar />
        <Home/>
        <Management />
        <Extension/>
        <Customise/>
        <Plan/>
        <YourWork/>
        <YourData/>
        <Sponsors/>
        <WorkWithApps/>
        <Clients/>
        <Why/>
        <Footer />

      </section>
  );
}
export default App;