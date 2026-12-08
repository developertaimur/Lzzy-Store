/** Pakistani mobile: 03XXXXXXXXX or +923XXXXXXXXX (spaces and dashes ignored). */
export const PK_MOBILE = /^(?:\+92|0)3\d{9}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalisePhone = (value: string) => value.replace(/[\s-]/g, "");

export function isPkMobile(value: string): boolean {
  return PK_MOBILE.test(normalisePhone(value));
}

export function isEmail(value: string): boolean {
  return EMAIL.test(value.trim());
}
