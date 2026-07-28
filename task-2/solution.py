SPECIAL_CHARACTERS = "!@#＃$%^&*"


def check_password_strength(password):
    """Return Weak, Moderate, or Strong for the supplied password."""
    has_uppercase = any(character.isupper() for character in password)
    has_lowercase = any(character.islower() for character in password)
    has_digit = any(character.isdigit() for character in password)
    has_special = any(
        character in SPECIAL_CHARACTERS for character in password
    )

    requirements_met = sum(
        (has_uppercase, has_lowercase, has_digit, has_special)
    )

    if len(password) >= 12 and requirements_met == 4:
        return "Strong"

    if len(password) >= 8 and requirements_met >= 2:
        return "Moderate"

    return "Weak"
