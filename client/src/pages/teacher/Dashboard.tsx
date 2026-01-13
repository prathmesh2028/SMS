import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import NotificationsCard from '@/components/shared/NotificationsCard';
import { motion } from 'framer-motion';
import { CheckCircle2, Upload, Users, ClipboardCheck, GraduationCap, Clock, FileText, Search, TrendingUp, AlertCircle, Plus, Trash2, UserPlus, X } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Pie, PieChart } from 'recharts';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

// --- Sub-Components ---

const Overview = ({ profile, students, materialsCount, classAverage, selectedClass, onClassChange, fetchStudents }: any) => {
    // Dummy Data for Charts
    const attendanceStats = [
        { name: 'Present', value: 85, color: '#22c55e' },
        { name: 'Absent', value: 10, color: '#ef4444' },
        { name: 'Late', value: 5, color: '#eab308' },
    ];

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Teacher Console</h1>
                    <p className="text-muted-foreground">Manage your class activities and performance.</p>
                </div>
                <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-lg border">
                    <span className="text-sm font-medium text-muted-foreground pl-2">Class:</span>
                    <Input
                        value={selectedClass}
                        onChange={(e) => onClassChange(e.target.value)}
                        className="w-20 h-8 bg-background shadow-sm"
                    />
                    <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => fetchStudents(selectedClass)}>
                        <Search className="h-4 w-4" />
                    </Button>
                </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
                {[
                    { title: 'Total Students', icon: Users, value: students.length, sub: `Class ${selectedClass}`, color: 'text-blue-500' },
                    { title: 'Materials Shared', icon: Upload, value: materialsCount, sub: 'This semester', color: 'text-purple-500' },
                    { title: 'Class Average', icon: TrendingUp, value: `${classAverage}%`, sub: 'Across all subjects', color: 'text-green-500' },
                    { title: 'Pending Actions', icon: AlertCircle, value: '3', sub: 'Reviews needed', color: 'text-orange-500' }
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

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-1 md:col-span-4 glass-card">
                    <CardHeader>
                        <CardTitle>Attendance Overview</CardTitle>
                        <CardDescription>Average daily attendance distribution.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <div className="h-[250px] w-full max-w-sm">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={attendanceStats} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" cornerRadius={5}>
                                        {attendanceStats.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                    </Pie>
                                    <Tooltip contentStyle={{ background: 'rgba(255, 255, 255, 0.8)', border: 'none', borderRadius: '8px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="flex justify-center gap-4 text-sm mt-4">
                                {attendanceStats.map((item) => (
                                    <div key={item.name} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="text-muted-foreground">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="col-span-1 md:col-span-3 space-y-6">
                    <NotificationsCard />
                </div>
            </div>
        </div>
    );
};

// --- Attendance View: GRID Layout for Visual Distinction ---
const AttendanceView = ({ students, attendanceState, setAttendanceState, handleAttendanceSubmit, selectedClass, attendanceDate, setAttendanceDate }: any) => (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Mark Attendance</h1>
                <p className="text-muted-foreground">Daily roll call for Class {selectedClass}</p>
            </div>
            <div className="flex items-center gap-3 bg-muted/50 p-1.5 rounded-lg border">
                <CalendarIcon className="w-4 h-4 text-muted-foreground ml-2" />
                <Input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="w-auto h-8 bg-transparent border-0 focus-visible:ring-0 px-0"
                />
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {students.map((student: any, index: number) => (
                <motion.div
                    key={student.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                >
                    <Card className={`glass-card transition-all duration-200 border-t-4 ${attendanceState[student.id] === 'Present' ? 'border-t-green-500 bg-green-50/30' :
                            attendanceState[student.id] === 'Absent' ? 'border-t-red-500 bg-red-50/30' :
                                'border-t-yellow-500 bg-yellow-50/30'
                        }`}>
                        <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
                            <div className="relative">
                                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-xl border-2 border-background shadow-sm">
                                    {student.name.charAt(0)}
                                </div>
                                <div className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white ${attendanceState[student.id] === 'Present' ? 'bg-green-500' :
                                        attendanceState[student.id] === 'Absent' ? 'bg-red-500' : 'bg-yellow-500'
                                    }`} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm truncate w-full max-w-[150px]">{student.name}</h3>
                                <p className="text-xs text-muted-foreground">Roll No: {student.roll_no}</p>
                            </div>
                            <div className="flex gap-1 bg-background/50 p-1 rounded-lg border shadow-inner">
                                {['P', 'A', 'L'].map(shortStatus => {
                                    const fullStatus = shortStatus === 'P' ? 'Present' : shortStatus === 'A' ? 'Absent' : 'Late';
                                    const color = shortStatus === 'P' ? 'hover:bg-green-100 text-green-700' : shortStatus === 'A' ? 'hover:bg-red-100 text-red-700' : 'hover:bg-yellow-100 text-yellow-700';
                                    const activeColor = shortStatus === 'P' ? 'bg-green-100 text-green-700' : shortStatus === 'A' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700';

                                    return (
                                        <button
                                            key={shortStatus}
                                            onClick={() => setAttendanceState((prev: any) => ({ ...prev, [student.id]: fullStatus }))}
                                            className={`w-8 h-8 rounded-md text-xs font-bold transition-all ${attendanceState[student.id] === fullStatus ? activeColor + ' shadow-sm' : 'text-muted-foreground ' + color
                                                }`}
                                        >
                                            {shortStatus}
                                        </button>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>

        <div className="fixed bottom-6 right-6">
            <Button onClick={handleAttendanceSubmit} size="lg" className="rounded-full h-14 px-8 shadow-xl shadow-primary/20 animate-in fade-in zoom-in duration-300">
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Submit Attendance
            </Button>
        </div>
    </div>
);

// --- Marks View: TABLE Layout for Visual Distinction ---
const MarksView = ({ students, marksState, setMarksState, handleMarksSubmit, subject, setSubject, examType, setExamType }: any) => (
    <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Gradebook</h1>
                <p className="text-muted-foreground">Enter marks for exams and assignments.</p>
            </div>
            <div className="flex gap-3 bg-muted/30 p-2 rounded-xl border">
                <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground pl-1">Subject</Label>
                    <Input placeholder="Math" value={subject} onChange={e => setSubject(e.target.value)} className="w-32 bg-background h-8" />
                </div>
                <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground pl-1">Exam Type</Label>
                    <Input placeholder="Midterm" value={examType} onChange={e => setExamType(e.target.value)} className="w-32 bg-background h-8" />
                </div>
            </div>
        </div>

        <Card className="glass-card overflow-hidden">
            <div className="max-h-[600px] overflow-auto">
                <Table>
                    <TableHeader className="bg-muted/50 sticky top-0 backdrop-blur-sm z-10">
                        <TableRow>
                            <TableHead className="w-[100px]">Roll No</TableHead>
                            <TableHead>Student Name</TableHead>
                            <TableHead className="text-right">Marks Obtained</TableHead>
                            <TableHead className="text-right w-[150px]">Total</TableHead>
                            <TableHead className="text-right w-[100px]">Percentage</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {students.map((student: any) => {
                            const marks = marksState[student.id] || 0;
                            const percentage = ((marks / 100) * 100).toFixed(1);

                            return (
                                <TableRow key={student.id} className="hover:bg-muted/30">
                                    <TableCell className="font-medium text-muted-foreground">{student.roll_no}</TableCell>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] text-primary font-bold">
                                                {student.name.charAt(0)}
                                            </div>
                                            {student.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Input
                                            type="number"
                                            className={`w-20 text-right font-mono h-8 ml-auto ${marks < 35 ? 'text-red-500 border-red-200 bg-red-50' : ''}`}
                                            value={marksState[student.id] || ''}
                                            placeholder="0"
                                            max={100}
                                            onChange={e => setMarksState((prev: any) => ({ ...prev, [student.id]: parseFloat(e.target.value) }))}
                                        />
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">100</TableCell>
                                    <TableCell className={`text-right font-medium ${parseFloat(percentage) < 35 ? 'text-red-500' : 'text-green-600'}`}>
                                        {percentage}%
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </div>
            <div className="p-4 bg-muted/20 border-t flex justify-between items-center">
                <p className="text-xs text-muted-foreground">Showing {students.length} students</p>
                <Button onClick={handleMarksSubmit} className="shadow-lg shadow-primary/20">
                    <ClipboardCheck className="w-4 h-4 mr-2" />
                    Save Grades
                </Button>
            </div>
        </Card>
    </div>
);

// --- Students View: Management List ---
const StudentsView = ({ students, onAddStudent, onDeleteStudent }: any) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', email: '', roll_no: '' });

    const handleSubmit = async () => {
        await onAddStudent(newStudent);
        setIsDialogOpen(false);
        setNewStudent({ name: '', email: '', roll_no: '' });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Student Management</h1>
                    <p className="text-muted-foreground">Add or remove students from your class roster.</p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="shadow-md">
                            <UserPlus className="w-4 h-4 mr-2" />
                            Add Student
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Student</DialogTitle>
                            <DialogDescription>
                                Create a new student account. Default password is '123456'.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">Name</Label>
                                <Input id="name" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="email" className="text-right">Email</Label>
                                <Input id="email" type="email" value={newStudent.email} onChange={e => setNewStudent({ ...newStudent, email: e.target.value })} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="roll_no" className="text-right">Roll No</Label>
                                <Input id="roll_no" value={newStudent.roll_no} onChange={e => setNewStudent({ ...newStudent, roll_no: e.target.value })} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleSubmit}>Create Account</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Class Roster</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-1">
                        {students.map((student: any, index: number) => (
                            <motion.div
                                key={student.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.03 }}
                                className="group flex items-center justify-between p-3 rounded-lg hover:bg-muted/40 transition-colors border border-transparent hover:border-border"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 circle-gradient flex items-center justify-center text-primary font-bold">
                                        {student.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium">{student.name}</p>
                                        <p className="text-xs text-muted-foreground">{student.email || `student${student.id}@example.com`}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="text-right">
                                        <p className="text-sm font-medium">Roll No: {student.roll_no}</p>
                                        <p className="text-xs text-muted-foreground">ID: {student.id}</p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                                        onClick={() => onDeleteStudent(student.id)}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

const MaterialsView = ({ materialMeta, setMaterialMeta, setUploadFile, handleFileUpload, uploadFile }: any) => (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Lesson Resources</h1>

        <div className="grid gap-6 md:grid-cols-2">
            <Card className="glass-card md:col-span-1">
                <CardHeader>
                    <CardTitle>Upload New Material</CardTitle>
                    <CardDescription>Share documents with your class.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleFileUpload} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Resource Title</Label>
                            <Input
                                value={materialMeta.title}
                                onChange={e => setMaterialMeta({ ...materialMeta, title: e.target.value })}
                                required
                                placeholder="e.g., Chapter 5 Notes"
                                className="bg-background/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Input
                                value={materialMeta.description}
                                onChange={e => setMaterialMeta({ ...materialMeta, description: e.target.value })}
                                placeholder="Brief summary..."
                                className="bg-background/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Document</Label>
                            <div className="border-2 border-dashed border-primary/20 rounded-xl p-8 flex flex-col items-center justify-center text-muted-foreground hover:bg-primary/5 transition-colors cursor-pointer relative bg-background/20 group">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                    <Upload className="h-6 w-6 text-primary" />
                                </div>
                                <span className="text-sm font-medium text-foreground">Click to browse file</span>
                                <span className="text-xs text-muted-foreground mt-1">PDF, DOC, JPG up to 10MB</span>
                                <Input type="file" onChange={e => setUploadFile(e.target.files?.[0] || null)} required className="absolute inset-0 opacity-0 cursor-pointer" />
                                {uploadFile && (
                                    <div className="absolute inset-x-4 bottom-4 bg-background/80 backdrop-blur-sm p-2 rounded-lg border flex items-center justify-center shadow-sm">
                                        <span className="text-xs font-medium text-primary truncate">{uploadFile.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <Button type="submit" className="w-full shadow-lg shadow-primary/20" disabled={!uploadFile}>
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Resource
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card className="glass-card md:col-span-1">
                <CardHeader>
                    <CardTitle>Recent Uploads</CardTitle>
                    <CardDescription>history of shared materials.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center py-10 text-center text-muted-foreground">
                        <FileText className="h-12 w-12 opacity-20 mb-3" />
                        <p>Uploaded files will appear here.</p>
                        <p className="text-xs opacity-70">(Fetching from server not implemented for demo)</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
);

function CalendarIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
        </svg>
    )
}

// --- Main Component ---

export default function TeacherDashboard() {
    const [profile, setProfile] = useState<any>(null);
    const [students, setStudents] = useState<any[]>([]);
    const [selectedClass, setSelectedClass] = useState('10A');
    const [loading, setLoading] = useState(true);

    // Sub-component States maintained here for persistence
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceState, setAttendanceState] = useState<Record<number, string>>({});

    const [marksState, setMarksState] = useState<Record<number, number>>({});
    const [subject, setSubject] = useState('Math');
    const [examType, setExamType] = useState('Midterm');

    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [materialMeta, setMaterialMeta] = useState({ title: '', description: '' });
    const [materialsCount, setMaterialsCount] = useState(12); // Mock count

    useEffect(() => {
        const init = async () => {
            // Simulate small delay for loading effect
            await new Promise(resolve => setTimeout(resolve, 800));
            api.get('/teacher/profile').then(res => setProfile(res.data)).catch(() => { });
            await fetchStudents(selectedClass);
            setLoading(false);
        };
        init();
    }, []);

    const fetchStudents = async (className: string) => {
        try {
            const res = await api.get(`/teacher/students/${className}`);
            setStudents(res.data);

            // Initial States preserved if students exist
            const initialAttendance: Record<number, string> = { ...attendanceState };
            const initialMarks: Record<number, number> = { ...marksState };
            res.data.forEach((s: any) => {
                if (!initialAttendance[s.id]) initialAttendance[s.id] = 'Present';
                if (!initialMarks[s.id]) initialMarks[s.id] = 0;
            });
            setAttendanceState(initialAttendance);
            setMarksState(initialMarks);
        } catch (error) {
            console.error("Error fetching students", error);
            // toast.error(`Could not fetch class ${className}`); 
        }
    };

    const handleAttendanceSubmit = async () => {
        const payload = Object.entries(attendanceState).map(([id, status]) => ({
            student_id: parseInt(id),
            date: attendanceDate,
            status
        }));
        try {
            await api.post('/teacher/attendance', payload);
            toast.success('Attendance submitted successfully');
        } catch (error) {
            toast.error('Failed to submit attendance');
        }
    };

    const handleMarksSubmit = async () => {
        const payload = Object.entries(marksState).map(([id, marks]) => ({
            student_id: parseInt(id),
            subject,
            exam_type: examType,
            marks_obtained: marks,
            total_marks: 100
        }));
        try {
            await api.post('/teacher/marks', payload);
            toast.success('Marks submitted successfully');
        } catch (error) {
            toast.error('Failed to submit marks');
        }
    };

    const handleFileUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!uploadFile) return;
        const formData = new FormData();
        formData.append('file', uploadFile);
        formData.append('title', materialMeta.title);
        formData.append('description', materialMeta.description);
        formData.append('className', selectedClass);

        try {
            await api.post('/teacher/material', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Material uploaded successfully');
            setUploadFile(null);
            setMaterialMeta({ title: '', description: '' });
            setMaterialsCount(prev => prev + 1);
        } catch (error) {
            toast.error('Failed to upload material');
        }
    };

    const handleAddStudent = async (studentData: any) => {
        try {
            await api.post('/teacher/students', { ...studentData, className: selectedClass });
            toast.success('Student added successfully');
            fetchStudents(selectedClass);
        } catch (error) {
            toast.error('Failed to add student');
        }
    };

    const handleDeleteStudent = async (id: number) => {
        if (!confirm('Are you sure you want to delete this student?')) return;
        try {
            await api.delete(`/teacher/students/${id}`);
            toast.success('Student deleted successfully');
            setStudents(prev => prev.filter(s => s.id !== id));
        } catch (error) {
            toast.error('Failed to delete student');
        }
    };

    if (loading) return <div className="p-8 flex items-center justify-center h-full"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

    return (
        <div className="p-6">
            <Routes>
                <Route path="/" element={
                    <Overview
                        profile={profile}
                        students={students}
                        materialsCount={materialsCount}
                        classAverage={78} // Mock
                        selectedClass={selectedClass}
                        onClassChange={setSelectedClass}
                        fetchStudents={fetchStudents}
                    />
                } />
                <Route path="students" element={
                    <StudentsView
                        students={students}
                        onAddStudent={handleAddStudent}
                        onDeleteStudent={handleDeleteStudent}
                    />
                } />
                <Route path="attendance" element={
                    <AttendanceView
                        students={students}
                        attendanceState={attendanceState}
                        setAttendanceState={setAttendanceState}
                        handleAttendanceSubmit={handleAttendanceSubmit}
                        selectedClass={selectedClass}
                        attendanceDate={attendanceDate}
                        setAttendanceDate={setAttendanceDate}
                    />
                } />
                <Route path="marks" element={
                    <MarksView
                        students={students}
                        marksState={marksState}
                        setMarksState={setMarksState}
                        handleMarksSubmit={handleMarksSubmit}
                        subject={subject}
                        setSubject={setSubject}
                        examType={examType}
                        setExamType={setExamType}
                    />
                } />
                <Route path="materials" element={
                    <MaterialsView
                        materialMeta={materialMeta}
                        setMaterialMeta={setMaterialMeta}
                        setUploadFile={setUploadFile}
                        handleFileUpload={handleFileUpload}
                        uploadFile={uploadFile}
                    />
                } />
                <Route path="*" element={<Navigate to="" replace />} />
            </Routes>
        </div>
    );
}
