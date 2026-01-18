import Link from 'next/link';
import { ArrowRight, Wrench, BookOpen, Zap, Droplet, Truck, MoreHorizontal } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-500 opacity-90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
              Expert Services at Your Doorstep in BD
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              GoMrFix.com connects you with verified professionals for repairs, tutoring, shifting, and more.
              Reliable, fast, and secure.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/auth/signup?role=customer" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg">
                Find a Service
              </Link>
              <Link href="/auth/signup?role=provider" className="bg-blue-800 text-white border border-blue-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition shadow-lg">
                Become a Provider
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
            <p className="mt-4 text-xl text-gray-600">Whatever you need done, we have the right person.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <CategoryCard icon={Wrench} label="AC" />
            <CategoryCard icon={BookOpen} label="Tutor" />
            <CategoryCard icon={Zap} label="Electrician" />
            <CategoryCard icon={Droplet} label="Plumber" />
            <CategoryCard icon={Truck} label="Home Shifting" />
            <CategoryCard icon={MoreHorizontal} label="Others" />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How GoMrFix.com Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <Step
              number="1"
              title="Post a Request"
              desc="Describe what you need done. It's free and easy."
            />
            <Step
              number="2"
              title="Get Matched"
              desc="Verified providers see your request and unlock it."
            />
            <Step
              number="3"
              title="Get it Done"
              desc="Connect with the provider and solve your problem."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center border border-gray-100 cursor-pointer group">
      <div className="p-4 bg-blue-50 text-blue-600 rounded-full mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
        <Icon size={28} />
      </div>
      <span className="font-semibold text-gray-800">{label}</span>
    </div>
  );
}

function Step({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="relative p-6">
      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
