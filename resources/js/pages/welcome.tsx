import React from 'react';
import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Welcome() {
    const features = [
        {
            icon: '📝',
            title: 'Submit Complaints',
            description: 'Easy submission of permit-related complaints with document attachments',
        },
        {
            icon: '👀',
            title: 'Track Progress',
            description: 'Real-time tracking of complaint status and history',
        },
        {
            icon: '💬',
            title: 'Communication',
            description: 'Direct communication with PTSP staff through comments',
        },
        {
            icon: '⚡',
            title: 'Fast Response',
            description: 'Quick processing and resolution by trained staff',
        },
        {
            icon: '📊',
            title: 'Management Dashboard',
            description: 'Comprehensive dashboard for staff and administrators',
        },
        {
            icon: '🔒',
            title: 'Secure & Reliable',
            description: 'Your data is protected with enterprise-grade security',
        },
    ];

    const handleGetStarted = () => {
        router.visit('/login');
    };

    const handleViewComplaints = () => {
        router.visit('/complaints');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
            {/* Header */}
            <header className="border-b bg-white/80 backdrop-blur-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">🏛️</span>
                            </div>
                            <h1 className="text-xl font-bold text-gray-900">PTSP Raja Ampat</h1>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Button 
                                variant="ghost" 
                                onClick={() => router.visit('/login')}
                                className="text-gray-600 hover:text-blue-600"
                            >
                                Login
                            </Button>
                            <Button 
                                onClick={() => router.visit('/register')}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                Register
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            📋 Sistem Pengaduan Izin
                            <span className="block text-blue-600 mt-2">PTSP Raja Ampat</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            Platform terpadu untuk mengajukan pengaduan terkait perizinan di PTSP Raja Ampat. 
                            Mudah, cepat, dan transparan dalam proses penyelesaian masalah perizinan Anda.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Button 
                                size="lg" 
                                onClick={handleGetStarted}
                                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4"
                            >
                                🚀 Mulai Sekarang
                            </Button>
                            <Button 
                                size="lg" 
                                variant="outline"
                                onClick={handleViewComplaints}
                                className="border-blue-200 text-blue-700 hover:bg-blue-50 text-lg px-8 py-4"
                            >
                                👁️ Lihat Pengaduan
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white/60">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <Card className="text-center border-0 shadow-lg">
                            <CardHeader>
                                <div className="text-4xl font-bold text-blue-600">500+</div>
                                <CardTitle className="text-gray-900">Pengaduan Diproses</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">Total pengaduan yang telah berhasil diproses</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center border-0 shadow-lg">
                            <CardHeader>
                                <div className="text-4xl font-bold text-green-600">95%</div>
                                <CardTitle className="text-gray-900">Tingkat Kepuasan</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">Kepuasan masyarakat terhadap pelayanan</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center border-0 shadow-lg">
                            <CardHeader>
                                <div className="text-4xl font-bold text-orange-600">24H</div>
                                <CardTitle className="text-gray-900">Respon Cepat</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">Rata-rata waktu respon pertama</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            ✨ Fitur Unggulan
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Sistem yang dirancang khusus untuk memberikan pelayanan terbaik dalam penanganan pengaduan perizinan
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {features.map((feature, index) => (
                            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <CardHeader className="text-center">
                                    <div className="text-4xl mb-4">{feature.icon}</div>
                                    <CardTitle className="text-gray-900">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 text-center">{feature.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* User Roles Section */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            👥 Untuk Semua Pengguna
                        </h2>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Sistem yang mengakomodasi berbagai peran pengguna dengan fitur yang sesuai
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                            <CardHeader className="text-center">
                                <div className="text-4xl mb-4">👤</div>
                                <CardTitle className="text-white">Masyarakat</CardTitle>
                                <CardDescription className="text-blue-100">
                                    Pengaju pengaduan
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Badge variant="secondary" className="w-full justify-center">
                                    Ajukan pengaduan
                                </Badge>
                                <Badge variant="secondary" className="w-full justify-center">
                                    Pantau status
                                </Badge>
                                <Badge variant="secondary" className="w-full justify-center">
                                    Komunikasi dengan petugas
                                </Badge>
                            </CardContent>
                        </Card>
                        
                        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                            <CardHeader className="text-center">
                                <div className="text-4xl mb-4">👨‍💼</div>
                                <CardTitle className="text-white">Petugas</CardTitle>
                                <CardDescription className="text-blue-100">
                                    Penanganan pengaduan
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Badge variant="secondary" className="w-full justify-center">
                                    Kelola pengaduan
                                </Badge>
                                <Badge variant="secondary" className="w-full justify-center">
                                    Update status
                                </Badge>
                                <Badge variant="secondary" className="w-full justify-center">
                                    Catatan internal
                                </Badge>
                            </CardContent>
                        </Card>
                        
                        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                            <CardHeader className="text-center">
                                <div className="text-4xl mb-4">👨‍💻</div>
                                <CardTitle className="text-white">Administrator</CardTitle>
                                <CardDescription className="text-blue-100">
                                    Manajemen sistem
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Badge variant="secondary" className="w-full justify-center">
                                    Kelola pengguna
                                </Badge>
                                <Badge variant="secondary" className="w-full justify-center">
                                    Pengaturan sistem
                                </Badge>
                                <Badge variant="secondary" className="w-full justify-center">
                                    Laporan lengkap
                                </Badge>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">
                            🎯 Siap Mengajukan Pengaduan?
                        </h2>
                        <p className="text-xl text-gray-600 mb-8">
                            Daftar sekarang dan rasakan kemudahan dalam mengajukan pengaduan perizinan di PTSP Raja Ampat
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button 
                                size="lg" 
                                onClick={() => router.visit('/register')}
                                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4"
                            >
                                📝 Daftar Gratis
                            </Button>
                            <Button 
                                size="lg" 
                                variant="outline"
                                onClick={() => router.visit('/login')}
                                className="border-gray-300 text-gray-700 hover:bg-gray-50 text-lg px-8 py-4"
                            >
                                🔑 Sudah Punya Akun?
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="flex items-center justify-center space-x-2 mb-4">
                            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">🏛️</span>
                            </div>
                            <h3 className="text-xl font-bold">PTSP Raja Ampat</h3>
                        </div>
                        <p className="text-gray-400 mb-4">
                            Sistem Pengaduan Izin - Pelayanan Terpadu Satu Pintu Raja Ampat
                        </p>
                        <p className="text-gray-500 text-sm">
                            © 2024 PTSP Raja Ampat. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}