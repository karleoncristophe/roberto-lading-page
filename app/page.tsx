import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { Chip } from "@heroui/chip";
import { Badge } from "@heroui/badge";
import { Progress } from "@heroui/progress";
import { Divider } from "@heroui/divider";
import { Avatar } from "@heroui/avatar";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/modal";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Tabs, Tab } from "@heroui/tabs";
import { Spacer } from "@heroui/spacer";
import { Spinner } from "@heroui/spinner";
import { 
  GithubIcon,
  DiscordIcon,
  TwitterIcon,
  HeartFilledIcon
} from "@/components/icons";

export default function Home() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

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
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-6 py-20 text-center">
          <Avatar
            isBordered
            color="secondary"
            size="lg"
            className="w-32 h-32 mb-8 mx-auto"
            src="https://i.pravatar.cc/150?u=game-dev"
          />
          
          <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Roberto GameDev
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            🎮 Game Developer | 🌐 Full-Stack Developer | ⚙️ Backend Engineer
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Chip color="primary" variant="flat" size="lg">Unity Expert</Chip>
            <Chip color="secondary" variant="flat" size="lg">React Master</Chip>
            <Chip color="success" variant="flat" size="lg">API Builder</Chip>
            <Chip color="warning" variant="flat" size="lg">Game Designer</Chip>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              color="primary"
              size="lg"
              variant="shadow"
              startContent={<GithubIcon className="w-5 h-5" />}
              className="bg-gradient-to-r from-purple-500 to-pink-500"
            >
              View Projects
            </Button>
            <Button
              color="secondary"
              size="lg"
              variant="bordered"
              onPress={onOpen}
              className="border-purple-400 text-purple-300"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>

      <Divider className="bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      {/* Skills Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            🛠️ Skills & Expertise
          </h2>
          
          <Accordion 
            variant="shadow" 
            className="max-w-4xl mx-auto"
            defaultExpandedKeys={["gamedevelopment"]}
          >
            {skills.map((skill, index) => (
              <AccordionItem
                key={skill.category.toLowerCase().replace(/\s+/g, '')}
                aria-label={skill.category}
                title={
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="text-lg font-semibold">{skill.category}</span>
                  </div>
                }
                startContent={
                  <Badge content={skill.items.length} color="primary" size="sm">
                    <Avatar 
                      icon={<span className="text-lg">{skill.icon}</span>} 
                      className="w-8 h-8" 
                    />
                  </Badge>
                }
              >
                <div className="space-y-4">
                  {skill.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between">
                      <span className="text-gray-300 font-medium">{item.name}</span>
                      <div className="flex items-center gap-3 flex-1 max-w-xs ml-4">
                        <Progress 
                          value={item.level} 
                          color="secondary" 
                          className="flex-1"
                          size="sm"
                        />
                        <span className="text-sm text-gray-400 w-12">{item.level}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Divider className="bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            🚀 Featured Projects
          </h2>
          
          <Tabs 
            aria-label="Project types" 
            color="secondary" 
            variant="bordered"
            className="max-w-6xl mx-auto mb-8"
          >
            <Tab key="all" title="All Projects">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {projects.map((project) => (
                  <Card key={project.id} className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-col items-start gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{project.image}</span>
                        <div>
                          <h3 className="text-lg font-bold text-white">{project.title}</h3>
                          <Chip 
                            size="sm" 
                            color={project.type === "Game" ? "primary" : project.type === "Website" ? "secondary" : "success"}
                            variant="flat"
                          >
                            {project.type}
                          </Chip>
                        </div>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <p className="text-gray-300 mb-4">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, index) => (
                          <Chip key={index} size="sm" variant="dot" color="warning">
                            {tech}
                          </Chip>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Badge 
                          color={project.status === "Completed" ? "success" : project.status === "Live" ? "primary" : "warning"}
                          variant="flat"
                        >
                          {project.status}
                        </Badge>
                        <Button 
                          size="sm" 
                          variant="light" 
                          color="primary"
                          startContent={<GithubIcon className="w-4 h-4" />}
                        >
                          View
                        </Button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </Tab>
            
            <Tab key="games" title="🎮 Games">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {projects.filter(p => p.type === "Game").map((project) => (
                  <Card key={project.id} className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-col items-start gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{project.image}</span>
                        <div>
                          <h3 className="text-lg font-bold text-white">{project.title}</h3>
                          <Chip size="sm" color="primary" variant="flat">Game</Chip>
                        </div>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <p className="text-gray-300 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, index) => (
                          <Chip key={index} size="sm" variant="dot" color="warning">
                            {tech}
                          </Chip>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge color="success" variant="flat">{project.status}</Badge>
                        <Button size="sm" variant="light" color="primary">View</Button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </Tab>
            
            <Tab key="websites" title="🌐 Websites">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {projects.filter(p => p.type === "Website").map((project) => (
                  <Card key={project.id} className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-col items-start gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{project.image}</span>
                        <div>
                          <h3 className="text-lg font-bold text-white">{project.title}</h3>
                          <Chip size="sm" color="secondary" variant="flat">Website</Chip>
                        </div>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <p className="text-gray-300 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, index) => (
                          <Chip key={index} size="sm" variant="dot" color="warning">
                            {tech}
                          </Chip>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge color="primary" variant="flat">{project.status}</Badge>
                        <Button size="sm" variant="light" color="primary">View</Button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </Tab>
            
            <Tab key="backend" title="⚙️ Backend">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {projects.filter(p => p.type === "Backend").map((project) => (
                  <Card key={project.id} className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-col items-start gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{project.image}</span>
                        <div>
                          <h3 className="text-lg font-bold text-white">{project.title}</h3>
                          <Chip size="sm" color="success" variant="flat">Backend</Chip>
                        </div>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <p className="text-gray-300 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, index) => (
                          <Chip key={index} size="sm" variant="dot" color="warning">
                            {tech}
                          </Chip>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge color="warning" variant="flat">{project.status}</Badge>
                        <Button size="sm" variant="light" color="primary">View</Button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </Tab>
          </Tabs>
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
                  <Input
                    label="Name"
                    placeholder="Your name"
                    className="mb-4"
                    variant="bordered"
                  />
                  <Input
                    label="Email"
                    placeholder="your@email.com"
                    className="mb-4"
                    variant="bordered"
                  />
                  <Select
                    label="Project Type"
                    placeholder="Select project type"
                    className="mb-4"
                    variant="bordered"
                  >
                    <SelectItem key="game">Game Development</SelectItem>
                    <SelectItem key="web">Web Development</SelectItem>
                    <SelectItem key="backend">Backend Development</SelectItem>
                    <SelectItem key="consultation" >Consultation</SelectItem>
                  </Select>
                  <Textarea
                    label="Message"
                    placeholder="Tell me about your project..."
                    className="mb-4"
                    variant="bordered"
                    minRows={4}
                  />
                  <Button 
                    color="primary" 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500"
                    startContent={<HeartFilledIcon className="w-5 h-5" />}
                  >
                    Send Message
                  </Button>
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

      {/* Contact Modal */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-2xl font-bold">🚀 Start Your Project</h3>
                <p className="text-gray-500">Let's discuss your gaming vision!</p>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Name"
                    placeholder="Your name"
                    variant="bordered"
                  />
                  <Input
                    label="Email"
                    placeholder="your@email.com"
                    variant="bordered"
                  />
                  <Select
                    label="Project Type"
                    placeholder="What can I help you with?"
                    variant="bordered"
                  >
                    <SelectItem key="game">🎮 Game Development</SelectItem>
                    <SelectItem key="web">🌐 Web Development</SelectItem>
                    <SelectItem key="backend">⚙️ Backend Development</SelectItem>
                    <SelectItem key="consultation">💡 Consultation</SelectItem>
                  </Select>
                  <Textarea
                    label="Project Details"
                    placeholder="Tell me about your project..."
                    variant="bordered"
                    minRows={3}
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button 
                  color="primary" 
                  onPress={onClose}
                  className="bg-gradient-to-r from-purple-500 to-pink-500"
                >
                  Send Message
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
