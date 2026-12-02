/**
 * Mengubah angka menjadi kata-kata (Terbilang Bahasa Indonesia)
 * Mendukung bilangan cacah 0 hingga 100.000
 */
export function numberToIndonesianWords(n: number): string {
  if (n === 0) return 'nol';
  if (n < 0) return 'minus ' + numberToIndonesianWords(Math.abs(n));

  const satuan = [
    '',
    'satu',
    'dua',
    'tiga',
    'empat',
    'lima',
    'enam',
    'tujuh',
    'delapan',
    'sembilan',
    'sepuluh',
    'sebelas',
  ];

  function convertLessThousand(num: number): string {
    if (num === 0) return '';
    if (num <= 11) return satuan[num];
    if (num < 20) return satuan[num - 10] + ' belas';
    if (num < 100) {
      const tens = Math.floor(num / 10);
      const rem = num % 10;
      return satuan[tens] + ' puluh' + (rem > 0 ? ' ' + satuan[rem] : '');
    }
    if (num < 200) {
      const rem = num % 100;
      return 'seratus' + (rem > 0 ? ' ' + convertLessThousand(rem) : '');
    }
    if (num < 1000) {
      const hundreds = Math.floor(num / 100);
      const rem = num % 100;
      return satuan[hundreds] + ' ratus' + (rem > 0 ? ' ' + convertLessThousand(rem) : '');
    }
    return '';
  }

  if (n === 100000) {
    return 'seratus ribu';
  }

  if (n < 1000) {
    return convertLessThousand(n);
  }

  const thousands = Math.floor(n / 1000);
  const remainder = n % 1000;

  let thousandText = '';
  if (thousands === 1) {
    thousandText = 'seribu';
  } else {
    thousandText = convertLessThousand(thousands) + ' ribu';
  }

  const remainderText = convertLessThousand(remainder);
  return (thousandText + (remainderText ? ' ' + remainderText : '')).trim();
}

/**
 * Format angka dengan tanda titik pemisah ribuan standar Indonesia (contoh: 75.420)
 */
export function formatIndonesianNumber(n: number): string {
  return n.toLocaleString('id-ID');
}
