LESSONS.push({
    id: "objects",
    track: "oop",
    title: "object and companion object",
    lecture: "IVb",
    labs: "lab 3, lab 6, project",
    atom: ["Objects", "Companion Objects"],
    intro: "Kotlin has no `static` keyword. When you need exactly one object (e.g. a configuration), you write `object`. When something should belong to the class rather than to a single object (a counter, a function that creates objects), it goes into a companion object (`companion object`).",
    java: `final class Config {
    private static String language = "en";

    private Config() {}                  // nobody can create an object

    public static String getLanguage() { return language; }
    public static void setLanguage(String l) { language = l; }
    public static String greeting() {
        return language.equals("en") ? "Hello" : "Cześć";
    }
}

final class Student {
    public static final int FIRST_ID = 1000;
    private static int nextId = FIRST_ID;
    private static int created = 0;

    private final String name;
    private final int id;

    private Student(String name, int id) {
        this.name = name;
        this.id = id;
    }

    public static Student create(String name) {
        created++;
        return new Student(name, nextId++);
    }

    public static int getCreated() { return created; }
    public String getName() { return name; }
    public int getId() { return id; }

    @Override
    public String toString() { return name + " #" + id; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Config.greeting());
        Config.setLanguage("pl");
        System.out.println(Config.greeting());

        Student a = Student.create("Ala");
        Student b = Student.create("Jan");
        System.out.println(a + ", " + b);
        System.out.println(Student.getCreated());
    }
}`,
    kt: `// Objects/Config.kt

object Config {                          // the only object of this class (Singleton)
    var language = "en"
    fun greeting() = if (language == "en") "Hello" else "Cześć"
}

class Student private constructor(val name: String, val id: Int) {
    companion object {                   // shared by the whole class
        const val FIRST_ID = 1000        // compile-time constant
        private var nextId = FIRST_ID
        var created = 0
            private set

        fun create(name: String): Student {     // factory function
            created++
            return Student(name, nextId++)
        }
    }

    override fun toString() = "$name #$id"
}

fun main() {
    println(Config.greeting())
    Config.language = "pl"
    println(Config.greeting())

    val a = Student.create("Ala")        // through the class name, like static in Java
    val b = Student.create("Jan")
    println("$a, $b")
    println(Student.created)
    // Student("Ola", 1)                 // error: private constructor
}
/* Output:
Hello
Cześć
Ala #1000, Jan #1001
2
*/`,
    changes: [
        "`object Config { ... }` declares a class and its only object at once (the Singleton pattern). The object is created on first use.",
        "You call members of a companion object through the class name: `Student.create(...)`, like static methods in Java.",
        "A private constructor and a factory function in the companion object give the class control over creating objects, e.g. assigning consecutive numbers.",
        "`const val` is a constant known at compile time (`static final` in Java). It can be in an object or at the top level of a file.",
        "Stateless helper functions are usually better written as top-level functions than inside an `object`."
    ],
    traps: [
        { text: "A companion object is a real object. From Java code it is visible as `Student.Companion.create(...)`, unless you mark the method with `@JvmStatic`." },
        { text: "An `object` with mutable state works like a global variable: any part of the program can change it, which makes testing harder." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "static in C++",
            text: "`static` in C++ works as in Java: the variable or method belongs to the class. A static variable must additionally be defined outside the class (since C++17 you can write `inline static` instead). Instead of the word `static`, Kotlin has the companion object.",
            code: `#include <iostream>
#include <string>

class Student {
    static int nextId;                  // one variable for the whole class
    std::string name;
    int id;
    Student(std::string n, int i) : name(n), id(i) {}   // private constructor
public:
    static Student create(const std::string& n) { return Student(n, nextId++); }
    void print() const { std::cout << name << " #" << id << "\\n"; }
};

int Student::nextId = 1000;             // definition outside the class

int main() {
    Student::create("Ala").print();     // Ala #1000
    Student::create("Jan").print();     // Jan #1001
}`
        }
    ],
    exercise: {
        task: "Complete the object `TicketMachine`: the method `next()` returns consecutive ticket numbers `B-1`, `B-2`, …, and the property `issued` (read-only from outside) counts the issued tickets.",
        expected: "B-1\nB-2\nB-3\nissued: 3",
        starter: `// the object should remember the last number and return the next ones: B-1, B-2, ...
object TicketMachine

fun main() {
    repeat(3) { println(TicketMachine.next()) }
    println("issued: \${TicketMachine.issued}")
}`,
        solution: `object TicketMachine {
    var issued = 0
        private set

    fun next(): String {
        issued++
        return "B-$issued"
    }
}

fun main() {
    repeat(3) { println(TicketMachine.next()) }
    println("issued: \${TicketMachine.issued}")
}`
    },
    cheats: [
        { from: "java", src: "static int count;", kt: "companion object { var count = 0 }", note: "" },
        { from: "java", src: "public static Student create(...)", kt: "companion object { fun create(...) }", note: "call: Student.create(...)" },
        { from: "java", src: "static final int MAX = 10;", kt: "const val MAX = 10", note: "" },
        { from: "java", src: "Singleton: private Config() + getInstance()", kt: "object Config", note: "" },
        { from: "py", src: "class variable / @classmethod", kt: "companion object", note: "" }
    ],
    keywords: "object singleton companion object static const constant factory function JvmStatic"
});
