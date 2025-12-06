import { client, urlFor } from "@/lib/sanity";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { Carousel3D } from "@/components/ui/Carousel3D";

// টাইপ আপডেট
interface Project {
  title: string;
  slug: string;
  mainImage: any;
  impact?: {
    timeSaved: string;
  };
  isFeatured?: boolean;
}

// ডাটা ফেচিং
async function getProjects() {
  const query = `*[_type == "project"] | order(_createdAt desc) {
    title,
    "slug": slug.current,
    mainImage,
    impact {
      timeSaved
    },
    isFeatured
  }`;
  return await client.fetch(query);
}

export default async function Home() {
  const projects: Project[] = await getProjects();
  // শুধু Featured প্রজেক্ট ফিল্টার
  const featuredProjects = projects.filter((p) => p.isFeatured === true);

  return (
    <div className="min-h-screen bg-[#0f1115] text-white selection:bg-red-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 px-4 h-[60vh] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="h-[200px] w-full flex items-center justify-center select-none z-10">
           <TextHoverEffect text="AUTOMATION" />
        </div>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-[-40px] z-10">
          I build intelligent n8n workflows that save businesses 
          <span className="text-white font-semibold"> 20+ hours/week</span>.
        </p>
      </section>

      {/* 3D Featured Carousel (Only shows if you have featured projects) */}
      {featuredProjects.length > 0 && (
        <section className="py-10 relative">
          <div className="text-center mb-[-40px] relative z-20">
            <h2 className="text-2xl font-bold text-white tracking-wide">Featured Workflows</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mt-2 opacity-70" />
          </div>
          <Carousel3D items={featuredProjects} />
        </section>
      )}

      {/* All Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 pt-10">
        <div className="flex items-center justify-between mb-8 border-b border-gray-800 pb-4">
           <h2 className="text-2xl font-semibold">Recent Automations</h2>
           <span className="text-sm text-gray-500">{projects.length} Projects Found</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link 
              href={`/project/${project.slug}`} 
              key={project.slug} 
              className="block group"
            >
              <div className="bg-[#1a1d24] border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition duration-300 h-full hover:-translate-y-2">
                {/* Image Area */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-900">
                  {project.mainImage && (
                    <Image
                      src={urlFor(project.mainImage).width(600).url()}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  )}
                  {/* Badge */}
                  {project.impact?.timeSaved && (
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-green-400 border border-green-500/30 shadow-lg">
                      ⏱ {project.impact.timeSaved} Saved
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-red-400 transition">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 mt-4 group/link">
                    <span className="group-hover/link:underline">View Case Study</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}