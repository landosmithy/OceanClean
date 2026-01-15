
export interface DonationTier {
  id: string;
  amount: number;
  label: string;
  impact: string;
  icon: string;
}

export interface ImpactStory {
  title: string;
  content: string;
  seaCreature: string;
}

export enum DonationStatus {
  IDLE = 'IDLE',
  CHECKOUT = 'CHECKOUT',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
