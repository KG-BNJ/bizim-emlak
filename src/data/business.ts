export const business = {
  name: 'Bizim Emlak',
  fullName: 'Gelibolu Bizim Emlak',
  tagline: 'Gelibolu’da güvenilir gayrimenkul danışmanlığı',
  description:
    'Çanakkale’nin Gelibolu ilçesinde satılık ve kiralık daire, arsa ve iş yeri portföyüyle yanınızdayız. Yerel bilgi, şeffaf süreç, doğru eşleşme.',
  phone: '0532 176 48 17',
  phoneHref: 'tel:+905321764817',
  email: 'info@gelibolubizimemlak.com',
  address: 'Camiikebir Mah. Zübeyde Hanım Cad. No: 2, Gelibolu / Çanakkale',
  hours: 'Pazartesi – Cumartesi · 09:00 – 19:00',
  sahibindenUrl: 'https://gelibolubizimemlak.sahibinden.com/',
  whatsapp: 'https://wa.me/905321764817',
} as const

export type ListingType = 'satilik' | 'kiralik'
export type PropertyKind = 'daire' | 'arsa' | 'isyeri' | 'villa'

export type Listing = {
  id: string
  title: string
  type: ListingType
  kind: PropertyKind
  neighborhood: string
  price: string
  area: string
  rooms?: string
  image: string
  featured?: boolean
}

export const listings: Listing[] = [
  {
    id: '1',
    title: 'Merkezi konumda ferah 3+1 daire',
    type: 'satilik',
    kind: 'daire',
    neighborhood: 'Gazi Süleyman Paşa',
    price: '3.450.000 ₺',
    area: '125 m²',
    rooms: '3+1',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: '2',
    title: 'Denize yakın bahçeli müstakil ev',
    type: 'satilik',
    kind: 'villa',
    neighborhood: 'Hamzakoy',
    price: '6.900.000 ₺',
    area: '180 m²',
    rooms: '4+1',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: '3',
    title: 'Yatırımlık imarlı arsa',
    type: 'satilik',
    kind: 'arsa',
    neighborhood: 'Alaeddin',
    price: '2.150.000 ₺',
    area: '450 m²',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4',
    title: 'Cadde üzeri kiralık dükkan',
    type: 'kiralik',
    kind: 'isyeri',
    neighborhood: 'Camiikebir',
    price: '28.000 ₺ / ay',
    area: '65 m²',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '5',
    title: 'Yeni binada aydınlık 2+1',
    type: 'kiralik',
    kind: 'daire',
    neighborhood: 'Yazıcızade',
    price: '18.500 ₺ / ay',
    area: '95 m²',
    rooms: '2+1',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '6',
    title: 'Boğaz manzarasına yakın arsa',
    type: 'satilik',
    kind: 'arsa',
    neighborhood: 'Evreşe',
    price: '1.875.000 ₺',
    area: '620 m²',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
  },
]

export const services = [
  {
    title: 'Satılık gayrimenkul',
    text: 'Daire, villa, arsa ve iş yeri satışında yerel piyasa bilgisiyle doğru fiyatlandırma.',
  },
  {
    title: 'Kiralama',
    text: 'Kiracı ve mülk sahibi için hızlı, güvenli ve şeffaf kiralama süreçleri.',
  },
  {
    title: 'Yatırım danışmanlığı',
    text: 'Gelibolu ve çevresinde uzun vadeli değer üreten fırsatları birlikte değerlendiririz.',
  },
] as const

export const kindLabel: Record<PropertyKind, string> = {
  daire: 'Daire',
  arsa: 'Arsa',
  isyeri: 'İş yeri',
  villa: 'Villa',
}

export const typeLabel: Record<ListingType, string> = {
  satilik: 'Satılık',
  kiralik: 'Kiralık',
}
