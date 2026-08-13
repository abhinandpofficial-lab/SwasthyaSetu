/**
 * Indian Rupees Formatter
 * Formats numbers into Indian numbering style (e.g., ₹1,500, ₹10,000)
 */
export const formatRupee = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatIndianNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

export const maskGovtId = (idString?: string): string => {
  if (!idString) return 'XXXX XXXX 4521';
  return idString;
};
