import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import api from '@/services/api';
import { motion } from 'framer-motion';
import { School, ArrowRight, Loader2 } from 'lucide-react';

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        setLoading(true);
        try {
            const res = await api.post('/auth/login', data);
            const { accessToken, ...user } = res.data;
            login(accessToken, user);
            navigate('/', { replace: true });
        } catch (error) {
            toast.error('Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Hero / Info */}
            <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden bg-primary text-primary-foreground">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-purple-900/90" />

                <div className="relative z-10">
                    <div className="flex items-center gap-2 text-2xl font-bold">
                        <School className="w-8 h-8" />
                        <span>EduSmart</span>
                    </div>
                </div>

                <div className="relative z-10 space-y-6 max-w-lg">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold leading-tight"
                    >
                        Manage your school ecosystem with ease.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-primary-foreground/80"
                    >
                        A comprehensive platform for students, teachers, parents, and administrators to collaborate and succeed.
                    </motion.p>
                </div>

                <div className="relative z-10 flex items-center gap-4 text-sm text-primary-foreground/60">
                    <p>© 2026 EduSmart Inc.</p>
                    <div className="h-4 w-px bg-primary-foreground/20" />
                    <p>Privacy Policy</p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center p-6 bg-background">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md space-y-8"
                >
                    <div className="text-center lg:text-left space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter">Welcome back</h2>
                        <p className="text-muted-foreground">Enter your credentials to access your dashboard.</p>
                    </div>

                    <Card className="border-0 shadow-none sm:border sm:shadow-xl sm:bg-card/50 sm:backdrop-blur-sm">
                        <CardHeader>
                            {/* <CardTitle>Login</CardTitle> */}
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        placeholder="name@example.com"
                                        {...register('email')}
                                        className="h-11"
                                    />
                                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password">Password</Label>
                                        <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        {...register('password')}
                                        className="h-11"
                                    />
                                    {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
                                </div>
                                <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Sign In'}
                                    {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                                </Button>
                            </form>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-4 text-center">
                            <div className="text-sm text-muted-foreground">
                                Don't have an account? Contact your administrator.
                            </div>
                            {/* Demo Credentials Hint */}
                            <div className="text-xs text-muted-foreground bg-secondary/50 p-3 rounded-lg w-full text-left">
                                <p className="font-semibold mb-1">Demo Credentials:</p>
                                <p>Student: student@test.com / 123456</p>
                                <p>Teacher: teacher@test.com / 123456</p>
                                <p>Admin: admin@test.com / 123456</p>
                            </div>
                        </CardFooter>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
