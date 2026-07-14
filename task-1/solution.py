def summarize_student(name, scores):
    if len(scores) == 0:
        return f"{name} — No scores available"

    total = 0

    for score in scores:
        total += score

    average = total / len(scores)

    if average >= 90:
        grade = "A"
    elif average >= 80:
        grade = "B"
    elif average >= 70:
        grade = "C"
    elif average >= 60:
        grade = "D"
    else:
        grade = "F"

    return f"{name} — Average: {average:.1f} — Grade: {grade}"


print(summarize_student("Alice", [88, 92, 79, 95, 85]))
print(summarize_student("Bob", [45, 52, 60, 38]))
print(summarize_student("Charlie", []))
