import { useState } from 'react';
import api from '@/services/api';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Bell, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function Settings() {
    const { user, login } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const nameInput = (document.getElementById('name') as HTMLInputElement).value;
            const res = await api.put('/auth/update-profile', { name: nameInput });

            // Update local user state
            // Re-login with existing token but new user data to update context
            const token = localStorage.getItem('token');
            if (token) login(token, res.data);

            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const currentPassword = (document.getElementById('current-password') as HTMLInputElement).value;
        const newPassword = (document.getElementById('new-password') as HTMLInputElement).value;
        const confirmPassword = (document.getElementById('confirm-password') as HTMLInputElement).value;

        if (newPassword !== confirmPassword) {
            toast.error("New passwords don't match");
            setLoading(false);
            return;
        }

        try {
            await api.put('/auth/change-password', { currentPassword, newPassword });
            toast.success('Password updated successfully');

            // Clear inputs
            (document.getElementById('current-password') as HTMLInputElement).value = '';
            (document.getElementById('new-password') as HTMLInputElement).value = '';
            (document.getElementById('confirm-password') as HTMLInputElement).value = '';
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-5xl mx-auto space-y-8">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your account settings and preferences.</p>
            </motion.div>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                    <TabsTrigger value="profile" className="gap-2"><User className="h-4 w-4" /> Profile</TabsTrigger>
                    <TabsTrigger value="security" className="gap-2"><Shield className="h-4 w-4" /> Security</TabsTrigger>
                    <TabsTrigger value="notifications" className="gap-2"><Bell className="h-4 w-4" /> Notifications</TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile" className="space-y-4 mt-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Profile Information</CardTitle>
                                <CardDescription>Update your personal details.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleUpdateProfile} className="space-y-4">
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold border-2 border-primary/20">
                                            {user?.name?.[0]}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">{user?.name}</h3>
                                            <p className="text-sm text-muted-foreground capitalize">{user?.role}</p>
                                        </div>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <Input id="name" defaultValue={user?.name} className="bg-background/50" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email</Label>
                                            <Input id="email" defaultValue={user?.email} disabled className="bg-muted cursor-not-allowed" />
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-4">
                                        <Button type="submit" disabled={loading}>
                                            {loading ? 'Saving...' : 'Save Changes'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </TabsContent>

                {/* Security Tab */}
                <TabsContent value="security" className="space-y-4 mt-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Security</CardTitle>
                                <CardDescription>Manage your password and account security.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleChangePassword} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="current-password">Current Password</Label>
                                        <Input id="current-password" type="password" className="bg-background/50" />
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="new-password">New Password</Label>
                                            <Input id="new-password" type="password" className="bg-background/50" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="confirm-password">Confirm Password</Label>
                                            <Input id="confirm-password" type="password" className="bg-background/50" />
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-4">
                                        <Button type="submit" variant="outline" disabled={loading}>
                                            {loading ? 'Updating...' : 'Update Password'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="space-y-4 mt-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Notifications</CardTitle>
                                <CardDescription>Choose what you want to be notified about.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {(user?.role === 'teacher' ? [
                                        { id: 'submissionNotifs', title: 'Assignment Submissions', desc: 'Get notified when students turn in work.', default: true },
                                        { id: 'systemNotifs', title: 'System Updates', desc: 'Platform maintenance and feature updates.', default: false },
                                        { id: 'reportNotifs', title: 'Weekly Reports', desc: 'Receive weekly class performance summaries.', default: true }
                                    ] : user?.role === 'student' ? [
                                        { id: 'emailNotifs', title: 'Email Notifications', desc: 'Receive emails about your account activity.', default: true },
                                        { id: 'attendNotifs', title: 'Attendance Alerts', desc: 'Get notified when you are marked absent.', default: true },
                                        { id: 'matNotifs', title: 'New Materials', desc: 'Get notified when new study materials are uploaded.', default: true },
                                        { id: 'examNotifs', title: 'Exam Results', desc: 'Get notified when marks are published.', default: true }
                                    ] : [
                                        { id: 'generalNotifs', title: 'General Alerts', desc: 'Important account notifications.', default: true },
                                        { id: 'securityNotifs', title: 'Security Alerts', desc: 'Login attempts and password changes.', default: true }
                                    ]).map((item) => (
                                        <div key={item.id} className="flex items-center justify-between p-4 border rounded-xl bg-card/40">
                                            <div className="space-y-0.5">
                                                <h4 className="font-medium">{item.title}</h4>
                                                <p className="text-sm text-muted-foreground">{item.desc}</p>
                                            </div>
                                            <Switch
                                                defaultChecked={item.default}
                                                onCheckedChange={() => toast.success('Preference saved')}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
