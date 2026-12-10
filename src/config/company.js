export const COMPANY = {
  name: 'CoolSaga',
  tagline: 'Cool Air. Clean Ducts. Total Peace of Mind.',
  positioning: 'Complete Air Conditioning, HVAC Solutions & Professional Duct Cleaning Services.',
  website: 'https://www.coolsaga.in',
  domain: 'coolsaga.in',
  email: 'coolsaga@zohomail.in',
  logo: '/assets/brand/coolsaga-logo.webp',
  phones: {
    primary: '+91 8604359887',
    primaryRaw: '+918604359887',
    secondary: '+91 8639123062',
    secondaryRaw: '+918639123062',
  },
  whatsapp: {
    number: '918604359887',
    defaultMessage: 'Hello CoolSaga, I would like to enquire about your HVAC and duct cleaning services.',
  },
  address: {
    line1: 'Shop 27 & 28, 1st Floor, Satyam Arcade Building,',
    line2: 'Rajkot Highway, Tal Sanand, Moraiya,',
    city: 'Ahmedabad',
    pincode: '382213',
    state: 'Gujarat',
    country: 'India',
    full: 'Shop 27 & 28, 1st Floor, Satyam Arcade Building, Rajkot Highway, Tal Sanand, Moraiya, Ahmedabad - 382213, Gujarat, India.',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Satyam+Arcade+Building+Rajkot+Highway+Moraiya+Sanand+Ahmedabad+382213+Gujarat+India',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Satyam%20Arcade%20Moraiya%20Sanand%20Ahmedabad%20382213%20Gujarat%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  serviceAreas: [
    'Ahmedabad',
    'Sanand',
    'Moraiya',
    'Changodar',
    'Gandhinagar',
    'Rajkot',
    'Vadodara',
    'Surat',
    'Gujarat',
  ],
};

export function buildWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || COMPANY.whatsapp.defaultMessage);
  return `https://wa.me/${COMPANY.whatsapp.number}?text=${text}`;
}
