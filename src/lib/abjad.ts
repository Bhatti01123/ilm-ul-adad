export const abjadMap: Record<string, number> = {
  'ا': 1, 'آ': 1, 'أ': 1, 'إ': 1,
  'ب': 2,
  'ج': 3,
  'د': 4,
  'ه': 5, 'ہ': 5, 'ة': 5,
  'و': 6,
  'ز': 7,
  'ح': 8,
  'ط': 9,
  'ی': 10, 'ي': 10, 'ئ': 10, 'ى': 10,
  'ک': 20, 'ك': 20,
  'ل': 30,
  'م': 40,
  'ن': 50,
  'س': 60,
  'ع': 70,
  'ف': 80,
  'ص': 90,
  'ق': 100,
  'ر': 200,
  'ش': 300,
  'ت': 400,
  'ث': 500,
  'خ': 600,
  'ذ': 700,
  'ض': 800,
  'ظ': 900,
  'غ': 1000,
  'پ': 2, // Treated as 'ب' in some systems, or 2
  'چ': 3, // Treated as 'ج'
  'ژ': 7, // Treated as 'ز'
  'گ': 20, // Treated as 'ک'
  'ٹ': 400, // Treated as 'ت'
  'ڈ': 4, // Treated as 'د'
  'ڑ': 200, // Treated as 'ر'
};

export function calculateAbjad(text: string): number {
  let total = 0;
  for (const char of text) {
    if (abjadMap[char]) {
      total += abjadMap[char];
    }
  }
  return total;
}

export function reduceToSingleDigit(num: number): number {
  if (num === 0) return 0;
  return ((num - 1) % 9) + 1;
}
