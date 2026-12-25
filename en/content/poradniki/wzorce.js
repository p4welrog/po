PORADNIKI.push({
    "id": "wzorce",
    "title": "Design patterns in the course",
    "intro": "A design pattern is a named, proven solution to a recurring problem. Several of them appear in the course, scattered over lectures IVa–VI. This page gathers them in one place: what problem they solve, what they look like in Kotlin and where they are discussed. The code fragments are deliberately short; full examples to run are on the lecture pages.",
    "sections": [
        {
            "title": "Strategy",
            "text": [
                "Problem: part of the behavior should be replaceable (the way a discount is calculated, the criterion for sorting or searching), without `if`s and without a subclass for every version. Solution: the behavior is described by an interface and passed in the constructor (composition). In Kotlin, a strategy can simply be a lambda."
            ],
            "code": "fun interface DiscountPolicy {               // one replaceable behavior\n    fun apply(price: Double): Double\n}\n\nclass Checkout(private val policy: DiscountPolicy) {\n    fun total(prices: List<Double>) = policy.apply(prices.sum())\n}",
            "lang": "kotlin",
            "after": [
                "Result: `Checkout(student).total(listOf(20.0, 30.0))` gives `25.0`."
            ],
            "links": [
                [
                    "Lecture IVa #59",
                    "#/wyklad/IVa/59"
                ],
                [
                    "Strategy with a lambda: IVa #60",
                    "#/wyklad/IVa/60"
                ],
                [
                    "Lesson: Composition and delegation",
                    "#/lekcja/composition"
                ]
            ]
        },
        {
            "title": "Command",
            "text": [
                "Problem: actions (menu items, operations to undo, a task queue) should be objects that you can keep in a list and run later. Solution: a common interface with a method `execute()`."
            ],
            "code": "interface Command {\n    val label: String\n    fun execute()\n}\n\nclass Menu(private val commands: List<Command>) {\n    fun show() = commands.forEachIndexed { i, c -> println(\"${i + 1}. ${c.label}\") }\n    fun choose(i: Int) = commands.getOrNull(i - 1)?.execute() ?: println(\"No option $i\")\n}\n\nclass SayHello : Command {\n    override val label = \"Say hello\"\n    override fun execute() = println(\"Hello!\")\n}",
            "lang": "kotlin",
            "after": [
                "The menu does not know the concrete actions: adding a new option means a new class, with no changes in `Menu`. With the `invoke` operator you call a command like a function."
            ],
            "links": [
                [
                    "Lecture IVa #61–63",
                    "#/wyklad/IVa/61"
                ],
                [
                    "`invoke`: VI #15",
                    "#/wyklad/VI/15"
                ]
            ]
        },
        {
            "title": "Template Method",
            "text": [
                "Problem: several classes perform the same sequence of steps and differ only in some of them. Solution: an abstract class fixes the sequence in an ordinary (closed) method, and the steps to be filled in are abstract or open."
            ],
            "code": "abstract class Report {\n    fun render() = \"${header()}\\n${body()}\\n---\"   // the sequence is fixed in the base class\n    protected open fun header() = \"REPORT\"\n    protected abstract fun body(): String           // a step to fill in\n}\n\nclass SalesReport(private val items: Int) : Report() {\n    override fun body() = \"Sold: $items items\"\n}",
            "lang": "kotlin",
            "after": [
                "`render()` is `final` by default, so a subclass cannot change the order of the steps, only their content."
            ],
            "links": [
                [
                    "Lecture IVa #30",
                    "#/wyklad/IVa/30"
                ],
                [
                    "Lesson: Inheritance",
                    "#/lekcja/inheritance"
                ]
            ]
        },
        {
            "title": "Factory Method",
            "text": [
                "Problem: an object can be created in several ways, or its class has to be chosen on the basis of data, and the constructor alone does not express that. Solution: a private constructor and named creating functions in the companion object."
            ],
            "code": "class Temperature private constructor(val kelvin: Double) {   // hidden constructor\n    companion object {\n        fun celsius(c: Double) = Temperature(c + 273.15)\n        fun fahrenheit(f: Double) = Temperature((f - 32) * 5 / 9 + 273.15)\n    }\n}",
            "lang": "kotlin",
            "after": [
                "The names `celsius` and `fahrenheit` say more than two constructors with a `Double` parameter, which could not be overloaded anyway."
            ],
            "links": [
                [
                    "Lecture IVb #40",
                    "#/wyklad/IVb/40"
                ],
                [
                    "Lesson: object and companion object",
                    "#/lekcja/objects"
                ]
            ]
        },
        {
            "title": "Repository",
            "text": [
                "Problem: the program logic and the menu should not know where and how the data is stored (a list in memory, a file, a database). Solution: an interface with the operations on the data and a separate class that carries them out."
            ],
            "code": "data class Note(val id: Int, val text: String)\n\ninterface NoteRepository {                     // the rest of the program knows only this interface\n    fun save(note: Note)\n    fun findById(id: Int): Note?\n    fun findAll(): List<Note>\n}\n\nclass InMemoryNoteRepository : NoteRepository {\n    private val notes = mutableMapOf<Int, Note>()\n    override fun save(note: Note) { notes[note.id] = note }\n    override fun findById(id: Int) = notes[id]\n    override fun findAll() = notes.values.sortedBy { it.id }\n}",
            "lang": "kotlin",
            "after": [
                "Thanks to the interface, you can substitute a fake or a mock in tests, and change the storage without touching the rest of the program."
            ],
            "links": [
                [
                    "Lecture V #43",
                    "#/wyklad/V/43"
                ],
                [
                    "Lesson: Unit testing",
                    "#/lekcja/testing"
                ]
            ]
        },
        {
            "title": "Decorator",
            "text": [
                "Problem: you need to add behavior to an existing object (a log, a counter, a permission check) without changing its class. Solution: a wrapper that implements the same interface, forwards the calls and adds its own part. In Kotlin, `by` generates the forwarding."
            ],
            "links": [
                [
                    "Lesson: Composition and delegation (`LoggingStorage`)",
                    "#/lekcja/composition"
                ],
                [
                    "Lecture IVb #5",
                    "#/wyklad/IVb/5"
                ]
            ]
        },
        {
            "title": "Observer",
            "text": [
                "Problem: several parts of the program should react to a change in one object, and the object should not know them. Solution: a list of listeners notified after every change."
            ],
            "code": "class Thermometer {\n    private val listeners = mutableListOf<(Double) -> Unit>()\n    fun onChange(listener: (Double) -> Unit) { listeners += listener }\n\n    var value = 20.0\n        set(v) { field = v; listeners.forEach { it(v) } }   // notify the observers\n}",
            "lang": "kotlin",
            "after": [
                "For a single property, `Delegates.observable` gives the same."
            ],
            "links": [
                [
                    "Lesson: Delegated properties",
                    "#/lekcja/delegated-properties"
                ],
                [
                    "Lecture VI #9",
                    "#/wyklad/VI/9"
                ]
            ]
        },
        {
            "title": "Singleton",
            "text": [
                "Problem: exactly one object of a given kind should exist in the program (a configuration, an identifier counter). In Kotlin this is simply `object`.",
                "Note: Singleton tends to be overused, because it works like a global variable and makes testing harder. In the course project, a Singleton alone does not meet the design pattern requirement."
            ],
            "code": "object IdGenerator {\n    private var next = 1\n    fun nextId() = next++\n}",
            "lang": "kotlin",
            "links": [
                [
                    "Lecture IVb #30",
                    "#/wyklad/IVb/30"
                ],
                [
                    "Lesson: object and companion object",
                    "#/lekcja/objects"
                ]
            ]
        },
        {
            "title": "Where to read more",
            "text": [
                "Descriptions of patterns with examples in many languages: refactoring.guru/design-patterns. The classic source: E. Gamma et al., “Design Patterns” (the so-called Gang of Four)."
            ]
        }
    ]
});
