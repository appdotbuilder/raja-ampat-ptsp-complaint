import React from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Complaints',
        href: '/complaints',
    },
];

interface Complaint {
    id: number;
    permit_type: string;
    permit_number: string;
    problem_description: string;
    reporter_name: string;
    contact_phone: string;
    contact_email: string;
    status: string;
    created_at: string;
    user: {
        name: string;
        email: string;
    };
    assigned_user?: {
        name: string;
    };
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationMeta {
    total: number;
    current_page: number;
    last_page: number;
}

interface Props {
    complaints: {
        data: Complaint[];
        links: PaginationLink[];
        meta: PaginationMeta;
    };
    canManageAll: boolean;
    [key: string]: unknown;
}

export default function ComplaintsIndex({ complaints, canManageAll }: Props) {
    const getStatusBadge = (status: string) => {
        const statusConfig = {
            submitted: { variant: 'default' as const, label: '📝 Submitted' },
            in_process: { variant: 'secondary' as const, label: '⚙️ In Process' },
            completed: { variant: 'outline' as const, label: '✅ Completed' },
            rejected: { variant: 'destructive' as const, label: '❌ Rejected' },
        };

        const config = statusConfig[status as keyof typeof statusConfig] || 
                      { variant: 'default' as const, label: status };

        return (
            <Badge variant={config.variant}>
                {config.label}
            </Badge>
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Complaints" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            📋 Complaint Management
                        </h1>
                        <p className="text-gray-600 mt-2">
                            {canManageAll 
                                ? 'Manage all permit complaints submitted to PTSP Raja Ampat'
                                : 'Track your permit complaints and their status'
                            }
                        </p>
                    </div>
                    <Button 
                        onClick={() => router.visit('/complaints/create')}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        📝 Submit New Complaint
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">
                                Total Complaints
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">
                                {complaints.meta?.total || complaints.data.length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">
                                Submitted
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-600">
                                {complaints.data.filter(c => c.status === 'submitted').length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">
                                In Process
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">
                                {complaints.data.filter(c => c.status === 'in_process').length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">
                                Completed
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                {complaints.data.filter(c => c.status === 'completed').length}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Complaints List */}
                <div className="space-y-4">
                    {complaints.data.length === 0 ? (
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center py-12">
                                <div className="text-4xl mb-4">📝</div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    No Complaints Found
                                </h3>
                                <p className="text-gray-600 text-center mb-4">
                                    {canManageAll 
                                        ? 'No complaints have been submitted yet.'
                                        : "You haven't submitted any complaints yet."
                                    }
                                </p>
                                <Button 
                                    onClick={() => router.visit('/complaints/create')}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    📝 Submit Your First Complaint
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        complaints.data.map((complaint) => (
                            <Card key={complaint.id} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <CardTitle className="text-lg">
                                                {complaint.permit_type}
                                            </CardTitle>
                                            <CardDescription>
                                                Permit #{complaint.permit_number}
                                            </CardDescription>
                                        </div>
                                        {getStatusBadge(complaint.status)}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Reporter</p>
                                            <p className="font-medium">{complaint.reporter_name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Submitted</p>
                                            <p className="font-medium">{formatDate(complaint.created_at)}</p>
                                        </div>
                                        {canManageAll && (
                                            <>
                                                <div>
                                                    <p className="text-sm text-gray-600 mb-1">Submitted by</p>
                                                    <p className="font-medium">{complaint.user.name}</p>
                                                </div>
                                                {complaint.assigned_user && (
                                                    <div>
                                                        <p className="text-sm text-gray-600 mb-1">Assigned to</p>
                                                        <p className="font-medium">{complaint.assigned_user.name}</p>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                    <div className="mt-4">
                                        <p className="text-sm text-gray-600 mb-1">Problem Description</p>
                                        <p className="text-sm text-gray-800 line-clamp-2">
                                            {complaint.problem_description}
                                        </p>
                                    </div>
                                    <div className="flex justify-end mt-4">
                                        <Button 
                                            variant="outline" 
                                            onClick={() => router.visit(`/complaints/${complaint.id}`)}
                                        >
                                            👁️ View Details
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>

                {/* Pagination would go here if needed */}
                {complaints.links && complaints.links.length > 3 && (
                    <div className="flex justify-center space-x-2">
                        {complaints.links.map((link, index: number) => (
                            <Button
                                key={index}
                                variant={link.active ? "default" : "outline"}
                                disabled={!link.url}
                                onClick={() => link.url && router.visit(link.url)}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className="px-3 py-2"
                            />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}