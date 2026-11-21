import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowLeft, ChevronRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Odia Domestic Voice Process: Empowering Regional Customer Support",
  description:
    "Discover how Trackepay's Odia Domestic Voice Process operations are delivering seamless customer experiences and driving regional support excellence from Bhubaneswar.",
  path: "/voice-process-executive-odia-domestic", // Matches the slug in your blog array
  keywords: [
    "odia voice process",
    "domestic call center bhubaneswar",
    "odia customer support",
    "regional voice process india",
    "trackepay careers",
  ],
});

export default function BlogPostPage() {
  return (
    <>
      {/* Article */}
      <article className="py-20 lg:py-28 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
              <Link href="/" className="hover:text-orange-500 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/blog" className="hover:text-orange-500 transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-800 font-medium truncate">Odia Domestic Voice Process</span>
            </nav>

            {/* Back link */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-orange-500 transition-colors mb-8 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-6 tracking-tight">
              Empowering Regional Communication: A Look Into Our Odia Domestic Voice Process Operations
            </h1>

            {/* Meta */}
            <div className="flex items-center gap-6 text-sm text-slate-500 mb-8">
              <span className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                November 20, 2026
              </span>
            </div>

            {/* Featured Image - Uses the hiring poster image from your R2 bucket */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-12 shadow-lg bg-white p-4">
              <Image
                src="https://pub-29088a4621cd4b7ab23bef1697349075.r2.dev/web-assets/Odia%20Domestic%20Voice%20Process.webp" 
                alt="Trackepay Odia Domestic Voice Process Team"
                fill
                className="object-contain" // Using object-contain so the poster text is fully visible
                priority
              />
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12">
              <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed">
                <p>
                  In today's fast-paced digital landscape, effective communication is the cornerstone of 
                  exceptional customer service. At Trackepay, we understand that reaching customers in 
                  their native language creates a deeper connection and builds lasting trust. Our 
                  <strong> Odia Domestic Voice Process </strong> 
                  initiative is a testament to this commitment, designed to deliver seamless, culturally 
                  relevant support to millions of users across Odisha and beyond.
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">
                  What is the Odia Domestic Voice Process?
                </h2>
                <p>
                  The Odia Domestic Voice Process focuses on handling customer interactions, support queries, 
                  and operational communications entirely in the Odia language. Operating out of our 
                  state-of-the-art facility in DLF Cyber City, Bhubaneswar, this project bridges the gap 
                  between businesses and regional audiences. By utilizing local dialects and understanding 
                  culturally specific customer behaviors, our team ensures that every interaction is 
                  handled with empathy and precision.
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">
                  Key Highlights of Our Operations
                </h2>
                <p>
                  Our Voice Process Executives are trained to handle a diverse range of scenarios with confidence and professionalism. Our operations include:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong className="text-slate-800">Native Language Fluency:</strong> Every executive is 
                    highly fluent in Odia, ensuring clear and natural communication without language barriers.
                  </li>
                  <li>
                    <strong className="text-slate-800">Work From Home Flexibility:</strong> We leverage secure, 
                    remote infrastructure to allow our executives to provide top-tier support from anywhere, 
                    ensuring high availability and operational resilience.
                  </li>
                  <li>
                    <strong className="text-slate-800">Customer-Centric Approach:</strong> Our team is equipped 
                    with excellent interpersonal skills, turning challenging customer interactions into 
                    positive brand experiences.
                  </li>
                </ul>

                <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">
                  The Impact of Regional Voice Support
                </h2>
                <p>
                  While English and Hindi are widely spoken, providing support in regional languages like 
                  Odia significantly boosts customer satisfaction. Here is why domestic voice processes 
                  in regional languages are crucial:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong className="text-slate-800">Increased Trust:</strong> Customers feel more comfortable 
                    and understood when they can explain their issues in their mother tongue.
                  </li>
                  <li>
                    <strong className="text-slate-800">Faster Resolution:</strong> Eliminating language barriers 
                    leads to quicker understanding of the problem and faster resolution times.
                  </li>
                  <li>
                    <strong className="text-slate-800">Market Expansion:</strong> It allows businesses to confidently 
                    tap into regional markets that are traditionally underserved.
                  </li>
                </ul>

                <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">
                  Building Careers with Trackepay
                </h2>
                <p>
                  The success of this project relies entirely on our dedicated team. What started as a 
                  massive recruitment drive has now evolved into a thriving operational hub. We offer structured 
                  professional training, a supportive work environment, and full-time employment opportunities 
                  for talented individuals looking to build a career in customer support and operations.
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">
                  Conclusion
                </h2>
                <p className="mt-4">
                  The Odia Domestic Voice Process is more than just a call center operation; it is a bridge 
                  connecting businesses with the heart of Odisha. As Trackepay continues to innovate and 
                  expand our service offerings, we remain committed to empowering lives through exceptional 
                  communication and localized customer support.
                </p>
              </div>
            </div>

            {/* Back to blog */}
            <div className="mt-12 pt-8 border-t border-slate-200">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm hover:text-orange-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}