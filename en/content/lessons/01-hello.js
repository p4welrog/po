LESSONS.push({
    id: "hello",
    title: "Your first program",
    atom: ["Hello, World!"],
    intro: "A Kotlin program starts in the `main` function, just like in C. You don't need `#include`, a return type or `return 0`, though, and `println` is available straight away.",
    c: `#include <stdio.h>

int main(void) {
    printf("Hello, Kotlin!\\n");
    printf("No newline here... ");
    printf("and on we go.\\n");
    return 0;
}`,
    py: `def main():
    print("Hello, Kotlin!")
    print("No newline here... ", end="")
    print("and on we go.")

if __name__ == "__main__":
    main()`,
    kt: `// HelloWorld/HelloWorld.kt

fun main() {
    println("Hello, Kotlin!")
    print("No newline here... ")
    println("and on we go.")
}
/* Output:
Hello, Kotlin!
No newline here... and on we go.
*/`,
    changes: [
        "The entry point is `fun main()`. There is no `int` before the name and no `return 0` at the end.",
        "`println` prints and moves to a new line, `print` does not add a newline (the equivalent of `end=\"\"` in Python).",
        "Semicolons at the end of lines are not needed. Blocks are delimited by braces as in C, and indentation has no syntactic meaning.",
        "Comments are as in C: `//` to the end of the line and `/* ... */` for a block."
    ],
    traps: [
        { from: "c", text: "`return 0` in `main` is a compilation error, because `main` returns nothing (its type is `Unit`). You set the exit code with `exitProcess(1)` from `kotlin.system`." },
        { from: "py", text: "A comment starts with `//`, not `#`. A `#` character in Kotlin code is a syntax error." },
        { from: "py", text: "Indentation does not create blocks. The body of a function, loop or condition must be in braces `{ }`." }
    ],
    exercise: {
        task: "Using one `print` and one `println`, print the text `Kotlin for starters` on a single line.",
        expected: "Kotlin for starters",
        starter: `fun main() {
    // use print and println
}`,
        solution: `fun main() {
    print("Kotlin ")
    println("for starters")
}`
    },
    cheats: [
        { from: "c", src: "int main(void) { ... return 0; }", kt: "fun main() { ... }", note: "no return type and no return" },
        { from: "py", src: "if __name__ == \"__main__\": main()", kt: "fun main() { ... }", note: "main is the entry point automatically" },
        { from: "c", src: "printf(\"text\\n\");", kt: "println(\"text\")", note: "" },
        { from: "py", src: "print(\"text\")", kt: "println(\"text\")", note: "" },
        { from: "py", src: "print(x, end=\"\")", kt: "print(x)", note: "no newline" },
        { from: "py", src: "# comment", kt: "// comment", note: "" },
        { from: "c", src: "#include <stdio.h>", kt: "(not needed)", note: "println is always available" },
        { from: "c", src: "exit(1);", kt: "exitProcess(1)", note: "import kotlin.system.exitProcess" }
    ],
    keywords: "hello world main start entry point program print println printf output comment semicolon include"
});
