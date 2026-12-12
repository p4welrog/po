PORADNIKI.push({
    "id": "wzorce",
    "title": "Wzorce w kursie",
    "intro": "Wzorzec projektowy to nazwane, sprawdzone rozwiązanie powtarzającego się problemu. W kursie pojawia się kilka z nich, rozproszonych po wykładach IVa–VI. Ta strona zbiera je w jednym miejscu: jaki problem rozwiązują, jak wyglądają w Kotlinie i gdzie są omówione. Fragmenty kodu są celowo krótkie; pełne przykłady do uruchomienia są na stronach wykładów.",
    "sections": [
        {
            "title": "Strategia (Strategy)",
            "text": [
                "Problem: część zachowania ma być wymienna (sposób liczenia rabatu, kryterium sortowania lub wyszukiwania), bez `if`-ów i podklas dla każdej wersji. Rozwiązanie: zachowanie opisane interfejsem i przekazane w konstruktorze (kompozycja). W Kotlinie strategią może być po prostu lambda."
            ],
            "code": "fun interface DiscountPolicy {               // jedno zachowanie do wymiany\n    fun apply(price: Double): Double\n}\n\nclass Checkout(private val policy: DiscountPolicy) {\n    fun total(prices: List<Double>) = policy.apply(prices.sum())\n}",
            "lang": "kotlin",
            "after": [
                "Wynik: `Checkout(student).total(listOf(20.0, 30.0))` daje `25.0`."
            ],
            "links": [
                [
                    "Wykład IVa #59",
                    "#/wyklad/IVa/59"
                ],
                [
                    "Strategia z lambdą: IVa #60",
                    "#/wyklad/IVa/60"
                ],
                [
                    "Lekcja: Kompozycja i delegacja",
                    "#/lekcja/composition"
                ]
            ]
        },
        {
            "title": "Polecenie (Command)",
            "text": [
                "Problem: akcje (pozycje menu, operacje do cofnięcia, kolejka zadań) mają być obiektami, które można trzymać w liście i wykonać później. Rozwiązanie: wspólny interfejs z metodą `execute()`."
            ],
            "code": "interface Command {\n    val label: String\n    fun execute()\n}\n\nclass Menu(private val commands: List<Command>) {\n    fun show() = commands.forEachIndexed { i, c -> println(\"${i + 1}. ${c.label}\") }\n    fun choose(i: Int) = commands.getOrNull(i - 1)?.execute() ?: println(\"Nie ma opcji $i\")\n}\n\nclass SayHello : Command {\n    override val label = \"Przywitaj się\"\n    override fun execute() = println(\"Cześć!\")\n}",
            "lang": "kotlin",
            "after": [
                "Menu nie zna konkretnych akcji: dodanie nowej opcji to nowa klasa, bez zmian w `Menu`. Z operatorem `invoke` polecenie wywołuje się jak funkcję."
            ],
            "links": [
                [
                    "Wykład IVa #61–63",
                    "#/wyklad/IVa/61"
                ],
                [
                    "`invoke`: VI #15",
                    "#/wyklad/VI/15"
                ]
            ]
        },
        {
            "title": "Metoda szablonowa (Template Method)",
            "text": [
                "Problem: kilka klas wykonuje ten sam ciąg kroków, a różnią się tylko niektórymi. Rozwiązanie: klasa abstrakcyjna ustala przebieg w zwykłej (zamkniętej) metodzie, a kroki do uzupełnienia są abstrakcyjne lub otwarte."
            ],
            "code": "abstract class Report {\n    fun render() = \"${header()}\\n${body()}\\n---\"   // przebieg ustalony w klasie bazowej\n    protected open fun header() = \"RAPORT\"\n    protected abstract fun body(): String           // krok do uzupełnienia\n}\n\nclass SalesReport(private val items: Int) : Report() {\n    override fun body() = \"Sprzedano: $items szt.\"\n}",
            "lang": "kotlin",
            "after": [
                "`render()` jest domyślnie `final`, więc podklasa nie zmieni kolejności kroków, tylko ich treść."
            ],
            "links": [
                [
                    "Wykład IVa #30",
                    "#/wyklad/IVa/30"
                ],
                [
                    "Lekcja: Dziedziczenie",
                    "#/lekcja/inheritance"
                ]
            ]
        },
        {
            "title": "Metoda wytwórcza (Factory Method)",
            "text": [
                "Problem: obiekt można utworzyć na kilka sposobów albo trzeba wybrać jego klasę na podstawie danych, a sam konstruktor tego nie wyraża. Rozwiązanie: prywatny konstruktor i nazwane funkcje tworzące w obiekcie towarzyszącym."
            ],
            "code": "class Temperature private constructor(val kelvin: Double) {   // konstruktor ukryty\n    companion object {\n        fun celsius(c: Double) = Temperature(c + 273.15)\n        fun fahrenheit(f: Double) = Temperature((f - 32) * 5 / 9 + 273.15)\n    }\n}",
            "lang": "kotlin",
            "after": [
                "Nazwy `celsius` i `fahrenheit` mówią więcej niż dwa konstruktory z parametrem `Double`, których zresztą nie dałoby się przeciążyć."
            ],
            "links": [
                [
                    "Wykład IVb #40",
                    "#/wyklad/IVb/40"
                ],
                [
                    "Lekcja: object i obiekt towarzyszący",
                    "#/lekcja/objects"
                ]
            ]
        },
        {
            "title": "Repozytorium (Repository)",
            "text": [
                "Problem: logika programu i menu nie powinny wiedzieć, gdzie i jak są przechowywane dane (lista w pamięci, plik, baza). Rozwiązanie: interfejs z operacjami na danych i osobna klasa, która je realizuje."
            ],
            "code": "data class Note(val id: Int, val text: String)\n\ninterface NoteRepository {                     // reszta programu zna tylko ten interfejs\n    fun save(note: Note)\n    fun findById(id: Int): Note?\n    fun findAll(): List<Note>\n}\n\nclass InMemoryNoteRepository : NoteRepository {\n    private val notes = mutableMapOf<Int, Note>()\n    override fun save(note: Note) { notes[note.id] = note }\n    override fun findById(id: Int) = notes[id]\n    override fun findAll() = notes.values.sortedBy { it.id }\n}",
            "lang": "kotlin",
            "after": [
                "Dzięki interfejsowi w testach można podstawić zastępnik albo mock, a przechowywanie zmienić bez ruszania reszty programu."
            ],
            "links": [
                [
                    "Wykład V #43",
                    "#/wyklad/V/43"
                ],
                [
                    "Lekcja: Testy jednostkowe",
                    "#/lekcja/testing"
                ]
            ]
        },
        {
            "title": "Dekorator (Decorator)",
            "text": [
                "Problem: do istniejącego obiektu trzeba dodać zachowanie (dziennik, licznik, sprawdzanie uprawnień), nie zmieniając jego klasy. Rozwiązanie: opakowanie, które implementuje ten sam interfejs, przekazuje wywołania dalej i dodaje swoje. W Kotlinie przekazywanie generuje `by`."
            ],
            "links": [
                [
                    "Lekcja: Kompozycja i delegacja (`LoggingStorage`)",
                    "#/lekcja/composition"
                ],
                [
                    "Wykład IVb #5",
                    "#/wyklad/IVb/5"
                ]
            ]
        },
        {
            "title": "Obserwator (Observer)",
            "text": [
                "Problem: kilka części programu ma reagować na zmianę jednego obiektu, a obiekt nie powinien ich znać. Rozwiązanie: lista słuchaczy powiadamianych po każdej zmianie."
            ],
            "code": "class Thermometer {\n    private val listeners = mutableListOf<(Double) -> Unit>()\n    fun onChange(listener: (Double) -> Unit) { listeners += listener }\n\n    var value = 20.0\n        set(v) { field = v; listeners.forEach { it(v) } }   // powiadom obserwatorów\n}",
            "lang": "kotlin",
            "after": [
                "Dla jednej właściwości to samo daje `Delegates.observable`."
            ],
            "links": [
                [
                    "Lekcja: Delegowane właściwości",
                    "#/lekcja/delegated-properties"
                ],
                [
                    "Wykład VI #9",
                    "#/wyklad/VI/9"
                ]
            ]
        },
        {
            "title": "Singleton",
            "text": [
                "Problem: w programie ma istnieć dokładnie jeden obiekt danego rodzaju (konfiguracja, licznik identyfikatorów). W Kotlinie to po prostu `object`.",
                "Uwaga: Singleton bywa nadużywany, bo działa jak zmienna globalna i utrudnia testowanie. W projekcie zaliczeniowym sam Singleton nie spełnia wymagania o wzorcu projektowym."
            ],
            "code": "object IdGenerator {\n    private var next = 1\n    fun nextId() = next++\n}",
            "lang": "kotlin",
            "links": [
                [
                    "Wykład IVb #30",
                    "#/wyklad/IVb/30"
                ],
                [
                    "Lekcja: object i obiekt towarzyszący",
                    "#/lekcja/objects"
                ]
            ]
        },
        {
            "title": "Gdzie czytać dalej",
            "text": [
                "Opisy wzorców z przykładami w wielu językach, po polsku: refactoring.guru/pl/design-patterns. Klasyczne źródło: E. Gamma i in., „Wzorce projektowe” (tzw. Banda Czworga)."
            ]
        }
    ]
});
