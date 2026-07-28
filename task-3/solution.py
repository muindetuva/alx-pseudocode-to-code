import re
from collections import Counter


STOP_WORDS = {"the", "a", "an", "is", "in", "it", "and", "to", "of"}


def top_three_words(text):
    """Return the three most frequent non-stop words and their counts."""
    words = re.findall(r"[a-z0-9]+", text.lower())
    counts = Counter(word for word in words if word not in STOP_WORDS)
    return counts.most_common(3)
