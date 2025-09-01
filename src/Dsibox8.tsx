import React, { useState, useEffect } from "react";
import * as LucideIcons from "lucide-react";

const {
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
  Sparkles,
  Key,
  Globe,
  Cpu,
  HardDrive,
  Gauge,
  Upload,
  Download,
  MapPin,
  Paperclip,
  Flag,
  Info,
  ExternalLink,
  Star,
  UserX,
  Building2,
  Volume2,
  FileCode,
  Camera,
  Sliders,
  CheckCheck,
  ToggleLeft,
  LogIn,
  Rocket,
  ArrowUpRight,
  Sparkle,
  Crown,
} = LucideIcons;

export const Dsibox8 = () => {
  const [currentPage, setCurrentPage] = useState("presentation");
  const [selectedModule, setSelectedModule] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [viewMode, setViewMode] = useState("list");
  const [expandedMenus, setExpandedMenus] = useState({
    administration: false,
    gestion: false,
    modules: false,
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
  const [currentObjectPage, setCurrentObjectPage] = useState(null);
  const [selectedObjectId, setSelectedObjectId] = useState(null);
  const [formData, setFormData] = useState({});
  const [showCreateObjectModal, setShowCreateObjectModal] = useState(false);
  const [showCreateModuleModal, setShowCreateModuleModal] = useState(false);
  const [showCreateTenantModal, setShowCreateTenantModal] = useState(false);
  const [moduleSettingsTab, setModuleSettingsTab] = useState("general");
  const [viewingObject, setViewingObject] = useState(null);
  const [objectDetailTab, setObjectDetailTab] = useState("details");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [companyData, setCompanyData] = useState({
    name: "",
    domain: "",
    size: "",
    industry: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    user: "all",
    team: "all",
    status: "all",
    dateFrom: "",
    dateTo: "",
  });
  const [selectedModuleFilter, setSelectedModuleFilter] = useState("all");
  const [viewObjectsMode, setViewObjectsMode] = useState("structure");

  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #E8F4F8 0%, #F0F8FF 100%)";
    return () => {
      document.body.style.background = "";
    };
  }, []);

  const colors = {
    primary: "#1E40AF",
    primaryLight: "#3B82F6",
    primaryDark: "#1E3A8A",
    accent: "#60A5FA",
    success: "#10B981",
    warning: "#F59E0B",
    danger: "#EF4444",
    info: "#8B5CF6",
    neutral: "#6B7280",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    border: "#E5E7EB",
  };

  const modules = [
    {
      id: "support",
      name: "Support IT",
      icon: MessageSquare,
      color: colors.primary,
      gradient: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`,
      objects: [
        { id: "tickets", name: "Tickets", icon: MessageSquare, count: 247 },
        { id: "tasks", name: "Tâches", icon: CheckSquare, count: 89 },
        {
          id: "knowledge",
          name: "Base de connaissances",
          icon: Book,
          count: 156,
        },
      ],
      metrics: { tickets: 247, resolved: 89, satisfaction: 94 },
    },
    {
      id: "projects",
      name: "Gestion de Projets",
      icon: Briefcase,
      color: colors.primaryLight,
      gradient: `linear-gradient(135deg, ${colors.primaryLight} 0%, ${colors.accent} 100%)`,
      objects: [
        { id: "projects", name: "Projets", icon: Folder, count: 12 },
        { id: "milestones", name: "Jalons", icon: Target, count: 45 },
        { id: "resources", name: "Ressources", icon: Users, count: 23 },
        { id: "gantt", name: "Gantt", icon: BarChart3, count: 8 },
      ],
      metrics: { active: 12, completed: 45, onTime: 78 },
    },
    {
      id: "apps",
      name: "Référentiel Applications",
      icon: Grid,
      color: colors.info,
      gradient: `linear-gradient(135deg, ${colors.info} 0%, #A78BFA 100%)`,
      objects: [
        { id: "applications", name: "Applications", icon: Grid, count: 156 },
        { id: "licenses", name: "Licences", icon: Key, count: 2340 },
        { id: "dependencies", name: "Dépendances", icon: Link, count: 89 },
        { id: "versions", name: "Versions", icon: GitBranch, count: 423 },
      ],
      metrics: { total: 156, critical: 23, upToDate: 134 },
    },
    {
      id: "risks",
      name: "Gestion des Risques",
      icon: AlertTriangle,
      color: colors.warning,
      gradient: `linear-gradient(135deg, ${colors.warning} 0%, #FBBF24 100%)`,
      objects: [
        { id: "risks", name: "Risques", icon: AlertTriangle, count: 54 },
        { id: "controls", name: "Contrôles", icon: Shield, count: 89 },
        { id: "incidents", name: "Incidents", icon: AlertCircle, count: 12 },
        { id: "audits", name: "Audits", icon: FileCheck, count: 8 },
      ],
      metrics: { high: 5, medium: 18, low: 31 },
    },
    {
      id: "contracts",
      name: "Contrats IT",
      icon: FileSignature,
      color: colors.accent,
      gradient: `linear-gradient(135deg, ${colors.accent} 0%, #93C5FD 100%)`,
      objects: [
        { id: "contracts", name: "Contrats", icon: FileSignature, count: 45 },
        { id: "suppliers", name: "Fournisseurs", icon: Building, count: 23 },
        { id: "renewals", name: "Renouvellements", icon: RefreshCw, count: 8 },
        { id: "costs", name: "Coûts", icon: DollarSign, count: 45 },
      ],
      metrics: { active: 45, expiring: 8, totalValue: "2.4M€" },
    },
    {
      id: "timesheet",
      name: "Feuille de Temps",
      icon: Clock3,
      color: colors.success,
      gradient: `linear-gradient(135deg, ${colors.success} 0%, #34D399 100%)`,
      objects: [
        { id: "timesheets", name: "Feuilles", icon: Clock3, count: 1250 },
        { id: "activities", name: "Activités", icon: Activity, count: 89 },
        { id: "reports", name: "Rapports", icon: FileText, count: 34 },
        { id: "validation", name: "Validation", icon: CheckCircle, count: 12 },
      ],
      metrics: { hours: 1250, projects: 23, pending: 12 },
    },
  ];

  const getModuleObjectsData = (moduleId, objectId) => {
    const data = {
      support: {
        tickets: [
          {
            id: "TK-001",
            title: "VPN ne fonctionne pas",
            status: "En cours",
            priority: "Haute",
            assignee: "Jean D.",
            team: "Infra",
            created: "10/01/2024",
            description: "Le VPN ne fonctionne pas depuis ce matin",
            requester: "Marie Laurent",
            category: "Réseau",
            sla: "4h",
            timeSpent: "2h30",
          },
          {
            id: "TK-002",
            title: "Installation Office",
            status: "Nouveau",
            priority: "Moyenne",
            assignee: "Marie M.",
            team: "Support",
            created: "11/01/2024",
            description: "Besoin d'installer Office sur nouveau poste",
            requester: "Paul Durand",
            category: "Logiciel",
            sla: "8h",
            timeSpent: "0h",
          },
          {
            id: "TK-003",
            title: "Erreur serveur mail",
            status: "Résolu",
            priority: "Critique",
            assignee: "Pierre D.",
            team: "Infra",
            created: "09/01/2024",
            description: "Le serveur mail ne répond plus",
            requester: "Direction",
            category: "Infrastructure",
            sla: "2h",
            timeSpent: "3h45",
          },
        ],
        tasks: [
          {
            id: "TSK-001",
            title: "Vérifier logs VPN",
            status: "En cours",
            ticketId: "TK-001",
            assignee: "Jean D.",
            team: "Infra",
            dueDate: "15/01/2024",
            progress: 60,
            description: "Analyser les logs du serveur VPN",
            estimatedTime: "2h",
            actualTime: "1h30",
          },
          {
            id: "TSK-002",
            title: "Redémarrer service",
            status: "Terminé",
            ticketId: "TK-001",
            assignee: "Jean D.",
            team: "Support",
            dueDate: "14/01/2024",
            progress: 100,
            description: "Redémarrage du service VPN",
            estimatedTime: "30m",
            actualTime: "15m",
          },
          {
            id: "TSK-003",
            title: "Tester connexion",
            status: "Nouveau",
            ticketId: "TK-001",
            assignee: "Marie M.",
            team: "Support",
            dueDate: "15/01/2024",
            progress: 0,
            description: "Tester avec utilisateur",
            estimatedTime: "1h",
            actualTime: "0m",
          },
        ],
      },
      projects: {
        projects: [
          {
            id: "PRJ-001",
            name: "Migration Cloud",
            status: "En cours",
            manager: "Pierre L.",
            team: "Cloud",
            deadline: "30/03/2024",
            budget: "150k€",
            completion: 65,
            description: "Migration complète vers infrastructure cloud",
            client: "Direction IT",
            priority: "Haute",
            startDate: "01/01/2024",
          },
          {
            id: "PRJ-002",
            name: "Refonte CRM",
            status: "Planifié",
            manager: "Sophie R.",
            team: "Dev",
            deadline: "15/06/2024",
            budget: "200k€",
            completion: 15,
            description: "Modernisation du système CRM",
            client: "Service Commercial",
            priority: "Moyenne",
            startDate: "01/04/2024",
          },
        ],
      },
    };

    return data[moduleId]?.[objectId] || [];
  };

  const tenants = [
    {
      id: "TNT-001",
      name: "Groupe Alpha",
      domain: "alpha-corp.com",
      users: 450,
      modules: 6,
      storage: "125 GB",
      status: "Actif",
      created: "01/01/2023",
      plan: "Enterprise",
    },
    {
      id: "TNT-002",
      name: "Beta Industries",
      domain: "beta-ind.com",
      users: 230,
      modules: 4,
      storage: "65 GB",
      status: "Actif",
      created: "15/03/2023",
      plan: "Business",
    },
    {
      id: "TNT-003",
      name: "Gamma Tech",
      domain: "gamma-tech.io",
      users: 85,
      modules: 3,
      storage: "32 GB",
      status: "Trial",
      created: "10/12/2023",
      plan: "Starter",
    },
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Jean Dupont",
      role: "Chef de projet",
      email: "jean.dupont@company.com",
      phone: "+33 6 12 34 56 78",
      status: "online",
      avatar: "JD",
      skills: ["Management", "Agile", "ITIL"],
      projects: 3,
      tasks: 12,
      department: "IT",
    },
    {
      id: 2,
      name: "Marie Martin",
      role: "Développeur Senior",
      email: "marie.martin@company.com",
      phone: "+33 6 98 76 54 32",
      status: "busy",
      avatar: "MM",
      skills: ["React", "Node.js", "Python"],
      projects: 2,
      tasks: 8,
      department: "Dev",
    },
    {
      id: 3,
      name: "Pierre Durand",
      role: "Admin Système",
      email: "pierre.durand@company.com",
      phone: "+33 6 11 22 33 44",
      status: "offline",
      avatar: "PD",
      skills: ["Linux", "Docker", "AWS"],
      projects: 1,
      tasks: 5,
      department: "Infra",
    },
    {
      id: 4,
      name: "Sophie Bernard",
      role: "Analyste",
      email: "sophie.bernard@company.com",
      phone: "+33 6 55 66 77 88",
      status: "online",
      avatar: "SB",
      skills: ["SQL", "Power BI", "Excel"],
      projects: 2,
      tasks: 15,
      department: "Data",
    },
  ];

  const renderPresentationPage = () => {
    if (isAuthenticated) {
      return renderHomePage();
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
        <h1 className="font-bold text-3xl text-white ">Version page accueil</h1>

        {/* Header */}
        <header className="px-8 py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur"></div>
                <Layers className="absolute inset-0 m-auto w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">DSIBOX</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentPage("login")}
                className="px-6 py-2 text-white hover:text-blue-200 transition-colors"
              >
                Se connecter
              </button>
              <button
                onClick={() => setCurrentPage("onboarding")}
                className="px-6 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                Démarrer gratuitement
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="px-8 py-20">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700/30 backdrop-blur rounded-full text-blue-200 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>La plateforme No-Code pour votre DSI</span>
            </div>
            <h2 className="text-6xl font-bold text-white mb-6">
              Transformez votre gestion IT
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Sans une ligne de code
              </span>
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
              Créez, personnalisez et déployez vos applications métiers en
              quelques clics. Support IT, gestion de projets, référentiel
              d'applications... Tout est possible avec DSIBOX.
            </p>
            <div className="flex items-center gap-4 justify-center">
              <button
                onClick={() => setCurrentPage("onboarding")}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transition-all transform hover:scale-105"
              >
                Essai gratuit 30 jours
                <ArrowRight className="inline ml-2 w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all">
                Voir la démo
                <PlayCircle className="inline ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-8 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-3 gap-8">
              {[
                {
                  icon: Rocket,
                  title: "Déploiement rapide",
                  desc: "Lancez vos applications en quelques minutes",
                },
                {
                  icon: Shield,
                  title: "Sécurité maximale",
                  desc: "Conformité RGPD et ISO 27001",
                },
                {
                  icon: Users,
                  title: "Multi-tenant",
                  desc: "Gérez plusieurs organisations facilement",
                },
                {
                  icon: Zap,
                  title: "Automatisations",
                  desc: "Workflows et webhooks intégrés",
                },
                {
                  icon: BarChart3,
                  title: "Analytics avancés",
                  desc: "Tableaux de bord temps réel",
                },
                {
                  icon: Globe,
                  title: "API complète",
                  desc: "Intégration avec vos outils existants",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all"
                >
                  <feature.icon className="w-12 h-12 text-blue-400 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-blue-200">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modules Preview */}
        <section className="px-8 py-20">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-4xl font-bold text-white text-center mb-12">
              Des modules prêts à l'emploi
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {modules.slice(0, 6).map((module) => (
                <div
                  key={module.id}
                  className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ background: module.gradient }}
                    >
                      <module.icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">
                      {module.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-blue-200">
                    {Object.entries(module.metrics)
                      .slice(0, 2)
                      .map(([key, value]) => (
                        <span key={key}>
                          {value} {key}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-8 py-20">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Prêt à transformer votre DSI ?
            </h3>
            <p className="text-xl text-blue-100 mb-8">
              Rejoignez plus de 500 entreprises qui font confiance à DSIBOX
            </p>
            <button
              onClick={() => setCurrentPage("onboarding")}
              className="px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Commencer maintenant
            </button>
          </div>
        </section>
      </div>
    );
  };

  const renderOnboardingPage = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
          {/* Progress Bar */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    onboardingStep >= step
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step}
                </div>
                {step < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      onboardingStep > step ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Company Info */}
          {onboardingStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Créez votre espace entreprise
                </h2>
                <p className="text-gray-600">
                  Configurez votre tenant DSIBOX en quelques étapes
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l'entreprise *
                </label>
                <input
                  type="text"
                  value={companyData.name}
                  onChange={(e) =>
                    setCompanyData({ ...companyData, name: e.target.value })
                  }
                  placeholder="Ex: Acme Corporation"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Domaine *
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={companyData.domain}
                    onChange={(e) =>
                      setCompanyData({ ...companyData, domain: e.target.value })
                    }
                    placeholder="acme-corp"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="text-gray-500">.dsibox.io</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Taille de l'entreprise
                  </label>
                  <select
                    value={companyData.size}
                    onChange={(e) =>
                      setCompanyData({ ...companyData, size: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="1-10">1-10 employés</option>
                    <option value="11-50">11-50 employés</option>
                    <option value="51-200">51-200 employés</option>
                    <option value="201-500">201-500 employés</option>
                    <option value="500+">500+ employés</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secteur d'activité
                  </label>
                  <select
                    value={companyData.industry}
                    onChange={(e) =>
                      setCompanyData({
                        ...companyData,
                        industry: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="tech">Technologies</option>
                    <option value="finance">Finance</option>
                    <option value="retail">Commerce</option>
                    <option value="healthcare">Santé</option>
                    <option value="manufacturing">Industrie</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => setOnboardingStep(2)}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Continuer
              </button>
            </div>
          )}

          {/* Step 2: Choose Modules */}
          {onboardingStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Choisissez vos modules
                </h2>
                <p className="text-gray-600">
                  Sélectionnez les modules dont vous avez besoin
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {modules.map((module) => (
                  <label key={module.id} className="relative">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-600 peer-checked:bg-blue-50 hover:bg-gray-50 transition-all">
                      <div className="flex items-center gap-3">
                        <div
                          className="p-2 rounded-lg"
                          style={{ background: module.gradient }}
                        >
                          <module.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">
                            {module.name}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {module.objects.length} objets
                          </p>
                        </div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setOnboardingStep(1)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Retour
                </button>
                <button
                  onClick={() => setOnboardingStep(3)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Continuer
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Create Admin Account */}
          {onboardingStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Créez votre compte administrateur
                </h2>
                <p className="text-gray-600">
                  Vous pourrez inviter d'autres utilisateurs ensuite
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    placeholder="Jean"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    placeholder="Dupont"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email professionnel *
                </label>
                <input
                  type="email"
                  placeholder="jean.dupont@acme-corp.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimum 8 caractères, avec majuscules, minuscules et chiffres
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="terms" className="rounded" />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  J'accepte les{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    conditions d'utilisation
                  </a>{" "}
                  et la{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    politique de confidentialité
                  </a>
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setOnboardingStep(2)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Retour
                </button>
                <button
                  onClick={() => {
                    setIsAuthenticated(true);
                    setCurrentPage("home");
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Créer mon espace
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderLoginPage = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl mb-4">
              <Layers className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Connexion à DSIBOX
            </h2>
            <p className="text-gray-600">Accédez à votre espace entreprise</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="votre@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-600">
                  Se souvenir de moi
                </span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

            <button
              onClick={() => {
                setIsAuthenticated(true);
                setCurrentPage("home");
              }}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Se connecter
            </button>

            <div className="text-center text-sm text-gray-600">
              Pas encore de compte ?{" "}
              <button
                onClick={() => setCurrentPage("onboarding")}
                className="text-blue-600 hover:underline font-semibold"
              >
                Créer un compte
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderFilterBar = () => {
    return (
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filters.user}
              onChange={(e) => setFilters({ ...filters, user: e.target.value })}
              className="px-3 py-2 border border-gray-200 rounded-lg bg-white"
            >
              <option value="all">Tous les utilisateurs</option>
              <option value="me">Assigné à moi</option>
              <option value="team">Mon équipe</option>
              <option value="unassigned">Non assigné</option>
            </select>
            <select
              value={filters.team}
              onChange={(e) => setFilters({ ...filters, team: e.target.value })}
              className="px-3 py-2 border border-gray-200 rounded-lg bg-white"
            >
              <option value="all">Toutes les équipes</option>
              <option value="support">Support IT</option>
              <option value="infra">Infrastructure</option>
              <option value="dev">Développement</option>
              <option value="cloud">Cloud</option>
            </select>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
              className="px-3 py-2 border border-gray-200 rounded-lg bg-white"
            >
              <option value="all">Tous les statuts</option>
              <option value="new">Nouveau</option>
              <option value="inprogress">En cours</option>
              <option value="waiting">En attente</option>
              <option value="resolved">Résolu</option>
              <option value="closed">Fermé</option>
            </select>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) =>
                setFilters({ ...filters, dateFrom: e.target.value })
              }
              className="px-3 py-2 border border-gray-200 rounded-lg bg-white"
              placeholder="Date de début"
            />
            <span className="text-gray-500">à</span>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) =>
                setFilters({ ...filters, dateTo: e.target.value })
              }
              className="px-3 py-2 border border-gray-200 rounded-lg bg-white"
              placeholder="Date de fin"
            />
          </div>
          <button
            onClick={() =>
              setFilters({
                user: "all",
                team: "all",
                status: "all",
                dateFrom: "",
                dateTo: "",
              })
            }
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Réinitialiser
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Vue:</span>
            <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1">
              {[
                { id: "list", icon: List, label: "Liste" },
                { id: "kanban", icon: LayoutGrid, label: "Kanban" },
                { id: "table", icon: Table, label: "Tableau" },
                { id: "card", icon: Square, label: "Fiche" },
                { id: "dashboard", icon: BarChart3, label: "Tableau de bord" },
                { id: "calendar", icon: Calendar, label: "Agenda" },
              ].map((view) => (
                <button
                  key={view.id}
                  onClick={() => setViewMode(view.id)}
                  className={`p-2 rounded flex items-center gap-1 ${
                    viewMode === view.id
                      ? "bg-blue-50 text-blue-600"
                      : "hover:bg-gray-50 text-gray-600"
                  }`}
                  title={view.label}
                >
                  <view.icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderHomePage = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="mb-8 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Tableau de bord</h2>
        <button
          onClick={() => setEditMode(!editMode)}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
        >
          <Edit className="w-4 h-4" />
          {editMode ? "Terminer" : "Personnaliser"}
        </button>
      </div>

      <div className={`grid grid-cols-2 gap-6`}>
        {activeWidgets.map((widgetId) => {
          return (
            <div
              key={widgetId}
              className={`bg-white rounded-xl shadow-lg p-6 ${
                widgetId === "modules" ? "col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  {widgetId === "modules" && (
                    <>
                      <Grid className="w-5 h-5" />
                      Mes Modules
                    </>
                  )}
                  {widgetId === "kpi" && (
                    <>
                      <BarChart3 className="w-5 h-5" />
                      KPIs Globaux
                    </>
                  )}
                  {widgetId !== "modules" && widgetId !== "kpi" && widgetId}
                </h3>
              </div>
              {widgetId === "modules" && (
                <div className="grid grid-cols-3 gap-4">
                  {modules.slice(0, 6).map((module) => (
                    <div
                      key={module.id}
                      onClick={() =>
                        !editMode &&
                        (setSelectedModule(module), setCurrentPage("module"))
                      }
                      className={`bg-white rounded-lg p-4 ${
                        !editMode ? "cursor-pointer hover:shadow-lg" : ""
                      } transition-all border border-gray-100`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className="p-2 rounded-lg"
                          style={{ background: module.gradient }}
                        >
                          <module.icon className="w-5 h-5 text-white" />
                        </div>
                        {!editMode && (
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">
                        {module.name}
                      </h4>
                      <div className="text-xs text-gray-500">
                        {Object.entries(module.metrics)
                          .slice(0, 2)
                          .map(([key, value]) => (
                            <div key={key}>
                              {value} {key}
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {widgetId !== "modules" && (
                <div className="flex items-center justify-center h-32 text-gray-400">
                  <div className="text-center">
                    <Package className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Widget {widgetId}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderModulePage = () => {
    if (viewingObject) {
      return renderObjectDetails();
    }

    const moduleData = selectedModule?.objects || [];

    return (
      <div className="transition-opacity duration-500 ease-out">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {selectedModule?.name}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg">
          <div className="flex items-center gap-1 border-b border-gray-200 px-6">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-6 py-3 font-medium transition-all ${
                activeTab === "dashboard"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Tableau de bord
            </button>
            {moduleData.map((obj) => (
              <button
                key={obj.id}
                onClick={() => setActiveTab(obj.id)}
                className={`px-6 py-3 font-medium transition-all flex items-center gap-2 ${
                  activeTab === obj.id
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <obj.icon className="w-4 h-4" />
                {obj.name}
                <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                  {obj.count}
                </span>
              </button>
            ))}
            <button
              onClick={() => setActiveTab("analyse")}
              className={`px-6 py-3 font-medium transition-all ${
                activeTab === "analyse"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Analyse
            </button>
            <button
              onClick={() => setActiveTab("parametres")}
              className={`px-6 py-3 font-medium transition-all ${
                activeTab === "parametres"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Paramètres
            </button>
          </div>

          <div className="p-6">
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                <div className="grid grid-cols-4 gap-6">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                    <Gauge className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-blue-100 text-sm mb-2">Performance</p>
                    <p className="text-3xl font-bold">94%</p>
                    <p className="text-blue-100 text-xs mt-2">↑ 5% ce mois</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white">
                    <Activity className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-green-100 text-sm mb-2">Activité</p>
                    <p className="text-3xl font-bold">1,234</p>
                    <p className="text-green-100 text-xs mt-2">
                      Actions cette semaine
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white">
                    <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-purple-100 text-sm mb-2">Croissance</p>
                    <p className="text-3xl font-bold">+23%</p>
                    <p className="text-purple-100 text-xs mt-2">
                      vs mois dernier
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl p-6 text-white">
                    <Target className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-amber-100 text-sm mb-2">Objectifs</p>
                    <p className="text-3xl font-bold">87%</p>
                    <p className="text-amber-100 text-xs mt-2">
                      Taux d'atteinte
                    </p>
                  </div>
                </div>
              </div>
            )}

            {moduleData.find((obj) => obj.id === activeTab) && (
              <div>
                {renderFilterBar()}

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    {moduleData.find((obj) => obj.id === activeTab)?.name}
                  </h3>
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Créer
                  </button>
                </div>

                {/* Vue Liste */}
                {viewMode === "list" && (
                  <div className="divide-y divide-gray-200">
                    {getModuleObjectsData(selectedModule?.id, activeTab).map(
                      (item) => (
                        <div
                          key={item.id}
                          className="py-4 hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div
                                className="w-2 h-12 rounded-full"
                                style={{
                                  backgroundColor: selectedModule?.color,
                                }}
                              ></div>
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="font-semibold text-gray-800">
                                    {item.id}
                                  </span>
                                  {item.status && (
                                    <span
                                      className={`px-2 py-1 text-xs rounded-full ${
                                        item.status === "En cours"
                                          ? "bg-green-100 text-green-700"
                                          : item.status === "Nouveau"
                                          ? "bg-blue-100 text-blue-700"
                                          : "bg-gray-100 text-gray-700"
                                      }`}
                                    >
                                      {item.status}
                                    </span>
                                  )}
                                  {item.priority && (
                                    <span
                                      className={`px-2 py-1 text-xs rounded-full ${
                                        item.priority === "Haute"
                                          ? "bg-orange-100 text-orange-700"
                                          : item.priority === "Critique"
                                          ? "bg-red-100 text-red-700"
                                          : "bg-gray-100 text-gray-700"
                                      }`}
                                    >
                                      {item.priority}
                                    </span>
                                  )}
                                </div>
                                <p className="text-gray-700">
                                  {item.title || item.name}
                                </p>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                  {item.assignee && (
                                    <span>Assigné: {item.assignee}</span>
                                  )}
                                  {item.team && (
                                    <span>Équipe: {item.team}</span>
                                  )}
                                  {item.created && (
                                    <span>Créé: {item.created}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setViewingObject(item);
                                  setCurrentObjectPage(activeTab);
                                  setObjectDetailTab("details");
                                }}
                                className="p-2 hover:bg-gray-100 rounded-lg"
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-2 hover:bg-gray-100 rounded-lg">
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-2 hover:bg-red-50 rounded-lg">
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* Autres vues */}
                {viewMode !== "list" && (
                  <div className="text-center py-8 text-gray-500">
                    <LayoutGrid className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Vue {viewMode} en cours de développement</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "analyse" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Analyse détaillée
                </h3>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-600 mb-3">
                      Tendances
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Volume</span>
                        <span className="text-sm font-medium text-green-600">
                          +23%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Temps moyen</span>
                        <span className="text-sm font-medium text-blue-600">
                          -15%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Satisfaction</span>
                        <span className="text-sm font-medium text-green-600">
                          +5%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-600 mb-3">
                      Top contributeurs
                    </h4>
                    <div className="space-y-2">
                      {["Jean D.", "Marie M.", "Pierre L."].map((name) => (
                        <div key={name} className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">
                            {name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <span className="text-sm">{name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-600 mb-3">
                      Prévisions
                    </h4>
                    <div className="text-center py-4">
                      <p className="text-3xl font-bold text-blue-600">+15%</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Croissance attendue
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "parametres" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Paramètres du module
                </h3>
                <p className="text-gray-600">
                  Configurez les paramètres spécifiques à ce module.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderObjectDetails = () => {
    if (!viewingObject || !currentObjectPage) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setViewingObject(null);
                  setObjectDetailTab("details");
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {viewingObject.id}
                </h2>
                <p className="text-gray-600">
                  {viewingObject.title || viewingObject.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Modifier
              </button>
              <button className="p-2 hover:bg-red-50 rounded-lg">
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {objectDetailTab === "details" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold mb-4">
                Informations générales
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {Object.entries(viewingObject).map(([key, value]) => {
                  if (typeof value === "object") return null;
                  return (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-500 mb-1 capitalize">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </label>
                      <p className="text-gray-800">{value || "-"}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderManageTenants = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des Tenants</h2>
        <button
          onClick={() => setShowCreateTenantModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Créer un tenant
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un tenant..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Tous les plans</option>
              <option>Enterprise</option>
              <option>Business</option>
              <option>Starter</option>
            </select>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Tous les statuts</option>
              <option>Actif</option>
              <option>Trial</option>
              <option>Suspendu</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Tenant
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Utilisateurs
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Modules
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Stockage
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Plan
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Statut
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-800">{tenant.name}</p>
                      <p className="text-sm text-gray-500">{tenant.domain}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {tenant.users}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {tenant.modules}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {tenant.storage}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 text-sm rounded-full ${
                        tenant.plan === "Enterprise"
                          ? "bg-purple-100 text-purple-700"
                          : tenant.plan === "Business"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {tenant.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        tenant.status === "Actif"
                          ? "bg-green-100 text-green-700"
                          : tenant.status === "Trial"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {tenant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Settings className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderManageObjects = () => {
    return (
      <div className="transition-opacity duration-500 ease-out">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Gestion des Objets</h2>
          <button
            onClick={() => setShowCreateObjectModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Créer un objet
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un objet..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg"
                  />
                </div>
                <select
                  value={selectedModuleFilter}
                  onChange={(e) => setSelectedModuleFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-lg"
                >
                  <option value="all">Tous les modules</option>
                  {modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
                <select className="px-4 py-2 border border-gray-200 rounded-lg">
                  <option>Tous les types</option>
                  <option>Standard</option>
                  <option>Paramètre</option>
                  <option>Système</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewObjectsMode("structure")}
                  className={`px-4 py-2 rounded-lg ${
                    viewObjectsMode === "structure"
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  Structure
                </button>
                <button
                  onClick={() => setViewObjectsMode("data")}
                  className={`px-4 py-2 rounded-lg ${
                    viewObjectsMode === "data"
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  Données
                </button>
              </div>
            </div>
          </div>

          {viewObjectsMode === "structure" ? (
            <div className="divide-y divide-gray-200">
              {modules
                .filter(
                  (m) =>
                    selectedModuleFilter === "all" ||
                    m.id === selectedModuleFilter
                )
                .map((module) =>
                  module.objects.map((obj) => (
                    <div
                      key={`${module.id}-${obj.id}`}
                      className="p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className="p-3 rounded-lg"
                            style={{ backgroundColor: `${module.color}20` }}
                          >
                            <obj.icon
                              className="w-6 h-6"
                              style={{ color: module.color }}
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {obj.name}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                              <span className="flex items-center gap-1">
                                <Package className="w-3 h-3" />
                                {module.name}
                              </span>
                              <span>•</span>
                              <span className="px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700">
                                Standard
                              </span>
                              <span>•</span>
                              <span>15 champs</span>
                              <span>•</span>
                              <span>{obj.count} enregistrements</span>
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
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <Copy className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
            </div>
          ) : (
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-4">
                  Consultation des données
                </h3>
                <div className="flex items-center gap-4 mb-4">
                  <select className="px-4 py-2 border border-gray-200 rounded-lg">
                    <option>Sélectionner un objet...</option>
                    {modules
                      .filter(
                        (m) =>
                          selectedModuleFilter === "all" ||
                          m.id === selectedModuleFilter
                      )
                      .map((module) =>
                        module.objects.map((obj) => (
                          <option
                            key={`${module.id}-${obj.id}`}
                            value={`${module.id}-${obj.id}`}
                          >
                            {module.name} - {obj.name}
                          </option>
                        ))
                      )}
                  </select>
                  <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                    Charger les données
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-y border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        ID
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Titre
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Statut
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Assigné
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {getModuleObjectsData("support", "tickets")
                      .slice(0, 3)
                      .map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm font-medium">
                            {item.id}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            {item.title || item.name}
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                              {item.status || "-"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm">
                            {item.assignee || "-"}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            {item.created || "-"}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Modal création d'objet */}
        {showCreateObjectModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Créer un nouvel objet
                  </h2>
                  <button
                    onClick={() => setShowCreateObjectModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Module parent
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Sélectionner un module...</option>
                    {modules.map((module) => (
                      <option key={module.id} value={module.id}>
                        {module.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de l'objet
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Demande de changement"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type d'objet
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Standard</option>
                    <option>Paramètre</option>
                    <option>Système</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Description de l'objet..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icône
                  </label>
                  <div className="grid grid-cols-8 gap-2">
                    {[
                      MessageSquare,
                      CheckSquare,
                      Folder,
                      Users,
                      Calendar,
                      FileText,
                      Shield,
                      Database,
                    ].map((Icon, i) => (
                      <button
                        key={i}
                        className="p-3 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-500"
                      >
                        <Icon className="w-5 h-5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateObjectModal(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  onClick={() => setShowCreateObjectModal(false)}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg"
                >
                  Créer l'objet
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderManageModules = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des Modules</h2>
        <button
          onClick={() => setShowCreateModuleModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Créer un module
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-lg"
                  style={{ background: module.gradient }}
                >
                  <module.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {module.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {module.objects.length} objets
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Settings className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Edit className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {module.objects.map((obj) => (
                <div
                  key={obj.id}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <obj.icon className="w-4 h-4 text-gray-600" />
                    <span className="text-sm">{obj.name}</span>
                  </div>
                  <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                    {obj.count}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                {Object.entries(module.metrics)
                  .slice(0, 2)
                  .map(([key, value]) => (
                    <span key={key}>
                      {value} {key}
                    </span>
                  ))}
              </div>
              <button className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-lg hover:bg-blue-100">
                Configurer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal création de module */}
      {showCreateModuleModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">
                  Créer un nouveau module
                </h2>
                <button
                  onClick={() => setShowCreateModuleModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du module
                </label>
                <input
                  type="text"
                  placeholder="Ex: Gestion des Incidents"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows="3"
                  placeholder="Description du module..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Icône du module
                </label>
                <div className="grid grid-cols-8 gap-2">
                  {[
                    MessageSquare,
                    Briefcase,
                    Grid,
                    AlertTriangle,
                    FileSignature,
                    Clock3,
                    Shield,
                    Database,
                  ].map((Icon, i) => (
                    <button
                      key={i}
                      className="p-3 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-500"
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Couleur du module
                </label>
                <div className="flex gap-2">
                  {[
                    "#1E40AF",
                    "#3B82F6",
                    "#10B981",
                    "#F59E0B",
                    "#EF4444",
                    "#8B5CF6",
                    "#EC4899",
                    "#6B7280",
                  ].map((color) => (
                    <button
                      key={color}
                      className="w-10 h-10 rounded-lg border-2 border-gray-300 hover:border-gray-400"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Objets initiaux
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm">Créer un objet principal</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm">
                      Créer les objets paramètres (Statuts, Priorités,
                      Catégories)
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm">
                      Créer un workflow par défaut
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowCreateModuleModal(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={() => setShowCreateModuleModal(false)}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg"
              >
                Créer le module
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderManageUsers = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des Utilisateurs</h2>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            Inviter
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Créer un compte
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un utilisateur..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Tous les rôles</option>
              <option>Admin</option>
              <option>Manager</option>
              <option>User</option>
            </select>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Toutes les équipes</option>
              <option>IT</option>
              <option>Dev</option>
              <option>Infra</option>
            </select>
          </div>
        </div>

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
                  Équipe
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Statut
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {teamMembers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {user.department}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        user.status === "online"
                          ? "bg-green-100 text-green-700"
                          : user.status === "busy"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.status === "online"
                        ? "En ligne"
                        : user.status === "busy"
                        ? "Occupé"
                        : "Hors ligne"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Key className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  if (currentPage === "presentation") {
    return renderPresentationPage();
  }

  if (currentPage === "onboarding") {
    return renderOnboardingPage();
  }

  if (currentPage === "login") {
    return renderLoginPage();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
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
                <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600"></div>
                  <Layers className="absolute inset-0 m-auto w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    DSIBOX
                  </span>
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                    AU
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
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
        <aside
          className={`${
            sidebarCollapsed ? "w-20" : "w-64"
          } bg-white border-r border-gray-200 min-h-screen transition-all duration-300`}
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
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Home className="w-5 h-5" />
                {!sidebarCollapsed && <span>Accueil</span>}
              </button>

              {/* Section Administration */}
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
                    onClick={() => setCurrentPage("manage-tenants")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "manage-tenants"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Building2 className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Gestion des Tenants</span>}
                  </button>

                  <button
                    onClick={() => setCurrentPage("manage-objects")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "manage-objects"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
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
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Package className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Gestion des Modules</span>}
                  </button>

                  <button
                    onClick={() => setCurrentPage("manage-users")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "manage-users"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Gestion des Utilisateurs</span>}
                  </button>
                </div>
              )}

              {/* Section Modules */}
              <div className="pt-4 pb-2">
                <button
                  onClick={() =>
                    setExpandedMenus({
                      ...expandedMenus,
                      modules: !expandedMenus.modules,
                    })
                  }
                  className="w-full flex items-center justify-between px-3 py-1 text-xs font-semibold text-gray-400 uppercase hover:text-gray-600"
                >
                  {!sidebarCollapsed && <span>Modules</span>}
                  {!sidebarCollapsed &&
                    (expandedMenus.modules ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    ))}
                </button>
              </div>

              {expandedMenus.modules &&
                modules.map((module) => (
                  <button
                    key={module.id}
                    onClick={() => {
                      setSelectedModule(module);
                      setCurrentPage("module");
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "module" &&
                      selectedModule?.id === module.id
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <module.icon className="w-5 h-5" />
                    {!sidebarCollapsed && <span>{module.name}</span>}
                  </button>
                ))}
            </div>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          {currentPage === "home" && renderHomePage()}
          {currentPage === "module" && renderModulePage()}
          {currentPage === "manage-tenants" && renderManageTenants()}
          {currentPage === "manage-objects" && renderManageObjects()}
          {currentPage === "manage-modules" && renderManageModules()}
          {currentPage === "manage-users" && renderManageUsers()}
        </main>
      </div>
    </div>
  );
};
