# Password Strength Checker Pseudocode

```text
FUNCTION check_password_strength(password)
    SET has_uppercase TO false
    SET has_lowercase TO false
    SET has_digit TO false
    SET has_special TO false

    FOR each character IN password
        IF character is an uppercase letter THEN
            SET has_uppercase TO true
        ELSE IF character is a lowercase letter THEN
            SET has_lowercase TO true
        ELSE IF character is a digit THEN
            SET has_digit TO true
        ELSE IF character is one of ! @ # ＃ $ % ^ & * THEN
            SET has_special TO true
        END IF
    END FOR

    SET requirements_met TO the number of true character-type flags

    IF password length is at least 12 AND requirements_met equals 4 THEN
        RETURN "Strong"
    END IF

    IF password length is at least 8 AND requirements_met is at least 2 THEN
        RETURN "Moderate"
    END IF

    RETURN "Weak"
END FUNCTION
```

An empty password contains no character types and has a length below eight, so it is rated `Weak`.
