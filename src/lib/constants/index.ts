import {
  Archive,
  Binary,
  BookOpenText,
  CalendarDays,
  HandHelping,
  Library,
  Tag,
  Type,
  Users,
  Wallet,
} from "lucide-react";
import { ModuleCardProps } from "@/types/home";
import React from "react";
import { BadgeCheck, TextCursorInput, User, Mail } from "lucide-react";
import { ModuleVisuals } from "@/types";


// export const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:5001/api/v1/";
export const API_URL: string = "https://api-dev.dsibox.com/";
export const authPaths = [
  "/auth",
  "/auth/sign-up",
  "/auth/otp",
  "/auth/tenants",
  "/auth/invitations/accept/:token/:email",
];
export const objectDefaultImages = [
  "pexels-esther.jpg",
  "pexels-karolina-grabowska-4041428.jpg",
  "pexels-karolina-grabowska-4203100.jpg",
  "pexels-karolina-grabowska-4207785.jpg",
  "pexels-karolina-grabowska-4226790.jpg",
  "pexels-padrinan-1061133.jpg",
];
export const typeIcons: Record<string, string> = {
  Texte: "/text.png",
  Nombre: "/number.png",
  Booléen: "/bool.png",
  Date: "/calendar.png",
  "Liste déroulante": "/FilterListFilled.png",
  Décimal: "/decimal.png",
  Relation: "/relation.png",
  Fichier: "/file.png",
  Image: "/imageInput.png",
  User: "/user.png",
};

export const typeMapping: Record<string, string> = {
  Texte: "STRING",
  Nombre: "NUMBER",
  Booléen: "BOOLEAN",
  Date: "DATE",
  Relation: "RELATION",
  Liste: "SELECT",
  User: "USER",
  // Décimal: "DECIMAL",
  // Fichier: "FILE",
  // Image: "IMAGE",
};

export const modules: ModuleCardProps[] = [
  {
    title: "Demandes",
    description: "Suivi des requêtes ou besoins internes à traiter",
    icon: React.createElement(HandHelping, { className: "text-white w-7 h-7" }),
    color: "bg-linear-to-t from-[#0097FF] to-[#0673BF]",
  },
  {
    title: "Tickets",
    description: "Système de gestion des tickets de support ou d'incidents.",
    icon: React.createElement(Tag, { className: "text-white w-7 h-7" }),

    color: "bg-linear-to-t from-[#06C10F] to-[#018808]",
  },
  {
    title: "Formations",
    description:
      "Gestion des programmes et sessions de formation pour les utilisateurs",
    icon: React.createElement(BookOpenText, {
      className: "text-white w-7 h-7",
    }),

    color: "bg-linear-to-t from-[#FFBF00] to-[#F79300]",
  },
  {
    title: "RH",
    description:
      "Gestion des informations et processus relatifs aux employés (absences, congés...)",
    icon: React.createElement(Users, { className: "text-white w-7 h-7" }),
    color: "bg-linear-to-t from-[#06C10F] to-[#018808]",
  },
  {
    title: "Inventaire",
    description:
      "Gestion des stocks et de l'approvisionnement en biens ou ressources",
    icon: React.createElement(Archive, { className: "text-white w-7 h-7" }),

    color: "bg-linear-to-t from-[#DC65BD] to-[#FF0073] ",
  },
  {
    title: "Budgets",
    description: "Suivi des budgets alloués pour chaque projet ou département.",
    icon: React.createElement(Wallet, { className: "text-white w-7 h-7" }),
    color: "bg-linear-to-t from-[#673AB7] to-[#5805EC]",
  },
];

export const componentsList = [
  { icon: "T", color: "bg-orange-500", label: "Texte" },
  { icon: "📅", color: "bg-blue-500", label: "Date" },
  { icon: "#", color: "bg-purple-500", label: "Nombre" },
  { icon: "▼", color: "bg-green-500", label: "Liste déroulante" },
  { icon: "▼", color: "bg-green-500", label: "Liste déroulante" },
  { icon: "🔗", color: "bg-blue-800", label: "Relation" },
  { icon: "⚙️", color: "bg-blue-400", label: "Onglets" },
  { icon: "▼", color: "bg-purple-500", label: "Accordéon" },
  { icon: "💬", color: "bg-green-600", label: "Chat" },
  { icon: "📊", color: "bg-blue-900", label: "Tableau" },
  { icon: "📋", color: "bg-purple-600", label: "Liste" },
  { icon: "📈", color: "bg-blue-500", label: "Graphe" },
  { icon: "🗺️", color: "bg-orange-500", label: "Carte" },
  { icon: "📝", color: "bg-green-600", label: "Formulaire" },
];

