export const formatPercent = (value?: number | null) =>
  `${Math.round((value ?? 0) * 100)}%`;

export const formatNumber = (value?: number | null) =>
  new Intl.NumberFormat("fr-FR").format(value ?? 0);

export const formatCurrency = (value?: number | null) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XOF",
    maximumFractionDigits: 0,
  }).format(value ?? 0);

export const formatDate = (value?: string | null) =>
  value
    ? new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(value))
    : "Non disponible";
