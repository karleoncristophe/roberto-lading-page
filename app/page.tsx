import { Card, CardBody, CardHeader } from "@heroui/card";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { Chip } from "@heroui/chip";
import { Badge } from "@heroui/badge";
import { Progress } from "@heroui/progress";
import { Divider } from "@heroui/divider";
import { Avatar } from "@heroui/avatar";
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
      category: "Game Development",
      icon: "🎮",
      items: [
        { name: "Unity 3D", level: 95 },
        { name: "C# Programming", level: 90 },
        { name: "Game Design", level: 85 },
        { name: "2D/3D Art", level: 80 },
        { name: "Audio Design", level: 75 }
      ]
    },
    {
      category: "Web Development",
      icon: "🌐",
      items: [
        { name: "React/Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "MongoDB", level: 75 }
      ]
    },
    {
      category: "Backend Development",
      icon: "⚙️",
      items: [
        { name: "REST APIs", level: 90 },
        { name: "GraphQL", level: 85 },
        { name: "Microservices", level: 80 },
        { name: "Docker", level: 85 },
        { name: "AWS/Cloud", level: 75 }
      ]
    }
  ];

  const projects = [
    {
      id: "game1",
      title: "Epic Adventure Quest",
      type: "Game",
      description: "A 3D RPG adventure game built with Unity featuring stunning graphics and immersive gameplay.",
      tech: ["Unity", "C#", "Blender", "Photoshop"],
      image: "🎯",
      status: "Completed",
      link: "#"
    },
    {
      id: "web1", 
      title: "Gaming Community Platform",
      type: "Website",
      description: "Full-stack gaming community platform with real-time chat, tournaments, and user profiles.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io"],
      image: "🏆",
      status: "Live",
      link: "#"
    },
    {
      id: "api1",
      title: "Game Stats API",
      type: "Backend",
      description: "High-performance REST API for gaming statistics and leaderboards with real-time updates.",
      tech: ["Node.js", "Express", "MongoDB", "Redis"],
      image: "📊",
      status: "Maintained",
      link: "#"
    }
  ];

  return (
    <ClientWrapper>
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/background.png)',
          }}
        />
        
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Content */}
        <div className="relative container mx-auto px-6 text-center z-10">
          <div className="max-w-4xl mx-auto">
            {/* Avatar with enhanced styling */}
            <div className="mb-8">
              <Avatar
                isBordered
                color="secondary"
                size="lg"
                className="w-32 h-32 mx-auto shadow-2xl border-4 border-purple-400/50"
                src="https://i.pravatar.cc/150?u=game-dev"
              />
            </div>
            
            {/* Main Title */}
            <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent drop-shadow-2xl">
              Roberto GameDev
            </h1>
            
            {/* Subtitle */}
            <p className="text-2xl text-white mb-8 max-w-3xl mx-auto font-medium drop-shadow-lg">
              🎮 Game Developer | 🌐 Full-Stack Developer | ⚙️ Backend Engineer
            </p>
            
            {/* Skills Chips */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Chip 
                color="primary" 
                variant="flat" 
                size="lg"
                className="backdrop-blur-sm bg-purple-500/20 text-white border border-purple-400/30"
              >
                Unity Expert
              </Chip>
              <Chip 
                color="secondary" 
                variant="flat" 
                size="lg"
                className="backdrop-blur-sm bg-blue-500/20 text-white border border-blue-400/30"
              >
                React Master
              </Chip>
              <Chip 
                color="success" 
                variant="flat" 
                size="lg"
                className="backdrop-blur-sm bg-green-500/20 text-white border border-green-400/30"
              >
                API Builder
              </Chip>
              <Chip 
                color="warning" 
                variant="flat" 
                size="lg"
                className="backdrop-blur-sm bg-yellow-500/20 text-white border border-yellow-400/30"
              >
                Game Designer
              </Chip>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-6">
              <DynamicButtons />
            </div>
          </div>
        </div>
        
        {/* Floating Elements for extra gaming feel */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse" aria-hidden="true">🎮</div>
        <div className="absolute top-40 right-16 text-5xl opacity-20 animate-bounce" aria-hidden="true">⚡</div>
        <div className="absolute bottom-32 left-20 text-4xl opacity-20 animate-pulse" aria-hidden="true">🚀</div>
        <div className="absolute bottom-20 right-10 text-5xl opacity-20 animate-bounce" aria-hidden="true">💻</div>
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
