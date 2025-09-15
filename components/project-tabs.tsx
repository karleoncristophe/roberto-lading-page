"use client";

import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Badge } from "@heroui/badge";
import { Tabs, Tab } from "@heroui/tabs";
import { GithubIcon } from "@/components/icons";

interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  tech: string[];
  image: string;
  status: string;
  link: string;
}

interface ProjectTabsProps {
  projects: Project[];
}

export const ProjectTabs = ({ projects }: ProjectTabsProps) => {
  const renderProjectCard = (project: Project) => (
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
            startContent={<span>👁️</span>}
            aria-label={`Ver projeto ${project.title}`}
          >
            Ver
          </Button>
        </div>
      </CardBody>
    </Card>
  );

  const tabItems = [
    {
      key: "all",
      title: "Todos os Projetos",
      content: projects
    },
    {
      key: "websites",
      title: "🌐 Websites", 
      content: projects.filter(p => p.type === "Website")
    },
    {
      key: "backend",
      title: "⚙️ Backend",
      content: projects.filter(p => p.type === "Backend")
    },
    {
      key: "mobile",
      title: "📱 Mobile",
      content: projects.filter(p => p.type === "Mobile")
    },
    {
      key: "games", 
      title: "🎮 Jogos",
      content: projects.filter(p => p.type === "Game")
    }
  ];

  return (
    <Tabs 
      aria-label="Tipos de projetos" 
      color="secondary" 
      variant="bordered"
      className="max-w-6xl mx-auto mb-8"
      items={tabItems}
    >
      {(item) => (
        <Tab key={item.key} title={item.title}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {item.content.map(renderProjectCard)}
          </div>
        </Tab>
      )}
    </Tabs>
  );
};
