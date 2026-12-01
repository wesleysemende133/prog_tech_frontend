import axios from 'axios';

export const formatDate = (isoString: string): string => {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('pt-MZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoString;
  }
};

export const getApiErrorMessage = (error: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (typeof data === 'string') return data;
    if (data && typeof data === 'object' && 'message' in data) {
      return String((data as { message: unknown }).message);
    }
    return error.message || defaultMessage;
  }
  if (error instanceof Error) return error.message;
  return defaultMessage;
};

export const getDeliveryStatusLabel = (status: string): { label: string; badgeClass: string } => {
  switch (status.toUpperCase()) {
    case 'PREPARING':
      return { label: 'A Preparar', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200' };
    case 'IN_TRANSIT':
      return { label: 'Em Trânsito', badgeClass: 'bg-blue-100 text-blue-800 border-blue-200' };
    case 'DELIVERED':
      return { label: 'Entregue', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    default:
      return { label: status, badgeClass: 'bg-slate-100 text-slate-800 border-slate-200' };
  }
};