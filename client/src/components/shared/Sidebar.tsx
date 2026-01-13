import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Calendar,
    FileText,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    GraduationCap,
    School
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Sidebar() {
    const { user, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const links = [
        { path: `/${user?.role}`, icon: LayoutDashboard, label: 'Dashboard', roles: ['student', 'teacher', 'admin', 'parent'] },
        { path: `/${user?.role}/attendance`, icon: Calendar, label: 'Attendance', roles: ['student', 'teacher', 'parent'] },
        { path: `/${user?.role}/marks`, icon: FileText, label: 'Marks', roles: ['student', 'teacher', 'parent'] },
        { path: `/${user?.role}/materials`, icon: BookOpen, label: 'Materials', roles: ['student', 'teacher'] },
        { path: '/admin/users', icon: Users, label: 'Users', roles: ['admin'] },
        { path: '/settings', icon: Settings, label: 'Settings', roles: ['all'] },
    ];

    const filteredLinks = links.filter(link =>
        link.roles.includes('all') || (user?.role && link.roles.includes(user.role))
    );

    return (
        <motion.aside
            initial={{ width: 250 }}
            animate={{ width: collapsed ? 80 : 250 }}
            className="h-screen bg-sidebar border-r border-sidebar-border relative flex flex-col z-20 shadow-xl"
        >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border/50">
                {!collapsed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2 font-bold text-primary text-xl"
                    >
                        <School className="w-8 h-8" />
                        <span>EduSmart</span>
                    </motion.div>
                )}
                {collapsed && <School className="w-8 h-8 text-primary mx-auto" />}
            </div>

            {/* Toggle Button */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-20 bg-primary text-primary-foreground rounded-full p-1 shadow-md hover:scale-110 transition-transform"
            >
                {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>

            {/* Nav Links */}
            <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
                {filteredLinks.map((link) => (
                    <NavLink
                        key={link.label}
                        to={link.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative",
                            isActive
                                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-primary/20"
                                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        )}
                        title={collapsed ? link.label : ''}
                    >
                        <link.icon className={cn("w-5 h-5 min-w-[20px]", collapsed && "mx-auto")} />
                        {!collapsed && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="font-medium"
                            >
                                {link.label}
                            </motion.span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* User Profile & Logout */}
            <div className="p-4 border-t border-sidebar-border/50 bg-sidebar-accent/10">
                <div className={cn("flex items-center gap-3 mb-4", collapsed && "justify-center")}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold shadow-lg">
                        {user?.name?.[0]?.toUpperCase()}
                    </div>
                    {!collapsed && (
                        <div className="flex-1 overflow-hidden">
                            <h4 className="font-semibold truncate text-sm">{user?.name}</h4>
                            <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                        </div>
                    )}
                </div>
                <Button
                    variant="destructive"
                    className={cn("w-full justify-start", collapsed && "justify-center px-0")}
                    onClick={handleLogout}
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    {!collapsed && "Logout"}
                </Button>
            </div>
        </motion.aside>
    );
}
