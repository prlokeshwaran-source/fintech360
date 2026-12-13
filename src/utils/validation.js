export const isValidEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '');
export const isPositiveAmount = value => Number.isFinite(Number(value)) && Number(value) > 0;
export const isAcceptedKycFile = file => Boolean(file && ['image/jpeg', 'image/png'].includes(file.type) && file.size <= 5 * 1024 * 1024);

