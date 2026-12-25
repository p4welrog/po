LESSONS.push({
    id: "inheritance",
    track: "oop",
    title: "Inheritance",
    lecture: "IVa",
    labs: "lab 8, lab 10, project",
    atom: ["Inheritance", "Base Class Initialization", "Abstract Classes", "Polymorphism"],
    intro: "Inheritance lets you build a new class on the basis of an existing one: the subclass takes over the properties and methods of the superclass and can change part of the behavior. In Kotlin you have to allow this explicitly: classes and methods are closed by default.",
    java: `import java.util.List;

abstract class Employee {
    private final String name;

    protected Employee(String name) { this.name = name; }

    public String getName() { return name; }
    public abstract int salary();
    public String title() { return "employee"; }           // open by default in Java
    public final String describe() {                         // final: cannot be overridden
        return name + " (" + title() + "): " + salary() + " EUR";
    }
}

class Developer extends Employee {
    private final int level;

    public Developer(String name, int level) {
        super(name);                                         // superclass constructor
        this.level = level;
    }

    public int getLevel() { return level; }
    @Override public int salary() { return 8000 + 2000 * level; }
    @Override public String title() { return "developer"; }
}

final class Lead extends Developer {
    private final int teamSize;

    public Lead(String name, int level, int teamSize) {
        super(name, level);
        this.teamSize = teamSize;
    }

    @Override public int salary() { return super.salary() + 500 * teamSize; }
    @Override public String title() { return "team lead"; }
}

final class Intern extends Employee {
    public Intern(String name) { super(name); }
    @Override public int salary() { return 3000; }
}

public class Main {
    public static void main(String[] args) {
        List<Employee> staff = List.of(
            new Developer("Ala", 2), new Lead("Jan", 3, 4), new Intern("Ola"));
        for (Employee e : staff) System.out.println(e.describe());
        int sum = 0;
        for (Employee e : staff) sum += e.salary();
        System.out.println(sum);
    }
}`,
    kt: `// Inheritance/Employee.kt

abstract class Employee(val name: String) {
    abstract fun salary(): Int                 // the subclass must provide it
    open fun title() = "employee"              // the subclass may change it
    fun describe() = "$name (\${title()}): \${salary()} EUR"   // it cannot change this one
}

open class Developer(name: String, val level: Int) : Employee(name) {
    override fun salary() = 8000 + 2000 * level
    override fun title() = "developer"
}

class Lead(name: String, level: Int, val teamSize: Int) : Developer(name, level) {
    override fun salary() = super.salary() + 500 * teamSize
    override fun title() = "team lead"
}

class Intern(name: String) : Employee(name) {
    override fun salary() = 3000
}

fun main() {
    val staff: List<Employee> = listOf(     // upcasting
        Developer("Ala", 2), Lead("Jan", 3, 4), Intern("Ola")
    )
    for (e in staff) println(e.describe())   // polymorphism
    println(staff.sumOf { it.salary() })
    // Employee("X")                          // error: abstract class
}
/* Output:
Ala (developer): 12000 EUR
Jan (team lead): 16000 EUR
Ola (employee): 3000 EUR
31000
*/`,
    changes: [
        "Classes in Kotlin are `final` by default. Inheritance requires `open` on the class, and overriding a method requires `open` on the method. In Java it is the other way round: everything is open unless you add `final`.",
        "`: Employee(name)` is the superclass and the call to its constructor at once. In Java: `extends Employee` and `super(name)` in the constructor.",
        "`abstract` works as in Java: you cannot create an object, and the subclass must override the abstract methods. Abstract classes and methods are open automatically.",
        "A method with `override` stays open for further subclasses. You can lock it with `final override`.",
        "`super.salary()` calls the version from the superclass.",
        "You can keep objects of subclasses in a `List<Employee>` (upcasting). The call `e.describe()` uses the `title()` and `salary()` that belong to the particular object.",
        "A class inherits from one class but can implement many interfaces."
    ],
    traps: [
        { text: "Without `open` on `Developer`, the class `Lead` does not compile: “this type is final, so it cannot be extended”." },
        { text: "Do not call open methods in the `init` of a superclass. The subclass is not initialized yet at that point, so its version of the method will see uninitialized properties." },
        { text: "Inheriting only to use someone else's code usually leads to trouble. Composition is often better: an object has a field of another class (lecture IVa)." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "virtual and open",
            text: "In C++ a method is polymorphic only with `virtual`. Without it the call depends on the type of the variable, not of the object, so `e.plain()` gives the version from the superclass. In Java and Kotlin the call always depends on the object, and Kotlin's `open` is close to C++'s `virtual`: both have to be added deliberately.",
            code: `#include <iostream>
#include <string>

class Employee {
public:
    virtual ~Employee() = default;
    virtual std::string title() const { return "employee"; }   // virtual: polymorphic
    std::string plain() const { return "employee"; }           // no virtual
};

class Developer : public Employee {
public:
    std::string title() const override { return "developer"; }
    std::string plain() const { return "developer"; }          // only hides it
};

int main() {
    Developer d;
    Employee& e = d;                    // reference of the superclass type
    std::cout << e.title() << "\\n";     // developer
    std::cout << e.plain() << "\\n";     // employee (!)
}`
        },
        {
            lang: "cpp",
            title: "Multiple inheritance",
            text: "C++ lets you inherit from several classes at once. With a common ancestor, the “diamond problem” appears (which copy of the fields and methods to choose). Kotlin and Java avoid it: one superclass and any number of interfaces. When two interfaces have a method with the same name, in Kotlin you have to override it and choose a version with `super<A>.f()`.",
            code: `#include <iostream>

class Printer {
public:
    void print() { std::cout << "printing\\n"; }
};

class Scanner {
public:
    void scan() { std::cout << "scanning\\n"; }
};

class Copier : public Printer, public Scanner {};   // two superclasses at once

int main() {
    Copier c;
    c.scan();     // scanning
    c.print();    // printing
}`
        }
    ],
    exercise: {
        task: "Make `Animal` an open class with an open method `sound()` and add the subclasses `Dog` and `Cat` that override it.",
        expected: "Creature: ...\nRex: woof\nWhiskers: meow",
        starter: `// Animal should be an open class with a property name and an open method sound() = "..."
class Animal(val name: String) {
    fun sound() = "..."
    fun speak() = "$name: \${sound()}"
}

// add the classes Dog and Cat inheriting from Animal and overriding sound()

fun main() {
    val animals = listOf(Animal("Creature"), Dog("Rex"), Cat("Whiskers"))
    for (a in animals) println(a.speak())
}`,
        solution: `open class Animal(val name: String) {
    open fun sound() = "..."
    fun speak() = "$name: \${sound()}"
}

class Dog(name: String) : Animal(name) {
    override fun sound() = "woof"
}

class Cat(name: String) : Animal(name) {
    override fun sound() = "meow"
}

fun main() {
    val animals = listOf(Animal("Creature"), Dog("Rex"), Cat("Whiskers"))
    for (a in animals) println(a.speak())
}`
    },
    cheats: [
        { from: "java", src: "class Dev extends Employee", kt: "class Dev(...) : Employee(...)", note: "the superclass must be open" },
        { from: "java", src: "super(name);", kt: ": Employee(name)", note: "in the class header" },
        { from: "java", src: "final class A", kt: "class A", note: "closed by default" },
        { from: "java", src: "class A  (open)", kt: "open class A", note: "" },
        { from: "java", src: "super.salary()", kt: "super.salary()", note: "" },
        { from: "java", src: "abstract class A", kt: "abstract class A", note: "" },
        { from: "py", src: "class Dev(Employee):", kt: "class Dev(...) : Employee(...)", note: "" },
        { from: "py", src: "super().__init__(name)", kt: ": Employee(name)", note: "" }
    ],
    keywords: "inheritance extends open final override abstract super superclass subclass base derived polymorphism virtual upcasting"
});
