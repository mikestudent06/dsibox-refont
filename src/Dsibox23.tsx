import React, { useState, useEffect } from "react";
import {
  Home,
  Settings,
  Users,
  Database,
  BarChart3,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  Clock,
  Filter,
  Plus,
  Search,
  Calendar,
  Grid,
  List,
  Kanban,
  Table,
  ChevronRight,
  ChevronDown,
  Edit,
  Trash2,
  Eye,
  Save,
  X,
  Menu,
  Bell,
  Shield,
  Building,
  UserPlus,
  Palette,
  ChevronUp,
  Activity,
  Server,
  TrendingUp,
  FileText,
  Package,
  Briefcase,
  Map,
  FileSignature,
  AlertTriangle,
  Layers,
  Zap,
  Link,
  Code,
  Layout,
  PieChart,
  Tag,
  User,
  Hash,
  Type,
  CalendarDays,
  Mail,
  Phone,
  Move,
  GitBranch,
  Settings2,
  Bot,
  MessageCircle,
  Target,
  ChevronLeft,
  ArrowRight,
  CheckSquare,
  Circle,
  Book,
  CreditCard,
  Clock3,
  Newspaper,
  BookOpen,
  GripVertical,
  Lock,
  Unlock,
  LayoutGrid,
  BarChart,
  LineChart,
  PlusCircle,
  MinusCircle,
  RefreshCw,
  MoreVertical,
  DollarSign,
  TrendingDown,
  AlertOctagon,
  FileCheck,
  Timer,
  Percent,
  Archive,
  Folder,
  FolderOpen,
  Square,
  UserCheck,
  Send,
  UserCog,
  Copy,
  PlayCircle,
  PauseCircle,
  ArrowDownRight,
  FolderPlus,
  GitMerge,
  AtSign,
  TextCursor,
  ListChecks,
  ToggleRight,
  Calculator,
  Link2,
  Award,
} from "lucide-react";

