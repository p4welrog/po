LESSONS.push({
    id: "composition",
    track: "oop",
    title: "Kompozycja i delegacja",
    lecture: "IVa, IVb",
    labs: "lab 10, projekt",
    atom: ["Composition", "Class Delegation"],
    intro: "Dziedziczenie wyraża relację „jest” (programista jest pracownikiem). Częściej potrzebna jest relacja „ma”: notatnik ma magazyn danych. To kompozycja: obiekt trzyma inny obiekt jako właściwość i korzysta z jego metod. Kotlin dodaje do tego delegację `by`, która oszczędza pisania metod przekazujących.",
    java: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

interface Storage {
    void save(String key, String value);
    String load(String key);
    int count();
}

class MemoryStorage implements Storage {
    private final Map<String, String> data = new HashMap<>();
    @Override public void save(String key, String value) { data.put(key, value); }
    @Override public String load(String key) { return data.get(key); }
    @Override public int count() { return data.size(); }
}

class Notes {
    private final Storage storage;

    public Notes(Storage storage) { this.storage = storage; }

    public void add(String title, String text) { storage.save(title, text); }
    public String read(String title) {
        String text = storage.load(title);
        return text != null ? text : "(brak notatki)";
    }
}

class LoggingStorage implements Storage {
    private final Storage inner;
    private final List<String> log = new ArrayList<>();

    public LoggingStorage(Storage inner) { this.inner = inner; }

    public List<String> getLog() { return log; }

    @Override public void save(String key, String value) {
        log.add("zapis: " + key);
        inner.save(key, value);
    }

    // to Kotlin generuje sam dzięki „by inner”
    @Override public String load(String key) { return inner.load(key); }
    @Override public int count() { return inner.count(); }
}

public class Main {
    public static void main(String[] args) {
        LoggingStorage storage = new LoggingStorage(new MemoryStorage());
        Notes notes = new Notes(storage);
        notes.add("zakupy", "mleko");
        notes.add("lab", "zadanie 10");
        System.out.println(notes.read("lab"));
        System.out.println(notes.read("urlop"));
        System.out.println(storage.count());
        System.out.println(storage.getLog());
    }
}`,
    kt: `// Kompozycja/Storage.kt

interface Storage {
    fun save(key: String, value: String)
    fun load(key: String): String?
    fun count(): Int
}

class MemoryStorage : Storage {
    private val data = mutableMapOf<String, String>()
    override fun save(key: String, value: String) { data[key] = value }
    override fun load(key: String) = data[key]
    override fun count() = data.size
}

// kompozycja: Notes MA magazyn i udostępnia tylko własne metody
class Notes(private val storage: Storage) {
    fun add(title: String, text: String) = storage.save(title, text)
    fun read(title: String) = storage.load(title) ?: "(brak notatki)"
}

// delegacja: LoggingStorage JEST magazynem; czego nie nadpisze, przekazuje do inner
class LoggingStorage(private val inner: Storage) : Storage by inner {
    val log = mutableListOf<String>()

    override fun save(key: String, value: String) {
        log += "zapis: $key"
        inner.save(key, value)
    }
}

fun main() {
    val storage = LoggingStorage(MemoryStorage())
    val notes = Notes(storage)             // LoggingStorage to też Storage
    notes.add("zakupy", "mleko")
    notes.add("lab", "zadanie 10")
    println(notes.read("lab"))
    println(notes.read("urlop"))
    println(storage.count())               // load i count: wygenerowane przez by
    println(storage.log)
    // notes.storage.count()               // błąd: magazyn jest prywatny
}
/* Output:
zadanie 10
(brak notatki)
2
[zapis: zakupy, zapis: lab]
*/`,
    changes: [
        "Kompozycja: `Notes` ma prywatną właściwość `storage` i używa jej metod. Z zewnątrz widać tylko `add` i `read`, a nie całe API magazynu.",
        "Zależność opisana interfejsem `Storage` pozwala podmienić magazyn (np. na zapis do pliku) bez zmian w `Notes`. Na tym samym opiera się zastępowanie zależności w testach.",
        "`class LoggingStorage(...) : Storage by inner` każe kompilatorowi wygenerować wszystkie metody interfejsu `Storage`, które przekazują wywołanie do `inner`. Nadpisuje się tylko te, które mają działać inaczej, tu `save`.",
        "W Javie każdą metodę przekazującą trzeba napisać ręcznie. Przy interfejsie z kilkunastoma metodami to dużo powtarzalnego kodu.",
        "Delegować można tylko interfejs, nie klasę. Obiekt z `by` nadal jest typu `Storage`, więc można go przekazać tam, gdzie oczekiwany jest `Storage`.",
        "Opakowanie, które dodaje zachowanie i przekazuje resztę dalej, to wzorzec Dekorator. Tu dodaje dziennik zapisów.",
        "Kiedy co? Dziedziczenie, gdy podklasa naprawdę jest szczególnym przypadkiem nadklasy i może jej używać każdy, kto oczekuje nadklasy. Kompozycja, gdy chcesz użyć cudzej funkcjonalności albo ukryć jej część. Zasada: przedkładaj kompozycję nad dziedziczenie."
    ],
    traps: [
        { text: "Obiekt, do którego się deleguje, nie wie o nadpisaniach. Gdyby `MemoryStorage` miała metodę `saveAll`, która wewnątrz woła `save`, wołałaby swoją wersję, a nie `LoggingStorage.save`, więc taki zapis nie trafi do dziennika. Przy dziedziczeniu byłoby odwrotnie." },
        { text: "Dziedziczenie po klasie z biblioteki tylko dla jej metod (np. `class Notes : HashMap<String, String>()`) udostępnia wszystkie jej metody publiczne, także `clear()` i `remove()`. Każdy może wtedy ominąć reguły klasy." },
        { text: "W UML kompozycja (pełny romb) oznacza, że część nie istnieje bez całości. Magazyn przekazany z zewnątrz do `Notes` i używany też gdzie indziej to raczej asocjacja lub agregacja." }
    ],
    extras: [
        {
            lang: "py",
            title: "Delegacja przez __getattr__",
            text: "Python nie ma odpowiednika `by`, ale delegację można zapisać dynamicznie. `__getattr__` jest wywoływane dla atrybutów, których obiekt sam nie ma, i przekazuje je do `inner`. Wygodne, ale bez kontroli kompilatora: literówka w nazwie metody wyjdzie dopiero w czasie działania.",
            code: `class MemoryStorage:
    def __init__(self):
        self.data = {}
    def save(self, key, value):
        self.data[key] = value
    def load(self, key):
        return self.data.get(key)
    def count(self):
        return len(self.data)

class LoggingStorage:
    def __init__(self, inner):
        self.inner = inner
        self.log = []

    def save(self, key, value):
        self.log.append(f"zapis: {key}")
        self.inner.save(key, value)

    def __getattr__(self, name):         # wołane dla atrybutów, których brak
        return getattr(self.inner, name)

s = LoggingStorage(MemoryStorage())
s.save("lab", "zadanie 10")
print(s.load("lab"), s.count())          # zadanie 10 1
print(s.log)                             # ['zapis: lab']`
        }
    ],
    exercise: {
        task: "Dopisz klasę `LoudGreeter`, która przyjmuje w konstruktorze obiekt `Greeter`, deleguje do niego interfejs przez `by` i nadpisuje tylko `hello`: wynik ma być wielkimi literami, z wykrzyknikiem na końcu.",
        expected: "DZIEŃ DOBRY, ALA!\nDo widzenia, Ala",
        starter: `interface Greeter {
    fun hello(name: String): String
    fun bye(name: String): String
}

class PoliteGreeter : Greeter {
    override fun hello(name: String) = "Dzień dobry, $name"
    override fun bye(name: String) = "Do widzenia, $name"
}

// dopisz klasę LoudGreeter(inner: Greeter), która deleguje Greeter do inner (by)
// i nadpisuje tylko hello: wynik wielkimi literami, z "!" na końcu

fun main() {
    val g: Greeter = LoudGreeter(PoliteGreeter())
    println(g.hello("Ala"))
    println(g.bye("Ala"))
}`,
        solution: `interface Greeter {
    fun hello(name: String): String
    fun bye(name: String): String
}

class PoliteGreeter : Greeter {
    override fun hello(name: String) = "Dzień dobry, $name"
    override fun bye(name: String) = "Do widzenia, $name"
}

class LoudGreeter(private val inner: Greeter) : Greeter by inner {
    override fun hello(name: String) = inner.hello(name).uppercase() + "!"
}

fun main() {
    val g: Greeter = LoudGreeter(PoliteGreeter())
    println(g.hello("Ala"))
    println(g.bye("Ala"))
}`
    },
    cheats: [
        { from: "java", src: "private final Engine engine;  (pole)", kt: "private val engine: Engine", note: "kompozycja" },
        { from: "java", src: "public int count() { return inner.count(); }", kt: "class X(inner: Storage) : Storage by inner", note: "metody przekazujące generuje kompilator" },
        { from: "java", src: "class Notes extends HashMap<...>", kt: "class Notes(private val data: MutableMap<...>)", note: "„ma” zamiast „jest”" },
        { from: "py", src: "def __getattr__(self, name): return getattr(self.inner, name)", kt: ": Interfejs by inner", note: "" }
    ],
    keywords: "kompozycja composition delegacja delegation by ma jest has-a is-a dekorator decorator przekazywanie forwarding interfejs zależność"
});
