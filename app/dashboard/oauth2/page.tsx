"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { OAuth2ClientsList } from "@/components/oauth2-clients-list"
import { CreateOAuth2Modal } from "@/components/create-oauth2-modal"

export default function OAuth2Page() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [clients, setClients] = useState([
    {
      id: "1",
      name: "Mobile App",
      client_id: "client_abc123def456",
      redirect_uri: "https://mobile.example.com/callback",
      created_at: "2024-01-15",
    },
    {
      id: "2",
      name: "Web Dashboard",
      client_id: "client_xyz789uvw012",
      redirect_uri: "https://dashboard.example.com/callback",
      created_at: "2024-01-10",
    },
  ])

  const handleCreateClient = (newClient: any) => {
    setClients([newClient, ...clients])
    setIsModalOpen(false)
  }

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter((c) => c.id !== id))
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">OAuth2 Clients</h1>
          <p className="text-text-muted">Register and manage OAuth2 applications</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-colors font-medium"
        >
          <Plus size={20} />
          Register Client
        </button>
      </div>

      <OAuth2ClientsList clients={clients} onDelete={handleDeleteClient} />

      {isModalOpen && <CreateOAuth2Modal onClose={() => setIsModalOpen(false)} onCreate={handleCreateClient} />}
    </div>
  )
}
