import { NavLink } from 'react-router-dom';
import { categories } from '../data/categories';

import {
    House,
    FileText,
    MessageCircle,
    BriefcaseBusiness,
} from 'lucide-react';

function Sidebar() {
    const exploreItems = [
        { label: 'Inicio', path: '/', icon: House },
        { label: 'Blog', path: '/blog', icon: FileText },
        { label: 'Quocks', path: '/quocks', icon: MessageCircle },
    ];

    return (
        <aside className="p-4">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Explorar
            </h2>

            <nav className="flex flex-col gap-1">
                {exploreItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                                    isActive
                                        ? 'bg-gray-900 font-semibold text-white dark:bg-[#29271F] dark:text-[#DDBC7C]'
                                        : 'hover:bg-gray-200 dark:hover:bg-[#29271F]'
                                }`
                            }
                        >
                            <Icon size={18} strokeWidth={1.8} />
                            <span>{item.label}</span>
                        </NavLink>

                    );
                })}
            </nav>

            <div className="my-5 border-t border-gray-200 dark:border-[#39372F]" />

            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Temas
            </h2>

            <nav className="flex flex-col gap-1">
                {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                        <NavLink
                            key={category.path}
                            to={category.path}
                            end
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                                    isActive
                                        ? `font-semibold ${category.colorClass}`
                                        : 'hover:bg-gray-200 dark:hover:bg-[#29271F]'
                                }`
                            }
                        >
                            <Icon size={category.iconSize || 18} />
                            <span>{category.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="my-5 border-t border-gray-200 dark:border-[#39372F]" />

            <NavLink
                to="/work"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors hover:bg-gray-200 dark:hover:bg-[#29271F]"
            >
                <BriefcaseBusiness size={18} strokeWidth={1.8} />
                <span>Work / Portafolio</span>
            </NavLink>

            <div className="my-5 border-t border-gray-200 dark:border-[#39372F]" />
            <div className="px-3">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-[#B8B1A5]">
                    Detrás del espacio
                </h2>

                <p className="text-xs leading-relaxed text-gray-600 dark:text-[#A69F93]">
                    Hecho con calma, café y un poquito de desvelo. ☾
                </p>
            </div>
        </aside>
    );
}

export default Sidebar;
