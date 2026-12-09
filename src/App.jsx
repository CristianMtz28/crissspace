import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import RightSidebar from './components/RightSidebar.jsx';
import useTheme from './hooks/useTheme.js';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';
import PageTitle from './components/PageTitle.jsx';
import BlogPage from './pages/BlogPage.jsx';
import QuockPage from './pages/QuockPage.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import TagPage from './pages/TagPage';
import ArticlePage from './pages/ArticlePage';

function App() {
    const { isDark, setIsDark } = useTheme();
    return (
        <div
            className={`${isDark ? 'dark' : ''} min-h-screen bg-[#F9F9F8] text-gray-900 transition-colors duration-300 dark:bg-[#131414] dark:text-gray-100`}
        >
        <PageTitle />
        <ScrollToTop />
        <div className="sticky top-0 z-50">
            <Header isDark={isDark} setIsDark={setIsDark} />
        </div>
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_340px]">
        <div className="relative hidden lg:block">
            <div className="fixed top-[81px] w-[280px]">
                <Sidebar />
            </div>
        </div>

            
        <main className="min-w-0">
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<ArticlePage />} />
                <Route path='/quocks' element={<QuockPage  />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/tag/:tag" element={<TagPage />} />
                
                {/*Rutas de la sección de 'Temas' */}
                <Route
                    path="/cine-series"
                    element={<CategoryPage category="Cine y series" />}
                />

                <Route
                    path="/futbol"
                    element={<CategoryPage category="Fútbol" />}
                />

                <Route
                    path="/musica"
                    element={<CategoryPage category="Música" />}
                />

                <Route
                    path="/videojuegos"
                    element={<CategoryPage category="Videojuegos" />}
                />

                <Route
                    path="/comics"
                    element={<CategoryPage category="Cómics" />}
                />

                <Route
                    path="/viajes"
                    element={<CategoryPage category="Viajes" />}
                />

                <Route
                    path="/programacion"
                    element={<CategoryPage category="Programación" />}
                />

            </Routes>
        </main>

            <div className="relative hidden min-w-0 xl:block">
                <RightSidebar />
            </div>
        </div>
            </div>
    );
}

export default App; 