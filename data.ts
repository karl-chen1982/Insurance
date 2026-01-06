import { Gender } from './types';

// --- BUNDLE 1 DATA (Global Life) ---

export const DEC_RATES: Record<string, number[]> = {
  // Male
  'M_0': [403, 299, 237, 199, 175],
  'M_5': [422, 310, 252, 214, 187],
  'M_10': [444, 323, 266, 228, 199],
  'M_15': [474, 342, 286, 249, 220],
  'M_20': [506, 364, 306, 269, 240],
  'M_25': [539, 391, 327, 291, 260],
  'M_30': [573, 414, 350, 313, 279],
  'M_35': [612, 441, 378, 338, 306],
  'M_40': [651, 474, 404, 362, 335],
  'M_45': [693, 507, 443, 401, 375],
  'M_50': [735, 541, 472, 432, 0],
  'M_55': [766, 577, 506, 0, 0],
  'M_60': [796, 611, 0, 0, 0],
  
  // Female
  'F_0': [367, 264, 213, 178, 155],
  'F_5': [382, 276, 224, 188, 165],
  'F_10': [403, 291, 237, 202, 178],
  'F_15': [427, 311, 254, 221, 194],
  'F_20': [457, 333, 270, 239, 210],
  'F_25': [488, 357, 290, 256, 229],
  'F_30': [518, 380, 310, 271, 247],
  'F_35': [550, 405, 333, 292, 265],
  'F_40': [582, 428, 353, 310, 282],
  'F_45': [606, 445, 374, 334, 299],
  'F_50': [630, 461, 390, 344, 0],
  'F_55': [643, 479, 407, 0, 0],
  'F_60': [656, 497, 0, 0, 0],
};

// Map DCE request to DEC rates
export const DCE_RATES = DEC_RATES;

export const getDecRate = (gender: Gender, age: number, termIndex: number): number => {
  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';
  const lowerBlock = Math.floor(age / 5) * 5;
  const upperBlock = lowerBlock + 5;
  const keyLow = `${genderPrefix}_${lowerBlock}`;
  const keyHigh = `${genderPrefix}_${upperBlock}`;
  const ratesLow = DEC_RATES[keyLow] || DEC_RATES[`${genderPrefix}_60`];
  const ratesHigh = DEC_RATES[keyHigh] || DEC_RATES[`${genderPrefix}_60`];
  const valLow = ratesLow[termIndex];
  const valHigh = ratesHigh[termIndex];
  if (valLow === 0) return 0;
  if (age === lowerBlock) return valLow;
  const fraction = (age - lowerBlock) / 5;
  return Math.round(valLow + (valHigh - valLow) * fraction);
};

export const XDE_RATES: Record<string, number> = {
  'M_0': 33, 'M_5': 12, 'M_10': 8, 'M_15': 14, 'M_20': 22,
  'M_25': 26, 'M_30': 34, 'M_35': 51, 'M_40': 80, 'M_45': 115,
  'M_50': 170, 'M_55': 230, 'M_60': 320, 'M_65': 435, 
  'F_0': 29, 'F_5': 10, 'F_10': 8, 'F_15': 13, 'F_20': 20,
  'F_25': 26, 'F_30': 37, 'F_35': 56, 'F_40': 84, 'F_45': 115,
  'F_50': 155, 'F_55': 200, 'F_60': 255, 'F_65': 330
};

export const getXdeRate = (gender: Gender, age: number): number => {
  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';
  const lowerBlock = Math.floor(age / 5) * 5;
  const upperBlock = lowerBlock + 5;
  const keyLow = `${genderPrefix}_${lowerBlock}`;
  const keyHigh = `${genderPrefix}_${upperBlock}`;
  const valLow = XDE_RATES[keyLow];
  const valHigh = XDE_RATES[keyHigh];
  if (!valLow || !valHigh) return valLow || 0;
  if (age === lowerBlock) return valLow;
  const fraction = (age - lowerBlock) / 5;
  return Math.round(valLow + (valHigh - valLow) * fraction);
};

export const XHO_2B_RATES: Record<string, number> = {
  'M_0-4': 1716, 'M_5-9': 1012, 'M_10-14': 1162, 'M_15-19': 2102,
  'M_20-24': 2217, 'M_25-29': 3083, 'M_30-34': 3965, 'M_35-39': 4732,
  'M_40-44': 6591, 'M_45-49': 8492, 'M_50-54': 9562, 'M_55-59': 12582,
  'M_60-64': 15285, 'M_65-69': 19286,
  'F_0-4': 1400, 'F_5-9': 718, 'F_10-14': 716, 'F_15-19': 1075,
  'F_20-24': 1564, 'F_25-29': 2593, 'F_30-34': 4373, 'F_35-39': 4461,
  'F_40-44': 4667, 'F_45-49': 5526, 'F_50-54': 6544, 'F_55-59': 7456,
  'F_60-64': 8527, 'F_65-69': 9738
};

