import logoCM from '../assets/logo-cm.jpeg';
import { Link } from 'react-router-dom';

function Header({ isDark, setIsDark }) {
    return (
        //Contenedor del header
        <header className="border-b border-gray-200 bg-white transition-colors duration-300 dark:border-[#38352F] dark:bg-[#131414] dark:text-gray-100">
        {/* ↑ Contenedor del header ↑ */}

            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 lg:grid-cols-[280px_minmax(0,1fr)_auto] lg:gap-6 xl:grid-cols-[280px_minmax(0,1fr)_340px]">

                {/* Logo y nombre CrissSpace */}
                <Link to="/" className="flex items-center gap-3">
                    {/*Logo CM */}
                    <img
                    src={logoCM}
                    alt="Logotipo de CrissSpace"
                    className="h-8 w-8 shrink-0 rounded-lg object-contain sm:h-10 sm:w-10"
                    />
                    {/* CrissSpace en Texto */}
                    <div>
                        <div className="text-xl leading-none tracking-tight text-gray-900 sm:text-3xl dark:text-gray-100">
                            <span className="font-extrabold">criss</span>
                            <span className="font-light">space</span>
                        </div>
                    </div>
                </Link>

                {/* Buscador */}
                <div className="hidden min-w-0 w-full lg:block">
                    <input
                        type="search"
                        placeholder="Buscar en CrissSpace..."
                        aria-label="Buscar publicaciones"
                        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 dark:bg-[#292929] dark:border-[#49443A] dark:text-gray-100 dark:placeholder:text-gray-400"
                    />
                </div>

                {/* Botón de switch entre claro y obscuro y botón de inicio de sesión.*/}
                <div className="flex items-center justify-end gap-2 lg:gap-4">
                    <button
                        type="button"
                        onClick={() => setIsDark(!isDark)}
                        aria-label="Cambiar tema"
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 dark:border-[#49443A] dark:bg-[#292929] dark:text-[#DDBC7C] dark:hover:bg-[#353127]"
                        >
                        <span aria-hidden="true">◐</span>
                        <span className="hidden lg:inline">
                            {isDark ? 'B · Oscuro' : 'A · Claro'}
                        </span>
                    </button>
                    <button className="hidden lg:inline cursor-pointer rounded-lg px-4 py-2 text-sm border border-gray-300 hover:bg-gray-100 dark:bg-[#292929] dark:border-[#49443A] dark:text-[#DDBC7C] dark:hover:bg-[#353127]">
                        Iniciar sesión
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
