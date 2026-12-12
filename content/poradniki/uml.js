PORADNIKI.push({
    "id": "uml",
    "title": "Diagramy klas UML",
    "intro": "Diagram klas trzeba oddać na każdym laboratorium i w projekcie. Ten poradnik pokazuje, jak przełożyć kod Kotlina na UML: zapis klasy, widoczność, dziedziczenie, relacje między klasami, krotności i typowe błędy. Wszystkie przykłady dotyczą aplikacji z playlistami. Kod skompilowano w Kotlinie 2.2.21, a diagramy narysowano w PlantUML (kod źródłowy na końcu).",
    "sections": [
        {
            "title": "Klasa: trzy przegródki",
            "text": [
                "Prostokąt klasy ma trzy części: nazwę, atrybuty i operacje. Atrybut zapisuje się jako `widoczność nazwa: Typ`, a operację jako `widoczność nazwa(parametry): Typ`. Poniżej diagram i kod tej samej klasy."
            ],
            "fig": {
                "src": "content/poradniki/uml/klasa.svg",
                "alt": "Klasa Track z atrybutami title, durationSec, rating, plays, cache i operacjami play, formatted",
                "caption": "Klasa Track"
            },
            "code": "class Track(\n    val title: String,\n    val durationSec: Int,\n    rating: Int,\n) {\n    var rating: Int = rating\n        set(value) {\n            require(value in 0..5) { \"Ocena 0–5\" }\n            field = value\n        }\n    var plays: Int = 0\n        private set\n    private var cache: ByteArray? = null\n\n    fun play() {\n        plays++\n    }\n\n    fun formatted(): String = \"$title (${durationSec / 60}:${(durationSec % 60).toString().padStart(2, '0')})\"\n}",
            "notes": [
                "`val title: String` → `+ title: String {readOnly}`.",
                "`rating: Int` w nawiasie konstruktora (bez `val` ani `var`) to tylko parametr. Atrybutem jest właściwość `var rating` → `+ rating: Int`. Setter z walidacją nie zmienia zapisu.",
                "`var plays` z `private set` → `+ plays: Int {readOnly}`, bo z zewnątrz można ją tylko czytać.",
                "`private var cache: ByteArray?` → `- cache: ByteArray?`. Znak `?` zostaje w typie.",
                "Getterów i setterów nie rysuje się jako osobnych operacji, bo w Kotlinie właściwość to jeden atrybut. Konstruktora zwykle też się nie rysuje.",
                "Typ zwracany `Unit` się pomija: `+ play()`."
            ],
            "links": [
                [
                    "Lekcja: Klasy i obiekty",
                    "#/lekcja/classes"
                ],
                [
                    "Lekcja: Widoczność i akcesory",
                    "#/lekcja/visibility"
                ]
            ]
        },
        {
            "title": "Widoczność i inne oznaczenia",
            "list": [
                "`+` public (domyślna w Kotlinie), `-` private, `#` protected, `~` pakiet (w Kotlinie najbliżej jest `internal`).",
                "`{readOnly}` – właściwość `val` albo właściwość z `private set`.",
                "Kursywa – klasa abstrakcyjna i metoda abstrakcyjna. Na papierze, gdzie kursywę trudno odróżnić, można dopisać `{abstract}`.",
                "Podkreślenie – składowa statyczna. W Kotlinie odpowiadają jej składowe `companion object`.",
                "Stereotyp w cudzysłowie francuskim nad nazwą: `«interface»`, `«enumeration»`. Dla `data class` i `object` UML nie ma osobnego symbolu; można dopisać stereotyp, np. `«data»`.",
                "Typy pisze się tak jak w Kotlinie: `Int`, `String`, `List<Track>`, `Track?`, a nie `int` czy `string`.",
                "Na diagram klasy nie trafiają funkcje rozszerzające, funkcje najwyższego poziomu ani `main`, bo nie należą do żadnej klasy."
            ]
        },
        {
            "title": "Dziedziczenie, interfejsy i wyliczenia",
            "fig": {
                "src": "content/poradniki/uml/hierarchia.svg",
                "alt": "Interfejs Playable, abstrakcyjna klasa MediaItem, klasy Track i Podcast oraz wyliczenie Genre",
                "caption": "Hierarchia klas"
            },
            "code": "interface Playable {\n    fun play()\n}\n\nenum class Genre { ROCK, JAZZ, CLASSICAL }\n\nabstract class MediaItem(val title: String, protected var durationSec: Int) {\n    abstract fun describe(): String\n}\n\nclass Track(\n    title: String,\n    durationSec: Int,\n    val artist: String,\n    val genre: Genre,\n) : MediaItem(title, durationSec), Playable {\n    override fun describe(): String = \"$artist – $title ($genre)\"\n    override fun play() = println(\"Gram: $title\")\n}\n\nclass Podcast(title: String, durationSec: Int, val episode: Int) : MediaItem(title, durationSec) {\n    override fun describe(): String = \"$title, odcinek $episode\"\n}",
            "notes": [
                "`: MediaItem(...)` → generalizacja: linia ciągła z pustym trójkątem przy nadklasie.",
                "`: Playable` → realizacja: linia przerywana z pustym trójkątem przy interfejsie.",
                "Podklasa pokazuje tylko to, co dodaje albo nadpisuje. `title` jest w `MediaItem`, więc nie powtarza się go w `Track`. Nadpisane `describe()` i `play()` są w `Track` ponownie, już nie kursywą.",
                "`#durationSec` to właściwość `protected`.",
                "Stałe wyliczenia wpisuje się w drugą przegródkę.",
                "Pole `genre: Genre` jest narysowane strzałką z nazwą roli `+genre`, a nie jako atrybut. Wyjaśnia to następna sekcja."
            ],
            "links": [
                [
                    "Lekcja: Dziedziczenie",
                    "#/lekcja/inheritance"
                ],
                [
                    "Lekcja: Interfejsy",
                    "#/lekcja/interfaces"
                ],
                [
                    "Lekcja: Wyliczenia",
                    "#/lekcja/enums"
                ]
            ]
        },
        {
            "title": "Relacje: asocjacja, agregacja, kompozycja, zależność",
            "text": [
                "Pole, którego typem jest inna klasa z tego samego modelu, rysuje się linią, a nie atrybutem. Rodzaj linii zależy od tego, kto tworzy obiekt i czy obiekt może istnieć osobno. Przy końcu linii stoją nazwa roli (nazwa pola z widocznością) i krotność."
            ],
            "fig": {
                "src": "content/poradniki/uml/relacje.svg",
                "alt": "Folder agreguje Playlist, Playlist składa się z PlaylistEntry, PlaylistEntry wskazuje Track, Track wskazuje Artist, Player zależy od Track",
                "caption": "Relacje między klasami"
            },
            "code": "class Artist(val name: String)\n\nclass Track(val title: String, val artists: List<Artist>) {\n    init {\n        require(artists.isNotEmpty()) { \"Utwór ma co najmniej jednego wykonawcę\" }\n    }\n}\n\nclass PlaylistEntry(val track: Track, val addedAt: Long)\n\nclass Playlist(var name: String) {\n    private val entries = mutableListOf<PlaylistEntry>()   // kompozycja: pozycje tworzy sama lista\n\n    fun add(t: Track) {\n        entries += PlaylistEntry(t, System.currentTimeMillis())\n    }\n}\n\nclass Folder(var name: String) {\n    private val playlists = mutableListOf<Playlist>()       // agregacja: lista przychodzi z zewnątrz\n\n    fun add(p: Playlist) {\n        playlists += p\n    }\n}\n\nclass Player {\n    fun play(t: Track) = println(\"Gram: ${t.title}\")     // zależność: Track tylko jako parametr\n}",
            "notes": [
                "Kompozycja, pełny romb przy całości: `Playlist` sama tworzy obiekty `PlaylistEntry` w `add` i nikomu ich nie wydaje. Pozycja bez listy nie ma sensu.",
                "Agregacja, pusty romb przy całości: `Folder` dostaje gotową `Playlist` z zewnątrz. Playlistę można przenieść do innego folderu i istnieje bez niego.",
                "Asocjacja, linia ciągła: `PlaylistEntry` zna swój `Track`. Strzałka pokazuje kierunek nawigacji: pozycja zna utwór, ale utwór nie wie, na jakich listach jest.",
                "Zależność, linia przerywana ze strzałką: `Player` używa `Track` tylko jako parametru i nie przechowuje go w polu.",
                "Romb stoi zawsze po stronie całości, nie części."
            ],
            "links": [
                [
                    "Lekcja: Kompozycja i delegacja",
                    "#/lekcja/composition"
                ]
            ]
        },
        {
            "title": "Krotności",
            "text": [
                "Krotność mówi, ile obiektów po danej stronie linii przypada na jeden obiekt po drugiej stronie. Pisze się ją przy klasie, której dotyczy."
            ],
            "list": [
                "`1` – dokładnie jeden: pole typu `Track`.",
                "`0..1` – zero albo jeden: pole typu `Track?`.",
                "`*` lub `0..*` – dowolnie wiele: `List<Track>`, `MutableList`, `Set`, `Map`.",
                "`1..*` – co najmniej jeden: lista sprawdzana przez `require(artists.isNotEmpty())`.",
                "`2..4` – zakres od–do.",
                "Na diagramie relacji `Folder 0..1 ◇── 0..* Playlist` czyta się tak: folder ma dowolnie wiele playlist, a playlista jest w co najwyżej jednym folderze."
            ]
        },
        {
            "title": "Klasy generyczne",
            "text": [
                "Parametr typu rysuje się w przerywanym prostokącie w prawym górnym rogu klasy. Wewnątrz klasy `T` występuje jak zwykły typ."
            ],
            "fig": {
                "src": "content/poradniki/uml/generyk.svg",
                "alt": "Klasa Queue z parametrem typu T",
                "caption": "Klasa generyczna Queue<T>"
            },
            "code": "class Queue<T> {\n    private val items = mutableListOf<T>()\n    val size: Int get() = items.size\n\n    fun enqueue(item: T) {\n        items.add(item)\n    }\n\n    fun dequeue(): T? = items.removeFirstOrNull()\n}",
            "links": [
                [
                    "Lekcja: Typy generyczne",
                    "#/lekcja/generics"
                ]
            ]
        },
        {
            "title": "Typowe błędy",
            "list": [
                "Romb po stronie części zamiast całości.",
                "Pole typu klasy narysowane dwa razy: jako atrybut `entries: List<PlaylistEntry>` i jako linia. Wystarczy linia z nazwą roli.",
                "Kompozycja tam, gdzie obiekt przychodzi z zewnątrz (parametr konstruktora lub metody, obiekt współdzielony). Wtedy właściwa jest agregacja albo asocjacja.",
                "Dziedziczenie narysowane zwykłą strzałką albo pełnym trójkątem. Właściwy jest pusty trójkąt.",
                "Implementacja interfejsu linią ciągłą. Właściwa jest przerywana.",
                "Linia ciągła do klasy, która występuje tylko jako parametr metody. Właściwa jest zależność (linia przerywana).",
                "Brak krotności przy listach i polach nullable.",
                "Klasa lub metoda abstrakcyjna bez kursywy, interfejs bez `«interface»`.",
                "Gettery i settery dla każdej właściwości, parametry konstruktora bez `val`/`var` jako atrybuty, funkcje rozszerzające wewnątrz klasy.",
                "Atrybuty odziedziczone powtórzone w podklasie.",
                "Typy z C lub Javy (`int`, `string`, `ArrayList`) zamiast typów Kotlina.",
                "Diagram, który nie zgadza się z kodem. Po zmianie klasy (np. nowej metodzie albo nowym polu) diagram trzeba poprawić."
            ]
        },
        {
            "title": "Rysowanie w PlantUML",
            "text": [
                "Diagram można narysować w dowolnym programie (np. draw.io) albo zapisać tekstem w PlantUML. Tekst łatwo poprawić razem z kodem i trzymać w repozytorium. PlantUML działa w IntelliJ (wtyczka „PlantUML Integration”) i na stronie plantuml.com. Kod diagramu relacji z tego poradnika:"
            ],
            "code": "@startuml\n!pragma layout smetana\nhide circle\nhide empty members\nskinparam classAttributeIconSize 0\nclass Folder {\n  + name: String\n  + add(p: Playlist)\n}\nclass Playlist {\n  + name: String\n  + add(t: Track)\n}\nclass PlaylistEntry {\n  + addedAt: Long {readOnly}\n}\nclass Track {\n  + title: String {readOnly}\n}\nclass Artist {\n  + name: String {readOnly}\n}\nclass Player {\n  + play(t: Track)\n}\nFolder \"0..1\" o-- \"-playlists\\n0..*\" Playlist\nPlaylist \"1\" *-- \"-entries\\n0..*\" PlaylistEntry\nPlaylistEntry --> \"+track\\n1\" Track\nTrack --> \"+artists\\n1..*\" Artist\nPlayer ..> Track\n@enduml",
            "lang": "plaintext",
            "notes": [
                "`<|--` dziedziczenie, `<|..` implementacja interfejsu, `-->` asocjacja, `o--` agregacja, `*--` kompozycja, `..>` zależność.",
                "Krotność i nazwę roli pisze się w cudzysłowie przy klasie, której dotyczą. `\\n` łamie wiersz.",
                "`skinparam classAttributeIconSize 0` pokazuje widoczność jako znaki `+ - #` zamiast kolorowych ikon, a `hide circle` usuwa kółko z literą przy nazwie.",
                "`!pragma layout smetana` układa diagram bez instalowania Graphviz. Bez tej linii wtyczka może zgłosić brak programu `dot`.",
                "Klasa abstrakcyjna: `abstract class MediaItem`, metoda abstrakcyjna: `+ {abstract} describe(): String`, interfejs: `interface Playable`, wyliczenie: `enum Genre`, klasa generyczna: `class \"Queue<T>\" as Queue`.",
                "Gotowy diagram eksportuje się do PNG lub SVG (w IntelliJ przyciskiem nad podglądem diagramu)."
            ],
            "links": [
                [
                    "Wykład IIa: diagramy klas UML",
                    "#/wyklad/IIa"
                ],
                [
                    "Poradnik: Projekt w Gradle i IntelliJ",
                    "#/poradnik/gradle"
                ]
            ]
        }
    ]
});
