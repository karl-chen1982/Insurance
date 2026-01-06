export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female'
}

export interface InsuranceSelection {
  // 1. Life (壽險) - FD6
  life: {
    enabled: boolean;
    amount: number; // Unit: Wan (10萬)
  };
  // 2. Medical (醫療實支實付) - U5
  medical: {
    enabled: boolean;
    amount: number; // Unit: Wan (5~30)
  };
  // 3. Major Illness (重大傷病) - DCE/XDE
  majorIllness: {
    enabled: boolean;
    amount: number; // Unit: Wan (Min 20)
  };
  // 4. Accident (意外險) - N2
  accident: {
    enabled: boolean;
    amount: number; // Unit: Wan (100, 200... 500)
  };
  // 5. LTC (長期照顧) - XTC / N3A
  ltc: {
    enabled: boolean;
    amount: number; // Unit: Wan/Month (1~5)
  };
  // 6. Cancer (癌症) - FCA / C2
  cancer: {
    enabled: boolean;
    amount: number; // Unit: Wan (Min 10)
  };
}

export interface PremiumResult {
  totalPremium: number;
  selection: InsuranceSelection;
  breakdown: {
    life: number;
    medical: number;
    majorIllness: number;
    accident: number;
    ltc: number;
    cancer: number;
  };
  rateNames: {
    life: string;
    medical: string;
    majorIllness: string;
    accident: string;
    ltc: string;
    cancer: string;
  };
  cancerDetail?: {
    fcaPremium: number;
    c2Premium: number;
  };
}