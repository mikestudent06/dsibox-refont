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
  Workflow,
  Shield,
  Building,
  UserPlus,
  Palette,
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
  ToggleLeft,
  CalendarDays,
  Mail,
  Phone,
  FileCode,
  GitBranch,
  PlayCircle,
  PauseCircle,
  Settings2,
  Bot,
  MessageCircle,
  Gauge,
  Target,
  ChevronLeft,
  Copy,
  Move,
  MoreVertical,
  Folder,
  ArrowRight,
  CheckSquare,
  Circle,
} from "lucide-react";

export const Dsibox17B = () => {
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

  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    return () => {
      document.body.style.background = "";
    };
  }, []);

  const modules = [
    {
      id: "support",
      name: "Support IT",
      icon: MessageSquare,
      color: "bg-blue-500",
      tickets: 247,
      tasks: 89,
    },
    {
      id: "projects",
      name: "Gestion de Projets",
      icon: Briefcase,
      color: "bg-green-500",
      projects: 12,
    },
    {
      id: "apps",
      name: "Référentiel Applications",
      icon: Grid,
      color: "bg-purple-500",
      apps: 156,
    },
    {
      id: "risks",
      name: "Gestion des Risques",
      icon: AlertTriangle,
      color: "bg-red-500",
      risks: 23,
    },
    {
      id: "contracts",
      name: "Contrats IT",
      icon: FileSignature,
      color: "bg-indigo-500",
      contracts: 45,
    },
    {
      id: "mapping",
      name: "Cartographie SI",
      icon: Map,
      color: "bg-cyan-500",
      systems: 78,
    },
  ];

  const tickets = [
    {
      id: "TK-2024-001",
      title: "Problème connexion VPN",
      status: "En cours",
      priority: "Haute",
      assignee: "Jean Dupont",
      team: "Infra",
      created: "2024-01-10",
    },
    {
      id: "TK-2024-002",
      title: "Installation logiciel",
      status: "Nouveau",
      priority: "Moyenne",
      assignee: "Marie Martin",
      team: "Support",
      created: "2024-01-11",
    },
    {
      id: "TK-2024-003",
      title: "Erreur serveur mail",
      status: "Résolu",
      priority: "Critique",
      assignee: "Pierre Durand",
      team: "Infra",
      created: "2024-01-09",
    },
  ];

  const tasks = [
    {
      id: "TSK-001",
      ticketId: "TK-2024-001",
      title: "Vérifier configuration VPN",
      status: "En cours",
      assignee: "Jean Dupont",
      dueDate: "2024-01-15",
      progress: 60,
    },
    {
      id: "TSK-002",
      ticketId: "TK-2024-001",
      title: "Redémarrer service VPN",
      status: "Terminé",
      assignee: "Jean Dupont",
      dueDate: "2024-01-14",
      progress: 100,
    },
    {
      id: "TSK-003",
      ticketId: "TK-2024-002",
      title: "Préparer poste utilisateur",
      status: "À faire",
      assignee: "Marie Martin",
      dueDate: "2024-01-16",
      progress: 0,
    },
    {
      id: "TSK-004",
      ticketId: "TK-2024-002",
      title: "Installer suite Office",
      status: "En cours",
      assignee: "Marie Martin",
      dueDate: "2024-01-17",
      progress: 30,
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
  ];

  const renderNewTicketModal = () => (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center transition-opacity duration-300 ${
        showNewTicketModal ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`bg-white rounded-xl shadow-2xl w-3/4 max-w-4xl max-h-[90vh] overflow-y-auto transform transition-transform duration-300 ${
          showNewTicketModal ? "translate-y-0" : "translate-y-4"
        }`}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Nouveau Ticket</h2>
          <button
            onClick={() => setShowNewTicketModal(false)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre du ticket *
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Décrivez brièvement le problème"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie *
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option>Incident</option>
                <option>Demande de service</option>
                <option>Changement</option>
                <option>Problème</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priorité *
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option>Basse</option>
                <option>Moyenne</option>
                <option>Haute</option>
                <option>Critique</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assigner à
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option>Non assigné</option>
                <option>Jean Dupont</option>
                <option>Marie Martin</option>
                <option>Pierre Durand</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Équipe
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option>Support Niveau 1</option>
                <option>Infrastructure</option>
                <option>Applications</option>
                <option>Sécurité</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description détaillée *
              </label>
              <textarea
                rows="6"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Décrivez le problème en détail..."
              ></textarea>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pièces jointes
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">
                  Glissez vos fichiers ici ou cliquez pour parcourir
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Formats acceptés: PDF, JPG, PNG, DOC (Max 10MB)
                </p>
              </div>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ajoutez des tags séparés par des virgules"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowNewTicketModal(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Save className="w-4 h-4" />
              Créer le ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNewTaskModal = () => (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center transition-opacity duration-300 ${
        showNewTaskModal ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`bg-white rounded-xl shadow-2xl w-2/3 max-w-3xl max-h-[85vh] overflow-y-auto transform transition-transform duration-300 ${
          showNewTaskModal ? "translate-y-0" : "translate-y-4"
        }`}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Nouvelle Tâche</h2>
          <button
            onClick={() => setShowNewTaskModal(false)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ticket associé *
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                {tickets.map((ticket) => (
                  <option key={ticket.id} value={ticket.id}>
                    {ticket.id} - {ticket.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la tâche *
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Vérifier les logs système"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assignée à
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Non assigné</option>
                  <option>Jean Dupont</option>
                  <option>Marie Martin</option>
                  <option>Pierre Durand</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date d'échéance
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priorité
              </label>
              <div className="flex gap-3">
                {["Basse", "Normale", "Haute", "Urgente"].map((priority) => (
                  <label
                    key={priority}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="priority"
                      className="text-blue-600"
                    />
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        priority === "Urgente"
                          ? "bg-red-100 text-red-700"
                          : priority === "Haute"
                          ? "bg-orange-100 text-orange-700"
                          : priority === "Normale"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {priority}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Détaillez les actions à réaliser..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Temps estimé
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="2"
                />
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>heures</option>
                  <option>jours</option>
                  <option>semaines</option>
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">
                  Tâche bloquante pour la résolution du ticket
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowNewTaskModal(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Créer la tâche
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHomePage = () => (
    <div className="transition-opacity duration-500 ease-out">
      {/* Header avec statistiques */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Tickets Ouverts</p>
              <p className="text-3xl font-bold text-gray-800">247</p>
              <p className="text-green-500 text-sm mt-2">↑ 12% ce mois</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Projets Actifs</p>
              <p className="text-3xl font-bold text-gray-800">12</p>
              <p className="text-green-500 text-sm mt-2">3 à livrer ce mois</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Disponibilité Services</p>
              <p className="text-3xl font-bold text-gray-800">99.8%</p>
              <p className="text-green-500 text-sm mt-2">SLA respecté</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Server className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Satisfaction</p>
              <p className="text-3xl font-bold text-gray-800">4.7/5</p>
              <p className="text-green-500 text-sm mt-2">↑ 0.3 pts</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Modules */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Mes Modules</h2>
        <div className="grid grid-cols-3 gap-6">
          {modules.map((module) => (
            <div
              key={module.id}
              onClick={() => {
                setSelectedModule(module);
                setCurrentPage("module");
              }}
              className="bg-white rounded-xl shadow-lg p-6 cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${module.color} p-3 rounded-lg`}>
                  <module.icon className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {module.name}
              </h3>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                {module.tickets && <span>{module.tickets} tickets</span>}
                {module.projects && <span>{module.projects} projets</span>}
                {module.apps && <span>{module.apps} apps</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Widgets */}
      <div className="grid grid-cols-2 gap-6">
        {/* Fil d'actualité */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Dernières Actualités
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Bell className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  Maintenance planifiée
                </p>
                <p className="text-xs text-gray-500">
                  Serveur mail - Ce weekend
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="bg-green-100 p-2 rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  Migration Cloud terminée
                </p>
                <p className="text-xs text-gray-500">
                  Application CRM - Il y a 2 heures
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* État des serveurs */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            État des Serveurs
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">
                  Serveur Web Principal
                </span>
              </div>
              <span className="text-xs text-gray-500">99.9%</span>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Base de Données</span>
              </div>
              <span className="text-xs text-gray-500">100%</span>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Serveur Mail</span>
              </div>
              <span className="text-xs text-gray-500">98.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTasksList = () => (
    <div className="bg-white rounded-xl shadow-lg">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une tâche..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>Filtres</span>
            </button>
          </div>
          <button
            onClick={() => setShowNewTaskModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Nouvelle tâche</span>
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      task.status === "Terminé"
                        ? "bg-green-100"
                        : task.status === "En cours"
                        ? "bg-blue-100"
                        : "bg-gray-100"
                    }`}
                  >
                    {task.status === "Terminé" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : task.status === "En cours" ? (
                      <Clock className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">{task.title}</h4>
                    <p className="text-sm text-gray-500">
                      Ticket: {task.ticketId}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Échéance</p>
                    <p className="text-sm font-medium">{task.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      className="w-8 h-8 rounded-full"
                      src={`https://ui-avatars.com/api/?name=${task.assignee}&background=random`}
                      alt={task.assignee}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">Progression</span>
                  <span className="text-xs font-medium">{task.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      task.progress === 100
                        ? "bg-green-500"
                        : task.progress > 50
                        ? "bg-blue-500"
                        : task.progress > 0
                        ? "bg-yellow-500"
                        : "bg-gray-300"
                    }`}
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderParametersDetail = () => {
    const parameters = [
      {
        id: "ticket-status",
        name: "Statuts des tickets",
        icon: Tag,
        items: [
          "Nouveau",
          "En cours",
          "En attente",
          "Résolu",
          "Fermé",
          "Annulé",
        ],
      },
      {
        id: "task-status",
        name: "Statuts des tâches",
        icon: CheckCircle,
        items: ["À faire", "En cours", "En revue", "Terminé", "Bloqué"],
      },
      {
        id: "teams",
        name: "Équipes d'assistance",
        icon: Users,
        items: [
          "Support Niveau 1",
          "Support Niveau 2",
          "Infrastructure",
          "Applications",
          "Sécurité",
        ],
      },
      {
        id: "sla",
        name: "Politiques SLA",
        icon: Clock,
        items: [
          "Standard (8h)",
          "Premium (4h)",
          "VIP (1h)",
          "Critique (30min)",
        ],
      },
      {
        id: "templates",
        name: "Réponses pré-enregistrées",
        icon: FileText,
        items: [
          "Accusé de réception",
          "Demande d'informations",
          "Solution standard VPN",
          "Résolution ticket",
        ],
      },
      {
        id: "ai-agent",
        name: "Agent IA",
        icon: Bot,
        settings: {
          status: "Actif",
          autoResponse: true,
          categorization: true,
          suggestions: true,
        },
      },
    ];

    if (!selectedParameter) {
      return (
        <div className="grid grid-cols-2 gap-6">
          {parameters.map((param) => (
            <div
              key={param.id}
              onClick={() => setSelectedParameter(param)}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <param.icon className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {param.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {param.items
                        ? `${param.items.length} éléments`
                        : "Configuration"}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedParameter(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-semibold">
                {selectedParameter.name}
              </h3>
            </div>
            {selectedParameter.items && (
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Ajouter
              </button>
            )}
          </div>
        </div>

        <div className="p-6">
          {selectedParameter.items ? (
            <div className="space-y-3">
              {selectedParameter.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                    <span className="font-medium">{item}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">Statut de l'agent</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">Réponse automatique</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">Catégorisation automatique</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">Suggestions intelligentes</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderModulePage = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Home className="w-4 h-4" />
          <span>/</span>
          <span className="text-gray-800 font-medium">
            {selectedModule?.name}
          </span>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-gray-200">
          {["dashboard", "tickets", "tasks", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setSelectedParameter(null);
              }}
              className={`px-6 py-3 font-medium transition-all ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "dashboard" && "Tableau de bord"}
              {tab === "tickets" && "Tickets"}
              {tab === "tasks" && "Tâches"}
              {tab === "settings" && "Paramètres"}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "dashboard" && (
        <div className="space-y-6">
          {/* KPIs du module */}
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <p className="text-blue-100 text-sm mb-2">Tickets ce mois</p>
              <p className="text-3xl font-bold">247</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 bg-blue-400 bg-opacity-30 rounded-full h-2">
                  <div className="bg-white rounded-full h-2 w-3/4"></div>
                </div>
                <span className="text-xs">75%</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <p className="text-green-100 text-sm mb-2">Résolution moyenne</p>
              <p className="text-3xl font-bold">2.4h</p>
              <p className="text-green-100 text-xs mt-2">
                ↓ 30min vs mois dernier
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <p className="text-purple-100 text-sm mb-2">
                Taux de satisfaction
              </p>
              <p className="text-3xl font-bold">94%</p>
              <p className="text-purple-100 text-xs mt-2">Sur 180 réponses</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
              <p className="text-orange-100 text-sm mb-2">SLA respecté</p>
              <p className="text-3xl font-bold">98.5%</p>
              <p className="text-orange-100 text-xs mt-2">Objectif: 95%</p>
            </div>
          </div>

          {/* Graphiques */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">
                Évolution des tickets
              </h3>
              <div className="h-48 flex items-end justify-between gap-2">
                {[65, 45, 78, 52, 88, 72, 95, 60, 75, 85, 70, 90].map(
                  (height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t hover:from-blue-600 hover:to-blue-400 transition-all cursor-pointer"
                      style={{ height: `${height}%` }}
                    ></div>
                  )
                )}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Jan</span>
                <span>Fév</span>
                <span>Mar</span>
                <span>Avr</span>
                <span>Mai</span>
                <span>Jun</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">
                Répartition par priorité
              </h3>
              <div className="flex items-center justify-center h-48">
                <div className="relative w-40 h-40">
                  <div
                    className="absolute inset-0 bg-red-500 rounded-full"
                    style={{
                      clipPath:
                        "polygon(50% 50%, 50% 0%, 85% 0%, 85% 100%, 50% 100%)",
                    }}
                  ></div>
                  <div
                    className="absolute inset-0 bg-orange-500 rounded-full"
                    style={{
                      clipPath:
                        "polygon(50% 50%, 85% 0%, 100% 0%, 100% 100%, 85% 100%)",
                    }}
                  ></div>
                  <div
                    className="absolute inset-0 bg-yellow-500 rounded-full"
                    style={{
                      clipPath:
                        "polygon(50% 50%, 100% 35%, 100% 100%, 50% 100%)",
                    }}
                  ></div>
                  <div
                    className="absolute inset-0 bg-green-500 rounded-full"
                    style={{
                      clipPath:
                        "polygon(50% 50%, 100% 65%, 100% 100%, 65% 100%, 50% 100%)",
                    }}
                  ></div>
                  <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold">247</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-sm">Critique (12%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm">Haute (28%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span className="text-sm">Moyenne (35%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm">Basse (25%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "tickets" && (
        <div className="bg-white rounded-xl shadow-lg">
          {/* Toolbar */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un ticket..."
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Filter className="w-4 h-4" />
                  <span>Filtres</span>
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded ${
                      viewMode === "list"
                        ? "bg-white shadow"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("kanban")}
                    className={`p-2 rounded ${
                      viewMode === "kanban"
                        ? "bg-white shadow"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <Kanban className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("table")}
                    className={`p-2 rounded ${
                      viewMode === "table"
                        ? "bg-white shadow"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <Table className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => setShowNewTicketModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Nouveau ticket</span>
                </button>
              </div>
            </div>
          </div>

          {/* Liste des tickets */}
          {viewMode === "list" && (
            <div className="divide-y divide-gray-200">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-2 h-12 rounded-full ${
                          ticket.priority === "Critique"
                            ? "bg-red-500"
                            : ticket.priority === "Haute"
                            ? "bg-orange-500"
                            : ticket.priority === "Moyenne"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                      ></div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-semibold text-gray-800">
                            {ticket.id}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              ticket.status === "Nouveau"
                                ? "bg-blue-100 text-blue-700"
                                : ticket.status === "En cours"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {ticket.status}
                          </span>
                        </div>
                        <p className="text-gray-700">{ticket.title}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span>Assigné à: {ticket.assignee}</span>
                          <span>Équipe: {ticket.team}</span>
                          <span>Créé le: {ticket.created}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {viewMode === "kanban" && (
            <div className="p-6">
              <div className="grid grid-cols-4 gap-6">
                {["Nouveau", "En cours", "En attente", "Résolu"].map(
                  (status) => (
                    <div key={status} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-700 mb-4">
                        {status}
                      </h4>
                      <div className="space-y-3">
                        {tickets
                          .filter(
                            (t) =>
                              t.status === status ||
                              (status === "En attente" && false)
                          )
                          .map((ticket) => (
                            <div
                              key={ticket.id}
                              className="bg-white p-3 rounded-lg shadow hover:shadow-md transition-shadow cursor-move"
                            >
                              <p className="text-sm font-medium text-gray-800 mb-1">
                                {ticket.id}
                              </p>
                              <p className="text-sm text-gray-600 mb-2">
                                {ticket.title}
                              </p>
                              <div className="flex items-center justify-between">
                                <span
                                  className={`text-xs px-2 py-1 rounded ${
                                    ticket.priority === "Critique"
                                      ? "bg-red-100 text-red-700"
                                      : ticket.priority === "Haute"
                                      ? "bg-orange-100 text-orange-700"
                                      : "bg-yellow-100 text-yellow-700"
                                  }`}
                                >
                                  {ticket.priority}
                                </span>
                                <img
                                  className="w-6 h-6 rounded-full"
                                  src={`https://ui-avatars.com/api/?name=${ticket.assignee}&background=random`}
                                  alt={ticket.assignee}
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "tasks" && renderTasksList()}

      {activeTab === "settings" && (
        <div>
          <h3 className="text-lg font-semibold mb-6">Paramètres du module</h3>
          {renderParametersDetail()}
        </div>
      )}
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
                        <div className="grid grid-cols-4 gap-4">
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
                          <div className="flex items-end justify-end gap-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg">
                              <Settings2 className="w-4 h-4 text-gray-600" />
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
                    {automations.map((automation) => (
                      <div
                        key={automation.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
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
                            <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                              <option>Envoyer un email</option>
                              <option>Appeler un webhook</option>
                              <option>Créer une tâche</option>
                              <option>Mettre à jour un champ</option>
                            </select>
                          </div>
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
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 overflow-x-auto pb-4">
                      {workflowSteps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 min-w-[200px]">
                            <input
                              type="text"
                              className="w-full px-3 py-2 border border-gray-200 rounded text-sm mb-2"
                              placeholder="Nom de l'étape"
                              value={step.name}
                            />
                            <div className="flex gap-2">
                              {[
                                "bg-gray-500",
                                "bg-blue-500",
                                "bg-yellow-500",
                                "bg-green-500",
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

  const renderCreateModule = () => {
    const availableObjects = [
      { id: "tickets", name: "Tickets", type: "standard", fields: 12 },
      { id: "tasks", name: "Tâches", type: "standard", fields: 8 },
      { id: "clients", name: "Clients", type: "standard", fields: 15 },
      { id: "projects", name: "Projets", type: "standard", fields: 20 },
      { id: "documents", name: "Documents", type: "standard", fields: 10 },
      { id: "status", name: "Statuts", type: "parameter", fields: 3 },
      { id: "teams", name: "Équipes", type: "parameter", fields: 5 },
      { id: "categories", name: "Catégories", type: "parameter", fields: 4 },
    ];

    return (
      <div className="transition-opacity duration-500 ease-out">
        <h2 className="text-2xl font-bold mb-6">
          Création d'un nouveau module
        </h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">
                Configuration du module
              </h3>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du module
                  </label>
                  <input
                    type="text"
                    value={moduleConfig.name}
                    onChange={(e) =>
                      setModuleConfig({ ...moduleConfig, name: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="Ex: Gestion des incidents"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={moduleConfig.description}
                    onChange={(e) =>
                      setModuleConfig({
                        ...moduleConfig,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    rows="3"
                    placeholder="Description du module..."
                  ></textarea>
                </div>
              </div>

              <h4 className="font-semibold mb-3">Sélection des objets</h4>
              <div className="space-y-2">
                {availableObjects.map((obj) => (
                  <label
                    key={obj.id}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={selectedObjects.includes(obj.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedObjects([...selectedObjects, obj.id]);
                        } else {
                          setSelectedObjects(
                            selectedObjects.filter((id) => id !== obj.id)
                          );
                        }
                      }}
                    />
                    <div className="flex-1">
                      <span className="font-medium">{obj.name}</span>
                      <span className="text-sm text-gray-500 ml-2">
                        ({obj.fields} champs)
                      </span>
                    </div>
                    <select className="px-3 py-1 border border-gray-200 rounded text-sm">
                      <option value="standard">Standard</option>
                      <option value="parameter">Paramètre</option>
                    </select>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Aperçu du module</h3>
              {selectedObjects.length === 0 ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">
                    Sélectionnez des objets pour voir l'aperçu
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2">
                      {moduleConfig.name || "Nouveau Module"}
                    </h4>
                    <p className="text-sm text-gray-500 mb-3">
                      {moduleConfig.description || "Description du module..."}
                    </p>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-gray-600">
                        Objets inclus:
                      </p>
                      {selectedObjects.map((id) => {
                        const obj = availableObjects.find((o) => o.id === id);
                        return (
                          <div
                            key={id}
                            className="flex items-center gap-2 text-sm"
                          >
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>{obj?.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-xs font-medium text-gray-600 mb-2">
                      Pages générées:
                    </p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-gray-400" />
                        <span>Tableau de bord</span>
                      </div>
                      {selectedObjects.map((id) => {
                        const obj = availableObjects.find((o) => o.id === id);
                        return obj?.type === "standard" ? (
                          <div key={id} className="flex items-center gap-2">
                            <List className="w-4 h-4 text-gray-400" />
                            <span>Liste {obj.name}</span>
                          </div>
                        ) : null;
                      })}
                      <div className="flex items-center gap-2">
                        <Settings className="w-4 h-4 text-gray-400" />
                        <span>Paramètres</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Annuler
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Créer le module
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <h1 className="font-bold text-3xl">Version Création Module</h1>

      {/* Modals */}
      {renderNewTicketModal()}
      {renderNewTaskModal()}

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
              <div className="relative">
                <input
                  type="text"
                  placeholder="Recherche globale..."
                  className="px-4 py-2 pr-10 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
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
                  <p className="text-xs text-gray-500">Super Admin</p>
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

              <div className="pt-4 pb-2">
                {!sidebarCollapsed && (
                  <p className="px-3 text-xs font-semibold text-gray-400 uppercase">
                    Administration
                  </p>
                )}
              </div>

              <button
                onClick={() => setCurrentPage("create-object")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === "create-object"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Database className="w-5 h-5" />
                {!sidebarCollapsed && <span>Créer un objet</span>}
              </button>

              <button
                onClick={() => setCurrentPage("create-module")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === "create-module"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Package className="w-5 h-5" />
                {!sidebarCollapsed && <span>Créer un module</span>}
              </button>

              <button
                onClick={() => setCurrentPage("tenants")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === "tenants"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Building className="w-5 h-5" />
                {!sidebarCollapsed && <span>Tenants</span>}
              </button>

              <button
                onClick={() => setCurrentPage("users")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === "users"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Users className="w-5 h-5" />
                {!sidebarCollapsed && <span>Utilisateurs</span>}
              </button>

              <button
                onClick={() => setCurrentPage("personalize")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === "personalize"
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Palette className="w-5 h-5" />
                {!sidebarCollapsed && <span>Personnalisation</span>}
              </button>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {currentPage === "home" && renderHomePage()}
          {currentPage === "module" && renderModulePage()}
          {currentPage === "create-object" && renderObjectCreation()}
          {currentPage === "create-module" && renderCreateModule()}

          {/* Pages existantes */}
          {currentPage === "tenants" && (
            <div className="transition-opacity duration-500 ease-out">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestion des Tenants</h2>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Nouveau tenant
                </button>
              </div>
              <div className="bg-white rounded-xl shadow-lg">
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      {
                        name: "Production",
                        users: 150,
                        status: "Actif",
                        storage: "45 GB",
                      },
                      {
                        name: "Développement",
                        users: 25,
                        status: "Actif",
                        storage: "12 GB",
                      },
                      {
                        name: "Test",
                        users: 10,
                        status: "Maintenance",
                        storage: "5 GB",
                      },
                    ].map((tenant) => (
                      <div
                        key={tenant.name}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-gray-800">
                            {tenant.name}
                          </h4>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              tenant.status === "Actif"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {tenant.status}
                          </span>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex justify-between">
                            <span>Utilisateurs:</span>
                            <span className="font-medium">{tenant.users}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Stockage:</span>
                            <span className="font-medium">
                              {tenant.storage}
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button className="flex-1 py-1 text-sm border border-gray-200 rounded hover:bg-gray-50">
                            Configurer
                          </button>
                          <button className="flex-1 py-1 text-sm border border-gray-200 rounded hover:bg-gray-50">
                            Détails
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentPage === "users" && (
            <div className="transition-opacity duration-500 ease-out">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestion des Utilisateurs</h2>
                <div className="flex gap-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Inviter
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Créer un compte
                  </button>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          Utilisateur
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          Rôle
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          Département
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          Statut
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          Dernière connexion
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        {
                          name: "Jean Dupont",
                          email: "jean.dupont@company.com",
                          role: "Admin",
                          dept: "IT",
                          status: "Actif",
                          lastLogin: "Il y a 2h",
                        },
                        {
                          name: "Marie Martin",
                          email: "marie.martin@company.com",
                          role: "Utilisateur",
                          dept: "Finance",
                          status: "Actif",
                          lastLogin: "Il y a 1j",
                        },
                        {
                          name: "Pierre Durand",
                          email: "pierre.durand@company.com",
                          role: "Manager",
                          dept: "IT",
                          status: "Inactif",
                          lastLogin: "Il y a 7j",
                        },
                      ].map((user) => (
                        <tr key={user.email} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                className="w-10 h-10 rounded-full"
                                src={`https://ui-avatars.com/api/?name=${user.name}&background=random`}
                                alt={user.name}
                              />
                              <div>
                                <p className="font-medium text-gray-800">
                                  {user.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                  {user.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 text-sm rounded-full bg-purple-100 text-purple-700">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {user.dept}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                user.status === "Actif"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {user.lastLogin}
                          </td>
                          <td className="px-6 py-4">
                            <button className="text-gray-600 hover:text-gray-800">
                              <Edit className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {currentPage === "personalize" && (
            <div className="transition-opacity duration-500 ease-out">
              <h2 className="text-2xl font-bold mb-6">
                Personnalisation de la page d'accueil
              </h2>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      Widgets disponibles
                    </h3>
                    <div className="space-y-3">
                      {[
                        "Graphique de performance",
                        "Calendrier",
                        "Flux RSS",
                        "Météo",
                        "Horloge mondiale",
                      ].map((widget) => (
                        <div
                          key={widget}
                          className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                        >
                          <span>{widget}</span>
                          <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
                            Ajouter
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      Aperçu de la page
                    </h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 h-96">
                      <div className="grid grid-cols-2 gap-4 h-full">
                        <div className="bg-gray-100 rounded-lg animate-pulse"></div>
                        <div className="bg-gray-100 rounded-lg animate-pulse"></div>
                        <div className="bg-gray-100 rounded-lg animate-pulse"></div>
                        <div className="bg-gray-100 rounded-lg animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
