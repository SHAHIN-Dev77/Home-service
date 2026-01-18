import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Image src="/Main Logo.png" alt="GoMrFix.com" width={180} height={50} className="h-12 w-auto object-contain" />
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Connecting you with trusted professionals across Bangladesh. Simple, fast, and secure.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-blue-600 transition"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-blue-400 transition"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-pink-600 transition"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-blue-700 transition"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><Link href="/about" className="hover:text-blue-600 transition">About Us</Link></li>
                            <li><Link href="/requests/create" className="hover:text-blue-600 transition">Post a Request</Link></li>
                            <li><Link href="/auth/signup?role=PROVIDER" className="hover:text-blue-600 transition">Become a Partner</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Legal & Support</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><Link href="/terms" className="hover:text-blue-600 transition">Terms & Conditions</Link></li>
                            <li><Link href="/refund" className="hover:text-blue-600 transition">Refund Policy</Link></li>
                            <li><Link href="/privacy-policy" className="hover:text-blue-600 transition">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                                <span>Dhaka, Bangladesh</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-gray-400 shrink-0" />
                                <span>+880 1700-000000</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-gray-400 shrink-0" />
                                <span>support@gomrfix.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} GoMrFix.com. All rights reserved.
                    </p>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                        Made with <span className="text-red-500">♥</span> in Bangladesh
                    </p>
                </div>
            </div>
        </footer>
    );
}
