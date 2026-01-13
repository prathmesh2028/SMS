import { useEffect, useState } from 'react';
import api from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Activity, GraduationCap } from 'lucide-react';
import NotificationsCard from '@/components/shared/NotificationsCard';
import { motion } from 'framer-motion';

export default function ParentDashboard() {
    const [children, setChildren] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/parent/children');
                setChildren(res.data);
            } catch (error) {
                console.error("Error fetching parent dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading dashboard...</div>;

    if (children.length === 0) {
        return (
            <div className="p-8 text-center flex flex-col items-center justify-center h-[50vh]">
                <h2 className="text-xl font-semibold mb-2">No students linked to your account.</h2>
                <p className="text-muted-foreground">Please contact the school administrator to link your child.</p>
            </div>
        );
    }

    // For now, assuming single child for simplicity. Expanded view for multiple children can be added.
    const child = children[0];
    const totalDays = child.attendance?.length || 0;
    const presentDays = child.attendance?.filter((a: any) => a.status === 'Present').length || 0;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;

    return (
        <div className="p-6 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight">Parent Portal</h1>
                    <p className="text-muted-foreground">Viewing progress for: <span className="font-semibold text-primary">{child.name}</span></p>
                </div>
            </motion.div>

            <div className="grid gap-4 md:grid-cols-3">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <Card className="glass-card hover:shadow-lg transition-all h-full">
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-lg">
                                <User className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">{child.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">Class {child.class} • Roll #{child.roll_no}</p>
                            </div>
                        </CardHeader>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <Card className="glass-card hover:shadow-lg transition-all h-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Attendance</CardTitle>
                            <Activity className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{attendancePercentage}%</div>
                            <div className="mt-3 h-2 w-full bg-secondary rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${attendancePercentage}%` }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    className="h-full bg-green-500 rounded-full"
                                />
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">{presentDays} present / {totalDays} total</p>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <NotificationsCard />
                </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Academic Performance</CardTitle>
                        <GraduationCap className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="h-[350px] w-full">
                            {child.marks && child.marks.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={child.marks}>
                                        <defs>
                                            <linearGradient id="parentMarks" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#d946ef" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#d946ef" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.3} />
                                        <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Bar dataKey="marks_obtained" fill="url(#parentMarks)" name="Marks" radius={[4, 4, 0, 0]} barSize={50} />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                                    <Activity className="h-8 w-8 opacity-20" />
                                    <p>No academic records available yet.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