export const NIR_HI10_RATES: Record<string, number> = {
  'M_0-19': 2861, 'M_20-24': 2665, 'M_25-29': 2853, 'M_30-34': 3171,
  'M_35-39': 3546, 'M_40-44': 3987, 'M_45-49': 4586, 'M_50-54': 5315,
  'M_55-59': 6500, 'M_60-64': 7936, 'M_65+': 7936, 
  'F_0-19': 2909, 'F_20-24': 3180, 'F_25-29': 4011, 'F_30-34': 4833,
  'F_35-39': 5382, 'F_40-44': 5782, 'F_45-49': 6032, 'F_50-54': 6177,
  'F_55-59': 6566, 'F_60-64': 7156, 'F_65+': 7156
};

// --- BUNDLE 2 DATA (Shin Kong) ---

export const FCA_RATES: Record<string, number[]> = {
  'M_0': [300, 215, 172], 'M_5': [331, 238, 191], 'M_10': [366, 263, 211],
  'M_15': [407, 292, 234], 'M_20': [453, 326, 261], 'M_25': [511, 368, 295],
  'M_30': [573, 412, 334], 'M_35': [642, 471, 386], 'M_40': [711, 535, 445],
  'M_45': [789, 593, 519], 'M_50': [879, 716, 706], 'M_55': [1049, 1071, 0],
  'M_60': [1814, 0, 0],
  'F_0': [297, 211, 170], 'F_5': [326, 232, 185], 'F_10': [358, 255, 205],
  'F_15': [396, 282, 226], 'F_20': [438, 312, 252], 'F_25': [491, 353, 286],
  'F_30': [543, 393, 322], 'F_35': [611, 449, 369], 'F_40': [685, 510, 425],
  'F_45': [731, 550, 465], 'F_50': [789, 601, 540], 'F_55': [879, 729, 0],
  'F_60': [1084, 0, 0]
};

export const getFcaRate = (gender: Gender, age: number, termIndex: number): number => {
  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';
  const lowerBlock = Math.floor(age / 5) * 5;
  const upperBlock = lowerBlock + 5;
  const keyLow = `${genderPrefix}_${lowerBlock}`;
  const keyHigh = `${genderPrefix}_${upperBlock}`;
  const ratesLow = FCA_RATES[keyLow] || FCA_RATES[`${genderPrefix}_60`];
  const ratesHigh = FCA_RATES[keyHigh] || FCA_RATES[`${genderPrefix}_60`];
  const valLow = ratesLow[termIndex];
  const valHigh = ratesHigh[termIndex];
  if (!valLow || valLow === 0) return 0;
  if (age === lowerBlock) return valLow;
  const fraction = (age - lowerBlock) / 5;
  return Math.round(valLow + (valHigh - valLow) * fraction);
};

export const U5_HS20_RATES: Record<string, number> = {
  'M_0-19': 3838, 'M_20-24': 3878, 'M_25-29': 3916, 'M_30-34': 4146,
  'M_35-39': 6275, 'M_40-44': 8710, 'M_45-49': 10569, 'M_50-54': 12597,
  'M_55-59': 14728, 'M_60-64': 18274, 'M_65-69': 23398,
  'F_0-19': 3768, 'F_20-24': 3853, 'F_25-29': 3980, 'F_30-34': 7612,
  'F_35-39': 7874, 'F_40-44': 8144, 'F_45-49': 8946, 'F_50-54': 10583,
  'F_55-59': 11546, 'F_60-64': 13766, 'F_65-69': 18726
};

// L6D Rates (Accident Medical)
// 0-15: 660, 16-50: 1500, 51-75: 2850
export const getL6dRate = (age: number): number => {
  if (age <= 15) return 660;
  if (age <= 50) return 1500;
  if (age <= 75) return 2850;
  return 0; // Over 75
};

