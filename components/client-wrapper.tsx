"use client";

import React from "react";
import { useDisclosure } from "@heroui/modal";
import { ContactModal } from "./contact-modal";

interface ClientWrapperProps {
  children: React.ReactNode;
}

export const ClientWrapper = ({ children }: ClientWrapperProps) => {
  const { isOpen, onOpenChange } = useDisclosure();

  return (
    <>
      {children}
      <ContactModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
};
