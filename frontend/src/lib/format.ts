export function formatNPR(amount: number) {
  return `Rs. ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatKg(kg: number) {
  return kg < 1 ? `${kg * 1000} g` : `${kg} kg`;
}
