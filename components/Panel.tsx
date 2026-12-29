import React from 'react';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  dark?: boolean;
}

function formatEditorialTitle(raw: string): string {
  if (!raw) return '';
  if (!raw.startsWith('~')) return raw;
  const cleaned = raw
    .replace(/^~\/(home\/nicholas_kraemer\/)?/i, '')
    .replace(/[_-]+/g, ' ')
    .trim();
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

const Panel: React.FC<PanelProps> = ({
  title,
  children,
  className = '',
  noPadding = false,
  dark = false,
}) => {
  const displayTitle = formatEditorialTitle(title);

  if (dark) {
    return (
      <div className={`rounded-xl overflow-hidden flex flex-col border border-white/10 bg-[#102238] text-white shadow-xl ${className}`}>
        {displayTitle && (
          <div className="px-6 py-4 border-b border-white/10 bg-[#06182c] flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#57e2ce]">
              {displayTitle}
            </span>
          </div>
        )}
        <div className={noPadding ? '' : 'p-6 md:p-8'}>{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl overflow-hidden flex flex-col bg-white border border-[#ccd9d9] text-[#102238] shadow-[0_6px_24px_rgba(16,34,56,0.05)] ${className}`}
    >
      {displayTitle && (
        <div className="px-6 py-3.5 border-b border-[#ccd9d9] bg-[#f1f8f7] flex items-center gap-3">
          <span className="w-6 h-0.5 bg-[#00776e] inline-block shrink-0" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00776e]">
            {displayTitle}
          </span>
        </div>
      )}
      <div className={noPadding ? '' : 'p-6 md:p-8'}>{children}</div>
    </div>
  );
};

export default Panel;
