"use client"

import { Save } from "lucide-react"
import { useState } from "react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    jwt_issuer: "https://nms-gateway.example.com",
    jwt_audience: "nms-api",
    keycloak_url: "https://keycloak.example.com",
    keycloak_realm: "nms-gateway",
    keycloak_client_id: "nms-gateway-client",
    tls_enabled: true,
    tls_cert_path: "/etc/ssl/certs/server.crt",
    tls_key_path: "/etc/ssl/private/server.key",
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Settings</h1>
        <p className="text-text-muted">Configure system settings and integrations</p>
      </div>

      <div className="space-y-6">
        {/* JWT Configuration */}
        <div className="glass p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-text mb-4">JWT Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">JWT Issuer</label>
              <input
                type="text"
                value={settings.jwt_issuer}
                onChange={(e) => setSettings({ ...settings, jwt_issuer: e.target.value })}
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">JWT Audience</label>
              <input
                type="text"
                value={settings.jwt_audience}
                onChange={(e) => setSettings({ ...settings, jwt_audience: e.target.value })}
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </div>

        {/* Keycloak Configuration */}
        <div className="glass p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-text mb-4">Keycloak OAuth2</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">Keycloak URL</label>
              <input
                type="url"
                value={settings.keycloak_url}
                onChange={(e) => setSettings({ ...settings, keycloak_url: e.target.value })}
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Realm</label>
              <input
                type="text"
                value={settings.keycloak_realm}
                onChange={(e) => setSettings({ ...settings, keycloak_realm: e.target.value })}
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Client ID</label>
              <input
                type="text"
                value={settings.keycloak_client_id}
                onChange={(e) => setSettings({ ...settings, keycloak_client_id: e.target.value })}
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </div>

        {/* TLS Configuration */}
        <div className="glass p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-text mb-4">TLS/HTTPS</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.tls_enabled}
                onChange={(e) => setSettings({ ...settings, tls_enabled: e.target.checked })}
                className="w-4 h-4 rounded border-border bg-surface-light cursor-pointer"
              />
              <label className="text-text font-medium">Enable TLS</label>
            </div>
            {settings.tls_enabled && (
              <>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Certificate Path</label>
                  <input
                    type="text"
                    value={settings.tls_cert_path}
                    onChange={(e) => setSettings({ ...settings, tls_cert_path: e.target.value })}
                    className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Key Path</label>
                  <input
                    type="text"
                    value={settings.tls_key_path}
                    onChange={(e) => setSettings({ ...settings, tls_key_path: e.target.value })}
                    className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-colors font-medium"
          >
            <Save size={20} />
            Save Settings
          </button>
          {saved && <p className="text-success font-medium">Settings saved successfully!</p>}
        </div>
      </div>
    </div>
  )
}
