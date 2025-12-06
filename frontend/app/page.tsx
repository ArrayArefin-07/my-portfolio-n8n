import {client, urlFor} from '@/lib/sanity'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import {TextHoverEffect} from '@/components/ui/text-hover-effect'
import {Carousel3D} from '@/components/ui/Carousel3D'

// ডাটা ফেচিং (টাইপ সহ)
interface Project {
  title: string
  slug: string
  mainImage: any
  impact?: {
    timeSaved: string
  }
}

async function getProjects() {
  const query = `*[_type == "project"] {
    title,
    "slug": slug.current,
    mainImage,
    impact {
      timeSaved
    }
  }`
  return await client.fetch(query)
}

export default async function Home() {
  const projects: Project[] = await getProjects()

  return (
    <div className="min-h-screen bg-[#0f1115] text-white">
      <Navbar />

      {/* Hero Section */}
      {/* <section className="text-center py-20 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
           Automate Boring. <br />
          <span className="text-gray-500">Scale Freedom.</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          I build intelligent n8n workflows that save businesses
          <span className="text-white font-semibold"> 20+ hours/week</span>. Stop doing manual data
          entry.
        </p>
      </section> */}
      {/* Hero Section */}
      <section className="text-center py-20 px-4 h-[60vh] flex flex-col items-center justify-center">
        <div className="h-[200px] w-full flex items-center justify-center">
          <TextHoverEffect text="Ai AUTOMATION" />
        </div>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-[-40px] z-10">
          I build intelligent n8n workflows that save businesses
          <span className="text-white font-semibold"> 20+ hours/week</span>.
        </p>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-10 pb-20">
        <h2 className="text-2xl font-semibold mb-8 border-b border-gray-800 pb-4">
          Recent Automations
        </h2>

        {/* Featured Carousel */}
        <section className="py-20 bg-[#0f1115]">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Featured Workflows</h2>
          <Carousel3D />
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            // এইখানে Link দিয়ে র‍্যাপ করা হয়েছে এবং key এখানেই বসানো হয়েছে
            <Link
              href={`/project/${project.slug}`}
              key={project.slug}
              className="block group" // block দেওয়া হয়েছে যাতে লেআউট ঠিক থাকে
            >
              <div className="bg-[#1a1d24] border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition duration-300 h-full">
                {/* Image Area */}
                <div className="relative h-48 w-full overflow-hidden">
                  {project.mainImage && (
                    <Image
                      src={urlFor(project.mainImage).width(600).url()}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  )}
                  {/* Badge Overlay */}
                  {project.impact?.timeSaved && (
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-green-400 border border-green-500/30">
                      ⏱ {project.impact.timeSaved} Saved
                    </div>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-red-400 transition">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 mt-4">
                    <span>View Case Study</span>
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
