/**
 * Single source of truth for company details.
 */
export const company = {
  name: 'DevLabs s.r.o.',
  brand: 'DevLabs',
  founded: 2024,
  ico: '55 995 560',
  dic: '2122209628',
  street: 'Iľjušinova 1042/12',
  zip: '851 01',
  city: 'Bratislava - mestská časť Petržalka',
  country: 'Slovakia',
  registry: {
    court: 'Bratislava III',
    section: 'Sro',
    insert: '175466/B',
  },
  email: 'info@devlabs.sk',
  phone: '+421 908 393 290',
  phoneHref: '+421908393290',
} as const

export const address = `${company.street}, ${company.zip} ${company.city}, ${company.country}`
