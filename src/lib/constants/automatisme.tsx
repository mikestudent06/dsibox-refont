import { Globe, Mail } from "lucide-react"

// Liste des déclencheurs disponibles
export const DECLENCHEURS = [
    { value: "CREATION_INSTANCE", label: "Création" },
    { value: "MODIFICATION_INSTANCE", label: "Modification" },
    { value: "SUPPRESSION_INSTANCE", label: "Suppression " },
]

// Types d'actions
export const ACTION_TYPES = [
    { value: "WEB_HOOK", label: "Appel API", icon: Globe },
    { value: "SEND_EMAIL", label: "Email", icon: Mail },
]

// Méthodes HTTP
export const HTTP_METHODS = ["POST"]
