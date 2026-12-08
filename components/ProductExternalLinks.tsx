import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface ProductLinksProps {
  liveUrl: string;
  githubUrl: string;
  productName: string;
}

const isRealUrl = (url: string) => /^https?:\/\//i.test(url.trim());

export const ProductExternalLinks: React.FC<ProductLinksProps> = ({
  liveUrl,
  githubUrl,
  productName,
}) => {
  const hasLive = isRealUrl(liveUrl);
  const hasGitHub = isRealUrl(githubUrl);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {hasLive ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Live Site</span>
        </a>
      ) : (
        <span
          title={`${productName}: ${liveUrl}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-dashed border-[var(--border-ui)] text-[var(--text-muted)] text-[11px] font-mono"
        >
          <ExternalLink className="w-3 h-3" />
          <span>Live: TODO</span>
        </span>
      )}

      {hasGitHub ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
      ) : (
        <span
          title={`${productName}: ${githubUrl}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-dashed border-[var(--border-ui)] text-[var(--text-muted)] text-[11px] font-mono"
        >
          <Github className="w-3 h-3" />
          <span>GitHub: TODO</span>
        </span>
      )}
    </div>
  );
};
