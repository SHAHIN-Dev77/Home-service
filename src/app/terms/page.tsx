export default function TermsPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms and Conditions</h1>
            <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
                <p>
                    By using GoMrFix.com, you agree to the following terms and conditions. Please read them carefully.
                </p>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">1. Service Usage</h2>
                    <p>
                        GoMrFix.com acts as a bridge between customers and service providers. We do not directly provide home services but facilitate the connection.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">2. User Conduct</h2>
                    <p>
                        Users must provide accurate information. Any misuse of the platform or harassment of other users will result in immediate account termination.
                    </p>
                </section>

                <section className="bg-red-50 p-6 rounded-xl border border-red-100">
                    <h2 className="text-xl font-bold text-red-700 mb-3 flex items-center">
                        ⚠️ Fraud & Safety Policy
                    </h2>
                    <p className="text-red-800 font-medium">
                        We have a zero-tolerance policy towards fraud.
                    </p>
                    <ul className="list-disc ml-5 mt-2 text-red-700">
                        <li>Any service provider found engaging in fraudulent activities, theft, or dishonest behavior will be <strong>immediately banned</strong>.</li>
                        <li>We reserve the right to report such activities to local law enforcement authorities in Bangladesh.</li>
                        <li>Providers must verify their identity before accepting sensitive jobs.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">3. Payment & Safety</h2>
                    <p>
                        Customers are advised to verify the work before making full payment. GoMrFix.com is not liable for private transitions made outside the platform's standard booking procedures (if any).
                    </p>
                </section>

                <div className="border-t border-gray-200 my-12"></div>

                {/* Bangla Version */}
                <h1 className="text-3xl font-bold text-gray-900 mb-6">শর্তাবলী (Terms & Conditions)</h1>
                <p>
                    GoMrFix.com ব্যবহারের মাধ্যমে আপনি নিম্নলিখিত শর্তাবলীর সাথে সম্মত হচ্ছেন। দয়া করে মনোযোগ সহকারে পড়ুন।
                </p>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">১. সার্ভিস ব্যবহার (Service Usage)</h2>
                    <p>
                        GoMrFix.com গ্রাহক এবং সার্ভিস প্রোভাইডারদের মধ্যে একটি সেতু হিসেবে কাজ করে। আমরা সরাসরি কোনো হোম সার্ভিস প্রদান করি না, বরং যোগাযোগের মাধ্যম হিসেবে কাজ করি।
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">২. ব্যবহারকারীর আচরণ (User Conduct)</h2>
                    <p>
                        ব্যবহারকারীদের অবশ্যই সঠিক তথ্য প্রদান করতে হবে। প্ল্যাটফর্মের অপব্যবহার বা অন্য কোনো ব্যবহারকারীকে হয়রানি করা হলে অ্যাকাউন্ট তাৎক্ষণিকভাবে বাতিল করা হবে।
                    </p>
                </section>

                <section className="bg-red-50 p-6 rounded-xl border border-red-100">
                    <h2 className="text-xl font-bold text-red-700 mb-3 flex items-center">
                        ⚠️ প্রতারণা এবং নিরাপত্তা নীতি (Fraud Policy)
                    </h2>
                    <p className="text-red-800 font-medium">
                        প্রতারণার ক্ষেত্রে আমাদের নীতি অত্যন্ত কঠোর (Zero-tolerance)।
                    </p>
                    <ul className="list-disc ml-5 mt-2 text-red-700">
                        <li>কোনো সার্ভিস প্রোভাইডার যদি প্রতারণা, চুরি বা কোনো অসৎ কাজে লিপ্ত হয়, তবে তাকে <strong>তাৎক্ষণিকভাবে ব্যান (Ban)</strong> করা হবে।</li>
                        <li>আমরা এই ধরনের কার্যকলাপের বিরুদ্ধে বাংলাদেশের স্থানীয় আইন প্রয়োগকারী সংস্থার কাছে রিপোর্ট করার অধিকার রাখি।</li>
                        <li>সংবেদনশীল কোনো কাজের আগে প্রোভাইডারদের অবশ্যই তাদের পরিচয় যাচাই করা উচিত।</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">৩. পেমেন্ট এবং নিরাপত্তা (Payment & Safety)</h2>
                    <p>
                        সম্পূর্ণ পেমেন্ট করার আগে গ্রাহকদের কাজ যাচাই করার পরামর্শ দেওয়া হচ্ছে। প্ল্যাটফর্মের বুকিং প্রক্রিয়ার বাইরে ব্যক্তিগতভাবে কোনো লেনদেন হলে তার দায়ভার GoMrFix.com বহন করবে না।
                    </p>
                </section>
            </div>
        </div>
    );
}