// C2 Rates from OCR Data
// Unit: NTD per 10 Wan SA
export const C2_RATES: Record<string, number> = {
  // Male
  'M_0': 31, 'M_1': 27, 'M_2': 23, 'M_3': 20, 'M_4': 19, 'M_5': 16,
  'M_6': 21, 'M_7': 26, 'M_8': 27, 'M_9': 28, 'M_10': 28,
  'M_11': 29, 'M_12': 30, 'M_13': 32, 'M_14': 34, 'M_15': 36,
  'M_16': 38, 'M_17': 41, 'M_18': 44, 'M_19': 48, 'M_20': 49,
  'M_21': 54, 'M_22': 58, 'M_23': 62, 'M_24': 66, 'M_25': 71,
  'M_26': 76, 'M_27': 81, 'M_28': 94, 'M_29': 109, 'M_30': 132,
  'M_31': 153, 'M_32': 177, 'M_33': 204, 'M_34': 235, 'M_35': 272,
  'M_36': 313, 'M_37': 361, 'M_38': 402, 'M_39': 447, 'M_40': 498,
  'M_41': 554, 'M_42': 617, 'M_43': 669, 'M_44': 725, 'M_45': 786,
  'M_46': 852, 'M_47': 923, 'M_48': 998, 'M_49': 1086, 'M_50': 1174,
  'M_51': 1269, 'M_52': 1379, 'M_53': 1480, 'M_54': 1587, 'M_55': 1701,
  'M_56': 1828, 'M_57': 1960, 'M_58': 2097, 'M_59': 2243, 'M_60': 2399,
  'M_61': 2567, 'M_62': 2742, 'M_63': 2927, 'M_64': 3125, 'M_65': 3332,
  'M_66': 3558, 'M_67': 3793, 'M_68': 4055, 'M_69': 4339, 'M_70': 4648,
  'M_71': 4977, 'M_72': 5343, 'M_73': 5547, 'M_74': 5751, 'M_75': 5963,
  'M_76': 6183, 'M_77': 6410, 'M_78': 6529, 'M_79': 6649, 'M_80': 6772,

  // Female
  'F_0': 29, 'F_1': 25, 'F_2': 22, 'F_3': 19, 'F_4': 18, 'F_5': 15,
  'F_6': 20, 'F_7': 25, 'F_8': 26, 'F_9': 27, 'F_10': 28,
  'F_11': 29, 'F_12': 30, 'F_13': 32, 'F_14': 34, 'F_15': 37,
  'F_16': 39, 'F_17': 39, 'F_18': 44, 'F_19': 49, 'F_20': 51,
  'F_21': 53, 'F_22': 59, 'F_23': 68, 'F_24': 78, 'F_25': 89,
  'F_26': 102, 'F_27': 117, 'F_28': 132, 'F_29': 150, 'F_30': 170,
  'F_31': 192, 'F_32': 217, 'F_33': 242, 'F_34': 270, 'F_35': 300,
  'F_36': 352, 'F_37': 393, 'F_38': 438, 'F_39': 488, 'F_40': 544,
  'F_41': 606, 'F_42': 642, 'F_43': 725, 'F_44': 778, 'F_45': 834,
  'F_46': 895, 'F_47': 959, 'F_48': 1004, 'F_49': 1050, 'F_50': 1099,
  'F_51': 1150, 'F_52': 1203, 'F_53': 1256, 'F_54': 1312, 'F_55': 1370,
  'F_56': 1430, 'F_57': 1493, 'F_58': 1551, 'F_59': 1612, 'F_60': 1675,
  'F_61': 1741, 'F_62': 1809, 'F_63': 1895, 'F_64': 1983, 'F_65': 2078,
  'F_66': 2175, 'F_67': 2276, 'F_68': 2364, 'F_69': 2456, 'F_70': 2555,
  'F_71': 2656, 'F_72': 2761, 'F_73': 2849, 'F_74': 2940, 'F_75': 3035,
  'F_76': 3132, 'F_77': 3232, 'F_78': 3340, 'F_79': 3451, 'F_80': 3566,
};

export const getC2Rate = (gender: Gender, age: number): number => {
  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';
  const key = `${genderPrefix}_${age}`;
  return C2_RATES[key] || 0;
};

export const N2_PLAN2_OCC1_PREMIUM = 2080; // Estimated 200 Wan

// --- TERM LIFE OPTION DATA (FD6) ---
// Unit: NTD per 100,000 SA (10 萬)
// Using 20-Year Term for Ages 15-60
// Using 10-Year Term for Ages 61-65 (Fallback)

export const FD6_20YR_RATES: Record<string, number> = {
  'M_15': 79, 'M_20': 108, 'M_25': 158, 'M_30': 242, 'M_35': 362,
  'M_40': 534, 'M_45': 785, 'M_50': 1168, 'M_55': 1806, 'M_60': 2794,
  
  'F_15': 36, 'F_20': 50, 'F_25': 71, 'F_30': 104, 'F_35': 152,
  'F_40': 225, 'F_45': 342, 'F_50': 546, 'F_55': 919, 'F_60': 1556
};

