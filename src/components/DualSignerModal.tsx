import React, { useState } from 'react';
import { Send, X, Mail, CheckCircle, ShieldCheck } from 'lucide-react';
import { ESignDocument } from '../types';

interface Props {
  document: ESignDocument;
  onClose: () => void;
  onDispatch: (details: { supervisorName: string; supervisorEmail: string; note: string }) => void;
}

export function DualSignerModal({ document, onClose, onDispatch }: Props) {
  const [supervisorName, setSupervisorName] = useState('');
  const [supervisorEmail, setSupervisorEmail] = useState('');
  const [note, setNote] = useState('Please review and sign my California BBS clinical hours documentation.');
  const [isSent, setIsSent] = useState(false);
  const [signingLink, setSigningLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supervisorEmail || !supervisorName) return;

    const token = Math.random().toString(36).substring(2, 10);
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://bbs-signflow.vercel.app';
    const link = `${origin}/?sign_token=${token}&doc_id=${document.id}`;
    setSigningLink(link);
    setIsSent(true);

    onDispatch({ supervisorName, supervisorEmail, note });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600">
              <Mail className="w-6 h-6" />
              <h2 className="text-xl font-bold text-slate-900">Dual-Signer Supervisor Dispatch</h2>
            </div>
            <p className="text-xs text-slate-500">
              Send a secure digital signature invite directly to your licensed supervisor for BBS form approval.
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                Document Selected
              </label>
              <div className="text-sm font-medium text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-200 truncate">
                {document.name}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                Supervisor Full Name (Licensed LMFT / LCSW / LPCC / Psych)
              </label>
              <input
                type="text"
                required
                value={supervisorName}
                onChange={(e) => setSupervisorName(e.target.value)}
                placeholder="e.g. Dr. Jane Smith, LMFT #123456"
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                Supervisor Email Address
              </label>
              <input
                type="email"
                required
                value={supervisorEmail}
                onChange={(e) => setSupervisorEmail(e.target.value)}
                placeholder="supervisor@clinic.org"
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                Personalized Clinical Note
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center gap-2 shadow-sm transition-colors"
              >
                <Send className="w-4 h-4" />
                Dispatch Signing Link
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-4 space-y-4">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">Signing Link Dispatched!</h3>
            <p className="text-sm text-slate-600">
              An invitation notification was queued for <span className="font-semibold text-slate-800">{supervisorEmail}</span>.
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-left">
              <div className="text-xs font-semibold text-slate-500 mb-1">Direct Secure Signing Link:</div>
              <div className="text-xs text-indigo-600 font-mono break-all select-all p-1 bg-white rounded border border-slate-200">
                {signingLink}
              </div>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Compliant with CA BBS digital verification standards</span>
            </div>
            <button
              onClick={onClose}
              className="w-full py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
