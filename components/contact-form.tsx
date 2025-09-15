"use client";

import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { HeartFilledIcon } from "@/components/icons";
import { useState } from "react";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('idle');

    try {
      // Dados do formulário
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        project_type: formData.projectType,
        message: formData.message,
        to_email: 'roberto.gamedev@gmail.com'
      };

      // Usar EmailJS (serviço gratuito)
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(templateParams),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', projectType: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Erro ao enviar email:', error);
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Nome"
        placeholder="Seu nome"
        className="mb-4"
        variant="bordered"
        aria-label="Digite seu nome"
        value={formData.name}
        onValueChange={(value) => handleInputChange('name', value)}
        isRequired
      />
      <Input
        label="Email"
        placeholder="seu@email.com"
        className="mb-4"
        variant="bordered"
        aria-label="Digite seu endereço de email"
        type="email"
        value={formData.email}
        onValueChange={(value) => handleInputChange('email', value)}
        isRequired
      />
      <Select
        label="Tipo de Projeto"
        placeholder="Selecione o tipo de projeto"
        className="mb-4"
        variant="bordered"
        aria-label="Selecione o tipo de projeto"
        selectedKeys={formData.projectType ? [formData.projectType] : []}
        onSelectionChange={(keys) => {
          const selected = Array.from(keys)[0] as string;
          handleInputChange('projectType', selected || '');
        }}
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
        value={formData.message}
        onValueChange={(value) => handleInputChange('message', value)}
        isRequired
      />
      
      {status === 'success' && (
        <div className="mb-4 p-3 bg-green-500/20 border border-green-400/30 rounded-lg text-green-300">
          ✅ Mensagem enviada com sucesso! Entrarei em contato em breve.
        </div>
      )}
      
      {status === 'error' && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-400/30 rounded-lg text-red-300">
          ❌ Erro ao enviar mensagem. Tente novamente ou entre em contato via WhatsApp.
        </div>
      )}
      
      <Button 
        type="submit"
        color="primary" 
        size="lg" 
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500"
        startContent={<HeartFilledIcon className="w-5 h-5" />}
        isLoading={isLoading}
        isDisabled={!formData.name || !formData.email || !formData.message}
      >
        {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
      </Button>
    </form>
  );
};