// Fallback for > 60
export const FD6_10YR_RATES: Record<string, number> = {
  'M_60': 1708, 'M_65': 2751,
  'F_60': 833, 'F_65': 1464
};

export const getFd6Rate = (gender: Gender, age: number): number => {
  // If age < 15, FD6 doesn't have data, return 0 (or use age 15 proxy if needed, but strictly 15-65)
  if (age < 15) return 0; 
  if (age > 65) return 0;

  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';
  
  // Decide which table to use
  let rateTable = FD6_20YR_RATES;
  if (age > 60) {
    rateTable = FD6_10YR_RATES;
  }

  // Get lower/upper 5-year blocks
  const lowerBlock = Math.floor(age / 5) * 5;
  const upperBlock = lowerBlock + 5;

  const keyLow = `${genderPrefix}_${lowerBlock}`;
  const keyHigh = `${genderPrefix}_${upperBlock}`;

  const valLow = rateTable[keyLow];
  const valHigh = rateTable[keyHigh];

  if (!valLow) return 0; // Should not happen for 15-65
  if (!valHigh) return valLow; // End of table

  if (age === lowerBlock) return valLow;
  
  // Linear Interpolation
  const fraction = (age - lowerBlock) / 5;
  return Math.round(valLow + (valHigh - valLow) * fraction);
};

// --- LONG TERM CARE DATA (XTC) ---
// Unit: Yuan / Per 1,000 Sum Assured (Monthly Benefit)
// Using 20-Year Benefit Period Column
export const XTC_RATES_20YR: Record<string, number> = {
  'M_16': 72, 'M_17': 73, 'M_18': 77, 'M_19': 80, 'M_20': 84,
  'M_21': 87, 'M_22': 89, 'M_23': 91, 'M_24': 92, 'M_25': 92,
  'M_26': 93, 'M_27': 94, 'M_28': 95, 'M_29': 96, 'M_30': 98,
  'M_31': 99, 'M_32': 101, 'M_33': 103, 'M_34': 106, 'M_35': 109,
  'M_36': 111, 'M_37': 114, 'M_38': 116, 'M_39': 117, 'M_40': 120,
  'M_41': 124, 'M_42': 132, 'M_43': 144, 'M_44': 156, 'M_45': 170,
  'M_46': 186, 'M_47': 208, 'M_48': 233, 'M_49': 269, 'M_50': 313,
  'M_51': 367, 'M_52': 424, 'M_53': 483, 'M_54': 525, 'M_55': 558,
  'M_56': 581, 'M_57': 610, 'M_58': 644, 'M_59': 656, 'M_60': 685,
  'M_61': 734, 'M_62': 833, 'M_63': 943, 'M_64': 1059, 'M_65': 1188,
  'M_66': 1325, 'M_67': 1478, 'M_68': 1656, 'M_69': 1887, 'M_70': 2178,
  'M_71': 2527, 'M_72': 2917, 'M_73': 3332, 'M_74': 3707,

  'F_16': 55, 'F_17': 56, 'F_18': 59, 'F_19': 62, 'F_20': 65,
  'F_21': 68, 'F_22': 71, 'F_23': 75, 'F_24': 78, 'F_25': 81,
  'F_26': 85, 'F_27': 88, 'F_28': 92, 'F_29': 96, 'F_30': 100,
  'F_31': 105, 'F_32': 109, 'F_33': 113, 'F_34': 116, 'F_35': 120,
  'F_36': 124, 'F_37': 128, 'F_38': 133, 'F_39': 137, 'F_40': 143,
  'F_41': 150, 'F_42': 160, 'F_43': 173, 'F_44': 184, 'F_45': 196,
  'F_46': 206, 'F_47': 217, 'F_48': 230, 'F_49': 247, 'F_50': 271,
  'F_51': 306, 'F_52': 349, 'F_53': 399, 'F_54': 447, 'F_55': 491,
  'F_56': 529, 'F_57': 571, 'F_58': 628, 'F_59': 734, 'F_60': 872,
  'F_61': 1030, 'F_62': 1166, 'F_63': 1281, 'F_64': 1352, 'F_65': 1413,
  'F_66': 1479, 'F_67': 1602, 'F_68': 1798, 'F_69': 2075, 'F_70': 2407,
  'F_71': 2792, 'F_72': 3239, 'F_73': 3757, 'F_74': 4358,
}

export const getXtcRate = (gender: Gender, age: number): number => {
  if (age < 16) return 0;
  if (age > 74) return 0;
  
  const genderPrefix = gender === Gender.MALE ? 'M' : 'F';
  const key = `${genderPrefix}_${age}`;
  
  return XTC_RATES_20YR[key] || 0;
};
