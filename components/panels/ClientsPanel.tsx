import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import type { Client, ClientScannedData, PanelType } from '../../types';
import { generateAiText } from '../../services/ai';
import { ConstantCtaBand } from '../constant/ConstantData';

interface ClientsPanelProps {
  onNavigate?: (panel: PanelType) => void;
}

const cleanJson = (text: string) => text.replace(/```json\s*|\s*```/g, '').trim();

const ClientsPanel: React.FC<ClientsPanelProps> = ({ onNavigate }) => {
  const { clients, isAdmin, addClient, updateClient, deleteClient, updateClientScan } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState<Client>({
    name: '',
    description: '',
    url: '',
    role: '',
    status: 'Active',
    startDate: '',
    endDate: 'Present',
  });
  const [scanningIndices, setScanningIndices] = useState<number[]>([]);

  const handleEdit = (index: number) => {
    setEditIndex(index);
    setFormData(clients[index]);
    setIsEditing(true);
  };

  const handleDelete = (index: number) => {
    if (window.confirm('Remove this client entry?')) {
      deleteClient(index);
    }
  };

  const handleAdd = () => {
    setEditIndex(null);
    setFormData({
      name: '',
      description: '',
      url: '',
      role: '',
      status: 'Active',
      startDate: '',
      endDate: 'Present',
    });
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editIndex !== null) {
      updateClient(editIndex, formData);
    } else {
      addClient(formData);
    }
    setIsEditing(false);
  };

  const handleScan = async (index: number, client: Client) => {
    setScanningIndices((prev) => [...prev, index]);
    try {
      const prompt = `Search the web for "${client.name}" at url: ${client.url}.
      1. Summarize what the company does in one sentence.
      2. Look for a URL to their logo.
      3. Find any public contact email or phone number.
      4. Check if the website is online.
      Return VALID JSON only with keys: "summary", "logoUrl", "contacts", "status" ("Online" or "Reported Down"), "branding".`;

      const responseText = await generateAiText({
        contents: prompt,
        useGoogleSearch: true,
      });

      const cleanText = cleanJson(responseText);
      if (cleanText) {
        const scannedData: ClientScannedData = JSON.parse(cleanText);
        scannedData.lastScanned = new Date().toLocaleDateString();
        updateClientScan(index, scannedData);
      }
    } catch (error) {
      console.error('Scan failed', error);
      alert('Scan failed. Check console for details.');
    } finally {
      setScanningIndices((prev) => prev.filter((i) => i !== index));
    }
  };

  return (
    <div className="c-editorial">
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">Client work</div>
          <h1>Clients &amp; partners</h1>
          <p className="c-lead">
            Organizations supported by Lockbox Portfolio Management across financial reporting, property systems and operational automation. Each entry states Nicholas’s exact role.
          </p>
          {onNavigate && (
            <div className="mt-5">
              <a
                href="/portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('portfolio');
                }}
                className="font-mono text-sm text-[#57e2ce] hover:underline"
              >
                Looking for businesses Nicholas operates directly? View operating ventures →
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          {isAdmin && (
            <div className="flex justify-end mb-6">
              <button type="button" onClick={handleAdd} className="c-btn c-btn-dark text-sm">
                + Add client record
              </button>
            </div>
          )}

          {/* Edit/Add Modal */}
          {isEditing && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06182c]/70 backdrop-blur-sm p-4">
              <div className="bg-white border border-[#ccd9d9] rounded-xl w-full max-w-md p-6 shadow-2xl text-[#102238]">
                <h3 className="!text-xl mb-4">
                  {editIndex !== null ? 'Edit Client Engagement' : 'Add Client Engagement'}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#00776e] font-semibold mb-1">
                      Organization Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2 text-[#102238]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#00776e] font-semibold mb-1">
                      Nicholas’s Role
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2 text-[#102238]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#465b69] font-semibold mb-1">
                        Start Year
                      </label>
                      <input
                        type="text"
                        value={formData.startDate || ''}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2 text-[#102238]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#465b69] font-semibold mb-1">
                        End / Status
                      </label>
                      <input
                        type="text"
                        value={formData.endDate || ''}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2 text-[#102238]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#465b69] font-semibold mb-1">
                      Website URL
                    </label>
                    <input
                      type="text"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2 text-[#102238]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#00776e] font-semibold mb-1">
                      Scope &amp; Outcome Summary
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2 text-[#102238]"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-3 border-t border-[#ccd9d9]">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 text-sm text-[#465b69]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#102238] hover:bg-[#00776e] text-white rounded-md font-bold text-sm"
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clients.map((client, index) => {
              const isScanning = scanningIndices.includes(index);
              const cleanDomain =
                client.url && client.url !== '#'
                  ? client.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
                  : null;

              return (
                <article
                  key={`${client.name}-${index}`}
                  className="bg-white border border-[#ccd9d9] rounded-xl overflow-hidden flex flex-col shadow-[0_4px_18px_rgba(16,34,56,0.04)]"
                >
                  {isAdmin && (
                    <div className="bg-[#102238] text-white px-4 py-2 flex items-center justify-between text-xs font-mono">
                      <span className="text-[#57e2ce]">ADMIN RECORD</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleScan(index, client)}
                          disabled={isScanning}
                          className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20"
                        >
                          {isScanning ? 'Scanning...' : 'Refresh Metadata'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEdit(index)}
                          className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(index)}
                          className="px-2 py-0.5 rounded bg-red-600/80 hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-[#f1f8f7] border border-[#ccd9d9] flex items-center justify-center shrink-0 overflow-hidden">
                        {client.scannedData?.logoUrl ? (
                          <img
                            src={client.scannedData.logoUrl}
                            alt=""
                            className="w-8 h-8 object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <span className="font-bold text-lg text-[#00776e]">
                            {client.name.charAt(0)}
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                          {client.role}
                        </div>
                        <h3 className="!text-xl !mt-1 !mb-1 truncate">{client.name}</h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#465b69]">
                          {(client.startDate || client.endDate) && (
                            <span>
                              {client.startDate || 'Engagement'} – {client.endDate || 'Present'}
                            </span>
                          )}
                          {client.status && (
                            <span className="px-2 py-0.5 rounded-full bg-[#f1f8f7] border border-[#ccd9d9] text-[#102238]">
                              {client.status}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-[#465b69] leading-relaxed mb-4 flex-1">
                      {client.description}
                    </p>

                    {client.scannedData?.summary && (
                      <p className="text-xs text-[#465b69] bg-[#f1f8f7] border-l-2 border-[#00776e] px-3 py-2 rounded-r mb-4">
                        {client.scannedData.summary}
                      </p>
                    )}

                    {cleanDomain && (
                      <div className="pt-3 border-t border-[#ccd9d9] mt-auto">
                        <a
                          href={client.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="c-link text-sm"
                        >
                          {cleanDomain} ↗
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {onNavigate && <ConstantCtaBand onNavigate={onNavigate} />}
    </div>
  );
};

export default ClientsPanel;
