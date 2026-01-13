import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import api from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Pie, PieChart } from 'recharts';
import { FileText, Calendar, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

import NotificationsCard from '@/components/shared/NotificationsCard';

// --- Sub-Components ---
const Overview = ({ profile, marks, materials, attendancePercentage, presentDays, totalDays }: any) => (
    <div className="space-y-6">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
        >
            <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
                <p className="text-muted-foreground">Welcome back, {profile?.name}. Here's what's happening.</p>
            </div>
            <div className="text-sm font-medium text-muted-foreground bg-white/50 px-3 py-1 rounded-full border">
                {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
            {[
                { title: 'Attendance', icon: Calendar, value: `${attendancePercentage}%`, sub: `${presentDays} / ${totalDays} days present`, color: 'text-green-500' },
                { title: 'Average Marks', icon: TrendingUp, value: `${marks.length > 0 ? (marks.reduce((acc: any, curr: any) => acc + (curr.marks_obtained / curr.total_marks) * 100, 0) / marks.length).toFixed(1) : 0}%`, sub: `Across ${marks.length} exams`, color: 'text-blue-500' },
                { title: 'Materials', icon: FileText, value: materials.length, sub: 'Available resources', color: 'text-purple-500' }
            ].map((stat, i) => (
                <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                >
                    <Card className="glass-card hover:shadow-lg transition-all duration-300">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>

        {/* Charts & Notifications */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-1 md:col-span-4 glass-card">
                <CardHeader>
                    <CardTitle>Recent Performance</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={marks.slice(0, 5)}>
                                <defs>
                                    <linearGradient id="colorMarks" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.3} />
                                <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="marks_obtained" fill="url(#colorMarks)" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="col-span-1 md:col-span-3 space-y-4">
                <NotificationsCard />
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Recent Materials</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {materials.length === 0 && <p className="text-muted-foreground text-sm">No materials uploaded yet.</p>}
                            {materials.slice(0, 3).map((file: any) => (
                                <div key={file.id} className="flex items-center justify-between p-3 border rounded-xl hover:bg-muted/50 transition-colors bg-card/40">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                            <FileText className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{file.title}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
);

const AttendanceView = ({ attendance }: any) => {
    // Process Full Attendance Data
    const presentDays = attendance.filter((a: any) => a.status === 'Present').length;
    const absentDays = attendance.filter((a: any) => a.status === 'Absent').length;
    const lateDays = attendance.filter((a: any) => a.status === 'Late').length;
    const attendanceData = [
        { name: 'Present', value: presentDays, color: '#22c55e' },
        { name: 'Absent', value: absentDays, color: '#ef4444' },
        { name: 'Late', value: lateDays, color: '#eab308' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Attendance Record</h1>
            <div className="grid gap-6 md:grid-cols-2">
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Attendance Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={attendanceData} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value" cornerRadius={5}>
                                        {attendanceData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex justify-center gap-6 text-sm mt-6">
                            {attendanceData.map((item) => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="font-medium text-muted-foreground">{item.name}: {item.value}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Recent History</CardTitle>
                        <CardDescription>Your last 10 attendance records</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {attendance.slice(0, 10).map((record: any) => (
                                <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg bg-card/50">
                                    <div className="flex items-center gap-3">
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm font-medium">{new Date(record.date).toLocaleDateString()}</span>
                                    </div>
                                    <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium border
                                        ${record.status === 'Present' ? 'bg-green-100 text-green-700 border-green-200' :
                                            record.status === 'Absent' ? 'bg-red-100 text-red-700 border-red-200' :
                                                'bg-yellow-100 text-yellow-700 border-yellow-200'}`}>
                                        {record.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

const MarksView = ({ marks }: any) => (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Academic Performance</h1>
        <Card className="glass-card">
            <CardHeader>
                <CardTitle>Performance Chart</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={marks}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="subject" />
                            <YAxis />
                            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px' }} />
                            <Bar dataKey="marks_obtained" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={60} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {marks.map((mark: any) => (
                <Card key={mark.id} className="glass-card">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg">{mark.subject}</CardTitle>
                        <CardDescription>{mark.exam_type}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-bold">{mark.marks_obtained}</span>
                            <span className="text-muted-foreground">/ {mark.total_marks}</span>
                        </div>
                        <div className="mt-3 h-2 w-full bg-secondary rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary"
                                style={{ width: `${(mark.marks_obtained / mark.total_marks) * 100}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

const MaterialsView = ({ materials }: any) => (
    <div className="space-y-6">
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Study Materials</h1>
                <p className="text-muted-foreground mt-1">Access notes, assignments, and resources shared by your teachers.</p>
            </div>
            {/* Search/Filter could go here */}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {materials.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-xl border-muted">
                    <FileText className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-lg font-medium">No materials available</h3>
                    <p className="text-muted-foreground">Check back later for new uploads.</p>
                </div>
            )}

            {materials.map((file: any, i: number) => (
                <motion.div
                    key={file.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                >
                    <Card className="glass-card h-full flex flex-col hover:shadow-xl hover:bg-accent/5 transition-all duration-300 group border-t-4 border-t-primary/50">
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-start mb-2">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center text-primary border border-primary/20 group-hover:scale-110 transition-transform">
                                    <FileText className="h-6 w-6" />
                                </div>
                                <div className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-secondary text-secondary-foreground uppercase tracking-wide">
                                    {file.file_path.split('.').pop() || 'FILE'}
                                </div>
                            </div>
                            <CardTitle className="line-clamp-1 text-lg group-hover:text-primary transition-colors">{file.title}</CardTitle>
                            <CardDescription className="line-clamp-2 text-xs pt-1">{file.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="mt-auto pt-0">
                            <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                <span>{new Date(file.created_at).toLocaleDateString()}</span>
                                <span className="mx-1">•</span>
                                <span className="bg-muted px-1.5 rounded">{file.class}</span>
                            </div>
                            <a
                                href={`http://localhost:5000/${file.file_path}`}
                                target="_blank"
                                rel="noreferrer"
                                className="block"
                            >
                                <div className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-primary to-indigo-600 text-primary-foreground rounded-lg font-medium text-sm shadow-md hover:shadow-lg hover:opacity-90 transition-all active:scale-95">
                                    <FileText className="w-4 h-4" />
                                    Download Resource
                                </div>
                            </a>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    </div>
);

// --- Main Component ---
export default function StudentDashboard() {
    const [profile, setProfile] = useState<any>(null);
    const [attendance, setAttendance] = useState<any[]>([]);
    const [marks, setMarks] = useState<any[]>([]);
    const [materials, setMaterials] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [profileRes, attendanceRes, marksRes, materialsRes] = await Promise.all([
                    api.get('/student/profile'),
                    api.get('/student/attendance'),
                    api.get('/student/marks'),
                    api.get('/student/materials')
                ]);
                setProfile(profileRes.data);
                setAttendance(attendanceRes.data);
                setMarks(marksRes.data);
                setMaterials(materialsRes.data);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 flex items-center justify-center h-full"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

    // Derived State
    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'Present').length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;

    return (
        <div className="p-6">
            <Routes>
                <Route path="/" element={<Overview profile={profile} attendance={attendance} marks={marks} materials={materials} attendancePercentage={attendancePercentage} presentDays={presentDays} totalDays={totalDays} />} />
                <Route path="attendance" element={<AttendanceView attendance={attendance} />} />
                <Route path="marks" element={<MarksView marks={marks} />} />
                <Route path="materials" element={<MaterialsView materials={materials} />} />
                <Route path="*" element={<Navigate to="" replace />} />
            </Routes>
        </div>
    );
}
