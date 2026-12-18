export function defangIOC(value) {
  if (!value) return '';
  return value
    .replace(/^https?:\/\//i, (match) => match.replace('http', 'hxxp'))
    .replace(/\./g, '[.]');
}