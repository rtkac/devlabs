/**
 * Single source of truth for company details.
 * TODO: IČO, DIČ, the registry insert number and the phone are PLACEHOLDERS, replace them before launch.
 */
export const company = {
  name: 'DevLabs s.r.o.',
  brand: 'DevLabs',
  founded: 2024,
  ico: '12 345 678', // TODO: real IČO
  dic: '1234567890', // TODO: real DIČ
  street: 'Iľjušinova 12',
  zip: '851 01',
  city: 'Bratislava',
  country: 'Slovakia',
  registry: {
    court: 'Bratislava I',
    section: 'Sro',
    insert: '00000/B', // TODO: real insert number
  },
  email: 'info@devlabs.sk',
  phone: '+421 900 000 000', // TODO: real phone
  phoneHref: '+421900000000', // TODO: real phone
} as const

export const address = `${company.street}, ${company.zip} ${company.city}, ${company.country}`
