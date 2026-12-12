LESSONS.push({
    id: "nested-classes",
    track: "oop",
    title: "Klasy zagnieżdżone i wartościowe",
    lecture: "IVb",
    atom: ["Nested Classes", "Inner Classes"],
    intro: "Klasę można zadeklarować wewnątrz innej klasy, gdy jest jej szczegółem: utworem na liście odtwarzania czy kursorem po tej liście. Kotlin rozróżnia klasę zagnieżdżoną, która nie zna obiektu zewnętrznego, i wewnętrzną (`inner`), która go zna. Klasa wartościowa (`value class`) to z kolei lekkie opakowanie jednej wartości, które nadaje jej osobny typ.",
    java: `import java.util.ArrayList;
import java.util.List;

// Java nie ma value class; najbliżej jest record (ale to zwykły obiekt na stercie)
record Seconds(int value) {
    Seconds {
        if (value < 0) throw new IllegalArgumentException("Czas ujemny: " + value);
    }
    @Override public String toString() { return value / 60 + ":" + String.format("%02d", value % 60); }
}

class Playlist {
    private final String name;
    private final List<Track> tracks = new ArrayList<>();

    Playlist(String name) { this.name = name; }

    static class Track {                    // static: odpowiednik zagnieżdżonej klasy Kotlina
        final String title;
        final Seconds length;
        Track(String title, Seconds length) { this.title = title; this.length = length; }
    }

    class Cursor {                          // bez static: klasa wewnętrzna (Kotlin: inner)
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

        Playlist p = new Playlist("Do nauki");
        p.add("Intro", 95);
        p.add("Fokus", 245);
        Playlist.Cursor c = p.new Cursor();   // składnia tworzenia klasy wewnętrznej
        while (c.hasNext()) System.out.println(c.next());
        System.out.println(p.total());
    }
}`,
    kt: `// Zagniezdzone/Playlist.kt

@JvmInline
value class Seconds(val value: Int) {            // opakowanie Int bez dodatkowego obiektu
    init { require(value >= 0) { "Czas ujemny: $value" } }
    override fun toString() = "\${value / 60}:\${(value % 60).toString().padStart(2, '0')}"
}

class Playlist(val name: String) {
    private val tracks = mutableListOf<Track>()

    class Track(val title: String, val length: Seconds)   // zagnieżdżona: nie zna obiektu Playlist

    inner class Cursor {                                   // wewnętrzna: zna swój obiekt Playlist
        private var index = 0
        fun hasNext() = index < tracks.size
        fun next() = "$name: \${tracks[index++].title}"     // name i tracks z obiektu zewnętrznego
    }

    fun add(title: String, seconds: Int) { tracks += Track(title, Seconds(seconds)) }
    fun total() = Seconds(tracks.sumOf { it.length.value })
}

fun main() {
    val bonus = Playlist.Track("Bonus", Seconds(30))   // bez obiektu Playlist
    println("\${bonus.title} \${bonus.length}")

    val p = Playlist("Do nauki")
    p.add("Intro", 95)
    p.add("Fokus", 245)
    val c = p.Cursor()                                  // tylko z obiektu Playlist
    while (c.hasNext()) println(c.next())
    println(p.total())
    // val s: Seconds = 30                              // błąd: Int to nie Seconds
}
/* Output:
Bonus 0:30
Do nauki: Intro
Do nauki: Fokus
5:40
*/`,
    changes: [
        "Klasa zadeklarowana w innej klasie jest domyślnie zagnieżdżona: nie ma dostępu do właściwości obiektu zewnętrznego i tworzy się ją bez niego, `Playlist.Track(...)`. W Javie odpowiada jej `static class`.",
        "`inner class` ma ukryte odwołanie do obiektu zewnętrznego, więc może używać jego właściwości (`name`, `tracks`). Tworzy się ją z konkretnego obiektu: `p.Cursor()`. W Javie to klasa bez `static`, tworzona przez `p.new Cursor()`.",
        "Do obiektu zewnętrznego z klasy wewnętrznej można odwołać się jawnie: `this@Playlist`. W Javie: `Playlist.this`.",
        "`value class` (na JVM z adnotacją `@JvmInline`) opakowuje jedną wartość. Kompilator pilnuje typu (`Seconds` to nie `Int`), a w skompilowanym kodzie zwykle zostaje sam `Int`, bez dodatkowego obiektu.",
        "W `init` klasy wartościowej można sprawdzać poprawność, np. `require(value >= 0)`. Dzięki temu każda wartość `Seconds` w programie jest poprawna.",
        "Java nie ma klas wartościowych. Najbliżej jest `record`, ale to zwykły obiekt tworzony na stercie."
    ],
    traps: [
        { text: "Domyślne zachowanie jest odwrotne niż w Javie: w Kotlinie bez słowa `inner` klasa nie widzi obiektu zewnętrznego, a w Javie bez `static` widzi. Błąd „unresolved reference” do właściwości klasy zewnętrznej zwykle oznacza brak `inner`." },
        { text: "Obiekt klasy wewnętrznej trzyma odwołanie do obiektu zewnętrznego. Długo żyjący obiekt wewnętrzny (np. zapisany w liście gdzie indziej) nie pozwoli usunąć z pamięci całego obiektu zewnętrznego. Gdy dostęp nie jest potrzebny, nie dopisuj `inner`." },
        { text: "`value class` może mieć tylko jedną właściwość w konstruktorze głównym i nie może być `open`. Równość porównuje opakowaną wartość, a porównanie `===` jest dla nich zabronione." }
    ],
    extras: [
        {
            lang: "py",
            title: "Klasa w klasie w Pythonie",
            text: "W Pythonie klasa zadeklarowana w innej klasie to tylko nazwa w jej przestrzeni nazw, jak klasa zagnieżdżona w Kotlinie. Odpowiednika `inner` nie ma: obiekt zewnętrzny trzeba przekazać jawnie w konstruktorze.",
            code: `class Playlist:
    class Track:                         # zagnieżdżona: tylko przestrzeń nazw
        def __init__(self, title):
            self.title = title

    class Cursor:                        # nie ma „inner”: obiekt zewnętrzny trzeba przekazać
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

p = Playlist("Do nauki")
print(Playlist.Cursor(p).next())         # Do nauki: Intro`
        }
    ],
    exercise: {
        task: "Klasa `Step` chce korzystać z `count` i `name` obiektu `Counter`, ale się nie kompiluje. Dopisz jedno słowo, które to umożliwi.",
        expected: "kroki: 2\nkroki: 5",
        starter: `class Counter(val name: String) {
    var count = 0

    // dopisz jedno słowo, które pozwoli klasie Step korzystać z count i name
    class Step(val by: Int) {
        fun go() {
            count += by
            println("$name: $count")
        }
    }
}

fun main() {
    val c = Counter("kroki")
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
    val c = Counter("kroki")
    c.Step(2).go()
    c.Step(3).go()
}`
    },
    cheats: [
        { from: "java", src: "static class Track  (w klasie)", kt: "class Track  (w klasie)", note: "zagnieżdżona" },
        { from: "java", src: "class Cursor  (bez static, w klasie)", kt: "inner class Cursor", note: "wewnętrzna" },
        { from: "java", src: "outer.new Inner()", kt: "outer.Inner()", note: "" },
        { from: "java", src: "Outer.this", kt: "this@Outer", note: "" },
        { from: "java", src: "record Seconds(int value)", kt: "@JvmInline value class Seconds(val value: Int)", note: "bez dodatkowego obiektu" },
        { from: "py", src: "class A:  class B: ...", kt: "class A { class B }", note: "" }
    ],
    keywords: "klasa zagnieżdżona nested inner wewnętrzna static class this@ value class inline JvmInline opakowanie typ record"
});
