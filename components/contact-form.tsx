"use client";

import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { HeartFilledIcon } from "@/components/icons";

export const ContactForm = () => {
  return (
    <div>
      <Input
        label="Nome"
        placeholder="Seu nome"
        className="mb-4"
        variant="bordered"
        aria-label="Digite seu nome"
      />
      <Input
        label="Email"
        placeholder="seu@email.com"
        className="mb-4"
        variant="bordered"
        aria-label="Digite seu endereço de email"
      />
      <Select
        label="Tipo de Projeto"
        placeholder="Selecione o tipo de projeto"
        className="mb-4"
        variant="bordered"
        aria-label="Selecione o tipo de projeto"
        items={[
          { key: "game", label: "Desenvolvimento de Jogos" },
          { key: "web", label: "Desenvolvimento Web" },
          { key: "backend", label: "Desenvolvimento Backend" },
          { key: "mobile", label: "Desenvolvimento Mobile" },
          { key: "consultation", label: "Consultoria" }
        ]}
      >
        {(item) => <SelectItem key={item.key}>{item.label}</SelectItem>}
      </Select>
      <Textarea
        label="Mensagem"
        placeholder="Conte-me sobre seu projeto..."
        className="mb-4"
        variant="bordered"
        minRows={4}
        aria-label="Digite sua mensagem sobre o projeto"
      />
      <Button 
        color="primary" 
        size="lg" 
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500"
        startContent={<HeartFilledIcon className="w-5 h-5" />}
      >
        Enviar Mensagem
      </Button>
    </div>
  );
};
