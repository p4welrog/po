LESSONS.push({
    id: "interfaces",
    track: "oop",
    title: "Interfaces",
    lecture: "IVa",
    labs: "lab 9, lab 10, project",
    atom: ["Interfaces"],
    intro: "An interface describes what an object can do without saying how it does it. A function that takes a `Shape` works for every class that implements this interface, including one that will be written later.",
    java: `import java.util.List;

interface Shape {
    String getName();                       // "val name" in an interface is a getter
    double area();
    default String describe() {             // default: a method with an implementation
        return getName() + ", area " + area();
    }
}

interface Scalable {
    Shape scaled(double k);
}

class Rectangle implements Shape, Scalable {
    private final double w, h;
    public Rectangle(double w, double h) { this.w = w; this.h = h; }

    @Override public String getName() { return "rectangle"; }
    @Override public double area() { return w * h; }
    @Override public Rectangle scaled(double k) { return new Rectangle(w * k, h * k); }
}

class Triangle implements Shape {
    private final double base, height;
    public Triangle(double base, double height) { this.base = base; this.height = height; }

    @Override public String getName() { return "triangle"; }
    @Override public double area() { return base * height / 2; }
}

public class Main {
    static double totalArea(List<Shape> shapes) {
        double sum = 0;
        for (Shape s : shapes) sum += s.area();
        return sum;
    }

    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Rectangle(2.0, 3.0), new Triangle(4.0, 3.0));
        for (Shape s : shapes) System.out.println(s.describe());
        System.out.println(totalArea(shapes));
        System.out.println(new Rectangle(1.0, 2.0).scaled(3.0).describe());
    }
}`,
    kt: `// Interfaces/Shape.kt

interface Shape {
    val name: String                       // abstract property
    fun area(): Double                     // abstract method
    fun describe() = "$name, area \${area()}"   // method with an implementation
}

interface Scalable {
    fun scaled(k: Double): Shape
}

class Rectangle(val w: Double, val h: Double) : Shape, Scalable {
    override val name = "rectangle"
    override fun area() = w * h
    override fun scaled(k: Double) = Rectangle(w * k, h * k)
}

class Triangle(val base: Double, val height: Double) : Shape {
    override val name = "triangle"
    override fun area() = base * height / 2
}

fun totalArea(shapes: List<Shape>): Double =    // works for every shape
    shapes.sumOf { it.area() }

fun main() {
    val shapes: List<Shape> = listOf(Rectangle(2.0, 3.0), Triangle(4.0, 3.0))
    for (s in shapes) println(s.describe())
    println(totalArea(shapes))
    println(Rectangle(1.0, 2.0).scaled(3.0).describe())
}
/* Output:
rectangle, area 6.0
triangle, area 6.0
12.0
rectangle, area 18.0
*/`,
    changes: [
        "A class implements an interface after a colon: `class Triangle(...) : Shape`. Java uses `implements`.",
        "`override` is mandatory. In Java `@Override` is an annotation that you can leave out.",
        "An interface can have properties (without a field; in Java these are getters) and methods with an implementation (`default` in Java).",
        "A class can implement many interfaces at once: `Rectangle : Shape, Scalable`.",
        "A variable of type `Shape` can point to an object of any class that implements `Shape`. The call `s.area()` picks the method that belongs to the object (polymorphism)."
    ],
    traps: [
        { text: "An interface does not store state: `val name: String = \"x\"` in an interface is a compilation error. You can write a getter, though: `val name: String get() = \"x\"`." },
        { text: "Without `override`, a method with the same name is not a “silent new method” but a compilation error." }
    ],
    extras: [
        {
            lang: "py",
            title: "Duck typing",
            text: "Python does not require interfaces: a function accepts any object that has a method with the right name (“if it walks like a duck…”). A mistake only shows up at runtime. An interface in Kotlin and Java moves this check to the compiler. In Python, `typing.Protocol` plays a similar role for type-checking tools.",
            code: `class Rectangle:
    def __init__(self, w, h):
        self.w, self.h = w, h

    def area(self):
        return self.w * self.h

class Garden:
    def area(self):                 # the same method name by accident
        return "a large garden"

def total_area(shapes):             # accepts anything that has an area() method
    return sum(s.area() for s in shapes)

print(total_area([Rectangle(2, 3), Rectangle(1, 1)]))   # 7
try:
    print(total_area([Rectangle(2, 3), Garden()]))
except TypeError as e:              # the error only shows up at runtime
    print("TypeError:", e)`
        }
    ],
    exercise: {
        task: "Add the classes `Dog` and `Cat` implementing the interface `Animal`. The dog says “woof”, the cat says “meow”.",
        expected: "Rex: woof\nWhiskers: meow",
        starter: `interface Animal {
    val name: String
    fun sound(): String
    fun speak() = "$name: \${sound()}"
}

// add the classes Dog and Cat implementing Animal

fun main() {
    val animals: List<Animal> = listOf(Dog("Rex"), Cat("Whiskers"))
    for (a in animals) println(a.speak())
}`,
        solution: `interface Animal {
    val name: String
    fun sound(): String
    fun speak() = "$name: \${sound()}"
}

class Dog(override val name: String) : Animal {
    override fun sound() = "woof"
}

class Cat(override val name: String) : Animal {
    override fun sound() = "meow"
}

fun main() {
    val animals: List<Animal> = listOf(Dog("Rex"), Cat("Whiskers"))
    for (a in animals) println(a.speak())
}`
    },
    cheats: [
        { from: "java", src: "interface Shape { double area(); }", kt: "interface Shape { fun area(): Double }", note: "" },
        { from: "java", src: "class A implements Shape", kt: "class A : Shape", note: "" },
        { from: "java", src: "@Override", kt: "override", note: "mandatory" },
        { from: "java", src: "default String describe() { ... }", kt: "fun describe() = ...", note: "a method with an implementation in an interface" },
        { from: "java", src: "String getName();  (in an interface)", kt: "val name: String", note: "" },
        { from: "py", src: "duck typing", kt: "interface Shape { fun area(): Double }", note: "checked at compile time" }
    ],
    keywords: "interface implements override default polymorphism duck typing protocol abstraction contract"
});
