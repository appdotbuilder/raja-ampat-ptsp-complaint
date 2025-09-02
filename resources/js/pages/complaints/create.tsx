import React from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
    {
        title: 'Create',
        href: '/complaints/create',
    },
];

interface PermitType {
    id: number;
    name: string;
    description: string;
}

interface Props {
    permitTypes: PermitType[];
    [key: string]: unknown;
}

interface ComplaintFormData {
    permit_type: string;
    permit_number: string;
    problem_description: string;
    reporter_name: string;
    contact_phone: string;
    contact_email: string;
    document_attachments: string[];
    [key: string]: string | string[];
}

export default function CreateComplaint({ permitTypes }: Props) {
    const { auth } = usePage<{ auth: { user: { name: string; email: string } } }>().props;
    
    const { data, setData, post, processing, errors } = useForm<ComplaintFormData>({
        permit_type: '',
        permit_number: '',
        problem_description: '',
        reporter_name: auth.user.name || '',
        contact_phone: '',
        contact_email: auth.user.email || '',
        document_attachments: [],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/complaints', {
            onSuccess: () => {
                // Redirect handled by controller
            },
        });
    };

    const addDocumentField = () => {
        setData('document_attachments', [...data.document_attachments, '']);
    };

    const updateDocumentField = (index: number, value: string) => {
        const newAttachments = [...data.document_attachments];
        newAttachments[index] = value;
        setData('document_attachments', newAttachments);
    };

    const removeDocumentField = (index: number) => {
        const newAttachments = data.document_attachments.filter((_, i) => i !== index);
        setData('document_attachments', newAttachments);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Submit New Complaint" />
            
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        📝 Submit New Complaint
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Submit a complaint regarding permit-related issues at PTSP Raja Ampat
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Complaint Information</CardTitle>
                        <CardDescription>
                            Please provide complete and accurate information about your permit complaint
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Permit Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="permit_type">Permit Type *</Label>
                                    <Select
                                        value={data.permit_type}
                                        onValueChange={(value) => setData('permit_type', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select permit type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {permitTypes.map((type) => (
                                                <SelectItem key={type.id} value={type.name}>
                                                    {type.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.permit_type && (
                                        <p className="text-sm text-red-600">{errors.permit_type}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="permit_number">Permit Number *</Label>
                                    <Input
                                        id="permit_number"
                                        value={data.permit_number}
                                        onChange={(e) => setData('permit_number', e.target.value)}
                                        placeholder="Enter permit number"
                                        required
                                    />
                                    {errors.permit_number && (
                                        <p className="text-sm text-red-600">{errors.permit_number}</p>
                                    )}
                                </div>
                            </div>

                            {/* Problem Description */}
                            <div className="space-y-2">
                                <Label htmlFor="problem_description">Problem Description *</Label>
                                <Textarea
                                    id="problem_description"
                                    value={data.problem_description}
                                    onChange={(e) => setData('problem_description', e.target.value)}
                                    placeholder="Describe your problem in detail..."
                                    rows={4}
                                    required
                                />
                                {errors.problem_description && (
                                    <p className="text-sm text-red-600">{errors.problem_description}</p>
                                )}
                            </div>

                            {/* Reporter Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="reporter_name">Reporter Name *</Label>
                                    <Input
                                        id="reporter_name"
                                        value={data.reporter_name}
                                        onChange={(e) => setData('reporter_name', e.target.value)}
                                        placeholder="Your full name"
                                        required
                                    />
                                    {errors.reporter_name && (
                                        <p className="text-sm text-red-600">{errors.reporter_name}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="contact_phone">Contact Phone *</Label>
                                    <Input
                                        id="contact_phone"
                                        value={data.contact_phone}
                                        onChange={(e) => setData('contact_phone', e.target.value)}
                                        placeholder="Your phone number"
                                        required
                                    />
                                    {errors.contact_phone && (
                                        <p className="text-sm text-red-600">{errors.contact_phone}</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="contact_email">Contact Email *</Label>
                                <Input
                                    id="contact_email"
                                    type="email"
                                    value={data.contact_email}
                                    onChange={(e) => setData('contact_email', e.target.value)}
                                    placeholder="Your email address"
                                    required
                                />
                                {errors.contact_email && (
                                    <p className="text-sm text-red-600">{errors.contact_email}</p>
                                )}
                            </div>

                            {/* Document Attachments */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label>Document Attachments (Optional)</Label>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={addDocumentField}
                                        className="text-sm"
                                    >
                                        + Add Document
                                    </Button>
                                </div>
                                
                                {data.document_attachments.map((attachment, index) => (
                                    <div key={index} className="flex gap-2">
                                        <Input
                                            value={attachment}
                                            onChange={(e) => updateDocumentField(index, e.target.value)}
                                            placeholder="Document name or URL"
                                            className="flex-1"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => removeDocumentField(index)}
                                            className="px-3"
                                        >
                                            ×
                                        </Button>
                                    </div>
                                ))}
                                
                                {data.document_attachments.length === 0 && (
                                    <p className="text-sm text-gray-500">
                                        Click "Add Document" to attach supporting documents
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-end space-x-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.visit('/complaints')}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    {processing ? 'Submitting...' : '📝 Submit Complaint'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}