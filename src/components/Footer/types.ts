import type React from "react";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterSocial {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface FooterStatus {
  label: string;
  variant?: "success" | "warning" | "danger";
  href?: string;
}

export interface FooterProps {
  brand?: React.ReactNode;
  description?: string;
  sections?: FooterSection[];
  socials?: FooterSocial[];
  copyright?: string;
  bottomLinks?: FooterLink[];
  status?: FooterStatus;
  variant?: "default" | "minimal" | "bordered" | "glass";
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}
