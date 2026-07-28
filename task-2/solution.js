const SPECIAL_CHARACTERS = '!@#＃$%^&*';

function checkPasswordStrength (password) {
  const characters = [...password];
  const hasUppercase = characters.some(character => /[A-Z]/.test(character));
  const hasLowercase = characters.some(character => /[a-z]/.test(character));
  const hasDigit = characters.some(character => /[0-9]/.test(character));
  const hasSpecial = characters.some(character => SPECIAL_CHARACTERS.includes(character));

  const requirementsMet = [
    hasUppercase,
    hasLowercase,
    hasDigit,
    hasSpecial
  ].filter(Boolean).length;

  if (password.length >= 12 && requirementsMet === 4) {
    return 'Strong';
  }

  if (password.length >= 8 && requirementsMet >= 2) {
    return 'Moderate';
  }

  return 'Weak';
}

module.exports = checkPasswordStrength;
