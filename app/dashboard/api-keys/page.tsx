"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { ApiKeysList } from "@/components/api-keys-list"
import { CreateApiKeyModal } from "@/components/create-api-key-modal"

export default function ApiKeysPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [keys, setKeys] = useState([
    {
      id: "1",
      name: "Demo API Key",
      key: "nms_key_••••••••••••••••",
      created_at: "2024-01-15",
      expires_at: "2024-04-15",
      usage_limit: 10000,
      usage_count: 2847,
      is_active: true,
    },
    {
      id: "2",
      name: "Production Key",
      key: "nms_key_••••••••••••••••",
      created_at: "2024-01-10",
      expires_at: null,
      usage_limit: 50000,
      usage_count: 15234,
      is_active: true,
    },
  ])

  const handleCreateKey = (newKey: any) => {
    setKeys([newKey, ...keys])
    setIsModalOpen(false)
  }

  const handleRevokeKey = (id: string) => {
    setKeys(keys.map((k) => (k.id === id ? { ...k, is_active: false } : k)))
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">API Keys</h1>
          <p className="text-text-muted">Manage your API keys and access credentials</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-colors font-medium"
        >
          <Plus size={20} />
          Create Key
        </button>
      </div>

      <ApiKeysList keys={keys} onRevoke={handleRevokeKey} />

      {isModalOpen && <CreateApiKeyModal onClose={() => setIsModalOpen(false)} onCreate={handleCreateKey} />}
    </div>
  )
}
