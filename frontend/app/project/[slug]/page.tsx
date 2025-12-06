import { client, urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import Navbar from "@/components/Navbar";

// ১. স্পেসিফিক স্লাগ দিয়ে ডাটা আনার ফাংশন
async function getProject(slug: string) {
  const query = `*[_type == "project" && slug.current == $slug][0] {
    title,
    mainImage,
    workflowImage,
    impact,
    description,
    "techStack": techStack[]->{
      title,
      "logo": logo.asset->url
    },
    projectLink,
    demoVideoUrl
  }`;
  
  const data = await client.fetch(query, { slug });
  return data;
}

// ২. টাইপ ডেফিনিশন আপডেট (Next.js 15/16 এর জন্য)
interface Props {
  params: Promise<{ slug: string }>;
}

// ৩. মেইন পেজ কম্পোনেন্ট
export default async function ProjectPage({ params }: Props) {
  // এখানে await করে স্লাগ বের করছি
  const { slug } = await params; 
  const project = await getProject(slug);

  if (!project) return (
    <div className="min-h-screen bg-[#0f1115] text-white">
      <Navbar />
      <div className="text-center py-20 text-xl">Project not found! 😢</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f1115] text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            {project.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column: Images & Description */}
          <div className="lg:col-span-2 space-y-10">
            {/* Main Cover Image */}
            <div className="rounded-2xl overflow-hidden border border-gray-800 relative bg-gray-900 min-h-[300px]">
              {project.mainImage && (
                <Image
                  src={urlFor(project.mainImage).width(1200).url()}
                  alt={project.title}
                  width={1200}
                  height={600}
                  className="w-full object-cover"
                />
              )}
            </div>

            {/* Description */}
            <div className="prose prose-invert max-w-none prose-lg text-gray-300">
              {project.description && <PortableText value={project.description} />}
            </div>

            {/* Workflow Screenshot */}
            {project.workflowImage && (
               <div className="space-y-4">
                 <h3 className="text-2xl font-bold text-white">Automation Workflow</h3>
                 <div className="rounded-xl overflow-hidden border border-gray-700 bg-gray-900">
                    <Image
                      src={urlFor(project.workflowImage).width(1200).url()}
                      alt="Workflow"
                      width={1200}
                      height={600}
                      className="w-full"
                    />
                 </div>
               </div>
            )}
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-8">
            
            {/* Impact Card */}
            <div className="bg-[#1a1d24] p-6 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-bold mb-4 text-white">Impact Metrics</h3>
              <div className="space-y-4">
                {project.impact?.timeSaved && (
                  <div>
                    <p className="text-gray-400 text-sm">Time Saved</p>
                    <p className="text-2xl font-bold text-green-400">{project.impact.timeSaved}</p>
                  </div>
                )}
                {project.impact?.efficiency && (
                  <div>
                    <p className="text-gray-400 text-sm">Efficiency Boost</p>
                    <p className="text-2xl font-bold text-blue-400">{project.impact.efficiency}%</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tech Stack */}
            {project.techStack && (
              <div className="bg-[#1a1d24] p-6 rounded-2xl border border-gray-800">
                 <h3 className="text-xl font-bold mb-4 text-white">Tools Used</h3>
                 <div className="flex flex-wrap gap-3">
                   {project.techStack.map((tool: any, idx: number) => (
                     <span key={idx} className="flex items-center gap-2 bg-[#252a33] px-3 py-2 rounded-lg text-sm border border-gray-700">
                       {tool.logo && <img src={tool.logo} alt={tool.title} className="w-5 h-5" />}
                       {tool.title}
                     </span>
                   ))}
                 </div>
              </div>
            )}

            {/* Live Link Button */}
            {project.projectLink && (
              <a 
                href={project.projectLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full text-center bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition"
              >
                View Live Project ↗
              </a>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}