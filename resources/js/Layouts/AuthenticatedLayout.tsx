import { PropsWithChildren, ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Ticket, Users, Settings, Search, LogOut, Package } from 'lucide-react';

export default function Authenticated({ children, header }: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans text-slate-800">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 fixed h-full z-10 flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-100 flex-shrink-0">
                    <div className="flex flex-col">
                        <span className="font-bold text-xl tracking-tight text-slate-900">Thumbworx</span>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Enterprise</span>
                    </div>
                </div>

                <div className="p-4 space-y-1 overflow-y-auto flex-1">
                    <div className="text-xs font-semibold text-slate-400 uppercase mb-2 px-2 mt-2">Overview</div>
                    <NavItem href="#" icon={<LayoutDashboard size={18} />} label="Dashboard" />

                    <div className="text-xs font-semibold text-slate-400 uppercase mb-2 px-2 mt-6">Fleet Management</div>
                    <NavItem href="#" icon={<Users size={18} />} label="Drivers" />
                    <NavItem href="#" icon={<Package size={18} />} label="Inventory" />
                </div>

                {/* SETTINGS SECTION (Moved Tickets Here) */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                    <div className="text-xs font-semibold text-slate-400 uppercase mb-2 px-2">System & Support</div>
                    <NavItem href="/tickets" icon={<Ticket size={18} />} label="Support Tickets" active={route().current('tickets.*')} />
                    <NavItem href="#" icon={<Settings size={18} />} label="Settings" />

                    <Link method="post" href={route('logout')} as="button" className="w-full mt-4 flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-700 transition-colors">
                            <LogOut size={18} />
                            <span>Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 flex flex-col min-h-screen">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
                    <div className="relative w-96">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Search size={16} /></span>
                        <input type="text" placeholder="Global Search..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="h-9 w-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm">AD</div>
                    </div>
                </header>
                <div className="p-8">{children}</div>
            </main>
        </div>
    );
}

function NavItem({ href, icon, label, active = false }: { href: string, icon: ReactNode, label: string, active?: boolean }) {
    return (
        <Link href={href} className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-slate-100 text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
            <span className={active ? 'text-blue-700' : 'text-slate-400'}>{icon}</span>
            <span>{label}</span>
        </Link>
    );
}
