LESSONS.push({
    id: "classes",
    track: "oop",
    title: "Classes and objects",
    lecture: "IIa",
    labs: "lab 1, lab 2",
    atom: ["Objects Everywhere", "Creating Classes"],
    intro: "A class combines data (properties) with the operations on that data (methods). An object is a concrete instance of a class with its own state. In C you keep the data in a `struct` and write the functions next to it; in a class the two live together, and the object “knows” what it can do.",
    java: `// Counter.java and Main.java (here in one file)

class Counter {
    private int count = 0;

    // Kotlin generates this for you for "var count"
    public int getCount() { return count; }
    public void setCount(int count) { this.count = count; }

    public void increment() {
        count++;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        a.increment();
        a.increment();
        b.increment();
        System.out.println("a: " + a.getCount() + ", b: " + b.getCount());

        Counter c = a;
        c.increment();
        System.out.println("a: " + a.getCount());
        System.out.println(a == c);
        System.out.println(a == b);
    }
}`,
    kt: `// Classes/Counter.kt

class Counter {
    var count = 0          // property: the state of the object

    fun increment() {      // method: the behavior of the object
        count++
    }
}

fun main() {
    val a = Counter()      // creating an object: no new keyword
    val b = Counter()
    a.increment()
    a.increment()
    b.increment()
    println("a: \${a.count}, b: \${b.count}")

    val c = a              // a second reference to THE SAME object
    c.increment()
    println("a: \${a.count}")
    println(a === c)       // is it the same object?
    println(a === b)
}
/* Output:
a: 2, b: 1
a: 3
true
false
*/`,
    changes: [
        "You create an object by calling the constructor like a function: `Counter()`. There is no `new` keyword.",
        "`var count` in a class is a property. Kotlin itself creates the field and the accessors, which you have to write by hand in Java (`getCount`, `setCount`).",
        "A variable of a class type holds a reference to an object. `val c = a` does not copy the object, it only gives it a second name.",
        "`===` checks whether it is the same object (in Java, `==` on objects). Kotlin's `==` calls `equals` (more in the lesson on data classes).",
        "The default visibility in Kotlin is `public`. In Java, no modifier means package visibility.",
        "One `.kt` file can contain many classes and top-level functions, and `main` does not have to be in a class. In Java every public class has its own file, and `main` is a static method."
    ],
    traps: [
        { text: "`val a = Counter()` only prevents assigning another object to `a`. The state of the object (`a.count`) can still be changed." },
        { text: "`val x = Counter` without parentheses is a compilation error: the name of a class is not an object." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "An object as a value",
            text: "In C++ an object can be an ordinary value on the stack, and assignment copies the whole object. In Kotlin, Java and Python a variable always holds a reference. `struct` and `class` in C++ differ only in their default visibility.",
            code: `#include <iostream>

class Counter {
public:                  // private by default in class, public in struct
    int count = 0;
    void increment() { count++; }
};

int main() {
    Counter a;           // the object is created right away, without new
    Counter b = a;       // a COPY of the whole object, not a second reference
    a.increment();
    std::cout << a.count << " " << b.count << "\\n";   // 1 0

    Counter& c = a;      // a reference must be marked explicitly (&)
    c.increment();
    std::cout << a.count << "\\n";                      // 2
}`
        },
        {
            lang: "py",
            title: "self and __init__",
            text: "The model is the same as in Kotlin: variables are references, and `is` corresponds to `===`. The differences: you write `self` explicitly in every method, and attributes are created in `__init__`, not in the class body, so the compiler does not check them.",
            code: `class Counter:
    def __init__(self):          # attributes are created in __init__
        self.count = 0

    def increment(self):         # self must be written explicitly
        self.count += 1

a = Counter()
b = Counter()
a.increment()
a.increment()
b.increment()
print(f"a: {a.count}, b: {b.count}")    # a: 2, b: 1

c = a                            # a reference, as in Kotlin
c.increment()
print(a.count)                   # 3
print(a is c, a is b)            # True False`
        }
    ],
    exercise: {
        task: "Add to the class `Lamp` a property `on` (initially `false`) and a method `toggle()` that switches it. Toggle the lamp three times and print its state after each toggle.",
        expected: "true\nfalse\ntrue",
        starter: `class Lamp {
    // add the property on and the method toggle()
}

fun main() {
    val lamp = Lamp()
    // toggle the lamp three times and print its state after each toggle
}`,
        solution: `class Lamp {
    var on = false

    fun toggle() {
        on = !on
    }
}

fun main() {
    val lamp = Lamp()
    repeat(3) {
        lamp.toggle()
        println(lamp.on)
    }
}`
    },
    cheats: [
        { from: "java", src: "new Counter()", kt: "Counter()", note: "" },
        { from: "java", src: "a == b  (same object?)", kt: "a === b", note: "`==` in Kotlin is `equals`" },
        { from: "java", src: "private int count; getCount(); setCount()", kt: "var count = 0", note: "the compiler generates the accessors" },
        { from: "py", src: "self.count", kt: "count  (or this.count)", note: "" },
        { from: "py", src: "a is b", kt: "a === b", note: "" }
    ],
    keywords: "class object new instance reference this self struct property method identity"
});
