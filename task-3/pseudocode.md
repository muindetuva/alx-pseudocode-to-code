# Word Frequency Counter Pseudocode

```text
FUNCTION top_three_words(text)
    SET stop_words TO {"the", "a", "an", "is", "in", "it", "and", "to", "of"}
    CONVERT text TO lowercase
    SPLIT text INTO words while removing punctuation
    SET counts TO an empty map

    FOR each word IN words
        IF word is not empty AND word is not in stop_words THEN
            IF word exists in counts THEN
                INCREASE counts[word] BY 1
            ELSE
                SET counts[word] TO 1
            END IF
        END IF
    END FOR

    CONVERT counts TO word-and-count pairs
    SORT pairs BY count from highest to lowest
    RETURN the first 3 pairs
END FUNCTION
```

## Test cases

```text
INPUT: "The cat sat on the mat. The cat is a very happy cat."
OUTPUT: [("cat", 3), ("sat", 1), ("on", 1)]

INPUT: "Code, code, and more code! Tests make code reliable; tests matter."
OUTPUT: [("code", 4), ("tests", 2), ("more", 1)]
```

Words tied at the same frequency may appear in a different order.
