import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Progress } from "@heroui/progress";
import { Divider } from "@heroui/divider";
import { 
  GithubIcon,
  DiscordIcon,
  TwitterIcon
} from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { ProjectTabs } from "@/components/project-tabs";
import { DynamicButtons } from "@/components/dynamic-buttons";
import { ClientWrapper } from "@/components/client-wrapper";

export default function Home() {

  const skills = [
    {
      category: "Frontend Development",
      icon: "🌐",
      items: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "Vite.js", level: 85 },
        { name: "React Native", level: 80 },
        { name: "TypeScript", level: 90 }
      ]
    },
    {
      category: "Backend Development",
      icon: "⚙️",
      items: [
        { name: "Node.js", level: 95 },
        { name: "NestJS", level: 90 },
        { name: "REST API", level: 95 },
        { name: "GraphQL", level: 85 },
        { name: "Firebase", level: 80 }
      ]
    },
    {
      category: "Database & Game Dev",
      icon: "🎮",
      items: [
        { name: "MongoDB", level: 90 },
        { name: "Unity 3D", level: 85 },
        { name: "C# Programming", level: 80 },
        { name: "Game Design", level: 75 },
        { name: "Mobile Development", level: 80 }
      ]
    }
  ];

  const projects = [
    {
      id: "web1", 
      title: "Modern Web Application",
      type: "Website",
      description: "Full-stack web application built with Next.js and React, featuring modern UI/UX and real-time functionality.",
      tech: ["Next.js", "React", "TypeScript", "Firebase"],
      image: "🌐",
      status: "Live",
      link: "#"
    },
    {
      id: "api1",
      title: "REST API & GraphQL Service",
      type: "Backend",
      description: "High-performance backend service with both REST API and GraphQL endpoints, built with NestJS and Node.js.",
      tech: ["NestJS", "Node.js", "MongoDB", "GraphQL"],
      image: "⚙️",
      status: "Maintained",
      link: "#"
    },
    {
      id: "mobile1",
      title: "Cross-Platform Mobile App",
      type: "Mobile",
      description: "React Native mobile application with Firebase integration, providing seamless user experience across platforms.",
      tech: ["React Native", "Firebase", "TypeScript", "Node.js"],
      image: "📱",
      status: "Completed",
      link: "#"
    },
    {
      id: "game1",
      title: "Unity 3D Adventure Game",
      type: "Game",
      description: "Immersive 3D adventure game developed with Unity and C#, featuring dynamic gameplay and stunning visuals.",
      tech: ["Unity", "C#", "Blender", "Photoshop"],
      image: "🎮",
      status: "Completed",
      link: "#"
    }
  ];

  return (
    <ClientWrapper>
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900" />
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            animation: 'float 20s ease-in-out infinite'
          }} />
        </div>
        
        {/* Main Content */}
        <div className="relative container mx-auto px-6 text-center z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Text Content */}
            <div className="text-left lg:text-center">
              {/* Main Title */}
              <h1 className="text-6xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent leading-tight">
                Roberto
                <br />
                <span className="text-4xl lg:text-6xl">GameDev</span>
              </h1>
              
              {/* Subtitle */}
              <p className="text-xl lg:text-2xl text-white mb-8 font-medium leading-relaxed">
                🌐 Frontend Developer | ⚙️ Backend Engineer | 📱 Mobile Developer | 🎮 Game Developer
              </p>
              
              {/* Description */}
              <p className="text-lg text-gray-300 mb-10 max-w-2xl leading-relaxed">
                Specialized in modern web development with React, Next.js, and Vite.js. 
                Expert in backend services with Node.js, NestJS, REST APIs, and GraphQL. 
                Also experienced in mobile development with React Native and game development with Unity.
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                <DynamicButtons />
              </div>
            </div>
            
            {/* Right Side - Developer Illustration */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                {/* Main Image */}
                <img 
                  src="/background.png" 
                  alt="Roberto - Game Developer working on projects"
                  className="w-full max-w-md lg:max-w-lg h-auto drop-shadow-2xl rounded-2xl"
                />
                
              </div>
            </div>
          </div>
        </div>
        
      </section>

      <Divider className="bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            🛠️ Skills & Expertise
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skills.map((skill, index) => (
              <Card key={index} className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                <CardHeader className="flex flex-col items-center text-center pb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-4xl">{skill.icon}</span>
                    <Chip size="sm" color={index === 0 ? "primary" : index === 1 ? "secondary" : "success"} variant="flat">
                      {skill.items.length} skills
                    </Chip>
                  </div>
                  <h3 className="text-xl font-bold text-white">{skill.category}</h3>
                </CardHeader>
                <CardBody className="pt-0">
                  <div className="space-y-3">
                    {skill.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 font-medium text-sm">{item.name}</span>
                          <span className="text-xs text-gray-400">{item.level}%</span>
                        </div>
                        <Progress 
                          value={item.level} 
                          color={index === 0 ? "primary" : index === 1 ? "secondary" : "success"}
                          className="h-2"
                          size="sm"
                          aria-label={`${item.name} skill level: ${item.level}%`}
                        />
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Divider className="bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            🚀 Featured Projects
          </h2>
          
          <ProjectTabs projects={projects} />
        </div>
      </section>

      <Divider className="bg-gradient-to-r from-transparent via-pink-500 to-transparent" />

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            💬 Let's Connect
          </h2>
          
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
            <CardBody className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
                  <p className="text-gray-300 mb-6">
                    Ready to bring your gaming vision to life? Let's discuss your next project!
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <GithubIcon className="w-6 h-6 text-purple-400" />
                      <span className="text-gray-300">github.com/roberto-gamedev</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <DiscordIcon className="w-6 h-6 text-purple-400" />
                      <span className="text-gray-300">Roberto#1234</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <TwitterIcon className="w-6 h-6 text-purple-400" />
                      <span className="text-gray-300">@roberto_dev</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <ContactForm />
                </div>
              </div>
            </CardBody>
          </Card>
      </div>
    </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-700">
        <div className="container mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Roberto GameDev. Crafting digital adventures with passion and code. 🎮✨
          </p>
        </div>
      </footer>

    </div>
    </ClientWrapper>
  );
}