export const fields = [
  {
    label: "Objet",
    icon: React.createElement(Type, { className: "w-4 h-4 text-black" }),
    name: "ObjetDemande",
  },
  {
    label: "Priorité",
    icon: React.createElement(CalendarDays, {
      className: "w-4 h-4 text-black",
    }),
    name: "PrioriteDemande",
  },
  {
    label: "Statut initial",
    icon: React.createElement(Binary, { className: "w-4 h-4 text-black" }),
    name: "StatutInitialDemande",
  },
  {
    label: "Date",
    icon: React.createElement(BadgeCheck, { className: "w-4 h-4 text-black" }),
    name: "DateDemande",
  },
  {
    label: "Description",
    icon: React.createElement(TextCursorInput, {
      className: "w-4 h-4 text-black",
    }),
    name: "DescriptionDemande",
  },
  {
    label: "Nom",
    icon: React.createElement(User, { className: "w-4 h-4 text-black" }),
    name: "NomDemandeur",
  },
  {
    label: "Prénom",
    icon: React.createElement(User, { className: "w-4 h-4 text-black" }),
    name: "PrenomDemandeur",
  },
  {
    label: "Département",
    icon: React.createElement(User, { className: "w-4 h-4 text-black" }),
    name: "DepartementDemandeur",
  },
  {
    label: "Rôle",
    icon: React.createElement(User, { className: "w-4 h-4 text-black" }),
    name: "RoleDemandeur",
  },
  {
    label: "Email Professionnel",
    icon: React.createElement(Mail, { className: "w-4 h-4 text-black" }),
    name: "EmailProfessionnel",
  },
];

// Module descriptions
export const getModuleDescription = (
  moduleType: string,
  defaultDescription?: string
): string => {
  switch (moduleType.toLowerCase()) {
    case "demandes":
    case "request":
      return "Suivi des requêtes ou besoins internes à traiter";
    case "tickets":
    case "support":
      return "Système de gestion des tickets de support ou d'incidents";
    case "formations":
    case "training":
      return "Gestion des programmes et sessions de formation pour les utilisateurs";
    case "rh":
    case "hr":
    case "human resources":
      return "Gestion des informations et processus relatifs aux employés (absences, congés...)";
    case "inventaire":
    case "inventory":
    case "stock":
      return "Gestion des stocks et de l'approvisionnement en biens ou ressources";
    case "budgets":
    case "finances":
    case "financial":
      return "Suivi des budgets alloués pour chaque projet ou département";
    default:
      return defaultDescription || "Aucune description disponible";
  }
};

// Module visuals mapping function
export const getModuleVisuals = (moduleType: string): ModuleVisuals => {
  // Default values
  const defaultVisuals: ModuleVisuals = {
    icon: React.createElement(Library, { className: "w-6 h-6" }),
    bgColor: "bg-white",
    iconBgColor: "bg-gray-200",
    iconColor: "text-gray-600",
  };

  // Personnalisation selon le moduleType
  switch (moduleType.toLowerCase()) {
    case "demandes":
    case "request":
      return {
        icon: React.createElement(HandHelping, { className: "w-6 h-6" }),
        bgColor: "bg-white",
        iconBgColor: "bg-blue-500",
        iconColor: "text-white",
      };

    case "tickets":
    case "support":
      return {
        icon: React.createElement(Tag, { className: "w-6 h-6" }),
        bgColor: "bg-white",
        iconBgColor: "bg-green-500",
        iconColor: "text-white",
      };

    case "formations":
    case "training":
      return {
        icon: React.createElement(BookOpenText, { className: "w-6 h-6" }),
        bgColor: "bg-white",
        iconBgColor: "bg-orange-500",
        iconColor: "text-white",
      };

    case "rh":
    case "hr":
    case "human resources":
      return {
        icon: React.createElement(Users, { className: "w-6 h-6" }),
        bgColor: "bg-white",
        iconBgColor: "bg-green-500",
        iconColor: "text-white",
      };

    case "inventaire":
    case "inventory":
    case "stock":
      return {
        icon: React.createElement(Archive, { className: "w-6 h-6" }),
        bgColor: "bg-white",
        iconBgColor: "bg-pink-500",
        iconColor: "text-white",
      };

    case "budgets":
    case "finances":
    case "financial":
      return {
        icon: React.createElement(Wallet, { className: "w-6 h-6" }),
        bgColor: "bg-white",
        iconBgColor: "bg-purple-500",
        iconColor: "text-white",
      };

    default:
      return defaultVisuals;
  }
};

// Module descriptions

export type View =
  | "Informations générales"
  | "Modèle de données"
  | "Workflow"
  | "Vues"
  | "Automatismes";

