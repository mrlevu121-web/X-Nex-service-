import type {
  CityConfig,
  PlatformSettings,
  ServiceCategoryConfig,
} from '../types';

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  subscriptionPriceInr: 1999,
  subscriptionDays: 30,
  upiId: '',
  upiQrUrl: '',
  payeeName: 'X NEX',
  aboutEn: 'X NEX connects customers with local skilled Karigars.',
  aboutHi: 'X NEX ग्राहकों को कुशल कारीगरों से जोड़ता है।',
  supportEmail: 'support@xnexservices.in',
  maintenanceMode: false,
  newProviderSignup: true,
  offerEnabled: false,
  offerText: '',
};

const categoryNames = [
  'Glass Railing',
  'Glass Fitting',
  'Aluminium Doors',
  'Aluminium Partitions',
  'Shower Partitions',
  'Modular Kitchen',
  'Pergola',
  'Skylight',
  'Plumbing',
  'Electrical Work',
  'Painting',
  'Carpentry',
  'Home Renovation',
  'Cleaning',
];

export const DEFAULT_CATEGORIES: ServiceCategoryConfig[] = categoryNames.map(
  (name, index) => ({
    id: String(index + 1),
    name,
    nameHi: name,
    icon: 'wrench',
    active: true,
  }),
);

export const DEFAULT_CITIES: CityConfig[] = [
  {
    id: 'delhi',
    name: 'Delhi',
    nameHi: 'दिल्ली',
    active: true,
    areas: ['Rohini', 'Dwarka'],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    nameHi: 'बेंगलुरु',
    active: true,
    areas: ['Whitefield', 'Marathahalli'],
  },
];
