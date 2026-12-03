export function formatPrice(value: number): string {
  return `${value.toLocaleString('vi-VN')} đ`
}

export function shortPrice(value: number): string {
  return value >= 1e9
    ? `${(value / 1e9).toLocaleString('vi-VN', {
        maximumFractionDigits: 2
      })} tỷ đ`
    : `${(value / 1e6).toLocaleString('vi-VN', {
        maximumFractionDigits: 1
      })} triệu đ`
}