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
import { DynamicButtons } from "@/components/dynamic-buttons";
import { ClientWrapper } from "@/components/client-wrapper";

export default function Home() {

  const skills = [
    {
      category: "Desenvolvimento Frontend",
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
      category: "Desenvolvimento Backend",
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
      category: "Banco de Dados & Jogos",
      icon: "🎮",
      items: [
        { name: "MongoDB", level: 90 },
        { name: "Unity 3D", level: 85 },
        { name: "Programação C#", level: 80 },
        { name: "Design de Jogos", level: 75 },
        { name: "Desenvolvimento Mobile", level: 80 }
      ]
    }
  ];

  const projects = [
    {
      id: "ecommerce", 
      title: "E-Commerce Gaming",
      type: "Website",
      description: "Plataforma de e-commerce especializada em produtos gaming com carrinho, pagamentos e sistema de reviews integrado.",
      tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      image: "🛒",
      category: "E-commerce"
    },
    {
      id: "dashboard",
      title: "Dashboard Analytics",
      type: "Website",
      description: "Dashboard em tempo real para análise de dados com gráficos interativos, filtros avançados e exportação de relatórios.",
      tech: ["React", "Chart.js", "Node.js", "MongoDB"],
      image: "📊",
      category: "Analytics"
    },
    {
      id: "racing",
      title: "Arcade de Corrida",
      type: "Game",
      description: "Jogo de corrida arcade com física realista, múltiplas pistas e sistema de ranking online para competições.",
      tech: ["Unity", "C#", "Photon", "PlayFab"],
      image: "🏎️",
      category: "Arcade"
    },
    {
      id: "school",
      title: "App Escolar",
      type: "Mobile",
      description: "Aplicativo completo para escola com agenda de aulas, notas, comunicação entre pais e professores.",
      tech: ["React Native", "Firebase", "Node.js", "MongoDB"],
      image: "🎓",
      category: "Education"
    },
    {
      id: "fashion",
      title: "App de Moda",
      type: "Mobile",
      description: "Aplicativo de moda com catálogo de roupas, filtros avançados, wishlist e sistema de recomendações.",
      tech: ["React Native", "TypeScript", "Firebase", "Stripe"],
      image: "👗",
      category: "Fashion"
    },
    {
      id: "landing",
      title: "Landing Pages",
      type: "Website",
      description: "Landing pages responsivas e otimizadas para conversão com animações, formulários e integração com CRM.",
      tech: ["Next.js", "Framer Motion", "TypeScript", "Vercel"],
      image: "🚀",
      category: "Marketing"
    },
  ];

  return (
    <ClientWrapper>
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-20">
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
              </h1>
              
              {/* Subtitle */}
              <p className="text-xl lg:text-2xl text-white mb-8 font-medium leading-relaxed">
                🌐 Desenvolvedor Frontend | ⚙️ Engenheiro Backend | 📱 Desenvolvedor Mobile | 🎮 Desenvolvedor de Jogos
              </p>
              
              {/* Description */}
              <p className="text-lg text-gray-300 mb-10 max-w-2xl leading-relaxed">
                Especializado em desenvolvimento web moderno com React, Next.js e Vite.js. 
                Especialista em serviços backend com Node.js, NestJS, REST APIs e GraphQL. 
                Também experiente em desenvolvimento mobile com React Native e desenvolvimento de jogos com Unity.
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
                  alt="Roberto - Desenvolvedor de Jogos trabalhando em projetos"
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
            🛠️ Habilidades & Especialidades
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skills.map((skill, index) => (
              <Card key={index} className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                <CardHeader className="flex flex-col items-center text-center pb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-4xl">{skill.icon}</span>
                    <Chip size="sm" color={index === 0 ? "primary" : index === 1 ? "secondary" : "success"} variant="flat">
                      {skill.items.length} habilidades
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
            🚀 Projetos em Destaque
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
                <CardHeader className="flex flex-col items-start gap-3">
                  <div className="flex items-center gap-3 w-full">
                    <span className="text-4xl">{project.image}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white">{project.title}</h3>
                      <div className="flex gap-2 mt-1">
                        <Chip 
                          size="sm" 
                          color={project.type === "Game" ? "primary" : project.type === "Website" ? "secondary" : project.type === "Mobile" ? "success" : "default"}
                          variant="flat"
                        >
                          {project.type}
                        </Chip>
                        <Chip 
                          size="sm" 
                          color="default" 
                          variant="bordered"
                        >
                          {project.category}
                        </Chip>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardBody className="pt-0">
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, index) => (
                      <Chip key={index} size="sm" variant="dot" color="warning">
                        {tech}
                      </Chip>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Divider className="bg-gradient-to-r from-transparent via-pink-500 to-transparent" />

      {/* Contact Section */}
      {/* <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            💬 Vamos Conversar
          </h2>
          
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
            <CardBody className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Entre em Contato</h3>
                  <p className="text-gray-300 mb-6">
                    Pronto para dar vida à sua visão de jogo? Vamos discutir seu próximo projeto!
                  </p>
                </div>
                
                <div>
                  <ContactForm />
                </div>
              </div>
            </CardBody>
          </Card>
      </div>
    </section> */}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-700">
        <div className="container mx-auto text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Roberto GameDev. Criando aventuras digitais com paixão e código. 🎮✨
          </p>
        </div>
      </footer>

    </div>
    </ClientWrapper>
  );
}
