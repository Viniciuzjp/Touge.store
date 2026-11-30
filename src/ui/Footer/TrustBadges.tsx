import type { ReactNode } from "react";
import { Lock, ShieldCheck, BadgeCheck } from "lucide-react";

// Domínio de produção — usado no link de verificação do Google Safe Browsing.
const SITE_DOMAIN = "touge.com.br";

/**
 * Métodos de pagamento aceitos via Appmax:
 * cartão de crédito (Visa, Mastercard, Elo, Amex, Hipercard, Diners), Pix e Boleto.
 * Ícones simplificados em SVG inline — substitua pelos arquivos oficiais
 * (kit de marca da Appmax / bandeiras) se quiser fidelidade total.
 */

const badge =
  "h-8 w-12 rounded-md border border-gray-200 bg-white flex items-center justify-center shadow-sm";

function Visa() {
  return (
    <span className={badge} title="Visa" aria-label="Visa">
      <svg viewBox="0 0 48 16" className="h-3.5">
        <text
          x="24"
          y="13"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="15"
          fill="#1A1F71"
        >
          VISA
        </text>
      </svg>
    </span>
  );
}

function Mastercard() {
  return (
    <span className={badge} title="Mastercard" aria-label="Mastercard">
      <svg viewBox="0 0 32 20" className="h-5">
        <circle cx="12" cy="10" r="8" fill="#EB001B" />
        <circle cx="20" cy="10" r="8" fill="#F79E1B" />
        <path d="M16 3.07a8 8 0 0 1 0 13.86 8 8 0 0 1 0-13.86z" fill="#FF5F00" />
      </svg>
    </span>
  );
}

function Elo() {
  return (
    <span className={badge} title="Elo" aria-label="Elo">
      <svg viewBox="0 0 40 16" className="h-4">
        <circle cx="6" cy="8" r="2.6" fill="#FFCB05" />
        <circle cx="6" cy="3" r="1.6" fill="#00A4E0" />
        <circle cx="6" cy="13" r="1.6" fill="#EF4123" />
        <text
          x="25"
          y="13"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="700"
          fontSize="14"
          fill="#000"
        >
          elo
        </text>
      </svg>
    </span>
  );
}

function Amex() {
  return (
    <span
      className={`${badge} !bg-[#2E77BC] !border-[#2E77BC]`}
      title="American Express"
      aria-label="American Express"
    >
      <svg viewBox="0 0 40 16" className="h-3.5">
        <text
          x="20"
          y="12"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          fontSize="11"
          fill="#fff"
        >
          AMEX
        </text>
      </svg>
    </span>
  );
}

function Hipercard() {
  return (
    <span
      className={`${badge} !bg-[#B3131B] !border-[#B3131B]`}
      title="Hipercard"
      aria-label="Hipercard"
    >
      <svg viewBox="0 0 48 16" className="h-3">
        <text
          x="24"
          y="12"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="700"
          fontSize="10"
          fill="#fff"
        >
          Hipercard
        </text>
      </svg>
    </span>
  );
}

function Diners() {
  return (
    <span className={badge} title="Diners Club" aria-label="Diners Club">
      <svg viewBox="0 0 24 20" className="h-5">
        <circle cx="12" cy="10" r="8" fill="#0079BE" />
        <circle cx="12" cy="10" r="5.5" fill="#fff" />
        <rect x="11.2" y="5" width="1.6" height="10" fill="#0079BE" />
      </svg>
    </span>
  );
}

function Pix() {
  return (
    <span className={badge} title="Pix" aria-label="Pix">
      <svg viewBox="0 0 44 18" className="h-4">
        <g transform="translate(1 1)" fill="#32BCAD">
          <path d="M8 0l8 8-8 8-8-8z" />
          <path d="M8 4.5L11.5 8 8 11.5 4.5 8z" fill="#fff" />
        </g>
        <text
          x="31"
          y="14"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="700"
          fontSize="13"
          fill="#32BCAD"
        >
          pix
        </text>
      </svg>
    </span>
  );
}

function Boleto() {
  return (
    <span className={badge} title="Boleto Bancário" aria-label="Boleto Bancário">
      <svg viewBox="0 0 32 20" className="h-5">
        {[1, 3, 4, 7, 9, 10, 13, 15, 18, 19, 22, 24, 27, 28, 30].map((x, i) => (
          <rect
            key={x}
            x={x}
            y="2"
            width={i % 3 === 0 ? 1.6 : 0.8}
            height="12"
            fill="#111"
          />
        ))}
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="700"
          fontSize="5"
          fill="#111"
        >
          BOLETO
        </text>
      </svg>
    </span>
  );
}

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

export default function TrustBadges() {
  return (
    <div className="border-t border-gray-300 mt-12 pt-8 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
      <div>
        <p className="mb-3 text-sm font-semibold text-gray-800">
          Formas de pagamento
        </p>
        <div className="flex flex-wrap gap-2">
          <Visa />
          <Mastercard />
          <Elo />
          <Amex />
          <Hipercard />
          <Diners />
          <Pix />
          <Boleto />
        </div>
      </div>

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
    </div>
  );
}
