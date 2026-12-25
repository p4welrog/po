LESSONS.push({
    id: "constructors",
    track: "oop",
    title: "Properties and constructors",
    lecture: "IIa",
    labs: "lab 1, lab 2, lab 4",
    atom: ["Properties", "Constructors"],
    intro: "A constructor prepares a new object for use. In Kotlin a primary constructor in the class header is usually enough: parameters with `val` or `var` become properties straight away. Java needs fields, a constructor and getters for this.",
    java: `import java.util.ArrayList;
import java.util.List;

class Point {
    private final int x;              // val → final, getter only
    private int y;                    // var → getter and setter
    private final String label;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
        System.out.println("Creating point (" + x + ", " + y + ")");
        this.label = "(" + x + ", " + y + ")";
    }

    public int getX() { return x; }
    public int getY() { return y; }
    public void setY(int y) { this.y = y; }
    public String getLabel() { return label; }
}

class Student {
    private final String name;
    private final int year;
    private final List<Integer> grades = new ArrayList<>();

    public Student(String name, int year) {
        this.name = name;
        this.year = year;
    }

    public Student(String name) {     // instead of a default value:
        this(name, 1);                // a second constructor
    }

    public String getName() { return name; }
    public int getYear() { return year; }
    public List<Integer> getGrades() { return grades; }
}

public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 4);
        System.out.println(p.getX());
        p.setY(10);
        System.out.println(p.getX() + " " + p.getY() + " " + p.getLabel());

        Student s1 = new Student("Ala");
        Student s2 = new Student("Jan", 2);
        s1.getGrades().add(5);
        System.out.println(s1.getName() + " " + s1.getYear() + " " + s1.getGrades());
        System.out.println(s2.getName() + " " + s2.getYear() + " " + s2.getGrades());
    }
}`,
    kt: `// Constructors/Point.kt

class Point(val x: Int, var y: Int) {     // primary constructor
    init {                                 // runs when the object is created
        println("Creating point ($x, $y)")
    }

    val label = "($x, $y)"                 // computed once, on creation
}

class Student(val name: String, val year: Int = 1) {
    val grades = mutableListOf<Int>()
}

fun main() {
    val p = Point(3, 4)
    println(p.x)
    p.y = 10                // var: can be changed
    // p.x = 5              // compilation error: x is a val
    println("\${p.x} \${p.y} \${p.label}")

    val s1 = Student("Ala")
    val s2 = Student("Jan", year = 2)
    s1.grades += 5
    println("\${s1.name} \${s1.year} \${s1.grades}")
    println("\${s2.name} \${s2.year} \${s2.grades}")
}
/* Output:
Creating point (3, 4)
3
3 10 (3, 4)
Ala 1 [5]
Jan 2 []
*/`,
    changes: [
        "`class Point(val x: Int, var y: Int)` is a class, a primary constructor and two properties in one line.",
        "A parameter without `val`/`var` is only a constructor parameter: it is visible in `init` and in initializers, but it is not a property of the object.",
        "The `init { }` block runs when the object is created, together with the property initializers, in the order they are written.",
        "In Java, `val` corresponds to a `final` field with a getter only, and `var` to a field with a getter and a setter.",
        "Default values and named arguments (`Student(\"Jan\", year = 2)`) replace constructor overloading. In Java you add a second constructor that calls the first through `this(...)`.",
        "Kotlin also has secondary constructors (`constructor(...) : this(...)`), but with default values they are rarely needed."
    ],
    traps: [
        { text: "`val label = \"($x, $y)\"` is computed once, when the object is created. After `p.y` changes, the string is out of date. A getter gives you a value computed on every read (next lesson)." },
        { text: "With `class Point(x: Int)`, without `val`, the reference `p.x` does not compile: `x` is only a parameter." }
    ],
    extras: [
        {
            lang: "py",
            title: "@property: an attribute that is a method",
            text: "In Python, `@property` lets you turn an attribute into a method without changing the code that uses it (`p.x` stays `p.x`). A property in Kotlin works like this from the start: reading `p.x` always goes through the getter, even if you did not write one.",
            code: `class Point:
    def __init__(self, x, y):
        self._x = x
        self.y = y
        print(f"Creating point ({x}, {y})")

    @property
    def x(self):            # reading p.x calls this method
        return self._x      # no setter: like val in Kotlin

p = Point(3, 4)
p.y = 10
print(p.x, p.y)             # 3 10
try:
    p.x = 5
except AttributeError:
    print("x is read-only")`
        }
    ],
    exercise: {
        task: "Complete the class `Rectangle`: read-only width and height, with height equal to width by default, and a property `area` computed when the object is created.",
        expected: "3 x 5 = 15\n4 x 4 = 16",
        starter: `// complete the class: read-only width and height, area computed on creation
class Rectangle

fun main() {
    val r = Rectangle(3, 5)
    println("\${r.width} x \${r.height} = \${r.area}")
    val square = Rectangle(4)      // a square: height equals width by default
    println("\${square.width} x \${square.height} = \${square.area}")
}`,
        solution: `class Rectangle(val width: Int, val height: Int = width) {
    val area = width * height
}

fun main() {
    val r = Rectangle(3, 5)
    println("\${r.width} x \${r.height} = \${r.area}")
    val square = Rectangle(4)
    println("\${square.width} x \${square.height} = \${square.area}")
}`
    },
    cheats: [
        { from: "java", src: "private final int x; public Point(int x) { this.x = x; } getX()", kt: "class Point(val x: Int)", note: "primary constructor" },
        { from: "java", src: "this(name, 1);  (second constructor)", kt: "class Student(val name: String, val year: Int = 1)", note: "default value" },
        { from: "java", src: "final", kt: "val", note: "" },
        { from: "py", src: "def __init__(self, x): self.x = x", kt: "class Point(val x: Int)", note: "" },
        { from: "py", src: "@property", kt: "val x: Int get() = ...", note: "" }
    ],
    keywords: "constructor init __init__ property field val var final this default parameter overloading primary secondary"
});
