import type { ReactNode } from "react";
import { Lock, ShieldCheck, BadgeCheck } from "lucide-react";
import { SITE_URL } from "@/lib/site";

// Domínio do site (vem de NEXT_PUBLIC_SITE_URL) — usado na verificação do Google Safe Browsing.
const SITE_DOMAIN = new URL(SITE_URL).host;

function SecurityItem({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
      <span className="text-green-600">{icon}</span>
      <div className="leading-tight">
        <p className="text-xs font-semibold text-gray-800">{title}</p>
        <p className="text-[11px] text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}

export default function SecurityBadges() {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-gray-800">Segurança</p>
      <div className="flex flex-wrap gap-2">
        <SecurityItem
          icon={<Lock size={18} />}
          title="Site Seguro"
          subtitle="Conexão criptografada SSL"
        />
        <SecurityItem
          icon={<ShieldCheck size={18} />}
          title="Pagamento Seguro"
          subtitle="Processado pela Appmax"
        />
        <a
          href={`https://transparencyreport.google.com/safe-browsing/search?url=${SITE_DOMAIN}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SecurityItem
            icon={<BadgeCheck size={18} />}
            title="Google Safe Browsing"
            subtitle="Verificar site"
          />
        </a>
      </div>
    </div>
  );
}
