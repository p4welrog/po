LESSONS.push({
    id: "functions",
    title: "Functions",
    labs: "lab 3, lab 5",
    atom: ["Functions", "Named & Default Arguments"],
    intro: "You declare a function with the keyword `fun`. Parameter types are mandatory as in C, while default and named arguments work almost as in Python.",
    c: `#include <stdio.h>

int square(int x) {
    return x * x;
}

int cube(int x) { return x * x * x; }

void greet(const char *name, const char *greeting) {
    printf("%s, %s!\\n", greeting, name);
}

int main(void) {
    printf("%d\\n", square(7));
    printf("%d\\n", cube(3));
    greet("Ada", "Hello");      /* no default arguments */
    greet("Linus", "Hi");
    return 0;
}`,
    py: `def square(x: int) -> int:
    return x * x

def cube(x):
    return x * x * x

def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

print(square(7))
print(cube(3))
greet("Ada")
greet("Linus", greeting="Hi")`,
    kt: `// Functions/Functions.kt

fun square(x: Int): Int {
    return x * x
}

fun cube(x: Int) = x * x * x        // expression body

fun greet(name: String, greeting: String = "Hello") {
    println("$greeting, $name!")
}

fun main() {
    println(square(7))
    println(cube(3))
    greet("Ada")
    greet("Linus", greeting = "Hi")
}
/* Output:
49
27
Hello, Ada!
Hi, Linus!
*/`,
    changes: [
        "Syntax: `fun name(parameter: Type): ReturnType { ... }`. The return type comes after the parentheses, not before the name.",
        "A function with a single expression can be written briefly: `fun cube(x: Int) = x * x * x`. The compiler infers the return type.",
        "A function that returns nothing has the type `Unit` (the equivalent of `void`), and you don't have to write it.",
        "Default arguments `greeting: String = \"Hello\"` and named arguments `greet(\"Linus\", greeting = \"Hi\")` are as in Python. A default value can use earlier parameters.",
        "The order of definitions does not matter, so you don't need prototypes as in C."
    ],
    traps: [
        { from: "c", text: "Parameters are read-only (`val`): `x = x + 1` inside a function does not compile. Create a local variable: `var y = x`." },
        { from: "py", text: "Parameter types are mandatory: `fun square(x)` is an error. Type annotations are not an optional hint here, as they are in Python." },
        { from: "py", text: "A function with a body in braces and no `: Type` returns `Unit`, so `return x` in it is an error. Return type inference only works for the version with `=`." }
    ],
    exercise: {
        task: "Write a function `area(width: Double, height: Double)` in which `height` defaults to `width` (a square). Uncomment the calls in `main`.",
        expected: "9.0\n6.0",
        starter: `// write the area function here

fun main() {
    // println(area(3.0))
    // println(area(3.0, 2.0))
}`,
        solution: `fun area(width: Double, height: Double = width) = width * height

fun main() {
    println(area(3.0))
    println(area(3.0, 2.0))
}`
    },
    cheats: [
        { from: "c", src: "int f(int x) { return x * 2; }", kt: "fun f(x: Int): Int { return x * 2 }", note: "" },
        { from: "py", src: "def f(x): return x * 2", kt: "fun f(x: Int) = x * 2", note: "parameter type is mandatory" },
        { from: "c", src: "void f(void) { ... }", kt: "fun f() { ... }", note: "returns Unit" },
        { from: "py", src: "def f(x, y=1):", kt: "fun f(x: Int, y: Int = 1)", note: "" },
        { from: "py", src: "f(y=2, x=1)", kt: "f(y = 2, x = 1)", note: "" },
        { from: "py", src: "def f(*args):", kt: "fun f(vararg args: Int)", note: "" },
        { from: "c", src: "int f(int x);  /* prototype */", kt: "(not needed)", note: "" },
        { from: "py", src: "def f() -> None:", kt: "fun f()", note: "None as a result is Unit" }
    ],
    keywords: "function def fun return void unit parameter argument default named prototype vararg args expression"
});
