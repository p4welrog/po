LESSONS.push({
    id: "data-classes",
    track: "oop",
    title: "Data classes",
    lecture: "IIIb",
    labs: "lab 6",
    atom: ["Data Classes", "Destructuring Declarations"],
    intro: "Many classes only hold data: a student, a point, a book. For such classes, comparing, printing and copying should work “by value”. The word `data` before `class` tells the compiler to generate all of this. Java needs several dozen lines for it, or a `record`.",
    java: `import java.util.HashSet;
import java.util.List;
import java.util.Objects;

// what Kotlin generates for the single line "data class Student(...)"
final class Student {
    private final String name;
    private final int id;
    private final int year;

    public Student(String name, int id, int year) {
        this.name = name;
        this.id = id;
        this.year = year;
    }

    public Student(String name, int id) { this(name, id, 1); }

    public String getName() { return name; }
    public int getId() { return id; }
    public int getYear() { return year; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Student)) return false;
        Student s = (Student) o;
        return id == s.id && year == s.year && name.equals(s.name);
    }

    @Override
    public int hashCode() { return Objects.hash(name, id, year); }

    @Override
    public String toString() {
        return "Student(name=" + name + ", id=" + id + ", year=" + year + ")";
    }

    public Student withYear(int year) {       // instead of copy(year = ...)
        return new Student(name, id, year);
    }
}

class PlainStudent {
    private final String name;
    private final int id;
    public PlainStudent(String name, int id) { this.name = name; this.id = id; }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Ala", 1001);
        Student b = new Student("Ala", 1001);
        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a == b);
        Student c = a.withYear(2);
        System.out.println(c);
        String name = c.getName();
        int id = c.getId();
        System.out.println(name + " " + id);
        System.out.println(new HashSet<>(List.of(a, b, c)).size());
        System.out.println(new PlainStudent("Ala", 1001).equals(new PlainStudent("Ala", 1001)));
    }
}`,
    kt: `// DataClasses/Student.kt

data class Student(val name: String, val id: Int, val year: Int = 1)

class PlainStudent(val name: String, val id: Int)      // an ordinary class

fun main() {
    val a = Student("Ala", 1001)
    val b = Student("Ala", 1001)
    println(a)                         // toString with the properties
    println(a == b)                    // equals compares the properties
    println(a === b)                   // but these are still two objects
    val c = a.copy(year = 2)           // a copy with one property changed
    println(c)
    val (name, id) = c                 // destructuring
    println("$name $id")
    println(setOf(a, b, c).size)       // in the set, a and b are one element

    val p = PlainStudent("Ala", 1001)
    val q = PlainStudent("Ala", 1001)
    println(p == q)                    // ordinary class: reference comparison
}
/* Output:
Student(name=Ala, id=1001, year=1)
true
false
Student(name=Ala, id=1001, year=2)
Ala 1001
2
false
*/`,
    changes: [
        "`data class` generates `equals`, `hashCode`, `toString`, `copy` and the functions for destructuring, based on the properties from the primary constructor.",
        "`==` in Kotlin calls `equals`. In an ordinary class `equals` comes from `Any` and compares references, so two objects with the same data are different.",
        "`copy(year = 2)` creates a new object, changing only the properties you name. Together with `val` this lets you write immutable classes.",
        "Thanks to `hashCode`, data classes work by value in sets and as map keys.",
        "Java 16+ has `record Student(String name, int id)`: a similar shorthand, but without `copy` and default values, and its accessors are called `name()`, not `getName()`."
    ],
    traps: [
        { text: "Only properties from the primary constructor go into `equals`, `hashCode` and `toString`. A property declared in the class body is left out." },
        { text: "An object with a `var`, put into a `HashSet` or used as a `HashMap` key, “gets lost” after the property changes, because its `hashCode` changes. Prefer `val` and `copy`." },
        { text: "`copy` makes a shallow copy: a list inside is shared by the original and the copy." }
    ],
    extras: [
        {
            lang: "py",
            title: "@dataclass",
            text: "`@dataclass` is an almost exact equivalent: it generates `__init__`, `__eq__` and `__repr__`. `frozen=True` corresponds to `val` and is needed for the object to go into a set. `dataclasses.replace` makes a copy with a change.",
            code: `from dataclasses import dataclass, replace

@dataclass(frozen=True)        # frozen: read-only fields, like val
class Student:
    name: str
    id: int
    year: int = 1

a = Student("Ala", 1001)
b = Student("Ala", 1001)
print(a)                       # Student(name='Ala', id=1001, year=1)
print(a == b, a is b)          # True False
c = replace(a, year=2)         # the equivalent of copy(year = 2)
print(c.year)                  # 2
print(len({a, b, c}))          # 2`
        }
    ],
    exercise: {
        task: "Turn `Book` into a data class with the properties `title`, `author` and `year`. Check that two books with the same data are equal, and make a copy with a different year of publication.",
        expected: "true\nBook(title=Solaris, author=Stanisław Lem, year=2021)",
        starter: `// turn this into a data class with the properties title, author, year
class Book

fun main() {
    val b1 = Book("Solaris", "Stanisław Lem", 1961)
    val b2 = Book("Solaris", "Stanisław Lem", 1961)
    println(b1 == b2)
    val b3 = b1.copy(year = 2021)
    println(b3)
}`,
        solution: `data class Book(val title: String, val author: String, val year: Int)

fun main() {
    val b1 = Book("Solaris", "Stanisław Lem", 1961)
    val b2 = Book("Solaris", "Stanisław Lem", 1961)
    println(b1 == b2)
    val b3 = b1.copy(year = 2021)
    println(b3)
}`
    },
    cheats: [
        { from: "java", src: "equals() + hashCode() + toString()", kt: "data class", note: "" },
        { from: "java", src: "record Point(int x, int y)", kt: "data class Point(val x: Int, val y: Int)", note: "" },
        { from: "java", src: "a.equals(b)", kt: "a == b", note: "" },
        { from: "java", src: "new Student(s.getName(), s.getId(), 2)", kt: "s.copy(year = 2)", note: "" },
        { from: "py", src: "@dataclass(frozen=True)", kt: "data class", note: "" },
        { from: "py", src: "dataclasses.replace(s, year=2)", kt: "s.copy(year = 2)", note: "" }
    ],
    keywords: "data class record dataclass equals hashCode toString copy destructuring comparison value"
});
