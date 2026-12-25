LESSONS.push({
    id: "nested-classes",
    track: "oop",
    title: "Nested and value classes",
    lecture: "IVb",
    atom: ["Nested Classes", "Inner Classes"],
    intro: "You can declare a class inside another class when it is a detail of that class: a track on a playlist or a cursor over that list. Kotlin distinguishes a nested class, which does not know the outer object, from an inner class (`inner`), which does. A value class (`value class`), in turn, is a lightweight wrapper around one value that gives it a type of its own.",
    java: `import java.util.ArrayList;
import java.util.List;

// Java has no value class; a record is the closest (but it is an ordinary object on the heap)
record Seconds(int value) {
    Seconds {
        if (value < 0) throw new IllegalArgumentException("Negative time: " + value);
    }
    @Override public String toString() { return value / 60 + ":" + String.format("%02d", value % 60); }
}

class Playlist {
    private final String name;
    private final List<Track> tracks = new ArrayList<>();

    Playlist(String name) { this.name = name; }

    static class Track {                    // static: the equivalent of a nested class in Kotlin
        final String title;
        final Seconds length;
        Track(String title, Seconds length) { this.title = title; this.length = length; }
    }

    class Cursor {                          // no static: an inner class (Kotlin: inner)
        private int index = 0;
        boolean hasNext() { return index < tracks.size(); }
        String next() { return name + ": " + tracks.get(index++).title; }   // Playlist.this.name
    }

    void add(String title, int seconds) { tracks.add(new Track(title, new Seconds(seconds))); }
    Seconds total() { return new Seconds(tracks.stream().mapToInt(t -> t.length.value()).sum()); }
}

public class Main {
    public static void main(String[] args) {
        Playlist.Track bonus = new Playlist.Track("Bonus", new Seconds(30));
        System.out.println(bonus.title + " " + bonus.length);

        Playlist p = new Playlist("For studying");
        p.add("Intro", 95);
        p.add("Focus", 245);
        Playlist.Cursor c = p.new Cursor();   // syntax for creating an inner class
        while (c.hasNext()) System.out.println(c.next());
        System.out.println(p.total());
    }
}`,
    kt: `// Nested/Playlist.kt

@JvmInline
value class Seconds(val value: Int) {            // wraps an Int without an extra object
    init { require(value >= 0) { "Negative time: $value" } }
    override fun toString() = "\${value / 60}:\${(value % 60).toString().padStart(2, '0')}"
}

class Playlist(val name: String) {
    private val tracks = mutableListOf<Track>()

    class Track(val title: String, val length: Seconds)   // nested: does not know the Playlist object

    inner class Cursor {                                   // inner: knows its Playlist object
        private var index = 0
        fun hasNext() = index < tracks.size
        fun next() = "$name: \${tracks[index++].title}"     // name and tracks from the outer object
    }

    fun add(title: String, seconds: Int) { tracks += Track(title, Seconds(seconds)) }
    fun total() = Seconds(tracks.sumOf { it.length.value })
}

fun main() {
    val bonus = Playlist.Track("Bonus", Seconds(30))   // without a Playlist object
    println("\${bonus.title} \${bonus.length}")

    val p = Playlist("For studying")
    p.add("Intro", 95)
    p.add("Focus", 245)
    val c = p.Cursor()                                  // only from a Playlist object
    while (c.hasNext()) println(c.next())
    println(p.total())
    // val s: Seconds = 30                              // error: an Int is not Seconds
}
/* Output:
Bonus 0:30
For studying: Intro
For studying: Focus
5:40
*/`,
    changes: [
        "A class declared inside another class is nested by default: it has no access to the properties of the outer object, and you create it without one, `Playlist.Track(...)`. In Java it corresponds to a `static class`.",
        "An `inner class` has a hidden reference to the outer object, so it can use its properties (`name`, `tracks`). You create it from a particular object: `p.Cursor()`. In Java it is a class without `static`, created with `p.new Cursor()`.",
        "From an inner class you can refer to the outer object explicitly: `this@Playlist`. In Java: `Playlist.this`.",
        "A `value class` (on the JVM with the annotation `@JvmInline`) wraps a single value. The compiler guards the type (`Seconds` is not `Int`), and in the compiled code usually only the `Int` remains, without an extra object.",
        "In the `init` of a value class you can check validity, e.g. `require(value >= 0)`. This way every `Seconds` value in the program is valid.",
        "Java has no value classes. A `record` is the closest, but it is an ordinary object created on the heap."
    ],
    traps: [
        { text: "The default behavior is the opposite of Java's: in Kotlin a class without the word `inner` does not see the outer object, while in Java a class without `static` does. The error “unresolved reference” for a property of the outer class usually means that `inner` is missing." },
        { text: "An object of an inner class holds a reference to the outer object. A long-lived inner object (e.g. stored in a list somewhere else) keeps the whole outer object from being removed from memory. When you don't need the access, don't add `inner`." },
        { text: "A `value class` can have only one property in its primary constructor and cannot be `open`. Equality compares the wrapped value, and comparing with `===` is forbidden for value classes." }
    ],
    extras: [
        {
            lang: "py",
            title: "A class inside a class in Python",
            text: "In Python, a class declared inside another class is only a name in its namespace, like a nested class in Kotlin. There is no equivalent of `inner`: you have to pass the outer object explicitly in the constructor.",
            code: `class Playlist:
    class Track:                         # nested: only a namespace
        def __init__(self, title):
            self.title = title

    class Cursor:                        # there is no "inner": the outer object must be passed in
        def __init__(self, playlist):
            self.playlist = playlist
            self.index = 0

        def next(self):
            t = self.playlist.tracks[self.index]
            self.index += 1
            return f"{self.playlist.name}: {t.title}"

    def __init__(self, name):
        self.name = name
        self.tracks = [Playlist.Track("Intro")]

p = Playlist("For studying")
print(Playlist.Cursor(p).next())         # For studying: Intro`
        }
    ],
    exercise: {
        task: "The class `Step` wants to use `count` and `name` of the `Counter` object, but it does not compile. Add the one word that makes this possible.",
        expected: "steps: 2\nsteps: 5",
        starter: `class Counter(val name: String) {
    var count = 0

    // add one word that lets the class Step use count and name
    class Step(val by: Int) {
        fun go() {
            count += by
            println("$name: $count")
        }
    }
}

fun main() {
    val c = Counter("steps")
    c.Step(2).go()
    c.Step(3).go()
}`,
        solution: `class Counter(val name: String) {
    var count = 0

    inner class Step(val by: Int) {
        fun go() {
            count += by
            println("$name: $count")
        }
    }
}

fun main() {
    val c = Counter("steps")
    c.Step(2).go()
    c.Step(3).go()
}`
    },
    cheats: [
        { from: "java", src: "static class Track  (in a class)", kt: "class Track  (in a class)", note: "nested" },
        { from: "java", src: "class Cursor  (no static, in a class)", kt: "inner class Cursor", note: "inner" },
        { from: "java", src: "outer.new Inner()", kt: "outer.Inner()", note: "" },
        { from: "java", src: "Outer.this", kt: "this@Outer", note: "" },
        { from: "java", src: "record Seconds(int value)", kt: "@JvmInline value class Seconds(val value: Int)", note: "without an extra object" },
        { from: "py", src: "class A:  class B: ...", kt: "class A { class B }", note: "" }
    ],
    keywords: "nested class inner outer static class this@ value class inline JvmInline wrapper type record"
});
