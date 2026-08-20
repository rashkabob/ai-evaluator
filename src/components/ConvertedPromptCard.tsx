import React, { useState, useEffect } from 'react';
import { Edit2, Check, Copy } from 'lucide-react';

interface ConvertedPromptCardProps {
  prompt: string;
  onUpdatePrompt: (newPrompt: string) => void;
  timestamp: number;
}

export const ConvertedPromptCard: React.FC<ConvertedPromptCardProps> = ({
  prompt,
  onUpdatePrompt,
  timestamp,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(prompt);
  const [copied, setCopied] = useState(false);
  const [timeAgo, setTimeAgo] = useState('1s ago');

  useEffect(() => {
    setEditedText(prompt);
  }, [prompt]);

  // Update relative time
  useEffect(() => {
    const update = () => {
      const elapsed = Math.floor((Date.now() - timestamp) / 1000);
      if (elapsed <= 2) {
        setTimeAgo('1s ago');
      } else if (elapsed < 60) {
        setTimeAgo(`${elapsed}s ago`);
      } else {
        setTimeAgo(`${Math.floor(elapsed / 60)}m ago`);
      }
    };
    update();
    const timer = setInterval(update, 3000);
    return () => clearInterval(timer);
  }, [timestamp]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleSave = () => {
    onUpdatePrompt(editedText);
    setIsEditing(false);
  };

  return (
    <div
      id="card-converted-cloud-prompt"
      className="w-full bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-col gap-3 transition-all"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">
          Converted Cloud Prompt
        </h3>
        <button
          id="btn-edit-converted-prompt"
          type="button"
          onClick={() => {
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          {isEditing ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Done</span>
            </>
          ) : (
            <>
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </>
          )}
        </button>
      </div>

      {/* Content */}
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <textarea
            id="textarea-edit-converted-prompt"
            rows={4}
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="w-full p-3 bg-gray-50 border border-blue-300 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-100 font-mono text-xs leading-relaxed"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setEditedText(prompt);
                setIsEditing(false);
              }}
              className="px-3 py-1 text-xs text-gray-600 hover:text-gray-900 font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </div>
      ) : (
        <div className="text-sm text-gray-700 leading-relaxed break-words whitespace-pre-line font-normal">
          {prompt}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 text-xs text-gray-400 border-t border-gray-100">
        <span>Last updated {timeAgo}</span>
        <button
          id="btn-copy-converted-prompt"
          type="button"
          onClick={handleCopy}
          className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-md hover:bg-gray-100"
          title="Copy converted prompt"
          aria-label="Copy converted prompt"
        >
          {copied ? (
            <span className="flex items-center gap-1 text-green-600 font-medium">
              <Check className="w-3.5 h-3.5" /> Copied
            </span>
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};
