import React from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AppLayout from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BreadcrumbItem } from '@/types';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

interface StatusHistory {
    id: number;
    old_status: string;
    new_status: string;
    notes?: string;
    created_at: string;
    changed_by: User;
}

interface Comment {
    id: number;
    comment: string;
    is_internal: boolean;
    created_at: string;
    user: User;
}

interface Complaint {
    id: number;
    permit_type: string;
    permit_number: string;
    problem_description: string;
    reporter_name: string;
    contact_phone: string;
    contact_email: string;
    status: string;
    document_attachments?: string[];
    created_at: string;
    user: User;
    assigned_user?: User;
    status_histories: StatusHistory[];
    comments: Comment[];
}

interface Props {
    complaint: Complaint;
    staffUsers: User[];
    canManage: boolean;
    canDelete: boolean;
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Complaints', href: '/complaints' },
    { title: 'Details', href: '' },
];

export default function ShowComplaint({ complaint, staffUsers, canManage, canDelete }: Props) {
    const { data: statusData, setData: setStatusData, post: postStatus, processing: processingStatus } = useForm({
        status: complaint.status,
        notes: '',
    });

    const { data: assignData, setData: setAssignData, post: postAssign, processing: processingAssign } = useForm({
        assigned_to: complaint.assigned_user?.id.toString() || '',
    });

    const { data: commentData, setData: setCommentData, post: postComment, processing: processingComment, reset } = useForm({
        comment: '',
        is_internal: false,
    });

    const getStatusBadge = (status: string) => {
        const statusConfig = {
            submitted: { variant: 'default' as const, label: '📝 Submitted' },
            in_process: { variant: 'secondary' as const, label: '⚙️ In Process' },
            completed: { variant: 'outline' as const, label: '✅ Completed' },
            rejected: { variant: 'destructive' as const, label: '❌ Rejected' },
        };

        const config = statusConfig[status as keyof typeof statusConfig] || 
                      { variant: 'default' as const, label: status };

        return <Badge variant={config.variant}>{config.label}</Badge>;
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleStatusUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        postStatus(`/complaints/${complaint.id}/status`, {
            onSuccess: () => {
                setStatusData('notes', '');
            },
        });
    };

    const handleAssignment = (e: React.FormEvent) => {
        e.preventDefault();
        postAssign(`/complaints/${complaint.id}/assign`);
    };

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        postComment(`/complaints/${complaint.id}/comments`, {
            onSuccess: () => {
                reset('comment');
            },
        });
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this complaint? This action cannot be undone.')) {
            router.delete(`/complaints/${complaint.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Complaint ${complaint.permit_number}`} />
            
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Complaint Details
                        </h1>
                        <p className="text-gray-600 mt-2">
                            {complaint.permit_type} - {complaint.permit_number}
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        {getStatusBadge(complaint.status)}
                        {canDelete && (
                            <Button
                                variant="destructive"
                                onClick={handleDelete}
                            >
                                🗑️ Delete
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Complaint Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Complaint Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-sm font-medium text-gray-600">Reporter Name</Label>
                                        <p className="text-gray-900">{complaint.reporter_name}</p>
                                    </div>
                                    <div>
                                        <Label className="text-sm font-medium text-gray-600">Contact Phone</Label>
                                        <p className="text-gray-900">{complaint.contact_phone}</p>
                                    </div>
                                    <div>
                                        <Label className="text-sm font-medium text-gray-600">Contact Email</Label>
                                        <p className="text-gray-900">{complaint.contact_email}</p>
                                    </div>
                                    <div>
                                        <Label className="text-sm font-medium text-gray-600">Submitted</Label>
                                        <p className="text-gray-900">{formatDate(complaint.created_at)}</p>
                                    </div>
                                </div>

                                <div>
                                    <Label className="text-sm font-medium text-gray-600">Problem Description</Label>
                                    <p className="text-gray-900 mt-2 whitespace-pre-wrap">{complaint.problem_description}</p>
                                </div>

                                {complaint.document_attachments && complaint.document_attachments.length > 0 && (
                                    <div>
                                        <Label className="text-sm font-medium text-gray-600">Document Attachments</Label>
                                        <ul className="mt-2 space-y-1">
                                            {complaint.document_attachments.map((doc, index) => (
                                                <li key={index} className="text-gray-900">📄 {doc}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Status History */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Status History</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {complaint.status_histories.map((history) => (
                                        <div key={history.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                                            <div className="flex-1">
                                                <div className="flex items-center space-x-2">
                                                    {getStatusBadge(history.old_status)}
                                                    <span className="text-gray-400">→</span>
                                                    {getStatusBadge(history.new_status)}
                                                </div>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    By {history.changed_by.name} • {formatDate(history.created_at)}
                                                </p>
                                                {history.notes && (
                                                    <p className="text-sm text-gray-800 mt-2">{history.notes}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Comments */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Comments</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {complaint.comments.length === 0 ? (
                                        <p className="text-gray-500 text-center py-4">No comments yet</p>
                                    ) : (
                                        complaint.comments.map((comment) => (
                                            <div key={comment.id} className={`p-3 rounded-lg ${
                                                comment.is_internal ? 'bg-yellow-50 border border-yellow-200' : 'bg-blue-50 border border-blue-200'
                                            }`}>
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center space-x-2">
                                                            <span className="font-medium text-gray-900">{comment.user.name}</span>
                                                            {comment.is_internal && (
                                                                <Badge variant="secondary" className="text-xs">
                                                                    🔒 Internal
                                                                </Badge>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-gray-600">{formatDate(comment.created_at)}</p>
                                                        <p className="text-gray-900 mt-2 whitespace-pre-wrap">{comment.comment}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* Add Comment Form */}
                                <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
                                    <div>
                                        <Label htmlFor="comment">Add Comment</Label>
                                        <Textarea
                                            id="comment"
                                            value={commentData.comment}
                                            onChange={(e) => setCommentData('comment', e.target.value)}
                                            placeholder="Write your comment..."
                                            rows={3}
                                            required
                                        />
                                    </div>
                                    {canManage && (
                                        <div className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                id="is_internal"
                                                checked={commentData.is_internal}
                                                onChange={(e) => setCommentData('is_internal', e.target.checked as never)}
                                                className="rounded"
                                            />
                                            <Label htmlFor="is_internal" className="text-sm">
                                                Internal note (visible to staff only)
                                            </Label>
                                        </div>
                                    )}
                                    <Button
                                        type="submit"
                                        disabled={processingComment}
                                        className="bg-blue-600 hover:bg-blue-700"
                                    >
                                        {processingComment ? 'Adding...' : '💬 Add Comment'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar - Management Actions */}
                    {canManage && (
                        <div className="space-y-6">
                            {/* Update Status */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Update Status</CardTitle>
                                    <CardDescription>Change the complaint status</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleStatusUpdate} className="space-y-4">
                                        <div>
                                            <Label htmlFor="status">New Status</Label>
                                            <Select
                                                value={statusData.status}
                                                onValueChange={(value) => setStatusData('status', value)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="submitted">📝 Submitted</SelectItem>
                                                    <SelectItem value="in_process">⚙️ In Process</SelectItem>
                                                    <SelectItem value="completed">✅ Completed</SelectItem>
                                                    <SelectItem value="rejected">❌ Rejected</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label htmlFor="status_notes">Notes (optional)</Label>
                                            <Textarea
                                                id="status_notes"
                                                value={statusData.notes}
                                                onChange={(e) => setStatusData('notes', e.target.value)}
                                                placeholder="Add notes about this status change..."
                                                rows={3}
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={processingStatus}
                                            className="w-full"
                                        >
                                            {processingStatus ? 'Updating...' : '🔄 Update Status'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>

                            {/* Assign Staff */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Assign Staff</CardTitle>
                                    <CardDescription>Assign this complaint to a staff member</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleAssignment} className="space-y-4">
                                        <div>
                                            <Label htmlFor="assigned_to">Assign To</Label>
                                            <Select
                                                value={assignData.assigned_to}
                                                onValueChange={(value) => setAssignData('assigned_to', value)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select staff member" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {staffUsers.map((user) => (
                                                        <SelectItem key={user.id} value={user.id.toString()}>
                                                            {user.name} ({user.role})
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={processingAssign}
                                            variant="outline"
                                            className="w-full"
                                        >
                                            {processingAssign ? 'Assigning...' : '👤 Assign Staff'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}