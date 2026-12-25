LESSONS.push({
    id: "enums",
    track: "oop",
    title: "Enumerations",
    lecture: "IIIa",
    labs: "lab 6",
    atom: ["Enumerations"],
    intro: "An enumeration (`enum class`) is a type with a closed set of values, such as compass directions or traffic light colors. Each value is an object, so it can have properties and methods, and the compiler checks a `when` over an enumeration for completeness.",
    java: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

enum Direction {
    NORTH(0, 1), EAST(1, 0), SOUTH(0, -1), WEST(-1, 0);

    private final int dx, dy;

    Direction(int dx, int dy) {
        this.dx = dx;
        this.dy = dy;
    }

    public int getDx() { return dx; }
    public int getDy() { return dy; }

    public Direction turnRight() {
        return switch (this) {          // switch as an expression: Java 14+
            case NORTH -> EAST;
            case EAST -> SOUTH;
            case SOUTH -> WEST;
            case WEST -> NORTH;
        };
    }
}

public class Main {
    static String describe(Direction d) {
        return switch (d) {
            case NORTH, SOUTH -> "vertical";
            case EAST, WEST -> "horizontal";
        };
    }

    public static void main(String[] args) {
        Direction d = Direction.NORTH;
        List<Direction> path = new ArrayList<>();
        for (int i = 0; i < 5; i++) {
            path.add(d);
            d = d.turnRight();
        }
        System.out.println(path);
        System.out.println(Direction.WEST.getDx() + ", " + Direction.WEST.getDy());
        System.out.println(describe(Direction.EAST));
        System.out.println(Direction.values().length);
        System.out.println(Direction.valueOf("SOUTH").ordinal());
        System.out.println(Arrays.stream(Direction.values())
            .map(x -> x.name().toLowerCase()).toList());
    }
}`,
    kt: `// Enumerations/Direction.kt

enum class Direction(val dx: Int, val dy: Int) {
    NORTH(0, 1), EAST(1, 0), SOUTH(0, -1), WEST(-1, 0);   // semicolon before the methods

    fun turnRight(): Direction = when (this) {
        NORTH -> EAST
        EAST -> SOUTH
        SOUTH -> WEST
        WEST -> NORTH
    }
}

fun describe(d: Direction): String = when (d) {
    Direction.NORTH, Direction.SOUTH -> "vertical"
    Direction.EAST, Direction.WEST -> "horizontal"
}   // no else: the compiler checks that all values are there

fun main() {
    var d = Direction.NORTH
    val path = mutableListOf<Direction>()
    repeat(5) {
        path += d
        d = d.turnRight()
    }
    println(path)
    println("\${Direction.WEST.dx}, \${Direction.WEST.dy}")
    println(describe(Direction.EAST))
    println(Direction.entries.size)
    println(Direction.valueOf("SOUTH").ordinal)
    println(Direction.entries.map { it.name.lowercase() })
}
/* Output:
[NORTH, EAST, SOUTH, WEST, NORTH]
-1, 0
horizontal
4
2
[north, east, south, west]
*/`,
    changes: [
        "`enum class` in Kotlin corresponds to `enum` in Java. The values can have properties from the constructor (`NORTH(0, 1)`) and methods.",
        "A `when` over an enumeration without `else` must handle all the values. When you add a new value, the compiler points out every place that needs fixing.",
        "`entries` returns a list of all the values (in Java `values()` gives an array). `name`, `ordinal` and `valueOf` work as in Java.",
        "Inside the enumeration you write the values without a prefix (`NORTH`), outside it with the type name (`Direction.NORTH`)."
    ],
    traps: [
        { text: "When methods follow the values, there must be a semicolon after the last value." },
        { text: "`Direction.valueOf(\"north\")` throws an `IllegalArgumentException`: letter case matters." },
        { text: "`ordinal` depends on the order in which the values are written. Do not save it to a file or a database, because the data loses its meaning when the order changes." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "enum and enum class",
            text: "An `enum` from C (and C++) is a set of named numbers: you can add them to an `int` and mix them with each other. The `enum class` from C++11 is a separate type, closer to Kotlin, but its values have no properties or methods, and you cannot print their names directly.",
            code: `#include <iostream>

enum Color { RED, GREEN, BLUE };          // as in C: named numbers
enum class Direction { NORTH, EAST, SOUTH, WEST };

int main() {
    int x = BLUE + 10;                     // compiles: BLUE is simply 2
    // int y = Direction::EAST + 1;        // error: enum class is not a number
    Direction d = Direction::EAST;         // the name always has a prefix
    std::cout << x << " " << static_cast<int>(d) << "\\n";   // 12 1
}`
        }
    ],
    exercise: {
        task: "Complete `TrafficLight`: the values `RED`, `GREEN`, `YELLOW` with their durations (30, 25, 5 seconds) and a method `next()` that changes the light in the order RED → GREEN → YELLOW → RED.",
        expected: "RED 30 s\nGREEN 25 s\nYELLOW 5 s\nRED 30 s",
        starter: `// add the values RED, GREEN, YELLOW with their durations in seconds (30, 25, 5)
// and a method next(): RED -> GREEN -> YELLOW -> RED
enum class TrafficLight

fun main() {
    var light = TrafficLight.RED
    repeat(4) {
        println("$light \${light.seconds} s")
        light = light.next()
    }
}`,
        solution: `enum class TrafficLight(val seconds: Int) {
    RED(30), GREEN(25), YELLOW(5);

    fun next(): TrafficLight = when (this) {
        RED -> GREEN
        GREEN -> YELLOW
        YELLOW -> RED
    }
}

fun main() {
    var light = TrafficLight.RED
    repeat(4) {
        println("$light \${light.seconds} s")
        light = light.next()
    }
}`
    },
    cheats: [
        { from: "java", src: "enum Color { RED, GREEN }", kt: "enum class Color { RED, GREEN }", note: "" },
        { from: "java", src: "Color.values()", kt: "Color.entries", note: "a list instead of an array" },
        { from: "java", src: "switch (c) { case RED -> ... }", kt: "when (c) { Color.RED -> ... }", note: "the compiler checks completeness" },
        { from: "c", src: "enum Color { RED, GREEN };", kt: "enum class Color { RED, GREEN }", note: "these are not numbers" },
        { from: "py", src: "class Color(Enum): RED = 1", kt: "enum class Color { RED }", note: "" }
    ],
    keywords: "enumeration enum when switch entries values valueOf ordinal name constant"
});
