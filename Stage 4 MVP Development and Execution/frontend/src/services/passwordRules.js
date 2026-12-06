// The password rules of sign up and forgot password: one place, so both pages ask for the same.
export const PASSWORD_MESSAGE =
  "Password must contain at least 8 characters, including an uppercase letter, a lowercase letter, a number, and a special character.";

export function isStrongPassword(value) {
  return (
    value.length >= 8 &&
    /[A-Z]/.test(value) &&
    /[a-z]/.test(value) &&
    /[0-9]/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  );
}
