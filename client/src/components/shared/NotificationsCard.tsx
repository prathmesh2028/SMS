import { useEffect, useState } from 'react';
import api from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell } from 'lucide-react';

export default function NotificationsCard() {
    const [notifications, setNotifications] = useState<any[]>([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await api.get('/api/notifications');
                setNotifications(res.data);
            } catch (error) {
                console.error("Error fetching notifications", error);
            }
        };
        fetchNotifications();
    }, []);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <CardTitle className="text-base">Notifications</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4 max-h-[300px] overflow-y-auto">
                    {notifications.length === 0 && (
                        <p className="text-sm text-muted-foreground">No new notifications.</p>
                    )}
                    {notifications.map((notif) => (
                        <div key={notif.id} className="border-b pb-2 last:border-0 last:pb-0">
                            <h4 className="font-semibold text-sm">{notif.title}</h4>
                            <p className="text-sm text-gray-500">{notif.message}</p>
                            <span className="text-xs text-muted-foreground">{new Date(notif.created_at).toLocaleDateString()}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
