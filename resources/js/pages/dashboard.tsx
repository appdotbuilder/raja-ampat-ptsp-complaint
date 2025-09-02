import React, { useEffect } from 'react';
import { router } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard() {
    
    // Redirect to complaints page since it's the main functionality
    useEffect(() => {
        router.visit('/complaints');
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        🏛️ PTSP Raja Ampat
                    </h1>
                    <p className="text-gray-600">
                        Redirecting to complaints system...
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="text-center">
                            <div className="text-2xl mb-2">📝</div>
                            <CardTitle>Submit Complaint</CardTitle>
                            <CardDescription>
                                File a new permit complaint
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                            <Button 
                                onClick={() => router.visit('/complaints/create')}
                                className="w-full"
                            >
                                Create New
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="text-center">
                            <div className="text-2xl mb-2">👁️</div>
                            <CardTitle>View Complaints</CardTitle>
                            <CardDescription>
                                Track your complaints
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                            <Button 
                                onClick={() => router.visit('/complaints')}
                                variant="outline"
                                className="w-full"
                            >
                                View All
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="text-center">
                            <div className="text-2xl mb-2">👤</div>
                            <CardTitle>Profile</CardTitle>
                            <CardDescription>
                                Manage your account
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                            <Button 
                                onClick={() => router.visit('/profile')}
                                variant="secondary"
                                className="w-full"
                            >
                                Settings
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}