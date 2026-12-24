
import RightImage from "./common/RightImage";
import Navbar from "./Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <>
      
      <section className="min-h-130 bg-[#0B3C70] ">

        <Navbar />
        <Home/>

        
        {/* <div className="mx-auto mt-16 flex max-w-340 flex-col items-center justify-between gap-12 px-6 pb-20 md:flex-row lg:px-10">

          
          <div className="flex-1 text-white">

            <h1 className="mb-5 text-4xl leading-tight font-bold md:text-5xl">
              Get More Done with
              <br />
              whitepace
            </h1>
            <p className="mb-8 max-w-md text-sm leading-7 text-blue-100">
              Project management software that enables your
              teams to collaborate, plan, analyze and manage
              everyday tasks.
            </p>

            <button className="rounded-md bg-sky-500 px-6 py-4 text-sm text-white hover:bg-sky-600">
              Try Whitepace free →
            </button>

          </div>

          
          <div className="h-55 w-full flex-1 bg-blue-300 md:h-73">
          </div>

        </div> */}
      </section>

      {/* <section className="min-h-10 bg-white"></section> */}
      {/* <div className="mx-auto flex max-w-340 flex-col items-center justify-between gap-12  md:flex-row">
      <div className="flex-1 text-black ">
        <div className="relative">
          <h1 className="absolute z-10 -top-28 text-4xl leading-tight font-bold md:text-5xl ">Project<br/>Management</h1>
         <img
    src="/Vector.png"
    alt="Underline"
    className=" block h-5 w-78 object-contain object-left"
    />
        </div>
        <p className="mb- max-w-md text-sm leading-7 text-black">Images, videos, PDFs and audio files are supported.
           Create math expressions and diagrams directly 
           from the app. Take photos with the mobile app and 
           save them to a note.
          </p>
        
        <button className="rounded-md bg-sky-500 px-6 py-4 text-sm text-white hover:bg-sky-600">
              Get Started →
        </button>


      </div>

      <div className="h-55 w-full flex-1 bg-blue-300 md:h-73"></div>
      </div> */}
      </>
  );
}

export default App;
// leading-tight - compact line spacing vertical lines