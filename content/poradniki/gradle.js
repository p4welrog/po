PORADNIKI.push({
    "id": "gradle",
    "title": "Projekt w Gradle i IntelliJ",
    "intro": "Od laboratorium 9 i w projekcie kod nie mieści się w jednym pliku: są pakiety, testy w osobnym katalogu i zależności, takie jak MockK. Ten poradnik zbiera to, czego potrzeba, żeby taki projekt założyć, zbudować i uruchomić. Przykładowy projekt z poradnika zbudowano i przetestowano w Gradle 8.14 z Kotlinem 2.2.21.",
    "sections": [
        {
            "title": "Nowy projekt",
            "text": [
                "W IntelliJ IDEA: „New Project” → „Kotlin”, jako system budowania wybierz „Gradle” z językiem konfiguracji „Kotlin” (plik `build.gradle.kts`), JDK 21. IntelliJ utworzy szkielet z katalogami i skryptem `gradlew`.",
                "Projekt otwieraj zawsze przez katalog z plikiem `settings.gradle.kts`, a nie przez pojedynczy plik `.kt`. Po każdej zmianie w `build.gradle.kts` kliknij ikonę odświeżenia Gradle („Load Gradle Changes”), żeby IntelliJ pobrał zależności."
            ]
        },
        {
            "title": "Układ katalogów",
            "text": [
                "Kod programu leży w `src/main/kotlin`, testy w `src/test/kotlin`. Katalogi wewnątrz odpowiadają pakietom."
            ],
            "code": "biblioteka/\n├── settings.gradle.kts          nazwa projektu\n├── build.gradle.kts             wtyczki, zależności, klasa główna\n├── gradlew, gradlew.bat         Gradle bez instalacji (wrapper)\n└── src/\n    ├── main/kotlin/\n    │   ├── app/Main.kt          package app\n    │   └── model/Book.kt        package model\n    └── test/kotlin/\n        └── model/BookTest.kt    package model (ten sam co testowana klasa)",
            "lang": "plaintext"
        },
        {
            "title": "Plik `build.gradle.kts`",
            "text": [
                "Minimalna konfiguracja z testami, MockK i uruchamianiem programu:"
            ],
            "code": "plugins {\n    kotlin(\"jvm\") version \"2.2.21\"\n    application\n}\n\nrepositories {\n    mavenCentral()\n}\n\ndependencies {\n    testImplementation(kotlin(\"test\"))\n    testImplementation(\"io.mockk:mockk:1.14.11\")\n}\n\nkotlin {\n    jvmToolchain(21)\n}\n\napplication {\n    mainClass.set(\"app.MainKt\")      // plik app/Main.kt → klasa app.MainKt\n}\n\ntasks.test {\n    useJUnitPlatform()\n}",
            "lang": "kotlin",
            "after": [
                "Wtyczka `application` dodaje zadanie `run`. W `mainClass` podaje się pakiet i nazwę pliku z dopiskiem `Kt`: funkcja `main` z pliku `app/Main.kt` trafia do klasy `app.MainKt`."
            ]
        },
        {
            "title": "Pakiety i importy",
            "text": [
                "Pierwsza linia pliku to deklaracja pakietu. Klasy z innego pakietu trzeba zaimportować. Typowy podział w projekcie to `model` (klasy danych), `repository` (przechowywanie), `service` (logika) i `ui` (menu)."
            ],
            "code": "package app\n\nimport model.Book\n\nfun main(args: Array<String>) {\n    val now = args.firstOrNull()?.toIntOrNull() ?: 2026\n    val book = Book(\"Solaris\", 1961)\n    println(\"${book.title}: ${book.age(now)} lat\")\n}",
            "lang": "kotlin",
            "links": [
                [
                    "Lekcja: Widoczność i akcesory (`internal`, `private` w pliku)",
                    "#/lekcja/visibility"
                ],
                [
                    "Wykład IIa: pakiety",
                    "#/wyklad/IIa"
                ]
            ]
        },
        {
            "title": "Uruchamianie i argumenty programu",
            "list": [
                "Z IntelliJ: zielona strzałka przy `fun main`. Argumenty podaje się w „Run → Edit Configurations → Program arguments”.",
                "Z terminala: `./gradlew run`, a z argumentami `./gradlew run --args=\"2030 --verbose\"` (w Windows `gradlew.bat`).",
                "Argumenty trafiają do `main(args: Array<String>)`. Sprawdzaj ich liczbę i format: `args.getOrNull(0)?.toIntOrNull()` zamiast `args[0].toInt()`.",
                "Wczytywanie z klawiatury (`readln()`, `readLine()`) działa w IntelliJ od razu, a w `./gradlew run` dopiero po dopisaniu do `build.gradle.kts` fragmentu poniżej."
            ],
            "code": "tasks.named<JavaExec>(\"run\") {\n    standardInput = System.`in`      // readln() działa także w ./gradlew run\n}",
            "lang": "kotlin",
            "links": [
                [
                    "Lekcja: Wczytywanie danych",
                    "#/lekcja/input"
                ]
            ]
        },
        {
            "title": "Testy",
            "text": [
                "Test w `src/test/kotlin` z adnotacją `@Test` z `kotlin.test`:"
            ],
            "code": "package model\n\nimport kotlin.test.Test\nimport kotlin.test.assertEquals\nimport kotlin.test.assertFailsWith\n\nclass BookTest {\n    @Test\n    fun `wiek liczony od roku wydania`() {\n        assertEquals(65, Book(\"Solaris\", 1961).age(2026))\n    }\n\n    @Test\n    fun `pusty tytuł jest odrzucany`() {\n        assertFailsWith<IllegalArgumentException> { Book(\" \", 2000) }\n    }\n}",
            "lang": "kotlin",
            "list": [
                "Uruchamianie: zielona strzałka przy klasie testowej albo `./gradlew test`.",
                "Raport w przeglądarce: `build/reports/tests/test/index.html` (zrzut tego raportu można dołączyć do sprawozdania).",
                "Komunikat „No tests found” zwykle oznacza brak `useJUnitPlatform()` w `tasks.test`."
            ],
            "links": [
                [
                    "Lekcja: Testy jednostkowe",
                    "#/lekcja/testing"
                ]
            ]
        },
        {
            "title": "Dziennik zdarzeń do pliku",
            "text": [
                "Standardowe `java.util.logging` wystarczy, żeby zapisywać dziennik do pliku i nie mieszać go z menu na konsoli:"
            ],
            "code": "import java.util.logging.FileHandler\nimport java.util.logging.Level\nimport java.util.logging.Logger\nimport java.util.logging.SimpleFormatter\n\nval log: Logger = Logger.getLogger(\"app\").apply {\n    useParentHandlers = false                       // nie wypisuj na konsolę\n    addHandler(FileHandler(\"app.log\", true).apply { // true: dopisuj do pliku\n        formatter = SimpleFormatter()\n    })\n}",
            "lang": "kotlin",
            "after": [
                "Plik `app.log` powstaje w katalogu roboczym: przy `./gradlew run` to katalog projektu. Przy `FileHandler` biblioteka tworzy też plik blokady `app.log.lck`, który znika po zakończeniu programu."
            ],
            "links": [
                [
                    "Lekcja: Zapobieganie awariom",
                    "#/lekcja/failures"
                ]
            ]
        },
        {
            "title": "Dokumentacja KDoc",
            "text": [
                "Komentarz `/** ... */` nad klasą lub funkcją to KDoc. IntelliJ pokazuje go po najechaniu na nazwę (Ctrl+Q / F1). Pisz go dla interfejsów, klas abstrakcyjnych i metod o nieoczywistym działaniu, a nie dla każdego gettera."
            ],
            "code": "package model\n\n/**\n * Książka w katalogu.\n *\n * @property title tytuł, nie może być pusty\n * @property year rok wydania\n */\ndata class Book(val title: String, val year: Int) {\n    init {\n        require(title.isNotBlank()) { \"Pusty tytuł\" }\n    }\n\n    /**\n     * Zwraca wiek książki w latach.\n     *\n     * @param now bieżący rok\n     * @return liczba lat od wydania\n     * @throws IllegalArgumentException gdy [now] jest wcześniejszy niż [year]\n     */\n    fun age(now: Int): Int {\n        require(now >= year) { \"Rok $now przed wydaniem ($year)\" }\n        return now - year\n    }\n}",
            "lang": "kotlin"
        },
        {
            "title": "Diagram klas UML",
            "text": [
                "Jak zapisać w UML to, co jest w kodzie Kotlina:"
            ],
            "list": [
                "widoczność: `+` public, `-` private, `#` protected, `~` internal (pakiet);",
                "właściwość `val title: String` → `- title: String {readOnly}` lub `+ title: String`; metoda `fun age(now: Int): Int` → `+ age(now: Int): Int`;",
                "klasa abstrakcyjna i metoda abstrakcyjna: nazwa kursywą albo `{abstract}`; interfejs: `«interface»`;",
                "dziedziczenie (`: Employee(...)`): linia ciągła z pustym trójkątem przy nadklasie;",
                "implementacja interfejsu: linia przerywana z pustym trójkątem;",
                "kompozycja (część nie istnieje bez całości, tworzona w środku): pełny romb przy całości; agregacja lub asocjacja, gdy obiekt przychodzi z zewnątrz: pusty romb lub zwykła linia."
            ],
            "code": "@startuml\ninterface NoteRepository {\n  + save(note: Note)\n  + findById(id: Int): Note?\n}\nclass InMemoryNoteRepository\nclass NoteService {\n  + add(text: String): Note\n}\nclass Note {\n  + id: Int\n  + text: String\n}\nclass Attachment {\n  + fileName: String\n}\nNoteRepository <|.. InMemoryNoteRepository\nNoteService o-- NoteRepository\nInMemoryNoteRepository o-- \"0..*\" Note\nNote *-- \"0..*\" Attachment\n@enduml",
            "lang": "plaintext",
            "after": [
                "Diagram powyżej zapisano tekstem w PlantUML (wtyczka do IntelliJ): `<|..` to implementacja interfejsu, `o--` agregacja, `*--` kompozycja, `<|--` dziedziczenie. Można też rysować w dowolnym programie graficznym."
            ],
            "links": [
                [
                    "Wykład IIa: diagramy klas UML",
                    "#/wyklad/IIa"
                ]
            ]
        },
        {
            "title": "Najczęstsze kłopoty",
            "list": [
                "„Unresolved reference: test” lub „mockk” – brak zależności w `build.gradle.kts` albo IntelliJ nie przeładował Gradle.",
                "„Could not find or load main class” – zła nazwa w `mainClass` (brak pakietu albo dopisku `Kt`).",
                "Klasa „nie widzi” innej klasy – brak `import` albo plik leży w innym pakiecie, niż deklaruje.",
                "Testy przechodzą w IntelliJ, a nie przez `./gradlew test` (lub odwrotnie) – testy zależą od kolejności albo od plików w katalogu roboczym.",
                "Błąd wersji JDK – w IntelliJ: „File → Project Structure → SDK” oraz „Settings → Build Tools → Gradle → Gradle JVM” ustawione na tę samą wersję."
            ]
        }
    ]
});
