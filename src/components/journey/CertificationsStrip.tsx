"use client";

import React from "react";
import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { CertificationsContent } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { InteractiveButton } from "@/components/ui/InteractiveButton";

interface CertificationsStripProps {
  data: CertificationsContent;
}

export const CertificationsStrip: React.FC<CertificationsStripProps> = ({
  data,
}) => {
  if (!data.items || data.items.length === 0) return null;

  return (
    <div className="mt-20 pt-14 border-t border-white/[0.08]">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          CREDENTIALS
        </span>
        <div className="h-px w-12 bg-accent/40" aria-hidden="true" />
      </div>

      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
        {data.headline}
      </h3>
      <p className="text-sm sm:text-base text-slate-400 mb-8 max-w-xl">
        {data.subheadline}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.items.map((cert) => (
          <SpotlightCard
            key={cert.id}
            tone="cyan"
            className="p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div>
              {cert.image && (
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.09] bg-charcoal-900 mb-4">
                  <Image
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  {cert.issuer}
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {cert.issueDate}
                </span>
              </div>

              <h4 className="text-base font-bold text-white tracking-tight leading-snug">
                {cert.name}
              </h4>
            </div>

            {cert.credentialUrl && (
              <div className="pt-3 border-t border-white/[0.07]">
                <InteractiveButton
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="sm"
                  className="px-0 hover:bg-transparent hover:border-transparent text-accent hover:text-white"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </InteractiveButton>
              </div>
            )}
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};
