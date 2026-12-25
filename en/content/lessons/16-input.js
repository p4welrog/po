LESSONS.push({
    id: "input",
    title: "Reading input",
    labs: "lab 4, project",
    atom: [],
    runnable: false,
    intro: "`readln()` reads a line of text from standard input; it is the equivalent of `input()` in Python. You always get a `String`, which you convert to a number with `toInt()` or, more safely, `toIntOrNull()`. Note: the browser editor does not support input, so run this code in IntelliJ IDEA.",
    c: `#include <stdio.h>

int main(void) {
    char name[64];
    int age;
    printf("Enter your name: ");
    scanf("%63s", name);
    printf("Enter your age: ");
    scanf("%d", &age);
    printf("Hello, %s! Next year you will be %d.\\n", name, age + 1);

    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);
    printf("Sum: %d\\n", a + b + c);

    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) == 1) printf("Square: %d\\n", n * n);
    else printf("Not a number\\n");
    return 0;
}`,
    py: `name = input("Enter your name: ")
age = int(input("Enter your age: "))
print(f"Hello, {name}! Next year you will be {age + 1}.")

nums = list(map(int, input("Enter numbers: ").split()))
print(f"Sum: {sum(nums)}")

text = input("Enter a number: ")
try:
    n = int(text)
    print(f"Square: {n * n}")
except ValueError:
    print("Not a number")`,
    kt: `// Input/Input.kt

fun main() {
    print("Enter your name: ")
    val name = readln()
    print("Enter your age: ")
    val age = readln().toInt()
    println("Hello, $name! Next year you will be \${age + 1}.")

    print("Enter numbers: ")
    val nums = readln().split(" ").map { it.toInt() }
    println("Sum: \${nums.sum()}")

    print("Enter a number: ")
    val n = readln().toIntOrNull()
    println(if (n == null) "Not a number" else "Square: \${n * n}")
}`,
    changes: [
        "`readln()` returns the whole line as a `String` (without the newline character). At the end of input it throws an exception; `readlnOrNull()` returns `null` instead.",
        "`readln()` does not display a prompt like `input(\"...\")`: first `print(\"...\")`, then `readln()`.",
        "Conversion: `toInt()` and `toDouble()` throw a `NumberFormatException` for bad data; `toIntOrNull()` returns `null`.",
        "Several numbers on one line: `readln().split(\" \").map { it.toInt() }`."
    ],
    traps: [
        { from: "c", text: "There is no equivalent of `scanf` with a format. You read the whole line, split it with `split` and then convert the parts." },
        { from: "py", text: "`split(\" \")` with an argument splits at every space, so a double space gives an empty element and `toInt()` fails. A safer way: `readln().trim().split(Regex(\"\\\\s+\"))`." },
        { from: "py", text: "In older materials (and parts of the book) you will come across `readLine()!!`. It is the same operation; new code uses `readln()`." }
    ],
    exercise: null,
    cheats: [
        { from: "py", src: "input()", kt: "readln()", note: "" },
        { from: "py", src: "input(\"Name: \")", kt: "print(\"Name: \"); val s = readln()", note: "" },
        { from: "py", src: "int(input())", kt: "readln().toInt()", note: "" },
        { from: "c", src: "scanf(\"%d\", &x);", kt: "val x = readln().toInt()", note: "" },
        { from: "c", src: "scanf(\"%lf\", &d);", kt: "val d = readln().toDouble()", note: "" },
        { from: "py", src: "list(map(int, input().split()))", kt: "readln().split(\" \").map { it.toInt() }", note: "" },
        { from: "c", src: "scanf(\"%d %d\", &a, &b);", kt: "val (a, b) = readln().split(\" \").map { it.toInt() }", note: "destructuring" },
        { from: "c", src: "if (scanf(...) == 1)", kt: "readln().toIntOrNull() ?: ...", note: "" },
        { from: "c", src: "while (fgets(...) != NULL)", kt: "while (true) { val line = readlnOrNull() ?: break }", note: "until the end of input" },
        { from: "py", src: "for line in sys.stdin:", kt: "generateSequence(::readlnOrNull).forEach { ... }", note: "" }
    ],
    keywords: "input readln readLine scanf reading stdin keyboard console toInt split"
});
