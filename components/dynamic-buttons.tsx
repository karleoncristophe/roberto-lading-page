"use client";

import { Button } from "@heroui/button";
import { GithubIcon } from "@/components/icons";

export const DynamicButtons = () => {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <Button
        color="primary"
        size="lg"
        variant="shadow"
        startContent={<span>📁</span>}
        className="bg-gradient-to-r from-purple-500 to-pink-500"
        aria-label="View my portfolio projects"
      >
        View Projects
      </Button>
      <Button
        color="secondary"
        size="lg"
        variant="bordered"
        className="border-purple-400 text-purple-300"
        aria-label="Contact me for project inquiries"
      >
        Get In Touch
      </Button>
    </div>
  );
};
