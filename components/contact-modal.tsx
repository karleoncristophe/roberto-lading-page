"use client";

import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/modal";
import { Select, SelectItem } from "@heroui/select";
import { useDisclosure } from "@heroui/modal";

interface ContactModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
}

export const ContactModal = ({ isOpen, onOpenChange }: ContactModalProps) => {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h3 className="text-2xl font-bold">🚀 Inicie Seu Projeto</h3>
              <p className="text-gray-500">Vamos discutir sua visão de jogo!</p>
            </ModalHeader>
            <ModalBody>
              <div className="space-y-4">
                <Input
                  label="Nome"
                  placeholder="Seu nome"
                  variant="bordered"
                  aria-label="Digite seu nome"
                />
                <Input
                  label="Email"
                  placeholder="seu@email.com"
                  variant="bordered"
                  aria-label="Digite seu endereço de email"
                />
                <Select
                  label="Tipo de Projeto"
                  placeholder="Como posso ajudá-lo?"
                  variant="bordered"
                  aria-label="Selecione o tipo de projeto"
                  items={[
                    { key: "game", label: "🎮 Desenvolvimento de Jogos" },
                    { key: "web", label: "🌐 Desenvolvimento Web" },
                    { key: "backend", label: "⚙️ Desenvolvimento Backend" },
                    { key: "mobile", label: "📱 Desenvolvimento Mobile" },
                    { key: "consultation", label: "💡 Consultoria" }
                  ]}
                >
                  {(item) => <SelectItem key={item.key}>{item.label}</SelectItem>}
                </Select>
                <Textarea
                  label="Detalhes do Projeto"
                  placeholder="Conte-me sobre seu projeto..."
                  variant="bordered"
                  minRows={3}
                  aria-label="Digite os detalhes do seu projeto"
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Cancelar
              </Button>
              <Button 
                color="primary" 
                onPress={onClose}
                className="bg-gradient-to-r from-purple-500 to-pink-500"
              >
                Enviar Mensagem
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
