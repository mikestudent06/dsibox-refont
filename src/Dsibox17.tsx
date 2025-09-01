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
  Webhook,
  Volume2,
  FileCode,
  Camera,
  Sliders,
  CheckCheck,
  ToggleLeft,
} from "lucide-react";

export const Dsibox17 = () => {
  const [currentPage, setCurrentPage] = useState("home");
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
  const [widgetLayout, setWidgetLayout] = useState("grid");
  const [draggedWidget, setDraggedWidget] = useState(null);
  const [currentObjectPage, setCurrentObjectPage] = useState(null);
  const [currentObjectAction, setCurrentObjectAction] = useState(null);
  const [selectedObjectId, setSelectedObjectId] = useState(null);
  const [formData, setFormData] = useState({});
  const [showCreateObjectModal, setShowCreateObjectModal] = useState(false);
  const [showCreateTenantModal, setShowCreateTenantModal] = useState(false);
  const [showInviteUserModal, setShowInviteUserModal] = useState(false);
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);
  const [moduleSettingsTab, setModuleSettingsTab] = useState("general");
  const [showObjectForm, setShowObjectForm] = useState(false);
  const [editingObject, setEditingObject] = useState(null);
  const [viewingObject, setViewingObject] = useState(null);
  const [objectDetailTab, setObjectDetailTab] = useState("details");

  // Filtres pour widgets
  const [widgetFilters, setWidgetFilters] = useState({
    modules: { view: "all" },
    kpi: { period: "month", type: "all" },
    news: { category: "all", priority: "all" },
    servers: { status: "all", location: "all" },
    projects: { assignee: "all", status: "all" },
    charts: { period: "month", metric: "tickets" },
    tasks: { assignee: "me", status: "pending" },
    calendar: { view: "month", team: "all" },
    notifications: { read: "unread", type: "all" },
    team: { role: "all", status: "active" },
    docs: { type: "all", recent: "7days" },
    chat: { team: "all", unread: false },
  });

  const [showWidgetSettings, setShowWidgetSettings] = useState(null);

  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #E8F4F8 0%, #F0F8FF 100%)";
    return () => {
      document.body.style.background = "";
    };
  }, []);

  // Palette de couleurs avec dominance de bleu
  const colors = {
    primary: "#1E40AF", // Bleu foncé principal
    primaryLight: "#3B82F6", // Bleu moyen
    primaryDark: "#1E3A8A", // Bleu très foncé
    accent: "#60A5FA", // Bleu clair accent
    success: "#10B981", // Vert succès
    warning: "#F59E0B", // Orange avertissement
    danger: "#EF4444", // Rouge danger
    info: "#8B5CF6", // Violet info
    neutral: "#6B7280", // Gris neutre
    background: "#F8FAFC", // Fond très clair
    surface: "#FFFFFF", // Blanc surfaces
    border: "#E5E7EB", // Bordures grises
  };

  // Modules avec leurs objets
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

  // Widgets disponibles pour la personnalisation
  const availableWidgets = [
    { id: "modules", name: "Mes Modules", icon: Grid },
    { id: "kpi", name: "KPIs Globaux", icon: BarChart3 },
    { id: "news", name: "Actualités", icon: Newspaper },
    { id: "servers", name: "État Serveurs", icon: Server },
    { id: "projects", name: "Projets Récents", icon: Briefcase },
    { id: "charts", name: "Graphiques", icon: LineChart },
    { id: "calendar", name: "Calendrier", icon: Calendar },
    { id: "tasks", name: "Mes Tâches", icon: CheckSquare },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "team", name: "Mon Équipe", icon: Users },
    { id: "docs", name: "Docs Récents", icon: FileText },
    { id: "chat", name: "Chat Rapide", icon: MessageCircle },
  ];

  // Données des objets par module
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
            dueDate: "15/01/2024",
            progress: 0,
            description: "Tester avec utilisateur",
            estimatedTime: "1h",
            actualTime: "0m",
          },
        ],
        conversations: [
          {
            id: "CONV-001",
            ticketId: "TK-001",
            author: "Marie Laurent",
            date: "10/01/2024 09:15",
            message:
              "Je ne peux pas me connecter au VPN depuis ce matin. J'ai essayé de redémarrer mon ordinateur mais ça ne fonctionne toujours pas.",
            type: "client",
          },
          {
            id: "CONV-002",
            ticketId: "TK-001",
            author: "Jean D.",
            date: "10/01/2024 09:30",
            message:
              "Bonjour Marie, je prends en charge votre demande. Pouvez-vous me dire quel message d'erreur vous obtenez ?",
            type: "agent",
          },
          {
            id: "CONV-003",
            ticketId: "TK-001",
            author: "Marie Laurent",
            date: "10/01/2024 09:45",
            message:
              'Le message dit "Impossible d\'établir la connexion VPN. Erreur 800"',
            type: "client",
          },
          {
            id: "CONV-004",
            ticketId: "TK-001",
            author: "Jean D.",
            date: "10/01/2024 10:00",
            message:
              "Je vois le problème. Je vais vérifier les logs du serveur. Je reviens vers vous rapidement.",
            type: "agent",
          },
          {
            id: "CONV-005",
            ticketId: "TK-001",
            author: "Système",
            date: "10/01/2024 10:15",
            message: "Statut changé: Nouveau → En cours",
            type: "system",
          },
        ],
        attachments: [
          {
            id: "ATT-001",
            ticketId: "TK-001",
            name: "screenshot_error.png",
            size: "245 KB",
            uploadedBy: "Marie Laurent",
            uploadDate: "10/01/2024 09:20",
          },
          {
            id: "ATT-002",
            ticketId: "TK-001",
            name: "vpn_logs.txt",
            size: "12 KB",
            uploadedBy: "Jean D.",
            uploadDate: "10/01/2024 10:30",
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
            deadline: "30/03/2024",
            budget: "150k€",
            completion: 65,
            description: "Migration complète vers infrastructure cloud",
            client: "Direction IT",
            priority: "Haute",
            startDate: "01/01/2024",
            team: "Équipe Cloud",
          },
          {
            id: "PRJ-002",
            name: "Refonte CRM",
            status: "Planifié",
            manager: "Sophie R.",
            deadline: "15/06/2024",
            budget: "200k€",
            completion: 15,
            description: "Modernisation du système CRM",
            client: "Service Commercial",
            priority: "Moyenne",
            startDate: "01/04/2024",
            team: "Équipe Dev",
          },
        ],
        milestones: [
          {
            id: "ML-001",
            name: "Phase 1 Complete",
            projectId: "PRJ-001",
            dueDate: "15/02/2024",
            status: "Terminé",
            description: "Fin de la première phase de migration",
            completion: 100,
            deliverables: "Documentation, Infrastructure de base",
          },
          {
            id: "ML-002",
            name: "Go Live",
            projectId: "PRJ-001",
            dueDate: "30/03/2024",
            status: "En cours",
            description: "Mise en production finale",
            completion: 45,
            deliverables: "Système en production",
          },
          {
            id: "ML-003",
            name: "Tests UAT",
            projectId: "PRJ-001",
            dueDate: "15/03/2024",
            status: "En cours",
            description: "Tests utilisateurs",
            completion: 30,
            deliverables: "Rapport de tests",
          },
        ],
        resources: [
          {
            id: "RES-001",
            name: "Jean Dupont",
            role: "Chef de projet",
            availability: "100%",
            skills: "PM, Agile",
            projects: ["PRJ-001", "PRJ-002"],
            rate: "800€/jour",
            allocation: "100%",
          },
          {
            id: "RES-002",
            name: "Marie Martin",
            role: "Développeur",
            availability: "80%",
            skills: "Java, React",
            projects: ["PRJ-001"],
            rate: "600€/jour",
            allocation: "80%",
          },
          {
            id: "RES-003",
            name: "Paul Bernard",
            role: "Architecte",
            availability: "50%",
            skills: "Cloud, AWS",
            projects: ["PRJ-001"],
            rate: "1000€/jour",
            allocation: "50%",
          },
        ],
        documents: [
          {
            id: "DOC-001",
            projectId: "PRJ-001",
            name: "Cahier des charges",
            type: "PDF",
            size: "2.5 MB",
            author: "Pierre L.",
            date: "05/01/2024",
            version: "v2.1",
          },
          {
            id: "DOC-002",
            projectId: "PRJ-001",
            name: "Plan de migration",
            type: "DOCX",
            size: "850 KB",
            author: "Paul Bernard",
            date: "10/01/2024",
            version: "v1.0",
          },
          {
            id: "DOC-003",
            projectId: "PRJ-001",
            name: "Analyse des risques",
            type: "XLSX",
            size: "125 KB",
            author: "Marie Martin",
            date: "08/01/2024",
            version: "v1.2",
          },
        ],
      },
      apps: {
        applications: [
          {
            id: "APP-001",
            name: "ERP Principal",
            version: "12.3.4",
            type: "Web",
            criticality: "Haute",
            users: 450,
            status: "Stable",
            vendor: "SAP",
            description: "Système ERP principal de l'entreprise",
            environment: "Production",
            lastUpdate: "15/12/2023",
            nextUpdate: "15/03/2024",
          },
          {
            id: "APP-002",
            name: "CRM Salesforce",
            version: "Winter 24",
            type: "SaaS",
            criticality: "Haute",
            users: 120,
            status: "Mise à jour",
            vendor: "Salesforce",
            description: "CRM pour la gestion commerciale",
            environment: "Production",
            lastUpdate: "01/01/2024",
            nextUpdate: "01/04/2024",
          },
        ],
        licenses: [
          {
            id: "LIC-001",
            software: "Microsoft Office",
            appId: "APP-003",
            quantity: 500,
            used: 456,
            expiry: "31/12/2024",
            cost: "45k€/an",
            type: "Abonnement",
            vendor: "Microsoft",
          },
          {
            id: "LIC-002",
            software: "Adobe Creative",
            appId: "APP-004",
            quantity: 50,
            used: 42,
            expiry: "30/06/2024",
            cost: "25k€/an",
            type: "Abonnement",
            vendor: "Adobe",
          },
          {
            id: "LIC-003",
            software: "ERP Principal",
            appId: "APP-001",
            quantity: 500,
            used: 450,
            expiry: "31/12/2024",
            cost: "150k€/an",
            type: "Enterprise",
            vendor: "SAP",
          },
        ],
        dependencies: [
          {
            id: "DEP-001",
            source: "APP-001",
            target: "APP-002",
            type: "API",
            criticality: "Haute",
            description: "Synchronisation des données clients",
            protocol: "REST",
            frequency: "Temps réel",
          },
          {
            id: "DEP-002",
            source: "APP-002",
            target: "APP-003",
            type: "Base de données",
            criticality: "Moyenne",
            description: "Accès aux données partagées",
            protocol: "JDBC",
            frequency: "Batch quotidien",
          },
        ],
        incidents: [
          {
            id: "INC-APP-001",
            appId: "APP-001",
            title: "Panne service",
            date: "08/01/2024",
            duration: "2h",
            impact: "Majeur",
            rootCause: "Problème base de données",
          },
          {
            id: "INC-APP-002",
            appId: "APP-001",
            title: "Lenteurs",
            date: "05/01/2024",
            duration: "4h",
            impact: "Mineur",
            rootCause: "Charge élevée",
          },
        ],
      },
      risks: {
        risks: [
          {
            id: "RSK-001",
            title: "Faille sécurité",
            category: "Sécurité",
            probability: "Moyenne",
            impact: "Élevé",
            status: "Ouvert",
            owner: "RSSI",
            description: "Vulnérabilité détectée sur serveur web",
            dateIdentified: "01/01/2024",
            targetDate: "31/01/2024",
            mitigation: "Patch de sécurité à appliquer",
          },
          {
            id: "RSK-002",
            title: "Obsolescence infra",
            category: "Technique",
            probability: "Haute",
            impact: "Moyen",
            status: "Mitigé",
            owner: "DSI",
            description: "Infrastructure vieillissante nécessitant upgrade",
            dateIdentified: "15/12/2023",
            targetDate: "30/06/2024",
            mitigation: "Plan de modernisation en cours",
          },
        ],
        controls: [
          {
            id: "CTL-001",
            name: "Audit sécurité",
            frequency: "Mensuel",
            lastRun: "05/01/2024",
            effectiveness: 95,
            riskId: "RSK-001",
            description: "Audit mensuel de sécurité",
            responsible: "Équipe Sécurité",
            nextRun: "05/02/2024",
          },
          {
            id: "CTL-002",
            name: "Backup check",
            frequency: "Quotidien",
            lastRun: "11/01/2024",
            effectiveness: 100,
            riskId: "RSK-002",
            description: "Vérification des sauvegardes",
            responsible: "Équipe Infra",
            nextRun: "12/01/2024",
          },
          {
            id: "CTL-003",
            name: "Scan vulnérabilités",
            frequency: "Hebdomadaire",
            lastRun: "08/01/2024",
            effectiveness: 85,
            riskId: "RSK-001",
            description: "Scan automatique des vulnérabilités",
            responsible: "SOC",
            nextRun: "15/01/2024",
          },
        ],
        incidents: [
          {
            id: "INC-001",
            title: "Intrusion détectée",
            date: "08/01/2024",
            severity: "Haute",
            status: "Résolu",
            riskId: "RSK-001",
            description: "Tentative d'intrusion bloquée",
            impactedSystems: "Serveur Web, Firewall",
            resolution: "IP bloquée, patch appliqué",
          },
          {
            id: "INC-002",
            title: "Panne serveur",
            date: "10/01/2024",
            severity: "Moyenne",
            status: "En cours",
            riskId: "RSK-002",
            description: "Panne serveur de base de données",
            impactedSystems: "DB-01",
            resolution: "En cours d'analyse",
          },
        ],
        audits: [
          {
            id: "AUD-001",
            name: "Audit Q1 2024",
            date: "15/01/2024",
            status: "Planifié",
            auditor: "External Audit Co",
            scope: "Sécurité IT",
            risksCovered: ["RSK-001", "RSK-002"],
          },
          {
            id: "AUD-002",
            name: "Audit RGPD",
            date: "20/02/2024",
            status: "En préparation",
            auditor: "Internal",
            scope: "Protection données",
            risksCovered: ["RSK-001"],
          },
        ],
        actionPlans: [
          {
            id: "ACT-001",
            riskId: "RSK-001",
            title: "Plan de remédiation sécurité",
            status: "En cours",
            dueDate: "31/01/2024",
            responsible: "RSSI",
            progress: 60,
          },
          {
            id: "ACT-002",
            riskId: "RSK-002",
            title: "Modernisation infrastructure",
            status: "Planifié",
            dueDate: "30/06/2024",
            responsible: "DSI",
            progress: 15,
          },
        ],
      },
      contracts: {
        contracts: [
          {
            id: "CTR-001",
            name: "Microsoft EA",
            supplier: "Microsoft",
            value: "850k€",
            start: "01/01/2024",
            end: "31/12/2024",
            status: "Actif",
            type: "Licence",
            description: "Contrat Enterprise Agreement",
            contactPerson: "John Doe",
            renewalNotice: "90 jours",
            paymentTerms: "Annuel",
          },
          {
            id: "CTR-002",
            name: "Support Oracle",
            supplier: "Oracle",
            value: "120k€",
            start: "01/07/2023",
            end: "30/06/2024",
            status: "Renouvellement",
            type: "Support",
            description: "Support base de données Oracle",
            contactPerson: "Jane Smith",
            renewalNotice: "60 jours",
            paymentTerms: "Trimestriel",
          },
        ],
        suppliers: [
          {
            id: "SUP-001",
            name: "Microsoft",
            contracts: 5,
            totalValue: "1.2M€",
            rating: 4.5,
            contact: "John Doe",
            email: "john@microsoft.com",
            phone: "+33 1 23 45 67 89",
            address:
              "39 Quai du Président Roosevelt, 92130 Issy-les-Moulineaux",
            category: "Software",
          },
          {
            id: "SUP-002",
            name: "Oracle",
            contracts: 2,
            totalValue: "240k€",
            rating: 3.8,
            contact: "Jane Smith",
            email: "jane@oracle.com",
            phone: "+33 1 98 76 54 32",
            address: "15 Boulevard Charles de Gaulle, 92700 Colombes",
            category: "Software",
          },
        ],
        renewals: [
          {
            id: "REN-001",
            contractId: "CTR-002",
            dueDate: "30/06/2024",
            status: "En négociation",
            newValue: "135k€",
            increase: "+12.5%",
            notes: "Augmentation due à l'ajout de nouvelles fonctionnalités",
          },
          {
            id: "REN-002",
            contractId: "CTR-001",
            dueDate: "31/12/2024",
            status: "Planifié",
            newValue: "900k€",
            increase: "+5.9%",
            notes: "Ajustement annuel standard",
          },
        ],
        costs: [
          {
            id: "COST-001",
            contractId: "CTR-001",
            period: "Q1 2024",
            amount: "212.5k€",
            status: "Payé",
            invoiceId: "INV-2024-001",
            dueDate: "31/01/2024",
            paidDate: "25/01/2024",
          },
          {
            id: "COST-002",
            contractId: "CTR-002",
            period: "Q1 2024",
            amount: "30k€",
            status: "En attente",
            invoiceId: "INV-2024-002",
            dueDate: "31/01/2024",
            paidDate: null,
          },
          {
            id: "COST-003",
            contractId: "CTR-001",
            period: "Q2 2024",
            amount: "212.5k€",
            status: "Prévu",
            invoiceId: null,
            dueDate: "30/04/2024",
            paidDate: null,
          },
        ],
        documents: [
          {
            id: "DOC-CTR-001",
            contractId: "CTR-001",
            name: "Contrat principal",
            type: "PDF",
            size: "5.2 MB",
            uploadDate: "01/01/2024",
            uploadedBy: "Admin",
          },
          {
            id: "DOC-CTR-002",
            contractId: "CTR-001",
            name: "Annexe tarifaire",
            type: "XLSX",
            size: "245 KB",
            uploadDate: "01/01/2024",
            uploadedBy: "Admin",
          },
        ],
      },
      timesheet: {
        timesheets: [
          {
            id: "TS-001",
            employee: "Jean Dupont",
            week: "S3-2024",
            totalHours: 35,
            status: "Validé",
            project: "Migration Cloud",
            manager: "Pierre L.",
            submittedDate: "19/01/2024",
            validatedDate: "20/01/2024",
          },
          {
            id: "TS-002",
            employee: "Marie Martin",
            week: "S3-2024",
            totalHours: 40,
            status: "En attente",
            project: "Support",
            manager: "Sophie R.",
            submittedDate: "19/01/2024",
            validatedDate: null,
          },
        ],
        activities: [
          {
            id: "ACT-001",
            name: "Développement",
            project: "Migration Cloud",
            hours: 120,
            team: "Dev",
            week: "S3-2024",
            timesheetId: "TS-001",
            description: "Développement des APIs",
          },
          {
            id: "ACT-002",
            name: "Support L1",
            project: "Support",
            hours: 280,
            team: "Support",
            week: "S3-2024",
            timesheetId: "TS-002",
            description: "Support utilisateurs",
          },
          {
            id: "ACT-003",
            name: "Tests",
            project: "Migration Cloud",
            hours: 40,
            team: "QA",
            week: "S3-2024",
            timesheetId: "TS-001",
            description: "Tests unitaires et intégration",
          },
        ],
        reports: [
          {
            id: "RPT-001",
            name: "Rapport mensuel",
            period: "Janvier 2024",
            status: "Publié",
            createdBy: "Admin",
            createdDate: "31/01/2024",
            totalHours: 1250,
            totalCost: "125k€",
          },
          {
            id: "RPT-002",
            name: "Analyse projet",
            period: "Q1 2024",
            status: "Brouillon",
            createdBy: "Manager",
            createdDate: "15/02/2024",
            totalHours: null,
            totalCost: null,
          },
        ],
        validation: [
          {
            id: "VAL-001",
            timesheetId: "TS-001",
            validator: "Pierre L.",
            date: "20/01/2024",
            status: "Approuvé",
            comments: "OK",
            hours: 35,
          },
          {
            id: "VAL-002",
            timesheetId: "TS-002",
            validator: "Sophie R.",
            date: "",
            status: "En attente",
            comments: "",
            hours: 40,
          },
        ],
        expenses: [
          {
            id: "EXP-001",
            timesheetId: "TS-001",
            type: "Transport",
            amount: "45€",
            date: "15/01/2024",
            status: "Approuvé",
            description: "Déplacement client",
          },
          {
            id: "EXP-002",
            timesheetId: "TS-001",
            type: "Repas",
            amount: "28€",
            date: "16/01/2024",
            status: "En attente",
            description: "Déjeuner équipe",
          },
        ],
      },
    };

    return data[moduleId]?.[objectId] || [];
  };

  // Obtenir les données liées d'un objet
  const getRelatedData = (moduleId, objectType, objectId) => {
    const relatedData = {
      support: {
        tickets: {
          tasks: getModuleObjectsData("support", "tasks").filter(
            (t) => t.ticketId === objectId
          ),
          conversations: getModuleObjectsData(
            "support",
            "conversations"
          ).filter((c) => c.ticketId === objectId),
          attachments: getModuleObjectsData("support", "attachments").filter(
            (a) => a.ticketId === objectId
          ),
        },
      },
      projects: {
        projects: {
          milestones: getModuleObjectsData("projects", "milestones").filter(
            (m) => m.projectId === objectId
          ),
          resources: getModuleObjectsData("projects", "resources").filter((r) =>
            r.projects?.includes(objectId)
          ),
          documents: getModuleObjectsData("projects", "documents").filter(
            (d) => d.projectId === objectId
          ),
        },
      },
      apps: {
        applications: {
          licenses: getModuleObjectsData("apps", "licenses").filter(
            (l) => l.appId === objectId
          ),
          dependencies: getModuleObjectsData("apps", "dependencies").filter(
            (d) => d.source === objectId || d.target === objectId
          ),
          incidents: getModuleObjectsData("apps", "incidents").filter(
            (i) => i.appId === objectId
          ),
        },
      },
      risks: {
        risks: {
          controls: getModuleObjectsData("risks", "controls").filter(
            (c) => c.riskId === objectId
          ),
          incidents: getModuleObjectsData("risks", "incidents").filter(
            (i) => i.riskId === objectId
          ),
          actionPlans: getModuleObjectsData("risks", "actionPlans").filter(
            (a) => a.riskId === objectId
          ),
          audits: getModuleObjectsData("risks", "audits").filter((a) =>
            a.risksCovered?.includes(objectId)
          ),
        },
      },
      contracts: {
        contracts: {
          renewals: getModuleObjectsData("contracts", "renewals").filter(
            (r) => r.contractId === objectId
          ),
          costs: getModuleObjectsData("contracts", "costs").filter(
            (c) => c.contractId === objectId
          ),
          documents: getModuleObjectsData("contracts", "documents").filter(
            (d) => d.contractId === objectId
          ),
        },
      },
      timesheet: {
        timesheets: {
          activities: getModuleObjectsData("timesheet", "activities").filter(
            (a) => a.timesheetId === objectId
          ),
          validation: getModuleObjectsData("timesheet", "validation").filter(
            (v) => v.timesheetId === objectId
          ),
          expenses: getModuleObjectsData("timesheet", "expenses").filter(
            (e) => e.timesheetId === objectId
          ),
        },
      },
    };

    return relatedData[moduleId]?.[objectType] || {};
  };

  // Obtenir les paramètres du module
  const getModuleParameters = (moduleId) => {
    const parameters = {
      support: {
        statuses: [
          {
            id: "ST-001",
            name: "Nouveau",
            color: "#3B82F6",
            order: 1,
            description: "Ticket nouvellement créé",
          },
          {
            id: "ST-002",
            name: "En cours",
            color: "#10B981",
            order: 2,
            description: "Ticket en cours de traitement",
          },
          {
            id: "ST-003",
            name: "En attente",
            color: "#F59E0B",
            order: 3,
            description: "En attente d'information",
          },
          {
            id: "ST-004",
            name: "Résolu",
            color: "#6B7280",
            order: 4,
            description: "Ticket résolu",
          },
          {
            id: "ST-005",
            name: "Fermé",
            color: "#374151",
            order: 5,
            description: "Ticket fermé",
          },
        ],
        priorities: [
          {
            id: "PR-001",
            name: "Basse",
            color: "#6B7280",
            sla: "72h",
            order: 1,
          },
          {
            id: "PR-002",
            name: "Moyenne",
            color: "#3B82F6",
            sla: "24h",
            order: 2,
          },
          {
            id: "PR-003",
            name: "Haute",
            color: "#F59E0B",
            sla: "8h",
            order: 3,
          },
          {
            id: "PR-004",
            name: "Critique",
            color: "#EF4444",
            sla: "2h",
            order: 4,
          },
        ],
        categories: [
          {
            id: "CAT-001",
            name: "Matériel",
            icon: "Hardware",
            description: "Problèmes matériels",
          },
          {
            id: "CAT-002",
            name: "Logiciel",
            icon: "Software",
            description: "Problèmes logiciels",
          },
          {
            id: "CAT-003",
            name: "Réseau",
            icon: "Network",
            description: "Problèmes réseau",
          },
          {
            id: "CAT-004",
            name: "Sécurité",
            icon: "Security",
            description: "Problèmes de sécurité",
          },
        ],
        teams: [
          { id: "TM-001", name: "Support L1", manager: "Marie M.", members: 5 },
          { id: "TM-002", name: "Support L2", manager: "Jean D.", members: 3 },
          {
            id: "TM-003",
            name: "Infrastructure",
            manager: "Pierre D.",
            members: 4,
          },
        ],
      },
      projects: {
        statuses: [
          { id: "PS-001", name: "Planifié", color: "#3B82F6", order: 1 },
          { id: "PS-002", name: "En cours", color: "#10B981", order: 2 },
          { id: "PS-003", name: "En pause", color: "#F59E0B", order: 3 },
          { id: "PS-004", name: "Terminé", color: "#6B7280", order: 4 },
          { id: "PS-005", name: "Annulé", color: "#EF4444", order: 5 },
        ],
        phases: [
          {
            id: "PH-001",
            name: "Initialisation",
            order: 1,
            defaultDuration: "2 semaines",
          },
          {
            id: "PH-002",
            name: "Planification",
            order: 2,
            defaultDuration: "3 semaines",
          },
          {
            id: "PH-003",
            name: "Exécution",
            order: 3,
            defaultDuration: "12 semaines",
          },
          {
            id: "PH-004",
            name: "Clôture",
            order: 4,
            defaultDuration: "1 semaine",
          },
        ],
        methodologies: [
          {
            id: "METH-001",
            name: "Agile",
            description: "Méthodologie Agile/Scrum",
          },
          {
            id: "METH-002",
            name: "Waterfall",
            description: "Méthodologie en cascade",
          },
          { id: "METH-003", name: "Hybride", description: "Approche hybride" },
        ],
      },
      risks: {
        categories: [
          { id: "RC-001", name: "Sécurité", color: "#EF4444", weight: 5 },
          { id: "RC-002", name: "Technique", color: "#F59E0B", weight: 4 },
          { id: "RC-003", name: "Financier", color: "#3B82F6", weight: 3 },
          { id: "RC-004", name: "Réglementaire", color: "#8B5CF6", weight: 4 },
          { id: "RC-005", name: "Opérationnel", color: "#10B981", weight: 2 },
        ],
        probabilities: [
          {
            id: "PROB-001",
            name: "Très faible",
            value: 1,
            percentage: "0-20%",
          },
          { id: "PROB-002", name: "Faible", value: 2, percentage: "20-40%" },
          { id: "PROB-003", name: "Moyenne", value: 3, percentage: "40-60%" },
          { id: "PROB-004", name: "Haute", value: 4, percentage: "60-80%" },
          {
            id: "PROB-005",
            name: "Très haute",
            value: 5,
            percentage: "80-100%",
          },
        ],
        impacts: [
          {
            id: "IMP-001",
            name: "Négligeable",
            value: 1,
            description: "Impact minimal",
          },
          {
            id: "IMP-002",
            name: "Mineur",
            value: 2,
            description: "Impact limité",
          },
          {
            id: "IMP-003",
            name: "Modéré",
            value: 3,
            description: "Impact significatif",
          },
          {
            id: "IMP-004",
            name: "Majeur",
            value: 4,
            description: "Impact important",
          },
          {
            id: "IMP-005",
            name: "Critique",
            value: 5,
            description: "Impact critique",
          },
        ],
      },
    };

    return parameters[moduleId] || {};
  };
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

  // Fonction pour gérer les filtres de widget
  const updateWidgetFilter = (widgetId, filterKey, filterValue) => {
    setWidgetFilters((prev) => ({
      ...prev,
      [widgetId]: {
        ...prev[widgetId],
        [filterKey]: filterValue,
      },
    }));
  };

  // Fonction pour afficher les paramètres d'un widget
  const renderWidgetSettings = (widgetId) => {
    const widget = availableWidgets.find((w) => w.id === widgetId);

    return (
      <div className="absolute top-0 left-0 right-0 bottom-0 bg-white rounded-xl z-10 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Paramètres - {widget?.name}</h3>
          <button
            onClick={() => setShowWidgetSettings(null)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {widgetId === "modules" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vue
                </label>
                <select
                  value={widgetFilters.modules.view}
                  onChange={(e) =>
                    updateWidgetFilter("modules", "view", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Tous les modules</option>
                  <option value="favorites">Mes favoris</option>
                  <option value="recent">Récemment utilisés</option>
                  <option value="myteam">Mon équipe</option>
                </select>
              </div>
            </>
          )}

          {widgetId === "kpi" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Période
                </label>
                <select
                  value={widgetFilters.kpi.period}
                  onChange={(e) =>
                    updateWidgetFilter("kpi", "period", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="day">Aujourd'hui</option>
                  <option value="week">Cette semaine</option>
                  <option value="month">Ce mois</option>
                  <option value="year">Cette année</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={widgetFilters.kpi.type}
                  onChange={(e) =>
                    updateWidgetFilter("kpi", "type", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Tous</option>
                  <option value="performance">Performance</option>
                  <option value="availability">Disponibilité</option>
                  <option value="incidents">Incidents</option>
                </select>
              </div>
            </>
          )}

          {widgetId === "tasks" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assignation
                </label>
                <select
                  value={widgetFilters.tasks?.assignee || "me"}
                  onChange={(e) =>
                    updateWidgetFilter("tasks", "assignee", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="me">Assignées à moi</option>
                  <option value="team">Mon équipe</option>
                  <option value="all">Toutes</option>
                  <option value="unassigned">Non assignées</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut
                </label>
                <select
                  value={widgetFilters.tasks?.status || "pending"}
                  onChange={(e) =>
                    updateWidgetFilter("tasks", "status", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="pending">En attente</option>
                  <option value="inprogress">En cours</option>
                  <option value="completed">Terminées</option>
                  <option value="all">Toutes</option>
                </select>
              </div>
            </>
          )}

          {widgetId === "projects" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Manager
                </label>
                <select
                  value={widgetFilters.projects.assignee}
                  onChange={(e) =>
                    updateWidgetFilter("projects", "assignee", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Tous</option>
                  <option value="me">Mes projets</option>
                  <option value="team">Mon équipe</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut
                </label>
                <select
                  value={widgetFilters.projects.status}
                  onChange={(e) =>
                    updateWidgetFilter("projects", "status", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Tous</option>
                  <option value="active">Actifs</option>
                  <option value="pending">En attente</option>
                  <option value="completed">Terminés</option>
                </select>
              </div>
            </>
          )}

          {widgetId === "news" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <select
                  value={widgetFilters.news.category}
                  onChange={(e) =>
                    updateWidgetFilter("news", "category", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Toutes</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="incident">Incidents</option>
                  <option value="update">Mises à jour</option>
                  <option value="info">Informations</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priorité
                </label>
                <select
                  value={widgetFilters.news.priority}
                  onChange={(e) =>
                    updateWidgetFilter("news", "priority", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Toutes</option>
                  <option value="critical">Critique</option>
                  <option value="high">Haute</option>
                  <option value="medium">Moyenne</option>
                  <option value="low">Basse</option>
                </select>
              </div>
            </>
          )}

          <div className="pt-4 border-t">
            <button
              onClick={() => setShowWidgetSettings(null)}
              className={`w-full px-4 py-2 bg-gradient-to-r from-[${colors.primary}] to-[${colors.primaryLight}] text-white rounded-lg hover:shadow-lg`}
            >
              Appliquer
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Rendu du contenu des widgets
  const renderWidgetContent = (widgetId) => {
    const filters = widgetFilters[widgetId] || {};

    switch (widgetId) {
      case "modules":
        const filteredModules =
          filters.view === "favorites"
            ? modules.slice(0, 3)
            : filters.view === "recent"
            ? modules.slice(1, 4)
            : modules.slice(0, 6);

        return (
          <div className="grid grid-cols-3 gap-4">
            {filteredModules.map((module) => (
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
        );

      case "kpi":
        const kpiData =
          filters.period === "day"
            ? { tickets: 45, projects: 3, uptime: "99.9%", score: 4.8 }
            : { tickets: 247, projects: 12, uptime: "99.8%", score: 4.7 };

        return (
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-4 text-white shadow-lg">
              <p className="text-blue-100 text-xs mb-1">Tickets</p>
              <p className="text-2xl font-bold">{kpiData.tickets}</p>
              <p className="text-xs mt-2 text-blue-100">↑ 12%</p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-4 text-white shadow-lg">
              <p className="text-green-100 text-xs mb-1">Projets</p>
              <p className="text-2xl font-bold">{kpiData.projects}</p>
              <p className="text-xs mt-2 text-green-100">3 actifs</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-4 text-white shadow-lg">
              <p className="text-purple-100 text-xs mb-1">Uptime</p>
              <p className="text-2xl font-bold">{kpiData.uptime}</p>
              <p className="text-xs mt-2 text-purple-100">SLA OK</p>
            </div>
            <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg p-4 text-white shadow-lg">
              <p className="text-amber-100 text-xs mb-1">Score</p>
              <p className="text-2xl font-bold">{kpiData.score}/5</p>
              <p className="text-xs mt-2 text-amber-100">↑ 0.3</p>
            </div>
          </div>
        );

      case "news":
        const newsItems = [
          {
            title: "Maintenance planifiée",
            desc: "Serveur mail - Ce weekend",
            type: "warning",
            priority: "high",
          },
          {
            title: "Migration réussie",
            desc: "CRM migré vers le cloud",
            type: "success",
            priority: "medium",
          },
          {
            title: "Nouvelle procédure",
            desc: "Process de ticketing mis à jour",
            type: "info",
            priority: "low",
          },
        ].filter(
          (item) =>
            (filters.category === "all" || item.type === filters.category) &&
            (filters.priority === "all" || item.priority === filters.priority)
        );

        return (
          <div className="space-y-3">
            {newsItems.map((news, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div
                  className={`p-2 rounded-lg ${
                    news.type === "warning"
                      ? "bg-amber-100"
                      : news.type === "success"
                      ? "bg-green-100"
                      : "bg-blue-100"
                  }`}
                >
                  <Bell
                    className={`w-4 h-4 ${
                      news.type === "warning"
                        ? "text-amber-600"
                        : news.type === "success"
                        ? "text-green-600"
                        : "text-blue-600"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">
                    {news.title}
                  </p>
                  <p className="text-xs text-gray-500">{news.desc}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case "tasks":
        const tasks = [
          {
            id: "T001",
            title: "Réviser documentation",
            assignee: "me",
            status: "pending",
          },
          {
            id: "T002",
            title: "Déployer mise à jour",
            assignee: "team",
            status: "inprogress",
          },
          {
            id: "T003",
            title: "Audit sécurité",
            assignee: "me",
            status: "completed",
          },
        ].filter(
          (task) =>
            (filters.assignee === "all" ||
              task.assignee === filters.assignee ||
              (filters.assignee === "me" && task.assignee === "me")) &&
            (filters.status === "all" || task.status === filters.status)
        );

        return (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      task.status === "completed"
                        ? "bg-green-500"
                        : task.status === "inprogress"
                        ? "bg-blue-500"
                        : "bg-gray-400"
                    }`}
                  ></div>
                  <div>
                    <p className="text-sm font-medium">{task.title}</p>
                    <p className="text-xs text-gray-500">{task.id}</p>
                  </div>
                </div>
                <CheckSquare className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        );

      case "servers":
        return (
          <div className="space-y-3">
            {[
              {
                name: "Web Principal",
                status: "online",
                uptime: "99.9%",
                cpu: 45,
                ram: 62,
              },
              {
                name: "Base de Données",
                status: "online",
                uptime: "100%",
                cpu: 78,
                ram: 85,
              },
              {
                name: "Serveur Mail",
                status: "warning",
                uptime: "98.5%",
                cpu: 23,
                ram: 45,
              },
              {
                name: "API Gateway",
                status: "online",
                uptime: "99.8%",
                cpu: 56,
                ram: 67,
              },
            ].map((server, i) => (
              <div
                key={i}
                className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full animate-pulse ${
                        server.status === "online"
                          ? "bg-green-500"
                          : "bg-amber-500"
                      }`}
                    ></div>
                    <span className="text-sm font-medium">{server.name}</span>
                  </div>
                  <span className="text-xs text-gray-500">{server.uptime}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-xs">
                    <span className="text-gray-500">CPU: </span>
                    <span
                      className={
                        server.cpu > 70
                          ? "text-red-600 font-medium"
                          : "text-gray-700"
                      }
                    >
                      {server.cpu}%
                    </span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-500">RAM: </span>
                    <span
                      className={
                        server.ram > 80
                          ? "text-red-600 font-medium"
                          : "text-gray-700"
                      }
                    >
                      {server.ram}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case "charts":
        return (
          <div className="h-48">
            <div className="flex items-end justify-between gap-2 h-full">
              {[65, 45, 78, 52, 88, 72, 95, 60, 75, 85, 70, 90].map(
                (height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t hover:opacity-80 transition-all cursor-pointer"
                    style={{
                      height: `${height}%`,
                      background: `linear-gradient(to top, ${colors.primary} 0%, ${colors.accent} 100%)`,
                    }}
                  ></div>
                )
              )}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>J</span>
              <span>F</span>
              <span>M</span>
              <span>A</span>
              <span>M</span>
              <span>J</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-32 text-gray-400">
            <div className="text-center">
              <Package className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Widget {widgetId}</p>
            </div>
          </div>
        );
    }
  };

  // Page d'accueil
  const renderHomePage = () => (
    <div className="transition-opacity duration-500 ease-out">
      {editMode && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-gray-800 font-medium">
              Mode édition activé
            </span>
            <span className="text-gray-600 text-sm">
              Glissez-déposez les widgets pour les réorganiser
            </span>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={widgetLayout}
              onChange={(e) => setWidgetLayout(e.target.value)}
              className="px-3 py-1 border border-blue-200 rounded-lg bg-white text-sm"
            >
              <option value="grid">Grille</option>
              <option value="list">Liste</option>
              <option value="masonry">Masonry</option>
            </select>
            <button
              onClick={() => setEditMode(false)}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Terminer l'édition
            </button>
          </div>
        </div>
      )}

      {!editMode && (
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Tableau de bord</h2>
          <button
            onClick={() => setEditMode(true)}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Personnaliser
          </button>
        </div>
      )}

      {editMode && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Widgets disponibles</h3>
          <div className="flex flex-wrap gap-3">
            {availableWidgets
              .filter((w) => !activeWidgets.includes(w.id))
              .map((widget) => (
                <button
                  key={widget.id}
                  onClick={() =>
                    setActiveWidgets([...activeWidgets, widget.id])
                  }
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-all hover:border-blue-400"
                >
                  <PlusCircle className="w-4 h-4 text-blue-600" />
                  <widget.icon className="w-4 h-4" />
                  <span className="text-sm">{widget.name}</span>
                </button>
              ))}
          </div>
        </div>
      )}

      <div
        className={`grid ${
          widgetLayout === "list" ? "grid-cols-1" : "grid-cols-2"
        } gap-6`}
      >
        {activeWidgets.map((widgetId) => {
          const widget = availableWidgets.find((w) => w.id === widgetId);
          return (
            <div
              key={widgetId}
              className={`bg-white rounded-xl shadow-lg p-6 ${
                editMode
                  ? "relative border-2 border-dashed border-gray-300"
                  : ""
              } ${widgetId === "modules" ? "col-span-2" : ""}`}
              draggable={editMode}
              onDragStart={() => setDraggedWidget(widgetId)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedWidget && draggedWidget !== widgetId) {
                  const newWidgets = [...activeWidgets];
                  const dragIndex = newWidgets.indexOf(draggedWidget);
                  const dropIndex = newWidgets.indexOf(widgetId);
                  newWidgets[dragIndex] = widgetId;
                  newWidgets[dropIndex] = draggedWidget;
                  setActiveWidgets(newWidgets);
                  setDraggedWidget(null);
                }
              }}
            >
              {showWidgetSettings === widgetId ? (
                renderWidgetSettings(widgetId)
              ) : (
                <>
                  {editMode && (
                    <div className="absolute top-2 right-2 flex items-center gap-2">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <GripVertical className="w-4 h-4 text-gray-400" />
                      </button>
                      <button
                        onClick={() => setShowWidgetSettings(widgetId)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Sliders className="w-4 h-4 text-gray-400" />
                      </button>
                      <button
                        onClick={() =>
                          setActiveWidgets(
                            activeWidgets.filter((id) => id !== widgetId)
                          )
                        }
                        className="p-1 hover:bg-red-50 rounded"
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  )}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      {widget && <widget.icon className="w-5 h-5" />}
                      {widget?.name}
                    </h3>
                    {!editMode && (
                      <button
                        onClick={() => setShowWidgetSettings(widgetId)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Sliders className="w-4 h-4 text-gray-400" />
                      </button>
                    )}
                  </div>
                  {renderWidgetContent(widgetId)}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  // Page Paramètres du module
  const renderModuleSettings = () => {
    return (
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            Paramètres - {selectedModule?.name}
          </h2>
        </div>

        <div className="flex">
          <div className="w-64 p-6 border-r border-gray-200">
            <nav className="space-y-2">
              {[
                {
                  id: "general",
                  name: "Configuration générale",
                  icon: Settings,
                },
                { id: "permissions", name: "Permissions", icon: Shield },
                { id: "automation", name: "Automatisations", icon: Zap },
                { id: "integrations", name: "Intégrations", icon: Link },
                { id: "notifications", name: "Notifications", icon: Bell },
                { id: "reports", name: "Rapports", icon: FileText },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setModuleSettingsTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    moduleSettingsTab === item.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1 p-6">
            {moduleSettingsTab === "general" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Configuration générale
                </h3>

                {/* Paramètres du module issus des objets de type paramètre */}
                <div className="space-y-6">
                  {/* Statuts */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Statuts (Objet paramètre)
                    </h4>
                    <div className="space-y-2">
                      {getModuleParameters(selectedModule?.id).statuses?.map(
                        (status) => (
                          <div
                            key={status.id}
                            className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-4 h-4 rounded"
                                style={{ backgroundColor: status.color }}
                              ></div>
                              <div>
                                <span className="font-medium">
                                  {status.name}
                                </span>
                                {status.description && (
                                  <p className="text-sm text-gray-500">
                                    {status.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-500">
                                Ordre: {status.order}
                              </span>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-1 hover:bg-red-50 rounded">
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </div>
                        )
                      )}
                      <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 w-full justify-center">
                        <Plus className="w-4 h-4" />
                        Ajouter un statut
                      </button>
                    </div>
                  </div>

                  {/* Priorités */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                      <Flag className="w-4 h-4" />
                      Priorités (Objet paramètre)
                    </h4>
                    <div className="space-y-2">
                      {getModuleParameters(selectedModule?.id).priorities?.map(
                        (priority) => (
                          <div
                            key={priority.id}
                            className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-4 h-4 rounded"
                                style={{ backgroundColor: priority.color }}
                              ></div>
                              <div>
                                <span className="font-medium">
                                  {priority.name}
                                </span>
                                <span className="text-sm text-gray-500 ml-2">
                                  SLA: {priority.sla}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-500">
                                Ordre: {priority.order}
                              </span>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-1 hover:bg-red-50 rounded">
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </div>
                        )
                      )}
                      <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 w-full justify-center">
                        <Plus className="w-4 h-4" />
                        Ajouter une priorité
                      </button>
                    </div>
                  </div>

                  {/* Catégories */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                      <Folder className="w-4 h-4" />
                      Catégories (Objet paramètre)
                    </h4>
                    <div className="space-y-2">
                      {getModuleParameters(selectedModule?.id).categories?.map(
                        (category) => (
                          <div
                            key={category.id}
                            className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                          >
                            <div>
                              <span className="font-medium">
                                {category.name}
                              </span>
                              {category.description && (
                                <p className="text-sm text-gray-500">
                                  {category.description}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              {category.weight && (
                                <span className="text-sm text-gray-500">
                                  Poids: {category.weight}
                                </span>
                              )}
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-1 hover:bg-red-50 rounded">
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </div>
                        )
                      )}
                      <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 w-full justify-center">
                        <Plus className="w-4 h-4" />
                        Ajouter une catégorie
                      </button>
                    </div>
                  </div>

                  {/* Autres paramètres spécifiques */}
                  {getModuleParameters(selectedModule?.id).teams && (
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Équipes (Objet paramètre)
                      </h4>
                      <div className="space-y-2">
                        {getModuleParameters(selectedModule?.id).teams?.map(
                          (team) => (
                            <div
                              key={team.id}
                              className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                            >
                              <div>
                                <span className="font-medium">{team.name}</span>
                                <p className="text-sm text-gray-500">
                                  Manager: {team.manager} • {team.members}{" "}
                                  membres
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <button className="p-1 hover:bg-gray-100 rounded">
                                  <Edit className="w-4 h-4 text-gray-600" />
                                </button>
                                <button className="p-1 hover:bg-red-50 rounded">
                                  <Trash2 className="w-4 h-4 text-red-500" />
                                </button>
                              </div>
                            </div>
                          )
                        )}
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 w-full justify-center">
                          <Plus className="w-4 h-4" />
                          Ajouter une équipe
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Paramètres généraux du module */}
                <div className="pt-6 border-t border-gray-200">
                  <h4 className="text-md font-semibold mb-4">
                    Paramètres du module
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom du module
                      </label>
                      <input
                        type="text"
                        defaultValue={selectedModule?.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        rows="3"
                        defaultValue="Module de gestion des tickets et du support IT"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {moduleSettingsTab === "permissions" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Gestion des permissions
                </h3>

                <div className="space-y-4">
                  {["Admin", "Manager", "User", "Viewer"].map((role) => (
                    <div
                      key={role}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{role}</h4>
                        <button className="text-blue-600 hover:text-blue-700">
                          Modifier
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          "Créer",
                          "Lire",
                          "Modifier",
                          "Supprimer",
                          "Exporter",
                          "Importer",
                        ].map((perm) => (
                          <label key={perm} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              defaultChecked={
                                role === "Admin" ||
                                (role === "Manager" && perm !== "Supprimer")
                              }
                            />
                            <span className="text-sm">{perm}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {moduleSettingsTab === "automation" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">Automatisations</h3>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-green-500 rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <h4 className="font-medium">Auto-assignation</h4>
                          <p className="text-sm text-gray-500">
                            Assigner automatiquement les tickets selon les
                            règles
                          </p>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">
                        Configurer
                      </button>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-gray-300 rounded-full relative">
                          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <h4 className="font-medium">Escalade automatique</h4>
                          <p className="text-sm text-gray-500">
                            Escalader les tickets non traités
                          </p>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">
                        Configurer
                      </button>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-green-500 rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <h4 className="font-medium">
                            Notifications automatiques
                          </h4>
                          <p className="text-sm text-gray-500">
                            Envoyer des notifications selon les événements
                          </p>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">
                        Configurer
                      </button>
                    </div>
                  </div>
                </div>

                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg">
                  <Plus className="w-4 h-4" />
                  Nouvelle automatisation
                </button>
              </div>
            )}

            {moduleSettingsTab === "integrations" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">Intégrations</h3>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Slack", status: "connected", icon: MessageCircle },
                    { name: "Teams", status: "disconnected", icon: Users },
                    { name: "Jira", status: "connected", icon: CheckSquare },
                    {
                      name: "ServiceNow",
                      status: "disconnected",
                      icon: Server,
                    },
                    { name: "Outlook", status: "connected", icon: Mail },
                    {
                      name: "Google Calendar",
                      status: "disconnected",
                      icon: Calendar,
                    },
                  ].map((integration) => (
                    <div
                      key={integration.name}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <integration.icon className="w-8 h-8 text-gray-600" />
                          <div>
                            <h4 className="font-medium">{integration.name}</h4>
                            <p
                              className={`text-sm ${
                                integration.status === "connected"
                                  ? "text-green-600"
                                  : "text-gray-500"
                              }`}
                            >
                              {integration.status === "connected"
                                ? "Connecté"
                                : "Non connecté"}
                            </p>
                          </div>
                        </div>
                        <button
                          className={`px-3 py-1 rounded-lg text-sm ${
                            integration.status === "connected"
                              ? "bg-red-50 text-red-600 hover:bg-red-100"
                              : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                          }`}
                        >
                          {integration.status === "connected"
                            ? "Déconnecter"
                            : "Connecter"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {moduleSettingsTab === "notifications" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">Notifications</h3>

                <div className="space-y-4">
                  {[
                    {
                      event: "Nouveau ticket créé",
                      email: true,
                      app: true,
                      slack: false,
                    },
                    {
                      event: "Ticket assigné",
                      email: true,
                      app: true,
                      slack: true,
                    },
                    {
                      event: "Changement de statut",
                      email: false,
                      app: true,
                      slack: false,
                    },
                    {
                      event: "Commentaire ajouté",
                      email: false,
                      app: true,
                      slack: true,
                    },
                    {
                      event: "Ticket résolu",
                      email: true,
                      app: true,
                      slack: true,
                    },
                  ].map((notif) => (
                    <div
                      key={notif.event}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <span className="font-medium">{notif.event}</span>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked={notif.email} />
                          <span className="text-sm">Email</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked={notif.app} />
                          <span className="text-sm">App</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked={notif.slack} />
                          <span className="text-sm">Slack</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {moduleSettingsTab === "reports" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Configuration des rapports
                </h3>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">Rapport hebdomadaire</h4>
                        <p className="text-sm text-gray-500">
                          Envoyé chaque lundi à 9h
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        Tickets créés
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        Tickets résolus
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        Temps moyen
                      </span>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">Rapport mensuel</h4>
                        <p className="text-sm text-gray-500">
                          Envoyé le 1er de chaque mois
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        Performance globale
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        SLA
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        Top contributeurs
                      </span>
                    </div>
                  </div>
                </div>

                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg">
                  <Plus className="w-4 h-4" />
                  Nouveau rapport
                </button>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                Annuler
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg">
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Page Gestion des objets
  const renderObjectsPage = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des Objets</h2>
        <button
          onClick={() => setShowCreateObjectModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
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
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Tous les modules</option>
              {modules.map((m) => (
                <option key={m.id}>{m.name}</option>
              ))}
            </select>
            <select className="px-4 py-2 border border-gray-200 rounded-lg">
              <option>Tous les types</option>
              <option>Standard</option>
              <option>Paramètre</option>
              <option>Système</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {[
            {
              name: "Ticket",
              module: "Support IT",
              type: "Standard",
              fields: 12,
              records: 2456,
              lastModified: "10/01/2024",
              color: colors.primary,
            },
            {
              name: "Tâche",
              module: "Support IT",
              type: "Standard",
              fields: 8,
              records: 892,
              lastModified: "10/01/2024",
              color: colors.primary,
            },
            {
              name: "Projet",
              module: "Gestion de Projets",
              type: "Standard",
              fields: 18,
              records: 89,
              lastModified: "09/01/2024",
              color: colors.primaryLight,
            },
            {
              name: "Application",
              module: "Référentiel Applications",
              type: "Standard",
              fields: 15,
              records: 156,
              lastModified: "08/01/2024",
              color: colors.info,
            },
            {
              name: "Risque",
              module: "Gestion des Risques",
              type: "Standard",
              fields: 10,
              records: 54,
              lastModified: "07/01/2024",
              color: colors.warning,
            },
            {
              name: "Contrat",
              module: "Contrats IT",
              type: "Standard",
              fields: 14,
              records: 45,
              lastModified: "06/01/2024",
              color: colors.accent,
            },
            {
              name: "Statut",
              module: "Support IT",
              type: "Paramètre",
              fields: 3,
              records: 6,
              lastModified: "05/01/2024",
              color: colors.primary,
            },
            {
              name: "Priorité",
              module: "Support IT",
              type: "Paramètre",
              fields: 3,
              records: 4,
              lastModified: "05/01/2024",
              color: colors.primary,
            },
          ].map((obj, i) => (
            <div key={i} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${obj.color}20` }}
                  >
                    <Database
                      className="w-6 h-6"
                      style={{ color: obj.color }}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{obj.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        {obj.module}
                      </span>
                      <span>•</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs ${
                          obj.type === "Standard"
                            ? "bg-blue-100 text-blue-700"
                            : obj.type === "Paramètre"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {obj.type}
                      </span>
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
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Copy className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-red-500" />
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

  // Page Module avec création d'instances
  const renderModulePage = () => {
    const moduleData = selectedModule?.objects || [];

    // Si on est dans les paramètres
    if (activeTab === "settings") {
      return renderModuleSettings();
    }

    // Si on affiche un formulaire de création/édition
    if (showObjectForm && currentObjectPage) {
      return renderObjectForm();
    }

    // Si on visualise un objet
    if (viewingObject) {
      return renderObjectDetails();
    }

    return (
      <div className="transition-opacity duration-500 ease-out">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Home className="w-4 h-4" />
            <span>/</span>
            <span>Gestion des Modules</span>
            <span>/</span>
            <span className="text-gray-800 font-medium">
              {selectedModule?.name}
            </span>
          </div>

          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-1 border border-gray-200 rounded text-sm">
                  <option>Tous les utilisateurs</option>
                  <option>Mes éléments</option>
                  <option>Mon équipe</option>
                </select>
                <select className="px-3 py-1 border border-gray-200 rounded text-sm">
                  <option>Tous les statuts</option>
                  <option>Nouveau</option>
                  <option>En cours</option>
                  <option>Terminé</option>
                </select>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="pl-9 pr-4 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Vue:</span>
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  {[
                    { id: "list", icon: List },
                    { id: "kanban", icon: Kanban },
                    { id: "table", icon: Table },
                    { id: "calendar", icon: Calendar },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setViewMode(view.id)}
                      className={`p-2 rounded ${
                        viewMode === view.id
                          ? "bg-white shadow"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <view.icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 border-b border-gray-200">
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
              onClick={() => setActiveTab("settings")}
              className={`px-6 py-3 font-medium transition-all ${
                activeTab === "settings"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Paramètres
            </button>
          </div>
        </div>

        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-lg">
                <Gauge className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-blue-100 text-sm mb-2">Performance</p>
                <p className="text-3xl font-bold">94%</p>
                <p className="text-blue-100 text-xs mt-2">↑ 5% ce mois</p>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white shadow-lg">
                <Activity className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-green-100 text-sm mb-2">Activité</p>
                <p className="text-3xl font-bold">1,234</p>
                <p className="text-green-100 text-xs mt-2">
                  Actions cette semaine
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white shadow-lg">
                <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-purple-100 text-sm mb-2">Croissance</p>
                <p className="text-3xl font-bold">+23%</p>
                <p className="text-purple-100 text-xs mt-2">vs mois dernier</p>
              </div>
              <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl p-6 text-white shadow-lg">
                <Target className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-amber-100 text-sm mb-2">Objectifs</p>
                <p className="text-3xl font-bold">87%</p>
                <p className="text-amber-100 text-xs mt-2">Taux d'atteinte</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">
                  Évolution mensuelle
                </h3>
                <div className="h-48 flex items-end justify-between gap-2">
                  {[65, 45, 78, 52, 88, 72, 95, 60, 75, 85, 70, 90].map(
                    (height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t hover:opacity-80 transition-all cursor-pointer"
                        style={{
                          height: `${height}%`,
                          background: `linear-gradient(to top, ${colors.primary} 0%, ${colors.accent} 100%)`,
                        }}
                      ></div>
                    )
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Répartition</h3>
                <div className="flex items-center justify-center h-48">
                  <div className="relative w-40 h-40">
                    <div
                      className="absolute inset-0 bg-blue-600 rounded-full"
                      style={{
                        clipPath:
                          "polygon(50% 50%, 50% 0%, 85% 0%, 85% 100%, 50% 100%)",
                      }}
                    ></div>
                    <div
                      className="absolute inset-0 bg-green-600 rounded-full"
                      style={{
                        clipPath:
                          "polygon(50% 50%, 85% 0%, 100% 0%, 100% 100%, 85% 100%)",
                      }}
                    ></div>
                    <div
                      className="absolute inset-0 bg-amber-600 rounded-full"
                      style={{
                        clipPath:
                          "polygon(50% 50%, 100% 35%, 100% 100%, 50% 100%)",
                      }}
                    ></div>
                    <div
                      className="absolute inset-0 bg-purple-600 rounded-full"
                      style={{
                        clipPath:
                          "polygon(50% 50%, 100% 65%, 100% 100%, 65% 100%, 50% 100%)",
                      }}
                    ></div>
                    <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold">100%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {moduleData.find((obj) => obj.id === activeTab) && (
          <div className="bg-white rounded-xl shadow-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">
                  {moduleData.find((obj) => obj.id === activeTab)?.name}
                </h3>
                <button
                  onClick={() => {
                    setCurrentObjectPage(activeTab);
                    setShowObjectForm(true);
                    setEditingObject(null);
                    setFormData({});
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Créer
                </button>
              </div>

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
                              style={{ backgroundColor: selectedModule?.color }}
                            ></div>
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <span className="font-semibold text-gray-800">
                                  {item.id}
                                </span>
                                {item.status && (
                                  <span
                                    className={`px-2 py-1 text-xs rounded-full ${
                                      item.status === "Actif" ||
                                      item.status === "En cours"
                                        ? "bg-green-100 text-green-700"
                                        : item.status === "Nouveau" ||
                                          item.status === "Planifié"
                                        ? "bg-blue-100 text-blue-700"
                                        : item.status === "Résolu" ||
                                          item.status === "Terminé"
                                        ? "bg-gray-100 text-gray-700"
                                        : "bg-amber-100 text-amber-700"
                                    }`}
                                  >
                                    {item.status}
                                  </span>
                                )}
                                {item.priority && (
                                  <span
                                    className={`px-2 py-1 text-xs rounded-full ${
                                      item.priority === "Critique"
                                        ? "bg-red-100 text-red-700"
                                        : item.priority === "Haute"
                                        ? "bg-orange-100 text-orange-700"
                                        : item.priority === "Moyenne"
                                        ? "bg-blue-100 text-blue-700"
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
                              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                {item.assignee && (
                                  <span>Assigné: {item.assignee}</span>
                                )}
                                {item.manager && (
                                  <span>Manager: {item.manager}</span>
                                )}
                                {item.team && <span>Équipe: {item.team}</span>}
                                {item.created && (
                                  <span>Créé: {item.created}</span>
                                )}
                                {item.deadline && (
                                  <span>Échéance: {item.deadline}</span>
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
                            <button
                              onClick={() => {
                                setEditingObject(item);
                                setCurrentObjectPage(activeTab);
                                setShowObjectForm(true);
                                setFormData(item);
                              }}
                              className="p-2 hover:bg-gray-100 rounded-lg"
                            >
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

              {viewMode === "kanban" && (
                <div className="grid grid-cols-4 gap-6">
                  {["Nouveau", "En cours", "En révision", "Terminé"].map(
                    (column) => (
                      <div key={column} className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 mb-4">
                          {column}
                        </h4>
                        <div className="space-y-3">
                          {getModuleObjectsData(selectedModule?.id, activeTab)
                            .slice(0, 2)
                            .map((item) => (
                              <div
                                key={item.id}
                                onClick={() => {
                                  setViewingObject(item);
                                  setCurrentObjectPage(activeTab);
                                  setObjectDetailTab("details");
                                }}
                                className="bg-white p-3 rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer"
                              >
                                <p className="text-sm font-medium text-gray-800 mb-1">
                                  {item.id}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {item.title || item.name}
                                </p>
                                {item.priority && (
                                  <span
                                    className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                                      item.priority === "Haute"
                                        ? "bg-orange-100 text-orange-700"
                                        : item.priority === "Moyenne"
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-gray-100 text-gray-700"
                                    }`}
                                  >
                                    {item.priority}
                                  </span>
                                )}
                              </div>
                            ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "analyse" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Analyse détaillée</h3>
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
          </div>
        )}
      </div>
    );
  };

  // Formulaire de création/édition d'instance d'objet
  const renderObjectForm = () => {
    const isEdit = editingObject !== null;

    const handleSubmit = () => {
      // Logique de sauvegarde
      setShowObjectForm(false);
      setEditingObject(null);
      setFormData({});
    };

    const handleCancel = () => {
      setShowObjectForm(false);
      setEditingObject(null);
      setFormData({});
    };

    const getFormFields = () => {
      const fieldsByType = {
        tickets: [
          { name: "title", label: "Titre", type: "text", required: true },
          {
            name: "description",
            label: "Description",
            type: "textarea",
            required: true,
          },
          {
            name: "priority",
            label: "Priorité",
            type: "select",
            options: ["Basse", "Moyenne", "Haute", "Critique"],
            required: true,
          },
          { name: "assignee", label: "Assigné à", type: "text" },
          {
            name: "team",
            label: "Équipe",
            type: "select",
            options: ["Support", "Infra", "Dev", "Réseau"],
          },
          {
            name: "status",
            label: "Statut",
            type: "select",
            options: ["Nouveau", "En cours", "En attente", "Résolu", "Fermé"],
          },
        ],
        tasks: [
          { name: "title", label: "Titre", type: "text", required: true },
          { name: "description", label: "Description", type: "textarea" },
          {
            name: "ticketId",
            label: "Ticket lié",
            type: "select",
            options: ["TK-001", "TK-002", "TK-003"],
          },
          {
            name: "assignee",
            label: "Assigné à",
            type: "text",
            required: true,
          },
          { name: "dueDate", label: "Date d'échéance", type: "date" },
          {
            name: "progress",
            label: "Progression (%)",
            type: "number",
            min: 0,
            max: 100,
          },
          {
            name: "status",
            label: "Statut",
            type: "select",
            options: ["Nouveau", "En cours", "Terminé", "Annulé"],
          },
        ],
        // Ajouter d'autres types selon les besoins...
      };

      return fieldsByType[currentObjectPage] || [];
    };

    const fields = getFormFields();

    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {isEdit ? "Modifier" : "Créer"} - {currentObjectPage}
          </h2>
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {fields.map((field) => (
              <div
                key={field.name}
                className={field.type === "textarea" ? "col-span-2" : ""}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>

                {field.type === "select" ? (
                  <select
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.name]: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Sélectionner...</option>
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.name]: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="4"
                  />
                ) : (
                  <input
                    type={field.type}
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.name]: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={field.min}
                    max={field.max}
                    step={field.step}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              onClick={handleCancel}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {isEdit ? "Mettre à jour" : "Créer"}
            </button>
          </div>
        </div>
      </div>
    );
  };
  const renderTeamPage = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Mon Équipe</h2>
        <p className="text-gray-600 mt-1">
          Gérez et collaborez avec les membres de votre équipe
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <Users className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-blue-100 text-sm mb-2">Membres</p>
          <p className="text-3xl font-bold">{teamMembers.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white">
          <CheckCircle className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-green-100 text-sm mb-2">En ligne</p>
          <p className="text-3xl font-bold">
            {teamMembers.filter((m) => m.status === "online").length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white">
          <Briefcase className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-purple-100 text-sm mb-2">Projets actifs</p>
          <p className="text-3xl font-bold">8</p>
        </div>
        <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl p-6 text-white">
          <Activity className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-amber-100 text-sm mb-2">Tâches en cours</p>
          <p className="text-3xl font-bold">40</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {teamMembers.map((member) => (
          <div key={member.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {member.avatar}
                  </div>
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      member.status === "online"
                        ? "bg-green-500"
                        : member.status === "busy"
                        ? "bg-amber-500"
                        : "bg-gray-400"
                    }`}
                  ></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {member.name}
                  </h3>
                  <p className="text-gray-600">{member.role}</p>
                  <p className="text-sm text-gray-500">{member.department}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                {member.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                {member.phone}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Compétences
              </p>
              <div className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{member.projects} projets</span>
                <span>•</span>
                <span>{member.tasks} tâches</span>
              </div>
              <button className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-lg hover:bg-blue-100">
                Voir profil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Page Mon compte
  const renderAccountPage = () => (
    <div className="transition-opacity duration-500 ease-out">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Mon Compte</h2>
        <p className="text-gray-600 mt-1">
          Gérez vos informations personnelles et vos préférences
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-3xl">
                AU
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50">
                <Camera className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                Admin User
              </h3>
              <p className="text-gray-600">Super Admin</p>
              <p className="text-sm text-gray-500 mt-1">
                Membre depuis janvier 2023
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prénom
              </label>
              <input
                type="text"
                defaultValue="Admin"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom
              </label>
              <input
                type="text"
                defaultValue="User"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                defaultValue="admin@company.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                defaultValue="+33 6 12 34 56 78"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Département
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>IT</option>
                <option>Finance</option>
                <option>RH</option>
                <option>Marketing</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rôle
              </label>
              <input
                type="text"
                defaultValue="Super Admin"
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Préférences</h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Notifications par email</span>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </div>
              </label>
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Mode sombre</span>
                <div className="w-12 h-6 bg-gray-300 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </div>
              </label>
              <label className="flex items-center justify-between">
                <span className="text-gray-700">
                  Authentification à deux facteurs
                </span>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </div>
              </label>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Sécurité</h4>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-gray-600" />
                  <div className="text-left">
                    <p className="font-medium">Changer le mot de passe</p>
                    <p className="text-sm text-gray-500">
                      Dernière modification il y a 3 mois
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-gray-600" />
                  <div className="text-left">
                    <p className="font-medium">Sessions actives</p>
                    <p className="text-sm text-gray-500">
                      3 appareils connectés
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Annuler
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg">
              Sauvegarder
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Modals
  const renderCreateObjectModal = () => {
    if (!showCreateObjectModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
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
                Champs de l'objet
              </label>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Nom du champ"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                    />
                    <select className="px-3 py-2 border border-gray-300 rounded-lg">
                      <option>Texte</option>
                      <option>Nombre</option>
                      <option>Date</option>
                      <option>Liste</option>
                      <option>Booléen</option>
                    </select>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Plus className="w-4 h-4" />
                  Ajouter un champ
                </button>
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
    );
  };

  const renderCreateTenantModal = () => {
    if (!showCreateTenantModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Créer un nouveau tenant
              </h2>
              <button
                onClick={() => setShowCreateTenantModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du tenant
                </label>
                <input
                  type="text"
                  placeholder="Ex: Production"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Environnement
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Production</option>
                  <option>Staging</option>
                  <option>Développement</option>
                  <option>Test</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Domaine
                </label>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="monentreprise"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg"
                  />
                  <span className="px-4 py-2 bg-gray-100 border-t border-b border-r border-gray-300 rounded-r-lg">
                    .dsibox.fr
                  </span>
                </div>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Administrateur principal
                </label>
                <input
                  type="email"
                  placeholder="admin@monentreprise.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Configuration des ressources
              </label>
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Utilisateurs</span>
                    <span className="text-sm font-medium">50</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    defaultValue="50"
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Stockage (GB)</span>
                    <span className="text-sm font-medium">100</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    defaultValue="100"
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">CPU (vCores)</span>
                    <span className="text-sm font-medium">4</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="16"
                    defaultValue="4"
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">RAM (GB)</span>
                    <span className="text-sm font-medium">16</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="64"
                    defaultValue="16"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Modules à activer
              </label>
              <div className="grid grid-cols-2 gap-3">
                {modules.map((module) => (
                  <label
                    key={module.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
                  >
                    <input type="checkbox" defaultChecked />
                    <module.icon className="w-5 h-5 text-gray-600" />
                    <span className="text-sm">{module.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
            <button
              onClick={() => setShowCreateTenantModal(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={() => setShowCreateTenantModal(false)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg"
            >
              Créer le tenant
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderInviteUserModal = () => {
    if (!showInviteUserModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Inviter un utilisateur
              </h2>
              <button
                onClick={() => setShowInviteUserModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="utilisateur@company.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rôle
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>User</option>
                <option>Manager</option>
                <option>Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Équipe
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>IT</option>
                <option>Finance</option>
                <option>RH</option>
                <option>Marketing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message personnalisé (optionnel)
              </label>
              <textarea
                rows="3"
                placeholder="Bienvenue dans l'équipe..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
            <button
              onClick={() => setShowInviteUserModal(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={() => setShowInviteUserModal(false)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Envoyer l'invitation
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCreateUserModal = () => {
    if (!showCreateUserModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Créer un compte utilisateur
              </h2>
              <button
                onClick={() => setShowCreateUserModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom
                </label>
                <input
                  type="text"
                  placeholder="Jean"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  placeholder="Dupont"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="jean.dupont@company.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  placeholder="+33 6 12 34 56 78"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Département
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>IT</option>
                  <option>Finance</option>
                  <option>RH</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rôle
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>User</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Accès aux modules
              </label>
              <div className="grid grid-cols-2 gap-3">
                {modules.map((module) => (
                  <label
                    key={module.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
                  >
                    <input type="checkbox" defaultChecked />
                    <module.icon className="w-5 h-5 text-gray-600" />
                    <span className="text-sm">{module.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked />
                <span className="text-sm">
                  Envoyer un email de bienvenue avec les identifiants
                </span>
              </label>
            </div>
          </div>

          <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
            <button
              onClick={() => setShowCreateUserModal(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={() => setShowCreateUserModal(false)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg"
            >
              Créer le compte
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render principal
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <h1 className="font-bold text-3xl ">
        Version vues sur les modules et les instances et les paramètres
      </h1>

      {/* Header */}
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
              <div className="relative">
                <input
                  type="text"
                  placeholder="Recherche globale..."
                  className="px-4 py-2 pr-10 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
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
                  setCurrentObjectAction(null);
                  setCurrentObjectPage(null);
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
                    onClick={() => {
                      setCurrentPage("manage-objects");
                      setCurrentObjectAction(null);
                      setCurrentObjectPage(null);
                    }}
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
                    onClick={() => {
                      setCurrentPage("manage-tenants");
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentPage === "manage-tenants"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Building className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Gestion des Tenants</span>}
                  </button>

                  <button
                    onClick={() => {
                      setCurrentPage("manage-users");
                    }}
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

              {/* Section Gestion */}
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
                    <Package className="w-5 h-5" />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1 text-left">
                          Gestion des Modules
                        </span>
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
                            setActiveTab("dashboard");
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded flex items-center gap-2 transition-all ${
                            currentPage === "module" &&
                            selectedModule?.id === module.id
                              ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md"
                              : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                          }`}
                        >
                          <module.icon className="w-4 h-4" />
                          {module.name}
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setCurrentPage("team")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg ${
                      currentPage === "team"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    {!sidebarCollapsed && <span>Mon Équipe</span>}
                  </button>

                  <button
                    onClick={() => setCurrentPage("account")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg ${
                      currentPage === "account"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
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
          {currentPage === "home" && renderHomePage()}
          {currentPage === "module" && renderModulePage()}
          {currentPage === "manage-objects" && renderObjectsPage()}
          {currentPage === "team" && renderTeamPage()}
          {currentPage === "account" && renderAccountPage()}
          {currentPage === "manage-tenants" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestion des Tenants</h2>
                <button
                  onClick={() => setShowCreateTenantModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Nouveau tenant
                </button>
              </div>
              <div className="bg-white rounded-xl shadow-lg">
                <div className="p-6">
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      {
                        id: 1,
                        name: "Production",
                        status: "Actif",
                        users: 150,
                        storage: "45 GB",
                        created: "01/01/2023",
                        lastAccess: "Il y a 2h",
                      },
                      {
                        id: 2,
                        name: "Développement",
                        status: "Actif",
                        users: 25,
                        storage: "12 GB",
                        created: "15/02/2023",
                        lastAccess: "Il y a 1j",
                      },
                      {
                        id: 3,
                        name: "Test",
                        status: "Maintenance",
                        users: 10,
                        storage: "5 GB",
                        created: "20/03/2023",
                        lastAccess: "Il y a 3j",
                      },
                      {
                        id: 4,
                        name: "Staging",
                        status: "Actif",
                        users: 35,
                        storage: "18 GB",
                        created: "10/04/2023",
                        lastAccess: "Il y a 5h",
                      },
                    ].map((tenant) => (
                      <div
                        key={tenant.id}
                        className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-3 rounded-lg shadow-md">
                              <Building className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-800">
                                {tenant.name}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                                <span>{tenant.users} utilisateurs</span>
                                <span>•</span>
                                <span>{tenant.storage} stockage</span>
                                <span>•</span>
                                <span>Créé le {tenant.created}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={`px-3 py-1 text-sm rounded-full ${
                                tenant.status === "Actif"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {tenant.status}
                            </span>
                            <div className="flex items-center gap-2">
                              <button className="p-2 hover:bg-gray-100 rounded-lg">
                                <Settings className="w-4 h-4 text-gray-600" />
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
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="grid grid-cols-4 gap-4">
                            <div>
                              <p className="text-xs text-gray-500">CPU</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Cpu className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium">45%</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Mémoire</p>
                              <div className="flex items-center gap-2 mt-1">
                                <HardDrive className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium">
                                  8 GB / 16 GB
                                </span>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Domaine</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Globe className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium">
                                  {tenant.name.toLowerCase()}.dsibox.fr
                                </span>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">
                                Dernier accès
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <Clock className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium">
                                  {tenant.lastAccess}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          {currentPage === "manage-users" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestion des Utilisateurs</h2>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowInviteUserModal(true)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    Inviter
                  </button>
                  <button
                    onClick={() => setShowCreateUserModal(true)}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2"
                  >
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
                      <option>Finance</option>
                      <option>RH</option>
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
                          id: 1,
                          name: "Jean Dupont",
                          email: "jean.dupont@company.com",
                          role: "Admin",
                          team: "IT",
                          status: "Actif",
                          lastLogin: "Il y a 2h",
                        },
                        {
                          id: 2,
                          name: "Marie Martin",
                          email: "marie.martin@company.com",
                          role: "User",
                          team: "Finance",
                          status: "Actif",
                          lastLogin: "Il y a 1j",
                        },
                        {
                          id: 3,
                          name: "Pierre Durand",
                          email: "pierre.durand@company.com",
                          role: "Manager",
                          team: "IT",
                          status: "Inactif",
                          lastLogin: "Il y a 7j",
                        },
                        {
                          id: 4,
                          name: "Sophie Bernard",
                          email: "sophie.bernard@company.com",
                          role: "User",
                          team: "RH",
                          status: "Actif",
                          lastLogin: "Il y a 3h",
                        },
                        {
                          id: 5,
                          name: "Lucas Petit",
                          email: "lucas.petit@company.com",
                          role: "Admin",
                          team: "IT",
                          status: "Actif",
                          lastLogin: "En ligne",
                        },
                      ].map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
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
                            <span
                              className={`px-3 py-1 text-sm rounded-full ${
                                user.role === "Admin"
                                  ? "bg-purple-100 text-purple-700"
                                  : user.role === "Manager"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {user.team}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                user.status === "Actif"
                                  ? "bg-green-100 text-green-700"
                                  : user.lastLogin === "En ligne"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {user.lastLogin === "En ligne"
                                ? "En ligne"
                                : user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {user.lastLogin}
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
          )}
        </main>
      </div>

      {/* Modals */}
      {renderCreateObjectModal()}
      {renderCreateTenantModal()}
      {renderInviteUserModal()}
      {renderCreateUserModal()}
    </div>
  );
};