export const Dsibox23 = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedModule, setSelectedModule] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [viewMode, setViewMode] = useState("list");
  const [showNotifications, setShowNotifications] = useState(false);
  const [objectCreationTab, setObjectCreationTab] = useState("info");
  const [workflowSteps, setWorkflowSteps] = useState([]);
  const [dataFields, setDataFields] = useState([]);
  const [automations, setAutomations] = useState([]);
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [selectedParameter, setSelectedParameter] = useState(null);
  const [selectedObjects, setSelectedObjects] = useState([]);
  const [moduleConfig, setModuleConfig] = useState({
    name: "",
    description: "",
    icon: null,
    color: "bg-blue-500",
  });
  const [editMode, setEditMode] = useState(false);
  const [activeWidgets, setActiveWidgets] = useState([
    "modules",
    "kpi",
    "news",
    "servers",
    "projects",
    "charts",
  ]);
  const [widgetLayout, setWidgetLayout] = useState("grid");
  const [draggedWidget, setDraggedWidget] = useState(null);
  const [filters, setFilters] = useState({
    user: "all",
    team: "all",
    status: "all",
    priority: "all",
  });
  const [expandedMenus, setExpandedMenus] = useState({
    administration: true,
    gestion: true,
    modules: false,
  });
  const [showFieldConfig, setShowFieldConfig] = useState(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [userRole, setUserRole] = useState("admin"); // admin ou user
  const [workflowTransitions, setWorkflowTransitions] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createModalType, setCreateModalType] = useState("");

  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    return () => {
      document.body.style.background = "";
    };
  }, []);

  // Modules étendus
  const modules = [
    {
      id: "support",
      name: "Support IT",
      icon: MessageSquare,
      color: "bg-blue-500",
      objects: ["tickets", "tasks", "knowledge"],
      metrics: { tickets: 247, resolved: 89, satisfaction: 94 },
    },
    {
      id: "projects",
      name: "Gestion de Projets",
      icon: Briefcase,
      color: "bg-green-500",
      objects: ["projects", "milestones", "resources", "gantt"],
      metrics: { active: 12, completed: 45, onTime: 78 },
    },
    {
      id: "apps",
      name: "Référentiel Applications",
      icon: Grid,
      color: "bg-purple-500",
      objects: ["applications", "licenses", "dependencies", "versions"],
      metrics: { total: 156, critical: 23, upToDate: 134 },
    },
    {
      id: "risks",
      name: "Gestion des Risques",
      icon: AlertTriangle,
      color: "bg-red-500",
      objects: ["risks", "controls", "incidents", "audits"],
      metrics: { high: 5, medium: 18, low: 31 },
    },
    {
      id: "contracts",
      name: "Contrats IT",
      icon: FileSignature,
      color: "bg-indigo-500",
      objects: ["contracts", "suppliers", "renewals", "costs"],
      metrics: { active: 45, expiring: 8, totalValue: "2.4M€" },
    },
    {
      id: "timesheet",
      name: "Feuille de Temps",
      icon: Clock3,
      color: "bg-orange-500",
      objects: ["timesheets", "activities", "reports", "validation"],
      metrics: { hours: 1250, projects: 23, pending: 12 },
    },
    {
      id: "chat",
      name: "Live Chat",
      icon: MessageCircle,
      color: "bg-teal-500",
      objects: ["conversations", "agents", "queues", "analytics"],
      metrics: { online: 8, waiting: 3, avgTime: "2m 30s" },
    },
    {
      id: "news",
      name: "News & Communication",
      icon: Newspaper,
      color: "bg-pink-500",
      objects: ["articles", "announcements", "events", "newsletters"],
      metrics: { published: 42, drafts: 7, readers: 523 },
    },
    {
      id: "docs",
      name: "Documentation",
      icon: BookOpen,
      color: "bg-cyan-500",
      objects: ["spaces", "pages", "templates", "collaborators"],
      metrics: { pages: 342, spaces: 12, contributors: 45 },
    },
  ];

  const fieldTypes = [
    { id: "text", name: "Texte", icon: Type },
    { id: "number", name: "Nombre", icon: Hash },
    { id: "date", name: "Date", icon: CalendarDays },
    { id: "email", name: "Email", icon: Mail },
    { id: "phone", name: "Téléphone", icon: Phone },
    { id: "select", name: "Liste déroulante", icon: ChevronDown },
    { id: "checkbox", name: "Case à cocher", icon: CheckSquare },
    { id: "user", name: "Utilisateur", icon: User },
    { id: "file", name: "Fichier", icon: FileText },
    { id: "relation", name: "Relation", icon: Link },
    { id: "formula", name: "Formule", icon: Calculator },
  ];

  const renderFieldConfiguration = (field) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl w-2/3 max-w-3xl max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">
            Configuration du champ : {field.name || "Nouveau champ"}
          </h3>
          <button
            onClick={() => setShowFieldConfig(null)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Configuration de base */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-700">
              Propriétés générales
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom du champ
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  value={field.name}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="Description du champ"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm">Obligatoire</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 rounded"
                  defaultChecked
                />
                <span className="text-sm">Éditable</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm">Unique</span>
              </label>
              {field.type === "number" && (
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm">Type formule</span>
                </label>
              )}
            </div>
          </div>

          {/* Configuration spécifique au type */}
          {field.type === "select" && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700">
                Options de la liste
              </h4>
              <div className="space-y-2">
                {["Option 1", "Option 2", "Option 3"].map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                      defaultValue={opt}
                    />
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Plus className="w-4 h-4" />
                  Ajouter une option
                </button>
              </div>
            </div>
          )}

          {field.type === "relation" && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700">
                Configuration de la relation
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Objet lié
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Utilisateurs</option>
                    <option>Projets</option>
                    <option>Tickets</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mode de sélection
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Liste déroulante</option>
                    <option>Recherche</option>
                    <option>Modal de sélection</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {field.type === "formula" && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700">
                Configuration de la formule
              </h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expression
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                  rows="3"
                  placeholder="Ex: SUM(field1, field2) * 1.2"
                ></textarea>
              </div>
            </div>
          )}

          {/* Visibilité */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-700">Visibilité</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Par utilisateur
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  <option>Tous</option>
                  <option>Propriétaire uniquement</option>
                  <option>Sélection...</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Par équipe
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  <option>Toutes</option>
                  <option>Équipe assignée</option>
                  <option>Sélection...</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Par rôle
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  <option>Tous</option>
                  <option>Admin uniquement</option>
                  <option>Manager et plus</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              onClick={() => setShowFieldConfig(null)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={() => setShowFieldConfig(null)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Appliquer
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInviteModal = () => (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center transition-opacity duration-300 ${
        showInviteModal ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`bg-white rounded-xl shadow-2xl w-1/2 max-w-2xl transform transition-transform duration-300 ${
          showInviteModal ? "translate-y-0" : "translate-y-4"
        }`}
      >
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">
            Inviter des utilisateurs
          </h2>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresses email
            </label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="john.doe@company.com, jane.smith@company.com..."
            ></textarea>
            <p className="text-xs text-gray-500 mt-1">
              Séparez les adresses par des virgules
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rôle
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Utilisateur</option>
                <option>Manager</option>
                <option>Admin</option>
                <option>Super Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Équipe
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Support</option>
                <option>Infrastructure</option>
                <option>Développement</option>
                <option>Management</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message personnalisé (optionnel)
            </label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              rows="3"
              placeholder="Bienvenue dans l'équipe..."
            ></textarea>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-600 rounded"
              defaultChecked
            />
            <label className="text-sm text-gray-700">
              Envoyer un email d'invitation avec les instructions de connexion
            </label>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={() => setShowInviteModal(false)}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Annuler
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Send className="w-4 h-4" />
            Envoyer les invitations
          </button>
        </div>
      </div>
    </div>
  );

  const renderCreateModals = () => {
    const getModalContent = () => {
      switch (createModalType) {
        case "project":
          return {
            title: "Nouveau Projet",
            fields: [
              { label: "Nom du projet", type: "text", required: true },
              {
                label: "Client",
                type: "select",
                options: ["Client A", "Client B", "Interne"],
              },
              {
                label: "Chef de projet",
                type: "select",
                options: ["Jean Dupont", "Marie Martin"],
              },
              { label: "Date début", type: "date" },
              { label: "Date fin", type: "date" },
              { label: "Budget", type: "number", prefix: "€" },
              { label: "Description", type: "textarea" },
              {
                label: "Priorité",
                type: "radio",
                options: ["Basse", "Normale", "Haute", "Critique"],
              },
            ],
          };
        case "application":
          return {
            title: "Nouvelle Application",
            fields: [
              { label: "Nom de l'application", type: "text", required: true },
              { label: "Version", type: "text", placeholder: "Ex: 1.2.3" },
              {
                label: "Type",
                type: "select",
                options: ["Web", "Desktop", "Mobile", "API"],
              },
              {
                label: "Criticité",
                type: "select",
                options: ["Basse", "Moyenne", "Haute", "Critique"],
              },
              {
                label: "Responsable",
                type: "select",
                options: ["Équipe Dev", "Équipe Infra"],
              },
              { label: "URL", type: "text", placeholder: "https://..." },
              { label: "Nombre de licences", type: "number" },
              { label: "Description", type: "textarea" },
            ],
          };
        case "risk":
          return {
            title: "Nouveau Risque",
            fields: [
              { label: "Titre du risque", type: "text", required: true },
              {
                label: "Catégorie",
                type: "select",
                options: [
                  "Sécurité",
                  "Opérationnel",
                  "Financier",
                  "Conformité",
                ],
              },
              {
                label: "Probabilité",
                type: "select",
                options: [
                  "Très faible",
                  "Faible",
                  "Moyenne",
                  "Élevée",
                  "Très élevée",
                ],
              },
              {
                label: "Impact",
                type: "select",
                options: [
                  "Négligeable",
                  "Mineur",
                  "Modéré",
                  "Majeur",
                  "Catastrophique",
                ],
              },
              {
                label: "Responsable",
                type: "select",
                options: ["RSSI", "DSI", "Manager IT"],
              },
              { label: "Date identification", type: "date" },
              { label: "Plan de mitigation", type: "textarea" },
              {
                label: "Statut",
                type: "select",
                options: [
                  "Identifié",
                  "En cours d'analyse",
                  "Traité",
                  "Accepté",
                ],
              },
            ],
          };
        case "contract":
          return {
            title: "Nouveau Contrat",
            fields: [
              { label: "Nom du contrat", type: "text", required: true },
              {
                label: "Fournisseur",
                type: "select",
                options: ["Microsoft", "Oracle", "AWS", "Google"],
              },
              {
                label: "Type",
                type: "select",
                options: ["Licence", "Maintenance", "SaaS", "Support"],
              },
              { label: "Valeur annuelle", type: "number", prefix: "€" },
              { label: "Date début", type: "date" },
              { label: "Date fin", type: "date" },
              { label: "Préavis résiliation (jours)", type: "number" },
              {
                label: "Gestionnaire",
                type: "select",
                options: ["Service Achats", "DSI"],
              },
              { label: "Description", type: "textarea" },
            ],
          };
        case "timesheet":
          return {
            title: "Nouvelle Feuille de Temps",
            fields: [
              { label: "Semaine", type: "week" },
              {
                label: "Projet",
                type: "select",
                options: ["Projet A", "Projet B", "Support"],
              },
              {
                label: "Activité",
                type: "select",
                options: ["Développement", "Réunion", "Formation", "Support"],
              },
              { label: "Heures Lundi", type: "number", max: 24 },
              { label: "Heures Mardi", type: "number", max: 24 },
              { label: "Heures Mercredi", type: "number", max: 24 },
              { label: "Heures Jeudi", type: "number", max: 24 },
              { label: "Heures Vendredi", type: "number", max: 24 },
              { label: "Commentaires", type: "textarea" },
            ],
          };
        case "article":
          return {
            title: "Nouvel Article",
            fields: [
              { label: "Titre", type: "text", required: true },
              {
                label: "Catégorie",
                type: "select",
                options: ["Actualité", "Technique", "RH", "Événement"],
              },
              { label: "Auteur", type: "text", defaultValue: "Admin User" },
              { label: "Date publication", type: "datetime" },
              {
                label: "Tags",
                type: "text",
                placeholder: "IT, Cloud, Sécurité...",
              },
              { label: "Résumé", type: "textarea", rows: 2 },
              { label: "Contenu", type: "textarea", rows: 8 },
              { label: "Publier immédiatement", type: "checkbox" },
            ],
          };
        case "conversation":
          return {
            title: "Nouvelle Conversation",
            fields: [
              { label: "Client", type: "text", required: true },
              { label: "Email", type: "email" },
              { label: "Sujet", type: "text" },
              {
                label: "Priorité",
                type: "select",
                options: ["Basse", "Normale", "Haute"],
              },
              {
                label: "File d'attente",
                type: "select",
                options: ["Support L1", "Support L2", "Commercial"],
              },
              {
                label: "Agent assigné",
                type: "select",
                options: ["Auto", "Jean D.", "Marie M."],
              },
              { label: "Message initial", type: "textarea" },
            ],
          };
        default:
          return null;
      }
    };

    const modalContent = getModalContent();
    if (!modalContent) return null;

    return (
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center transition-opacity duration-300 ${
          showCreateModal ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`bg-white rounded-xl shadow-2xl w-2/3 max-w-3xl max-h-[85vh] overflow-y-auto transform transition-transform duration-300 ${
            showCreateModal ? "translate-y-0" : "translate-y-4"
          }`}
        >
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
            <h2 className="text-xl font-bold text-gray-800">
              {modalContent.title}
            </h2>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {modalContent.fields.map((field, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}{" "}
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  {field.type === "text" ||
                  field.type === "email" ||
                  field.type === "date" ||
                  field.type === "datetime" ||
                  field.type === "week" ? (
                    <input
                      type={field.type === "week" ? "week" : field.type}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder={field.placeholder}
                      defaultValue={field.defaultValue}
                    />
                  ) : field.type === "number" ? (
                    <div className="flex items-center">
                      {field.prefix && (
                        <span className="mr-2 text-gray-500">
                          {field.prefix}
                        </span>
                      )}
                      <input
                        type="number"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        max={field.max}
                      />
                    </div>
                  ) : field.type === "select" ? (
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="">Sélectionner...</option>
                      {field.options.map((option, i) => (
                        <option key={i} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      rows={field.rows || 4}
                      placeholder={field.placeholder}
                    ></textarea>
                  ) : field.type === "radio" ? (
                    <div className="flex gap-4">
                      {field.options.map((option, i) => (
                        <label key={i} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={field.label}
                            className="text-blue-600"
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  ) : field.type === "checkbox" ? (
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        {field.label}
                      </span>
                    </label>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
            <button
              onClick={() => {
                setShowCreateModal(false);
                setCreateModalType("");
              }}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Save className="w-4 h-4" />
              Créer
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderObjectManagement = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des Objets</h2>
        <button
          onClick={() => setCurrentPage("create-object")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Créer un objet
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un objet..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Tous les modules</option>
              {modules.map((m) => (
                <option key={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {[
            {
              name: "Ticket",
              module: "Support IT",
              fields: 12,
              records: 2456,
              lastModified: "10/01/2024",
            },
            {
              name: "Projet",
              module: "Gestion de Projets",
              fields: 18,
              records: 89,
              lastModified: "09/01/2024",
            },
            {
              name: "Application",
              module: "Référentiel Applications",
              fields: 15,
              records: 156,
              lastModified: "08/01/2024",
            },
            {
              name: "Risque",
              module: "Gestion des Risques",
              fields: 10,
              records: 54,
              lastModified: "07/01/2024",
            },
            {
              name: "Contrat",
              module: "Contrats IT",
              fields: 14,
              records: 45,
              lastModified: "06/01/2024",
            },
          ].map((obj, i) => (
            <div key={i} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Database className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{obj.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <span>{obj.module}</span>
                      <span>•</span>
                      <span>{obj.fields} champs</span>
                      <span>•</span>
                      <span>{obj.records} enregistrements</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">
                    Modifié le {obj.lastModified}
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTeamManagement = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des Équipes</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Créer une équipe
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {[
          {
            name: "Support Niveau 1",
            members: 8,
            lead: "Jean Dupont",
            color: "blue",
          },
          {
            name: "Infrastructure",
            members: 5,
            lead: "Marie Martin",
            color: "green",
          },
          {
            name: "Développement",
            members: 12,
            lead: "Pierre Durand",
            color: "purple",
          },
          {
            name: "Sécurité",
            members: 4,
            lead: "Sophie Bernard",
            color: "red",
          },
          {
            name: "Data & Analytics",
            members: 6,
            lead: "Lucas Petit",
            color: "indigo",
          },
          {
            name: "Management",
            members: 3,
            lead: "Emma Wilson",
            color: "orange",
          },
        ].map((team, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`bg-${team.color}-100 p-3 rounded-lg`}>
                <Users className={`w-6 h-6 text-${team.color}-600`} />
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{team.name}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Membres:</span>
                <span className="font-medium">{team.members}</span>
              </div>
              <div className="flex justify-between">
                <span>Responsable:</span>
                <span className="font-medium">{team.lead}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
              <button className="flex-1 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                Voir
              </button>
              <button className="flex-1 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                Membres
              </button>
              <button className="flex-1 py-2 text-sm text-red-600 border border-gray-200 rounded-lg hover:bg-red-50">
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderObjectCreation = () => {
    const tabs = [
      { id: "info", name: "Informations", icon: FileText },
      { id: "model", name: "Modèle de données", icon: Database },
      { id: "automations", name: "Automatismes", icon: Zap },
      { id: "workflow", name: "Workflow", icon: GitBranch },
      { id: "views", name: "Vues", icon: Layout },
    ];

    return (
      <div className="transition-opacity duration-500 ease-out">
        <h2 className="text-2xl font-bold mb-6">Création d'un nouvel objet</h2>
        <div className="bg-white rounded-xl shadow-lg">
          <div className="border-b border-gray-200">
            <div className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setObjectCreationTab(tab.id)}
                  className={`px-6 py-4 font-medium flex items-center gap-2 border-b-2 transition-all ${
                    objectCreationTab === tab.id
                      ? "text-blue-600 border-blue-600 bg-blue-50"
                      : "text-gray-500 border-transparent hover:text-gray-700"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {objectCreationTab === "info" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de l'objet *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Contrat"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Description de l'objet et de son utilisation"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icône
                  </label>
                  <div className="grid grid-cols-8 gap-3">
                    {[
                      Database,
                      Users,
                      FileText,
                      Settings,
                      Package,
                      Grid,
                      Layers,
                      Shield,
                    ].map((Icon, i) => (
                      <button
                        key={i}
                        className="p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all"
                      >
                        <Icon className="w-6 h-6 text-gray-600" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Couleur
                  </label>
                  <div className="flex gap-3">
                    {[
                      "bg-blue-500",
                      "bg-green-500",
                      "bg-purple-500",
                      "bg-red-500",
                      "bg-yellow-500",
                      "bg-indigo-500",
                    ].map((color) => (
                      <button
                        key={color}
                        className={`w-10 h-10 ${color} rounded-lg hover:scale-110 transition-transform`}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {objectCreationTab === "model" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">Champs de l'objet</h3>
                  <button
                    onClick={() =>
                      setDataFields([
                        ...dataFields,
                        {
                          id: Date.now(),
                          name: "",
                          type: "text",
                          required: false,
                        },
                      ])
                    }
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    Ajouter un champ
                  </button>
                </div>

                {dataFields.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                    <Database className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Aucun champ défini</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Cliquez sur "Ajouter un champ" pour commencer
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {dataFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="grid grid-cols-5 gap-4 items-center">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                              Nom du champ
                            </label>
                            <input
                              type="text"
                              value={field.name}
                              onChange={(e) => {
                                const updated = [...dataFields];
                                updated[index].name = e.target.value;
                                setDataFields(updated);
                              }}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                              placeholder="Ex: date_creation"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                              Type
                            </label>
                            <select
                              value={field.type}
                              onChange={(e) => {
                                const updated = [...dataFields];
                                updated[index].type = e.target.value;
                                setDataFields(updated);
                              }}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                            >
                              {fieldTypes.map((type) => (
                                <option key={type.id} value={type.id}>
                                  {type.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="flex items-end">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={field.required}
                                onChange={(e) => {
                                  const updated = [...dataFields];
                                  updated[index].required = e.target.checked;
                                  setDataFields(updated);
                                }}
                                className="w-4 h-4 text-blue-600 rounded"
                              />
                              <span className="text-sm">Obligatoire</span>
                            </label>
                          </div>
                          <button
                            onClick={() => setShowFieldConfig(field)}
                            className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm"
                          >
                            <Settings2 className="w-4 h-4" />
                            Configurer
                          </button>
                          <div className="flex items-end justify-end gap-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg">
                              <Copy className="w-4 h-4 text-gray-600" />
                            </button>
                            <button
                              onClick={() =>
                                setDataFields(
                                  dataFields.filter((f) => f.id !== field.id)
                                )
                              }
                              className="p-2 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {objectCreationTab === "automations" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">
                    Automatismes et Webhooks
                  </h3>
                  <button
                    onClick={() =>
                      setAutomations([
                        ...automations,
                        { id: Date.now(), name: "", trigger: "", action: "" },
                      ])
                    }
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    Nouvel automatisme
                  </button>
                </div>

                {automations.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                    <Zap className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Aucun automatisme configuré</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Les automatismes permettent d'exécuter des actions
                      automatiquement
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {automations.map((automation, index) => (
                      <div
                        key={automation.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Nom
                              </label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                placeholder="Ex: Notification création"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Déclencheur
                              </label>
                              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                                <option>À la création</option>
                                <option>À la modification</option>
                                <option>À la suppression</option>
                                <option>Sur changement de statut</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Action
                              </label>
                              <select
                                value={automation.action}
                                onChange={(e) => {
                                  const updated = [...automations];
                                  updated[index].action = e.target.value;
                                  setAutomations(updated);
                                }}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                              >
                                <option value="">Sélectionner...</option>
                                <option value="email">Envoyer un email</option>
                                <option value="webhook">
                                  Appeler un webhook
                                </option>
                                <option value="task">Créer une tâche</option>
                                <option value="update">
                                  Mettre à jour un champ
                                </option>
                              </select>
                            </div>
                          </div>

                          {automation.action === "email" && (
                            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">
                                  Objet de l'email
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                  placeholder="Nouvel enregistrement créé : {{nom}}"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">
                                  Destinataires
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                  placeholder="admin@company.com, manager@company.com"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">
                                  Message
                                </label>
                                <textarea
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                  rows="3"
                                  placeholder="Un nouvel enregistrement a été créé..."
                                ></textarea>
                              </div>
                            </div>
                          )}

                          {automation.action === "webhook" && (
                            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">
                                  URL du webhook
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                  placeholder="https://api.example.com/webhook"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">
                                  Méthode HTTP
                                </label>
                                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                                  <option>POST</option>
                                  <option>PUT</option>
                                  <option>GET</option>
                                </select>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {objectCreationTab === "workflow" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">Workflow</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setWorkflowSteps([
                          ...workflowSteps,
                          { id: Date.now(), name: "", color: "bg-gray-500" },
                        ])
                      }
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Plus className="w-4 h-4" />
                      Ajouter une étape
                    </button>
                    <button
                      onClick={() =>
                        setWorkflowTransitions([
                          ...workflowTransitions,
                          { id: Date.now(), from: "", to: "", condition: "" },
                        ])
                      }
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <GitMerge className="w-4 h-4" />
                      Ajouter une transition
                    </button>
                  </div>
                </div>

                {workflowSteps.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                    <GitBranch className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Aucun workflow défini</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Définissez les étapes du cycle de vie de vos objets
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 overflow-x-auto pb-4">
                      {workflowSteps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 min-w-[200px]">
                            <input
                              type="text"
                              className="w-full px-3 py-2 border border-gray-200 rounded text-sm mb-2"
                              placeholder="Nom de l'étape"
                              value={step.name}
                              onChange={(e) => {
                                const updated = [...workflowSteps];
                                updated[index].name = e.target.value;
                                setWorkflowSteps(updated);
                              }}
                            />
                            <div className="flex gap-2">
                              {[
                                "bg-gray-500",
                                "bg-blue-500",
                                "bg-yellow-500",
                                "bg-green-500",
                                "bg-red-500",
                              ].map((color) => (
                                <button
                                  key={color}
                                  onClick={() => {
                                    const updated = [...workflowSteps];
                                    updated[index].color = color;
                                    setWorkflowSteps(updated);
                                  }}
                                  className={`w-6 h-6 ${color} rounded ${
                                    step.color === color
                                      ? "ring-2 ring-offset-2 ring-blue-500"
                                      : ""
                                  }`}
                                ></button>
                              ))}
                            </div>
                          </div>
                          {index < workflowSteps.length - 1 && (
                            <ArrowRight className="w-6 h-6 text-gray-400 mx-2" />
                          )}
                        </div>
                      ))}
                    </div>

                    {workflowTransitions.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-3">
                          Transitions
                        </h4>
                        <div className="space-y-3">
                          {workflowTransitions.map((transition) => (
                            <div
                              key={transition.id}
                              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                            >
                              <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm">
                                <option value="">De l'étape...</option>
                                {workflowSteps.map((step) => (
                                  <option key={step.id} value={step.id}>
                                    {step.name || "Sans nom"}
                                  </option>
                                ))}
                              </select>
                              <ArrowRight className="w-4 h-4 text-gray-400" />
                              <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm">
                                <option value="">Vers l'étape...</option>
                                {workflowSteps.map((step) => (
                                  <option key={step.id} value={step.id}>
                                    {step.name || "Sans nom"}
                                  </option>
                                ))}
                              </select>
                              <input
                                type="text"
                                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                placeholder="Condition (optionnel)"
                              />
                              <button className="p-2 hover:bg-red-50 rounded-lg">
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {objectCreationTab === "views" && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Vues disponibles</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    {
                      name: "Liste",
                      icon: List,
                      description:
                        "Vue en liste avec colonnes personnalisables",
                    },
                    {
                      name: "Kanban",
                      icon: Kanban,
                      description: "Vue en colonnes pour gérer les workflows",
                    },
                    {
                      name: "Tableau",
                      icon: Table,
                      description: "Vue tabulaire pour les données structurées",
                    },
                    {
                      name: "Fiche",
                      icon: FileText,
                      description: "Vue détaillée d'un enregistrement",
                    },
                    {
                      name: "Calendrier",
                      icon: Calendar,
                      description: "Vue calendrier pour les dates",
                    },
                    {
                      name: "Graphiques",
                      icon: BarChart3,
                      description: "Tableaux de bord et KPIs",
                    },
                  ].map((view) => (
                    <div
                      key={view.name}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <view.icon className="w-8 h-8 text-gray-600" />
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 rounded"
                          defaultChecked
                        />
                      </div>
                      <h4 className="font-medium text-gray-800 mb-1">
                        {view.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {view.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
            <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Enregistrer comme brouillon
            </button>
            <div className="flex gap-3">
              {objectCreationTab !== "info" && (
                <button
                  onClick={() => {
                    const currentIndex = tabs.findIndex(
                      (t) => t.id === objectCreationTab
                    );
                    if (currentIndex > 0)
                      setObjectCreationTab(tabs[currentIndex - 1].id);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Précédent
                </button>
              )}
              <button
                onClick={() => {
                  const currentIndex = tabs.findIndex(
                    (t) => t.id === objectCreationTab
                  );
                  if (currentIndex < tabs.length - 1) {
                    setObjectCreationTab(tabs[currentIndex + 1].id);
                  }
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {objectCreationTab === "views" ? "Créer l'objet" : "Suivant"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderMyAccount = () => (
    <div className="transition-opacity duration-500 ease-out">
      <h2 className="text-2xl font-bold mb-6">Mon Compte</h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">
              Informations personnelles
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prénom
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  defaultValue="Admin"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  defaultValue="User"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  defaultValue="admin@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  defaultValue="+33 6 12 34 56 78"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Sécurité</h3>
            <div className="space-y-4">
              <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center justify-between">
                <span>Changer le mot de passe</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center justify-between">
                <span>Authentification à deux facteurs</span>
                <span className="text-sm text-green-600">Activé</span>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex flex-col items-center">
              <img
                className="w-24 h-24 rounded-full mb-4"
                src="https://ui-avatars.com/api/?name=Admin+User&background=667eea&color=fff&size=96"
                alt="Profile"
              />
              <h3 className="font-semibold text-gray-800">Admin User</h3>
              <p className="text-sm text-gray-500">Super Admin</p>
              <button className="mt-4 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Changer la photo
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Statistiques</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Membre depuis</span>
                <span className="font-medium">Jan 2023</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dernière connexion</span>
                <span className="font-medium">Aujourd'hui</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tickets créés</span>
                <span className="font-medium">142</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Projets actifs</span>
                <span className="font-medium">8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMyTeam = () => (
    <div className="transition-opacity duration-500 ease-out">
      <h2 className="text-2xl font-bold mb-6">Mon Équipe - Infrastructure</h2>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold">5</span>
          </div>
          <p className="text-sm text-gray-600">Membres</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold">23</span>
          </div>
          <p className="text-sm text-gray-600">Projets actifs</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold">156</span>
          </div>
          <p className="text-sm text-gray-600">Tâches terminées</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold">94%</span>
          </div>
          <p className="text-sm text-gray-600">Performance</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Membres de l'équipe</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-3 gap-6">
            {[
              {
                name: "Marie Martin",
                role: "Team Lead",
                status: "En ligne",
                avatar: "MM",
              },
              {
                name: "Jean Dupont",
                role: "Senior Engineer",
                status: "En ligne",
                avatar: "JD",
              },
              {
                name: "Pierre Durand",
                role: "DevOps",
                status: "Absent",
                avatar: "PD",
              },
              {
                name: "Sophie Bernard",
                role: "SysAdmin",
                status: "En ligne",
                avatar: "SB",
              },
              {
                name: "Lucas Petit",
                role: "Network Admin",
                status: "En réunion",
                avatar: "LP",
              },
            ].map((member, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    className="w-12 h-12 rounded-full"
                    src={`https://ui-avatars.com/api/?name=${member.name}&background=random`}
                    alt={member.name}
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{member.name}</h4>
                    <p className="text-sm text-gray-500">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      member.status === "En ligne"
                        ? "bg-green-100 text-green-700"
                        : member.status === "Absent"
                        ? "bg-gray-100 text-gray-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {member.status}
                  </span>
                  <button className="text-blue-600 hover:text-blue-700">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <h1 className="font-bold text-3xl">Version Création objet</h1>
      {/* Modals */}
      {showFieldConfig && renderFieldConfiguration(showFieldConfig)}
      {renderInviteModal()}
      {renderCreateModals()}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur-lg bg-opacity-95">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  DSIBOX
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
                className="px-3 py-1 border border-gray-200 rounded-lg text-sm"
              >
                <option value="admin">Admin</option>
                <option value="user">Utilisateur</option>
              </select>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Recherche globale..."
                  className="px-4 py-2 pr-10 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <img
                  className="w-10 h-10 rounded-full"
                  src="https://ui-avatars.com/api/?name=Admin+User&background=667eea&color=fff"
                  alt="User"
                />
                <div>
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-gray-500">
                    {userRole === "admin" ? "Super Admin" : "Utilisateur"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarCollapsed ? "w-20" : "w-64"
          } bg-white border-r border-gray-200 min-h-screen transition-all duration-300 sticky top-16`}
        >
          <nav className="p-4">
            <div className="space-y-1">
              <button
                onClick={() => {
                  setCurrentPage("home");
                  setSelectedModule(null);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === "home"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Home className="w-5 h-5" />
                {!sidebarCollapsed && <span>Accueil</span>}
              </button>

              {/* Section Administration (Admin seulement) */}
              {userRole === "admin" && (
                <>
                  <div className="pt-4 pb-2">
                    <button
                      onClick={() =>
                        setExpandedMenus({
                          ...expandedMenus,
                          administration: !expandedMenus.administration,
                        })
                      }
                      className="w-full flex items-center justify-between px-3 py-1 text-xs font-semibold text-gray-400 uppercase hover:text-gray-600"
                    >
                      {!sidebarCollapsed && <span>Administration</span>}
                      {!sidebarCollapsed &&
                        (expandedMenus.administration ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        ))}
                    </button>
                  </div>

                  {expandedMenus.administration && (
                    <div className="space-y-1">
                      <button
                        onClick={() => setCurrentPage("manage-objects")}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          currentPage === "manage-objects"
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Database className="w-5 h-5" />
                        {!sidebarCollapsed && <span>Gestion des Objets</span>}
                      </button>

                      <button
                        onClick={() => setCurrentPage("manage-modules")}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          currentPage === "manage-modules"
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Package className="w-5 h-5" />
                        {!sidebarCollapsed && <span>Gestion des Modules</span>}
                      </button>

                      <button
                        onClick={() => setCurrentPage("manage-tenants")}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          currentPage === "manage-tenants"
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Building className="w-5 h-5" />
                        {!sidebarCollapsed && <span>Gestion des Tenants</span>}
                      </button>

                      <button
                        onClick={() => setCurrentPage("manage-users")}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          currentPage === "manage-users"
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Users className="w-5 h-5" />
                        {!sidebarCollapsed && (
                          <span>Gestion des Utilisateurs</span>
                        )}
                      </button>

                      <button
                        onClick={() => setCurrentPage("manage-teams")}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          currentPage === "manage-teams"
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <UserCog className="w-5 h-5" />
                        {!sidebarCollapsed && <span>Gestion des Équipes</span>}
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* Section Gestion (Tous les utilisateurs) */}
              <div className="pt-4 pb-2">
                <button
                  onClick={() =>
                    setExpandedMenus({
                      ...expandedMenus,
                      gestion: !expandedMenus.gestion,
                    })
                  }
                  className="w-full flex items-center justify-between px-3 py-1 text-xs font-semibold text-gray-400 uppercase hover:text-gray-600"
                >
                  {!sidebarCollapsed && <span>Gestion</span>}
                  {!sidebarCollapsed &&
                    (expandedMenus.gestion ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    ))}
                </button>
              </div>

              {expandedMenus.gestion && (
                <div className="space-y-1">
                  <button
                    onClick={() =>
                      setExpandedMenus({
                        ...expandedMenus,
                        modules: !expandedMenus.modules,
                      })
                    }
                    className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <Grid className="w-5 h-5" />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1 text-left">Mes Modules</span>
                        {expandedMenus.modules ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </>
                    )}
                  </button>

                  {expandedMenus.modules && !sidebarCollapsed && (
                    <div className="ml-8 space-y-1">
                      {modules.map((module) => (
                        <button
                          key={module.id}
                          onClick={() => {
                            setSelectedModule(module);
                            setCurrentPage("module");
                          }}
                          className="w-full text-left px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded"
                        >
                          {module.name}
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setCurrentPage("my-team")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "my-team"
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Mon Équipe</span>}
                  </button>

                  <button
                    onClick={() => setCurrentPage("my-account")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "my-account"
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <UserCheck className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Mon Compte</span>}
                  </button>
                </div>
              )}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {currentPage === "home" && (
            <div className="transition-opacity duration-500 ease-out">
              <h2 className="text-2xl font-bold mb-6">Tableau de bord</h2>
              <div className="grid grid-cols-3 gap-6">
                {modules.map((module) => (
                  <div
                    key={module.id}
                    className="bg-white rounded-xl shadow-lg p-6 cursor-pointer transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${module.color} p-3 rounded-lg`}>
                        <module.icon className="w-8 h-8 text-white" />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (module.id === "projects")
                            setCreateModalType("project");
                          else if (module.id === "apps")
                            setCreateModalType("application");
                          else if (module.id === "risks")
                            setCreateModalType("risk");
                          else if (module.id === "contracts")
                            setCreateModalType("contract");
                          else if (module.id === "timesheet")
                            setCreateModalType("timesheet");
                          else if (module.id === "news")
                            setCreateModalType("article");
                          else if (module.id === "chat")
                            setCreateModalType("conversation");
                          setShowCreateModal(true);
                        }}
                        className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {module.name}
                    </h3>
                    <div className="text-sm text-gray-500">
                      {Object.entries(module.metrics)
                        .slice(0, 3)
                        .map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span>{key}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentPage === "manage-objects" && renderObjectManagement()}
          {currentPage === "create-object" && renderObjectCreation()}
          {currentPage === "manage-teams" && renderTeamManagement()}
          {currentPage === "my-account" && renderMyAccount()}
          {currentPage === "my-team" && renderMyTeam()}

          {currentPage === "manage-users" && (
            <div className="transition-opacity duration-500 ease-out">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestion des Utilisateurs</h2>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowInviteModal(true)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    Inviter
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Créer un compte
                  </button>
                </div>
              </div>
              {/* Contenu existant de la gestion des utilisateurs */}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
