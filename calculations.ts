import { Gender, PremiumResult, InsuranceSelection } from './types';
import { 
  getDecRate, 
  getXdeRate, 
  getFcaRate,
  U5_HS20_RATES,
  getC2Rate,
  N2_PLAN2_OCC1_PREMIUM,
  getFd6Rate,
  getXtcRate,
  getL6dRate
} from './data';

export const calculatePremiumForAge = (
  gender: Gender, 
  age: number, 
  selection: InsuranceSelection
): PremiumResult => {
  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';

  // Track Rate Names
  const rateNames = {
    life: '',
    medical: '',
    majorIllness: '',
    accident: '',
    ltc: '',
    cancer: ''
  };

  // Helper to get DCE rate for Longest Term (based on Age)
  const getDceLongestTermRate = (g: Gender, a: number) => {
    let decTermIndex = 0;
    if (a <= 40) { decTermIndex = 4; } // 30yr
    else if (a <= 45) { decTermIndex = 3; } // 25yr
    else if (a <= 50) { decTermIndex = 2; } // 20yr
    else if (a <= 55) { decTermIndex = 1; } // 15yr
    else { decTermIndex = 0; } // 10yr
    return getDecRate(g, a, decTermIndex);
  };

  // 1. Life Insurance (壽險)
  // Logic: Min 100k (10 Wan). Rate FD6.
  let lifePremium = 0;
  if (selection.life.enabled && selection.life.amount > 0) {
    const fd6Rate = getFd6Rate(gender, age);
    const units = selection.life.amount / 10;
    lifePremium = fd6Rate * units;
    rateNames.life = 'FD6';
  }

  // 2. Medical Reimbursement (醫療實支實付)
  // Logic: Min 5 Wan, Max 30 Wan, Step 5 Wan. Rate U5.
  let medicalPremium = 0;
  if (selection.medical.enabled && selection.medical.amount > 0) {
    let u5Band = '';
    if (age <= 19) u5Band = '0-19';
    else if (age >= 65) u5Band = '65-69';
    else {
        const lower = Math.floor(age / 5) * 5;
        u5Band = `${lower}-${lower+4}`;
    }
    const u5Key = `${genderPrefix}_${u5Band}`;
    const baseU5 = U5_HS20_RATES[u5Key] || 0;
    // Scale: Input / 20
    medicalPremium = (selection.medical.amount / 20) * baseU5;
    rateNames.medical = 'U5';
  }

  // 3. Major Illness (重大傷病)
  // Logic: Min 20 Wan. Step 10 Wan.
  // Rule: First 20 Wan uses DCE (DEC). Exceeding amount uses XDE.
  let majorIllnessPremium = 0;
  if (selection.majorIllness.enabled && selection.majorIllness.amount >= 20) {
    // Part 1: First 20 Wan (DCE/DEC)
    const decRate = getDceLongestTermRate(gender, age);
    const dceCost = decRate * 20; // 20 units of 10k

    // Part 2: Exceeding amount (XDE)
    let xdeCost = 0;
    if (selection.majorIllness.amount > 20) {
        const extraAmount = selection.majorIllness.amount - 20; // in Wan
        const xdeRate = getXdeRate(gender, age); 
        xdeCost = xdeRate * extraAmount;
        rateNames.majorIllness = 'DCE + XDE';
    } else {
        rateNames.majorIllness = 'DCE';
    }
    majorIllnessPremium = dceCost + xdeCost;
  }

  // 4. Accident (意外險)
  // Logic: Min 100 Wan. Rate N2.
  // NEW: Add Extra Fee L6D (5 Wan) if enabled.
  let accidentPremium = 0;
  if (selection.accident.enabled && selection.accident.amount > 0) {
      const baseAccident = (selection.accident.amount / 200) * N2_PLAN2_OCC1_PREMIUM;
      const l6dCost = getL6dRate(age); // Fixed 5 Wan fee
      accidentPremium = baseAccident + l6dCost;
      rateNames.accident = 'N2 + L6D';
  }

  // 5. LTC (長期照顧)
  // Logic: 1~5 Wan/Month.
  // New Rule: Always use DCE (Main 20W Longest Term) + XTC.
  // If Major Illness is NOT enabled, we must add the DCE cost here.
  // If Major Illness IS enabled, the DCE cost is covered there.
  let ltcPremium = 0;
  const isMajorIllnessSelected = selection.majorIllness.enabled;
  
  if (selection.ltc.enabled && selection.ltc.amount > 0) {
      const monthlyWan = selection.ltc.amount;
      const xtcRate = getXtcRate(gender, age);
      const xtcCost = xtcRate * (monthlyWan * 10);
      
      if (isMajorIllnessSelected) {
          // Main contract (DCE 20W) is paid in Major Illness section
          ltcPremium = xtcCost;
          rateNames.ltc = 'XTC';
      } else {
          // Must pay for Main contract (DCE 20W) here
          const decRate = getDceLongestTermRate(gender, age);
          const dceCost = decRate * 20; // 20 units of 10k
          
          ltcPremium = dceCost + xtcCost;
          rateNames.ltc = 'DCE(20萬) + XTC';
      }
  }

  // 6. Cancer (癌症)
  // Logic: Min 10 Wan.
  // Rule: First 10 Wan uses FCA. Excess uses C2.
  // Previous N3A Logic removed. Now standard logic applies.
  let cancerPremium = 0;
  let cancerDetail = { fcaPremium: 0, c2Premium: 0 };
  
  if (selection.cancer.enabled && selection.cancer.amount > 0) {
      // First 10 Wan -> FCA
      let fcaCost = 0;
      let c2Cost = 0;

      // FCA Term Index Logic: Use Longest Term Available
      // Age 0-50: Index 2 (20yr)
      // Age 51-55: Index 1 (15yr)
      // Age 56+: Index 0 (10yr)
      let fcaTermIndex = 0;
      if (age <= 50) { fcaTermIndex = 2; }
      else if (age <= 55) { fcaTermIndex = 1; }
      else { fcaTermIndex = 0; }

      const fcaRate = getFcaRate(gender, age, fcaTermIndex);
      fcaCost = fcaRate * 10; // 10 units of 10k

      if (selection.cancer.amount > 10) {
          const extra = selection.cancer.amount - 10;
          const c2Rate = getC2Rate(gender, age);
          c2Cost = c2Rate * extra; // C2 rate is per 10 Wan?
          // Wait, C2 rate table is "per 10 Wan SA" (保險金額：十萬元)
          // extra is in Wan. e.g., 90 Wan -> 9 units.
          // c2Rate (from table) is per 10 Wan.
          // Calculation: rate * (amount / 10).
          // However, existing C2 logic in previous step was `c2Rate * selection.cancer.amount`.
          // If amount is 100 Wan -> 10 units.
          // If rate is 132. Cost should be 1320.
          // `extra` is e.g. 90. 90/10 = 9.
          // So: c2Rate * (extra / 10).
          c2Cost = c2Rate * (extra / 10);
          rateNames.cancer = 'FCA + C2';
      } else {
          rateNames.cancer = 'FCA';
      }
      cancerDetail = { fcaPremium: fcaCost, c2Premium: c2Cost };
      cancerPremium = fcaCost + c2Cost;
  }

  return {
    totalPremium: lifePremium + medicalPremium + majorIllnessPremium + accidentPremium + ltcPremium + cancerPremium,
    selection,
    breakdown: {
        life: lifePremium,
        medical: medicalPremium,
        majorIllness: majorIllnessPremium,
        accident: accidentPremium,
        ltc: ltcPremium,
        cancer: cancerPremium
    },
    rateNames,
    cancerDetail
  };
};
