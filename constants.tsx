
import { UcPackage, PubgServer } from './types';

export const UC_PACKAGES: UcPackage[] = [
  { id: 'uc_30', ucAmount: 30, bonusAmount: 0, priceUzs: 5750, oldPriceUzs: 6300, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_60', ucAmount: 60, bonusAmount: 0, priceUzs: 11500, oldPriceUzs: 12600, isPopular: true, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_300', ucAmount: 300, bonusAmount: 25, priceUzs: 57500, oldPriceUzs: 63000, isPopular: true, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_600', ucAmount: 600, bonusAmount: 60, priceUzs: 115000, oldPriceUzs: 126000, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_1500', ucAmount: 1500, bonusAmount: 300, priceUzs: 287500, oldPriceUzs: 315000, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_3000', ucAmount: 3000, bonusAmount: 850, priceUzs: 575000, oldPriceUzs: 630000, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_6000', ucAmount: 6000, bonusAmount: 2100, priceUzs: 1150000, oldPriceUzs: 1260000, image: 'https://i.imgur.com/k6uY9kQ.png' },
  { id: 'uc_12000', ucAmount: 12000, bonusAmount: 4200, priceUzs: 2300000, oldPriceUzs: 2520000, image: 'https://i.imgur.com/k6uY9kQ.png' },
];

export const SERVERS = [
  PubgServer.GLOBAL,
  PubgServer.KR_JP,
  PubgServer.VN,
  PubgServer.TW,
];
