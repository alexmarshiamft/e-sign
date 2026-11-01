import React, { useCallback, useRef, useState } from 'react';
import { UploadCloud, FileCheck, Award, FileText } from 'lucide-react';

interface Props {
  onUpload: (file: File) => void;
  onSelectTemplate?: (name: string, url: string) => void;
}

const BBS_TEMPLATES = [
  {
    name: 'BBS Weekly Summary Log',
    description: 'Official California BBS weekly log for tracking clinical and supervision hours.',
    url: '/templates/BBS_Weekly_Summary_Log.pdf',
    icon: FileCheck,
  },
  {
    name: 'Experience Verification Form (EVF)',
    description: 'Statutory verification form required for AMFT/ASW/APCC licensure submission.',
    url: '/templates/Experience_Verification_Form_EVF.pdf',
    icon: Award,
  },
  {
    name: 'Supervision Agreement Form',
    description: 'Mandatory California BBS supervisor-associate agreement and plan.',
    url: '/templates/Supervision_Agreement.pdf',
    icon: FileText,
  },
];

export function DocumentUpload({ onUpload, onSelectTemplate }: Props) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (file.type !== 'application/pdf') return;
      onUpload(file);
    },
    [onUpload]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      e.target.value = '';
    },
    [handleFile]
  );

  return (
    <div className="space-y-6">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-3 cursor-pointer transition-colors select-none
          ${dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}
      >
        <UploadCloud className={`w-10 h-10 ${dragging ? 'text-blue-500' : 'text-gray-400'}`} />
        <p className="text-sm font-medium text-gray-700">
          Drag &amp; drop a PDF here, or <span className="text-blue-600">browse</span>
        </p>
        <p className="text-xs text-gray-400">PDF files only</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={onInputChange} />
      </div>

      {onSelectTemplate && (
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Pre-Loaded Official BBS Form Catalog
            </h3>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              Official State Templates
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {BBS_TEMPLATES.map((tmpl) => {
              const IconComponent = tmpl.icon;
              return (
                <button
                  key={tmpl.url}
                  type="button"
                  onClick={() => onSelectTemplate(tmpl.name, tmpl.url)}
                  className="text-left p-3.5 rounded-xl border border-gray-200 bg-white hover:border-blue-500 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                        {tmpl.name}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {tmpl.description}
                    </p>
                  </div>
                  <div className="mt-3 text-[11px] font-semibold text-blue-600 flex items-center gap-1 group-hover:underline">
                    Load into Editor &rarr;
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
