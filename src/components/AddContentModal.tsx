import React, { useState } from 'react';
import { X, Upload, FileText, Image as ImageIcon, FileSpreadsheet, File } from 'lucide-react';
import { Attachment } from '../types';

interface AddContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAttachment: (attachment: Attachment) => void;
}

export const AddContentModal: React.FC<AddContentModalProps> = ({
  isOpen,
  onClose,
  onAddAttachment,
}) => {
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState<Attachment['type']>('pdf');
  const [fileSize, setFileSize] = useState('1.2 MB');

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    onAddAttachment({
      id: `att-${Date.now()}`,
      name: fileName.trim(),
      type: fileType,
      size: fileSize || '1.0 MB',
      isNew: true,
    });

    setFileName('');
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    let type: Attachment['type'] = 'text';
    if (file.type.includes('pdf')) type = 'pdf';
    else if (file.type.includes('image')) type = 'image';
    else if (file.name.endsWith('.csv') || file.type.includes('csv')) type = 'csv';
    else if (file.name.endsWith('.doc') || file.name.endsWith('.docx')) type = 'doc';

    const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

    onAddAttachment({
      id: `att-${Date.now()}`,
      name: file.name,
      type,
      size: sizeStr,
      isNew: true,
    });

    onClose();
  };

  const samplePresets: { name: string; type: Attachment['type']; size: string }[] = [
    { name: 'PDF Description', type: 'pdf', size: '1.2 MB' },
    { name: 'Financial_Report_Q3.pdf', type: 'pdf', size: '2.4 MB' },
    { name: 'system_diagram.png', type: 'image', size: '650 KB' },
    { name: 'churn_records.csv', type: 'csv', size: '3.1 MB' },
    { name: 'company_handbook.docx', type: 'doc', size: '480 KB' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="modal-add-content"
        className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl border border-gray-200 flex flex-col gap-4 relative animate-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">Add Attachment</h3>
          <button
            id="btn-close-add-modal"
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Upload Zone */}
        <label
          htmlFor="file-input-upload"
          className="w-full border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-gray-50/50 hover:bg-blue-50/30"
        >
          <Upload className="w-6 h-6 text-blue-600 mb-2" />
          <span className="text-sm font-medium text-gray-800">
            Click to upload or drag and drop
          </span>
          <span className="text-xs text-gray-400 mt-1">
            PDF, DOCX, CSV, PNG, or TXT
          </span>
          <input
            id="file-input-upload"
            type="file"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>

        {/* Quick Sample Presets */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Or Choose Preset Attachment
          </span>
          <div className="flex flex-wrap gap-2">
            {samplePresets.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  onAddAttachment({
                    id: `att-${Date.now()}`,
                    name: item.name,
                    type: item.type,
                    size: item.size,
                    isNew: true,
                  });
                  onClose();
                }}
                className="px-2.5 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-700 rounded-lg text-xs font-medium border border-gray-200 transition-colors flex items-center gap-1.5"
              >
                {item.type === 'pdf' && <FileText className="w-3.5 h-3.5 text-blue-600" />}
                {item.type === 'image' && <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />}
                {item.type === 'csv' && <FileSpreadsheet className="w-3.5 h-3.5 text-amber-600" />}
                {item.type === 'doc' && <File className="w-3.5 h-3.5 text-indigo-600" />}
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom manual name input form */}
        <form onSubmit={handleCreate} className="flex flex-col gap-3 pt-2 border-t border-gray-100">
          <div className="flex gap-2">
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="e.g. PDF Description"
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
            />
            <button
              id="btn-confirm-add-attachment"
              type="submit"
              disabled={!fileName.trim()}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
