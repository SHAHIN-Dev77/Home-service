export default function RefundPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Refund Policy</h1>
            <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
                <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                    <p className="text-lg font-medium text-amber-900">
                        <strong>Policy Summary:</strong> All sales and service connection fees are final.
                    </p>
                </div>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">No Refund Policy</h2>
                    <p>
                        Due to the nature of our digital marketplace services (unlocking leads, contact information, etc.), <strong>Refunds are NOT available</strong> under any circumstances once a service has been purchased or a contact has been unlocked.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">Disputes</h2>
                    <p>
                        If you believe a service provider did not arrive or provided a fake profile, please report it to our support team immediately. While we cannot refund the platform fee, we will investigate and take strict action against the provider, including banning them from the platform as per our fraud policy.
                    </p>
                </section>

                <div className="border-t border-gray-200 my-12"></div>

                {/* Bangla Version */}
                <h1 className="text-3xl font-bold text-gray-900 mb-6">রিফান্ড পলিসি (Refund Policy)</h1>
                <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 mb-6">
                    <p className="text-lg font-medium text-amber-900">
                        <strong>সারসংক্ষেপ:</strong> সকল বিক্রয় এবং সার্ভিস কানেকশন ফি চূড়ান্ত। টাকা ফেরতযোগ্য নয়।
                    </p>
                </div>

                <section className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-3">টাকা ফেরত না দেওয়ার নীতি (No Refund Policy)</h2>
                    <p>
                        যেহেতু আমাদের সেবা ডিজিটাল মার্কেটপ্লেস ভিত্তিক (যেমন লিড আনলক করা বা যোগাযোগ তথ্য দেখা), তাই একবার কোনো সার্ভিস কেনা হলে বা কন্টাক্ট আনলক করা হলে, <strong>কোনো অবস্থাতেই টাকা ফেরত (Refund) দেওয়া হবে না</strong>।
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">অভিযোগ ও নিষ্পত্তি (Disputes)</h2>
                    <p>
                        যদি আপনি মনে করেন যে সার্ভিস প্রোভাইডার আসেননি বা ভুল প্রোফাইল দিয়েছেন, তবে অবিলম্বে আমাদের সাপোর্ট টিমে জানান। আমরা প্ল্যাটফর্ম ফি ফেরত দিতে না পারলেও, তদন্ত করে প্রোভাইডারের বিরুদ্ধে কঠোর ব্যবস্থা নেব এবং আমাদের প্রতারণা নীতি অনুযায়ী তাকে প্ল্যাটফর্ম থেকে ব্যান (Ban) করা হবে।
                    </p>
                </section>
            </div>
        </div>
    );
}
