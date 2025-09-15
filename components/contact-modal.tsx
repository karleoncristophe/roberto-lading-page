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
              <h3 className="text-2xl font-bold">🚀 Start Your Project</h3>
              <p className="text-gray-500">Let's discuss your gaming vision!</p>
            </ModalHeader>
            <ModalBody>
              <div className="space-y-4">
                <Input
                  label="Name"
                  placeholder="Your name"
                  variant="bordered"
                  aria-label="Enter your name"
                />
                <Input
                  label="Email"
                  placeholder="your@email.com"
                  variant="bordered"
                  aria-label="Enter your email address"
                />
                <Select
                  label="Project Type"
                  placeholder="What can I help you with?"
                  variant="bordered"
                  aria-label="Select the type of project"
                  items={[
                    { key: "game", label: "🎮 Game Development" },
                    { key: "web", label: "🌐 Web Development" },
                    { key: "backend", label: "⚙️ Backend Development" },
                    { key: "consultation", label: "💡 Consultation" }
                  ]}
                >
                  {(item) => <SelectItem key={item.key}>{item.label}</SelectItem>}
                </Select>
                <Textarea
                  label="Project Details"
                  placeholder="Tell me about your project..."
                  variant="bordered"
                  minRows={3}
                  aria-label="Enter your project details"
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
  );
};
