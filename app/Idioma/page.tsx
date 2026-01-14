import LanguagesTable from "@/components/LanguagesTable";

export default function Idioma() {
    return (
        <>
              <div className="Content grid [grid-template-rows:100px_1fr_auto] [grid-template-areas:'header'_'main'_'footer']">
                               <header className="[grid-area:header]">
                                 <div className="">
                                   <h1 className="text-2xl font-bold py-5 px-8">Idiomas</h1>
                                 </div>
                               </header>
                               <main className="[grid-area:main]">
                                
                                <div className="mb-10 container mx-auto">
                                  
                                </div>
                       
                                 <div className="container mx-auto shadow-2xl rounded-lg">
                       
                                   <div className="flex justify-between items-center mb-5">
                                     <div>
                                       <span className="text-2xl py-5 px-8"></span>
                                     </div>
                                     
                                     <div className="px-4">
                                       <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">+ &nbsp;Nuevo Idioma</button>
                                     </div>
                                     
                                   </div>
                       
                                   <div className="mb-5 px-8">
                                     <input type="text" placeholder="Buscar..." className="w-full px-4 py-2 bg-gray-200 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200" />
                                   </div>
                                   
                                   <LanguagesTable />
                                 </div>
                               </main>
                               <footer className="[grid-area:footer]"></footer>
                             </div>
        </>
    )
}