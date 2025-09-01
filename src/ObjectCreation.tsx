"use client"

import { useState } from "react"
import {
  FileText,
  Database,
  Zap,
  GitBranch,
  Layout,
  Type,
  Hash,
  CalendarDays,
  Mail,
  Phone,
  ChevronDown,
  CheckSquare,
  User,
  Link,
  Calculator,
  Plus,
  Settings2,
  Copy,
  Trash2,
  GitMerge,
  ArrowRight,
  List,
  Kanban,
  Table,
  Calendar,
  BarChart3,
  Users,
  Settings,
  Package,
  Grid,
  Layers,
  Shield,
} from "lucide-react"

export const ObjectCreation = () => {
  const [objectCreationTab, setObjectCreationTab] = useState("info")
  const [workflowSteps, setWorkflowSteps] = useState([])
  const [workflowTransitions, setWorkflowTransitions] = useState([])
  const [dataFields, setDataFields] = useState([])
  const [automations, setAutomations] = useState([])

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
  ]

  const tabs = [
    { id: "info", name: "Informations", icon: FileText },
    { id: "model", name: "Modèle de données", icon: Database },
    { id: "automations", name: "Automatismes", icon: Zap },
    { id: "workflow", name: "Workflow", icon: GitBranch },
    { id: "views", name: "Vues", icon: Layout },
  ]

  return (
    <div className="max-w-6xl mx-auto p-6">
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l'objet *</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Contrat"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Description de l'objet et de son utilisation"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icône</label>
                <div className="grid grid-cols-8 gap-3">
                  {[Database, Users, FileText, Settings, Package, Grid, Layers, Shield].map((Icon, i) => (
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Couleur</label>
                <div className="flex gap-3">
                  {["bg-blue-500", "bg-green-500", "bg-purple-500", "bg-red-500", "bg-yellow-500", "bg-indigo-500"].map(
                    (color) => (
                      <button
                        key={color}
                        className={`w-10 h-10 ${color} rounded-lg hover:scale-110 transition-transform`}
                      ></button>
                    ),
                  )}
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
                  <p className="text-sm text-gray-400 mt-2">Cliquez sur "Ajouter un champ" pour commencer</p>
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
                          <label className="block text-xs font-medium text-gray-500 mb-1">Nom du champ</label>
                          <input
                            type="text"
                            value={field.name}
                            onChange={(e) => {
                              const updated = [...dataFields]
                              updated[index].name = e.target.value
                              setDataFields(updated)
                            }}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                            placeholder="Ex: date_creation"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">Type</label>
                          <select
                            value={field.type}
                            onChange={(e) => {
                              const updated = [...dataFields]
                              updated[index].type = e.target.value
                              setDataFields(updated)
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
                                const updated = [...dataFields]
                                updated[index].required = e.target.checked
                                setDataFields(updated)
                              }}
                              className="w-4 h-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">Obligatoire</span>
                          </label>
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm">
                          <Settings2 className="w-4 h-4" />
                          Configurer
                        </button>
                        <div className="flex items-end justify-end gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <Copy className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={() => setDataFields(dataFields.filter((f) => f.id !== field.id))}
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
                <h3 className="text-lg font-semibold">Automatismes et Webhooks</h3>
                <button
                  onClick={() =>
                    setAutomations([...automations, { id: Date.now(), name: "", trigger: "", action: "" }])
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
                    Les automatismes permettent d'exécuter des actions automatiquement
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {automations.map((automation, index) => (
                    <div key={automation.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Nom</label>
                            <input
                              type="text"
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                              placeholder="Ex: Notification création"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Déclencheur</label>
                            <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                              <option>À la création</option>
                              <option>À la modification</option>
                              <option>À la suppression</option>
                              <option>Sur changement de statut</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Action</label>
                            <select
                              value={automation.action}
                              onChange={(e) => {
                                const updated = [...automations]
                                updated[index].action = e.target.value
                                setAutomations(updated)
                              }}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                            >
                              <option value="">Sélectionner...</option>
                              <option value="email">Envoyer un email</option>
                              <option value="webhook">Appeler un webhook</option>
                              <option value="task">Créer une tâche</option>
                              <option value="update">Mettre à jour un champ</option>
                            </select>
                          </div>
                        </div>

                        {automation.action === "email" && (
                          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Objet de l'email</label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                placeholder="Nouvel enregistrement créé : {{nom}}"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Destinataires</label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                placeholder="admin@company.com, manager@company.com"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Message</label>
                              <textarea
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                rows={3}
                                placeholder="Un nouvel enregistrement a été créé..."
                              ></textarea>
                            </div>
                          </div>
                        )}

                        {automation.action === "webhook" && (
                          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">URL du webhook</label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                placeholder="https://api.example.com/webhook"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Méthode HTTP</label>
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
                      setWorkflowSteps([...workflowSteps, { id: Date.now(), name: "", color: "bg-gray-500" }])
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
                  <p className="text-sm text-gray-400 mt-2">Définissez les étapes du cycle de vie de vos objets</p>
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
                              const updated = [...workflowSteps]
                              updated[index].name = e.target.value
                              setWorkflowSteps(updated)
                            }}
                          />
                          <div className="flex gap-2">
                            {["bg-gray-500", "bg-blue-500", "bg-yellow-500", "bg-green-500", "bg-red-500"].map(
                              (color) => (
                                <button
                                  key={color}
                                  onClick={() => {
                                    const updated = [...workflowSteps]
                                    updated[index].color = color
                                    setWorkflowSteps(updated)
                                  }}
                                  className={`w-6 h-6 ${color} rounded ${
                                    step.color === color ? "ring-2 ring-offset-2 ring-blue-500" : ""
                                  }`}
                                ></button>
                              ),
                            )}
                          </div>
                        </div>
                        {index < workflowSteps.length - 1 && <ArrowRight className="w-6 h-6 text-gray-400 mx-2" />}
                      </div>
                    ))}
                  </div>

                  {workflowTransitions.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-3">Transitions</h4>
                      <div className="space-y-3">
                        {workflowTransitions.map((transition) => (
                          <div key={transition.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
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
                    description: "Vue en liste avec colonnes personnalisables",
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
                      <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                    </div>
                    <h4 className="font-medium text-gray-800 mb-1">{view.name}</h4>
                    <p className="text-xs text-gray-500">{view.description}</p>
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
                  const currentIndex = tabs.findIndex((t) => t.id === objectCreationTab)
                  if (currentIndex > 0) setObjectCreationTab(tabs[currentIndex - 1].id)
                }}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Précédent
              </button>
            )}
            <button
              onClick={() => {
                const currentIndex = tabs.findIndex((t) => t.id === objectCreationTab)
                if (currentIndex < tabs.length - 1) {
                  setObjectCreationTab(tabs[currentIndex + 1].id)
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
  )
}
