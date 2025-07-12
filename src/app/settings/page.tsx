"use client";

import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
    const { toast } = useToast();

    const handleSaveChanges = () => {
        toast({
            title: "Settings Saved",
            description: "Your new settings have been applied.",
        });
    };

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header />
            <main className="flex-1 p-4 sm:p-6 md:p-8">
                <div className="max-w-2xl mx-auto space-y-8">
                    <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
                        Settings
                    </h1>
                    <Card>
                        <CardHeader>
                            <CardTitle>Account</CardTitle>
                            <CardDescription>
                                Manage your account settings and preferences.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" defaultValue="Current User Name" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" defaultValue="user@example.com" disabled />
                            </div>
                            <Button>Update Profile</Button>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>Notifications</CardTitle>
                            <CardDescription>
                                Choose what you want to be notified about.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="booking-confirmations" className="flex flex-col space-y-1">
                                    <span>Booking Confirmations</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive an email when your hall booking is confirmed.
                                    </span>
                                </Label>
                                <Switch id="booking-confirmations" defaultChecked />
                            </div>
                             <div className="flex items-center justify-between">
                                <Label htmlFor="booking-reminders" className="flex flex-col space-y-1">
                                    <span>Booking Reminders</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Get a reminder 24 hours before your booking.
                                    </span>
                                </Label>
                                <Switch id="booking-reminders" />
                            </div>
                        </CardContent>
                    </Card>

                    <Button onClick={handleSaveChanges} className="w-full">Save Changes</Button>
                </div>
            </main>
        </div>
    );
}
