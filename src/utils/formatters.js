export function formatCurrency(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return 'Rs. 0';
  return `Rs. ${Number(amount).toLocaleString('en-LK')}`;
}

export function formatRateLabel(rateType) {
  switch (rateType) {
    case 'hour':
      return '/ hour';
    case 'week':
      return '/ week';
    case 'month':
      return '/ month';
    case 'day':
    default:
      return '/ day';
  }
}

export function buildWhatsAppLink(phone, itemTitle) {
  const cleanPhone = String(phone || '').replace(/\D/g, '');
  const formattedPhone = cleanPhone.startsWith('0')
    ? `94${cleanPhone.slice(1)}`
    : cleanPhone.startsWith('94')
    ? cleanPhone
    : `94${cleanPhone}`;

  const message = encodeURIComponent(
    `Hi! I saw your listing "${itemTitle}" on RentAll.lk. Is it available for rent?`
  );
  return `https://wa.me/${formattedPhone}?text=${message}`;
}