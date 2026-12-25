PORADNIKI.push({
    "id": "uml",
    "title": "UML class diagrams",
    "intro": "You have to hand in a class diagram for every lab and for the project. This guide shows how to translate Kotlin code into UML: the notation for a class, visibility, inheritance, relationships between classes, multiplicities and common mistakes. All the examples come from an application with playlists. The code was compiled in Kotlin 2.2.21, and the diagrams were drawn in PlantUML (source code at the end).",
    "sections": [
        {
            "title": "A class: three compartments",
            "text": [
                "The rectangle of a class has three parts: the name, the attributes and the operations. You write an attribute as `visibility name: Type` and an operation as `visibility name(parameters): Type`. Below are the diagram and the code of the same class."
            ],
            "fig": {
                "src": "../content/poradniki/uml/klasa.svg",
                "alt": "The class Track with the attributes title, durationSec, rating, plays, cache and the operations play, formatted",
                "caption": "The class Track"
            },
            "code": "class Track(\n    val title: String,\n    val durationSec: Int,\n    rating: Int,\n) {\n    var rating: Int = rating\n        set(value) {\n            require(value in 0..5) { \"Rating must be 0–5\" }\n            field = value\n        }\n    var plays: Int = 0\n        private set\n    private var cache: ByteArray? = null\n\n    fun play() {\n        plays++\n    }\n\n    fun formatted(): String = \"$title (${durationSec / 60}:${(durationSec % 60).toString().padStart(2, '0')})\"\n}",
            "notes": [
                "`val title: String` → `+ title: String {readOnly}`.",
                "`rating: Int` in the constructor parentheses (without `val` or `var`) is only a parameter. The attribute is the property `var rating` → `+ rating: Int`. A setter with validation does not change the notation.",
                "`var plays` with `private set` → `+ plays: Int {readOnly}`, because from the outside it can only be read.",
                "`private var cache: ByteArray?` → `- cache: ByteArray?`. The `?` stays in the type.",
                "You don't draw getters and setters as separate operations, because in Kotlin a property is one attribute. Usually you don't draw the constructor either.",
                "The return type `Unit` is left out: `+ play()`."
            ],
            "links": [
                [
                    "Lesson: Classes and objects",
                    "#/lekcja/classes"
                ],
                [
                    "Lesson: Visibility and accessors",
                    "#/lekcja/visibility"
                ]
            ]
        },
        {
            "title": "Visibility and other markings",
            "list": [
                "`+` public (the default in Kotlin), `-` private, `#` protected, `~` package (in Kotlin the closest is `internal`).",
                "`{readOnly}`: a `val` property or a property with `private set`.",
                "Italics: an abstract class and an abstract method. On paper, where italics are hard to tell apart, you can add `{abstract}`.",
                "Underline: a static member. In Kotlin, the members of a `companion object` correspond to it.",
                "A stereotype in guillemets above the name: `«interface»`, `«enumeration»`. UML has no separate symbol for `data class` and `object`; you can add a stereotype, e.g. `«data»`.",
                "You write types as in Kotlin: `Int`, `String`, `List<Track>`, `Track?`, not `int` or `string`.",
                "Extension functions, top-level functions and `main` do not go on the diagram of a class, because they do not belong to any class."
            ]
        },
        {
            "title": "Inheritance, interfaces and enumerations",
            "fig": {
                "src": "../content/poradniki/uml/hierarchia.svg",
                "alt": "The interface Playable, the abstract class MediaItem, the classes Track and Podcast, and the enumeration Genre",
                "caption": "Class hierarchy"
            },
            "code": "interface Playable {\n    fun play()\n}\n\nenum class Genre { ROCK, JAZZ, CLASSICAL }\n\nabstract class MediaItem(val title: String, protected var durationSec: Int) {\n    abstract fun describe(): String\n}\n\nclass Track(\n    title: String,\n    durationSec: Int,\n    val artist: String,\n    val genre: Genre,\n) : MediaItem(title, durationSec), Playable {\n    override fun describe(): String = \"$artist – $title ($genre)\"\n    override fun play() = println(\"Playing: $title\")\n}\n\nclass Podcast(title: String, durationSec: Int, val episode: Int) : MediaItem(title, durationSec) {\n    override fun describe(): String = \"$title, episode $episode\"\n}",
            "notes": [
                "`: MediaItem(...)` → generalization: a solid line with an empty triangle at the superclass.",
                "`: Playable` → realization: a dashed line with an empty triangle at the interface.",
                "A subclass shows only what it adds or overrides. `title` is in `MediaItem`, so it is not repeated in `Track`. The overridden `describe()` and `play()` appear in `Track` again, no longer in italics.",
                "`#durationSec` is a `protected` property.",
                "The constants of an enumeration go into the second compartment.",
                "The field `genre: Genre` is drawn as an arrow with the role name `+genre`, not as an attribute. The next section explains this."
            ],
            "links": [
                [
                    "Lesson: Inheritance",
                    "#/lekcja/inheritance"
                ],
                [
                    "Lesson: Interfaces",
                    "#/lekcja/interfaces"
                ],
                [
                    "Lesson: Enumerations",
                    "#/lekcja/enums"
                ]
            ]
        },
        {
            "title": "Relationships: association, aggregation, composition, dependency",
            "text": [
                "A field whose type is another class from the same model is drawn as a line, not as an attribute. The kind of line depends on who creates the object and whether the object can exist separately. At the end of the line you put the role name (the field name with its visibility) and the multiplicity."
            ],
            "fig": {
                "src": "../content/poradniki/uml/relacje.svg",
                "alt": "Folder aggregates Playlist, Playlist is composed of PlaylistEntry, PlaylistEntry points to Track, Track points to Artist, Player depends on Track",
                "caption": "Relationships between classes"
            },
            "code": "class Artist(val name: String)\n\nclass Track(val title: String, val artists: List<Artist>) {\n    init {\n        require(artists.isNotEmpty()) { \"A track has at least one artist\" }\n    }\n}\n\nclass PlaylistEntry(val track: Track, val addedAt: Long)\n\nclass Playlist(var name: String) {\n    private val entries = mutableListOf<PlaylistEntry>()   // composition: the playlist itself creates the entries\n\n    fun add(t: Track) {\n        entries += PlaylistEntry(t, System.currentTimeMillis())\n    }\n}\n\nclass Folder(var name: String) {\n    private val playlists = mutableListOf<Playlist>()       // aggregation: the playlist comes from outside\n\n    fun add(p: Playlist) {\n        playlists += p\n    }\n}\n\nclass Player {\n    fun play(t: Track) = println(\"Playing: ${t.title}\")  // dependency: Track only as a parameter\n}",
            "notes": [
                "Composition, a filled diamond at the whole: `Playlist` itself creates the `PlaylistEntry` objects in `add` and does not hand them out to anyone. An entry without a playlist makes no sense.",
                "Aggregation, an empty diamond at the whole: `Folder` receives a ready-made `Playlist` from outside. The playlist can be moved to another folder and exists without it.",
                "Association, a solid line: `PlaylistEntry` knows its `Track`. The arrow shows the direction of navigation: the entry knows the track, but the track does not know which playlists it is on.",
                "Dependency, a dashed line with an arrow: `Player` uses `Track` only as a parameter and does not store it in a field.",
                "The diamond is always on the side of the whole, not of the part."
            ],
            "links": [
                [
                    "Lesson: Composition and delegation",
                    "#/lekcja/composition"
                ]
            ]
        },
        {
            "title": "Multiplicities",
            "text": [
                "Multiplicity says how many objects on one side of the line there are for one object on the other side. You write it next to the class it concerns."
            ],
            "list": [
                "`1`: exactly one, a field of type `Track`.",
                "`0..1`: zero or one, a field of type `Track?`.",
                "`*` or `0..*`: any number, `List<Track>`, `MutableList`, `Set`, `Map`.",
                "`1..*`: at least one, a list checked with `require(artists.isNotEmpty())`.",
                "`2..4`: a range from–to.",
                "In the relationship diagram, `Folder 0..1 ◇── 0..* Playlist` reads like this: a folder has any number of playlists, and a playlist is in at most one folder."
            ]
        },
        {
            "title": "Generic classes",
            "text": [
                "The type parameter is drawn in a dashed rectangle in the top right corner of the class. Inside the class, `T` appears like an ordinary type."
            ],
            "fig": {
                "src": "../content/poradniki/uml/generyk.svg",
                "alt": "The class Queue with the type parameter T",
                "caption": "The generic class Queue<T>"
            },
            "code": "class Queue<T> {\n    private val items = mutableListOf<T>()\n    val size: Int get() = items.size\n\n    fun enqueue(item: T) {\n        items.add(item)\n    }\n\n    fun dequeue(): T? = items.removeFirstOrNull()\n}",
            "links": [
                [
                    "Lesson: Generics",
                    "#/lekcja/generics"
                ]
            ]
        },
        {
            "title": "Common mistakes",
            "list": [
                "A diamond on the side of the part instead of the whole.",
                "A field of a class type drawn twice: as an attribute `entries: List<PlaylistEntry>` and as a line. The line with the role name is enough.",
                "Composition where the object comes from outside (a constructor or method parameter, a shared object). Aggregation or association is right then.",
                "Inheritance drawn with an ordinary arrow or a filled triangle. The right one is an empty triangle.",
                "Implementing an interface with a solid line. The right one is dashed.",
                "A solid line to a class that appears only as a method parameter. The right one is a dependency (a dashed line).",
                "No multiplicity for lists and nullable fields.",
                "An abstract class or method without italics, an interface without `«interface»`.",
                "Getters and setters for every property, constructor parameters without `val`/`var` as attributes, extension functions inside a class.",
                "Inherited attributes repeated in the subclass.",
                "Types from C or Java (`int`, `string`, `ArrayList`) instead of Kotlin types.",
                "A diagram that does not match the code. After a change to a class (e.g. a new method or a new field) the diagram has to be corrected."
            ]
        },
        {
            "title": "Drawing in PlantUML",
            "text": [
                "You can draw a diagram in any program (e.g. draw.io) or write it as text in PlantUML. Text is easy to correct together with the code and to keep in a repository. PlantUML works in IntelliJ (the “PlantUML Integration” plugin) and on the website plantuml.com. The code of the relationship diagram from this guide:"
            ],
            "code": "@startuml\n!pragma layout smetana\nhide circle\nhide empty members\nskinparam classAttributeIconSize 0\nclass Folder {\n  + name: String\n  + add(p: Playlist)\n}\nclass Playlist {\n  + name: String\n  + add(t: Track)\n}\nclass PlaylistEntry {\n  + addedAt: Long {readOnly}\n}\nclass Track {\n  + title: String {readOnly}\n}\nclass Artist {\n  + name: String {readOnly}\n}\nclass Player {\n  + play(t: Track)\n}\nFolder \"0..1\" o-- \"-playlists\\n0..*\" Playlist\nPlaylist \"1\" *-- \"-entries\\n0..*\" PlaylistEntry\nPlaylistEntry --> \"+track\\n1\" Track\nTrack --> \"+artists\\n1..*\" Artist\nPlayer ..> Track\n@enduml",
            "lang": "plaintext",
            "notes": [
                "`<|--` inheritance, `<|..` implementing an interface, `-->` association, `o--` aggregation, `*--` composition, `..>` dependency.",
                "You write the multiplicity and the role name in quotes next to the class they concern. `\\n` breaks the line.",
                "`skinparam classAttributeIconSize 0` shows visibility as the characters `+ - #` instead of colored icons, and `hide circle` removes the circle with a letter next to the name.",
                "`!pragma layout smetana` lays out the diagram without installing Graphviz. Without this line the plugin may report that the `dot` program is missing.",
                "Abstract class: `abstract class MediaItem`, abstract method: `+ {abstract} describe(): String`, interface: `interface Playable`, enumeration: `enum Genre`, generic class: `class \"Queue<T>\" as Queue`.",
                "You can export a finished diagram to PNG or SVG (in IntelliJ with a button above the diagram preview)."
            ],
            "links": [
                [
                    "Lecture IIa: UML class diagrams",
                    "#/wyklad/IIa"
                ],
                [
                    "Guide: A project in Gradle and IntelliJ",
                    "#/poradnik/gradle"
                ]
            ]
        }
    ]
});
