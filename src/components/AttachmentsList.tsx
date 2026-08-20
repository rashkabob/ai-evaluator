import React from 'react';
import { PlusCircle, FileText, Image as ImageIcon, FileSpreadsheet, X, Paperclip } from 'lucide-react';
import { Attachment } from '../types';

interface AttachmentsListProps {
  attachments: Attachment[];
  onAddClick: () => void;
  onRemoveAttachment: (id: string) => void;
}

export const AttachmentsList: React.FC<AttachmentsListProps> = ({
  attachments,
  onAddClick,
  onRemoveAttachment,
}) => {
  const getIcon = (type: Attachment['type']) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-5 h-5 text-blue-600 mb-1" />;
      case 'csv':
        return <FileSpreadsheet className="w-5 h-5 text-blue-600 mb-1" />;
      case 'pdf':
      case 'doc':
      case 'text':
      default:
        return <FileText className="w-5 h-5 text-blue-600 mb-1" />;
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      {/* Header with Title and Add Button */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-900">Attachments</span>
        <button
          id="btn-add-content"
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors focus:outline-none"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add content</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="min-h-[76px] flex items-center">
        {attachments.length === 0 ? (
          <p className="text-sm text-gray-400 select-none">
            You'll see your attachments here.
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {attachments.map((att) => (
              <div
                key={att.id}
                id={`attachment-item-${att.id}`}
                className="relative group bg-blue-50/80 border border-blue-200 rounded-xl px-4 py-2.5 flex flex-col items-center justify-center text-center shadow-xs hover:border-blue-300 transition-all min-w-[110px]"
              >
                {/* Delete button on hover */}
                <button
                  type="button"
                  id={`btn-remove-attachment-${att.id}`}
                  onClick={() => onRemoveAttachment(att.id)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white border border-gray-200 rounded-full text-gray-400 hover:text-red-500 hover:border-red-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                  title="Remove attachment"
                  aria-label={`Remove ${att.name}`}
                >
                  <X className="w-3 h-3" />
                </button>

                <div className="text-xs font-semibold text-blue-900 leading-tight truncate max-w-[140px]">
                  {att.name}
                </div>
                {att.isNew && (
                  <span className="mt-1 px-1.5 py-0.5 bg-blue-600 text-white rounded text-[10px] font-medium leading-none">
                    New
                  </span>
                )}
                {att.size && !att.isNew && (
                  <span className="mt-1 text-[10px] text-blue-500">
                    {att.size}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
