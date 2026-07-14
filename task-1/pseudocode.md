# Student Grade Summary

```text
FUNCTION summarize_student(name, scores)
    IF scores is empty THEN
        RETURN name + " — No scores available"
    END IF

    SET total TO 0

    FOR each score IN scores
        ADD score TO total
    END FOR

    SET average TO total / number of scores

    IF average is greater than or equal to 90 THEN
        SET grade TO "A"
    ELSE IF average is greater than or equal to 80 THEN
        SET grade TO "B"
    ELSE IF average is greater than or equal to 70 THEN
        SET grade TO "C"
    ELSE IF average is greater than or equal to 60 THEN
        SET grade TO "D"
    ELSE
        SET grade TO "F"
    END IF

    RETURN name + " — Average: " + average rounded to one decimal place + " — Grade: " + grade
END FUNCTION

PRINT summarize_student("Alice", [88, 92, 79, 95, 85])
PRINT summarize_student("Bob", [45, 52, 60, 38])
PRINT summarize_student("Charlie", [])
```

## Observations

- The empty score list needs to be checked before calculating the average, otherwise the program would divide by zero.
- Python uses `:.1f` and JavaScript uses `.toFixed(1)` to show the average rounded to one decimal place.
