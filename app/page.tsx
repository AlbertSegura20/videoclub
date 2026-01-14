import Image from "next/image";
import Table from "../components/Table";
import Cards from "../components/Cards";

export default function Home() {
  return (
   <>
      <div className="Content grid [grid-template-rows:100px_1fr_auto] [grid-template-areas:'header'_'main'_'footer']">
        <header className="[grid-area:header]">
          <div className="">
            <h1 className="text-2xl font-bold py-5 px-8 ">Dashboard</h1>
          </div>
        </header>
        <main className="[grid-area:main]">
         
         <div className="mb-10 container mx-auto">
           <Cards />
         </div>

          <div className="container mx-auto shadow-2xl rounded-lg">

            <div className="mb-5">
              <span className="text-2xl py-5 px-8">Ultimas Rentas</span>
            </div>

            <div className="mb-5 px-8">
              <input type="text" placeholder="Buscar..." className="w-full px-4 py-2 bg-gray-200 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200" />
            </div>
            
            <Table />
          </div>
        </main>
        <footer className="[grid-area:footer]"></footer>
      </div>
   </>
  );
}
