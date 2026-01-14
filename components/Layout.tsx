"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    const activeClasses = "text-blue-600 shadow-xl bg-[#EEF2FF] scale-[1.02] rounded-lg";
    const baseClasses = "flex justify-between py-2 items-center md:px-2 cursor-pointer hover:rounded-lg hover:text-blue-500 hover:shadow-xl hover:bg-[#EEF2FF] hover:scale-[1.02] transition-all duration-300 text-sm md:text-base md:font-bold font-medium";

    return (
        <>


            <div className="SuperContainer min-h-screen grid [grid-template-rows:auto_1fr_auto] md:[grid-template-columns:280px_1fr] [grid-template-columns:auto_1fr] 
            [grid-template-areas:'header_header'_'sidebar_main'_'footer_footer']">
                <header className="[grid-area:header]"></header>
                <aside className="[grid-area:sidebar] rounded-tr-lg rounded-br-lg flex flex-col shadow-2xl">

                    <div className="flex items-center justify-between md:px-7 px-3 py-2 mb-2 gap-2 cursor-pointer hover:text-blue-500 text-sm md:text-base md:font-bold font-medium">
                        <span className="hidden md:block text-xl">VideoClub</span>
                        {/* <Image src={user} alt="user" width={25} height={25} /> */}
                    </div>

                    <div className="flex-1 py-8 md:px-5 px-3">
                        <ul className="flex flex-col gap-1 h-full">
                            <Link href="/">
                                <li className={`${baseClasses} mb-4 ${isActive("/") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Dashboard</span>
                                </li>
                            </Link>

                            <div className="text-gray-500 font-medium font-mono">
                                <span>Catalogo</span>
                            </div>

                            <Link href="/Tipos_Articulos">
                                <li className={`${baseClasses} ${isActive("/Tipos_Articulos") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Tipos de Articulos</span>
                                </li>

                            </Link>

                            <Link href="/Generos">
                                <li className={`${baseClasses} ${isActive("/Generos") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Generos</span>
                                </li>

                            </Link>

                            <Link href="/Idioma">
                                <li className={`${baseClasses} ${isActive("/Idioma") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Idiomas</span>
                                </li>

                            </Link>

                            <Link href="/Elenco">
                                <li className={`${baseClasses} ${isActive("/Elenco") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Elenco</span>
                                </li>

                            </Link>

                            <Link href="/Articulo">
                                <li className={`${baseClasses} ${isActive("/Articulo") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Articulo</span>
                                </li>
                            </Link>


                            <div className="mt-4 text-gray-500 font-medium font-mono">
                                <span>Operaciones</span>
                            </div>

                               <Link href="/D">
                                <li className={`${baseClasses} ${isActive("/D") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Example</span>
                                </li>

                            </Link>

                            <Link href="/B">
                                <li className={`${baseClasses} ${isActive("/D") ? activeClasses : ""}`}>
                                    <span className="hidden md:block">Example</span>
                                </li>
                            </Link>


                        </ul>
                    </div>

                </aside>
                <main className="[grid-area:main] min-h-screen bg-gray-100">

                    <div className="relative h-full rounded-lg">

                        {children}

                    </div>
                </main>
                <footer className="[grid-area:footer] bg-black text-white text-center"></footer>
            </div>

        </>
    )
}