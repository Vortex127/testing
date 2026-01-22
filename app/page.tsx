import Link from "next/link";
import Container from "./components/shared/Container";
import Button from "./components/shared/Button";
import Card from "./components/shared/Card";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden grain-texture bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF2FF]">
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#0F766E] opacity-10 animate-blob" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#2563EB] opacity-10 animate-blob" style={{ animationDelay: "2s" }} />

        <Container>
          <div className="text-center space-y-8 relative z-10 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-soft">
              <div className="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center text-white font-bold">
                W
              </div>
              <span className="text-sm font-medium text-gray-700">WorkableHub</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 text-balance leading-tight">
              Your Business,
              <br />
              <span className="bg-gradient-to-r from-[#0F766E] to-[#2563EB] bg-clip-text text-transparent">
                Online & Thriving
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto text-balance">
              Professional e-commerce platform designed for local businesses.
              Launch your online shop in minutes, manage everything with ease.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop/ahmed-garments">
                <Button themeColor="#0F766E" size="lg">
                  View Demo Shop
                </Button>
              </Link>
              <Button variant="outline" size="lg" themeColor="#0F766E">
                Get Started
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-32 bg-white">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Why WorkableHub?
          </h2>
          <p className="text-lg text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Everything you need to run a successful online shop, built with care for local businesses
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card hover className="text-center">
              <div className="w-16 h-16 rounded-xl bg-[#0F766E] flex items-center justify-center text-white mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
              <p className="text-gray-600">
                Launch your shop in minutes with our intuitive setup process. No technical knowledge required.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 rounded-xl bg-[#2563EB] flex items-center justify-center text-white mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile First</h3>
              <p className="text-gray-600">
                Beautiful, responsive designs that work perfectly on all devices. Your customers shop anywhere.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 rounded-xl bg-[#10B981] flex items-center justify-center text-white mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Trusted & Secure</h3>
              <p className="text-gray-600">
                Built with the latest security standards. Your data and your customers are always protected.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-br from-[#0F766E] to-[#065F46] text-white">
        <Container>
          <div className="text-center space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
              Ready to grow your business online?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Join hundreds of local businesses already thriving with WorkableHub
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop/ahmed-garments">
                <Button themeColor="#ffffff" size="lg">
                  <span className="text-[#0F766E]">See Demo Shop</span>
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <footer className="bg-[#1E293B] text-[#E2E8F0] py-12">
        <Container>
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center text-white font-bold text-sm">
                W
              </div>
              <span className="text-lg font-bold">WorkableHub</span>
            </div>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} WorkableHub. All rights reserved.
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
