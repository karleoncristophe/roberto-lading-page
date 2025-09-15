"use client";

import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { HeartFilledIcon } from "@/components/icons";

export const ContactForm = () => {
  return (
    <div>
      <Input
        label="Name"
        placeholder="Your name"
        className="mb-4"
        variant="bordered"
        aria-label="Enter your name"
      />
      <Input
        label="Email"
        placeholder="your@email.com"
        className="mb-4"
        variant="bordered"
        aria-label="Enter your email address"
      />
      <Select
        label="Project Type"
        placeholder="Select project type"
        className="mb-4"
        variant="bordered"
        aria-label="Select the type of project"
        items={[
          { key: "game", label: "Game Development" },
          { key: "web", label: "Web Development" },
          { key: "backend", label: "Backend Development" },
          { key: "consultation", label: "Consultation" }
        ]}
      >
        {(item) => <SelectItem key={item.key}>{item.label}</SelectItem>}
      </Select>
      <Textarea
        label="Message"
        placeholder="Tell me about your project..."
        className="mb-4"
        variant="bordered"
        minRows={4}
        aria-label="Enter your project message"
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
  );
};
