PORADNIKI.push({
    "id": "gradle",
    "title": "A project in Gradle and IntelliJ",
    "intro": "From lab 9 on, and in the project, the code no longer fits in one file: there are packages, tests in a separate directory and dependencies such as MockK. This guide gathers what you need to set up, build and run such a project. The sample project from the guide was built and tested in Gradle 8.14 with Kotlin 2.2.21.",
    "sections": [
        {
            "title": "New project",
            "text": [
                "In IntelliJ IDEA: “New Project” → “Kotlin”, choose “Gradle” as the build system with “Kotlin” as the configuration language (the file `build.gradle.kts`), JDK 21. IntelliJ will create a skeleton with the directories and the `gradlew` script.",
                "Always open the project through the directory with the `settings.gradle.kts` file, not through a single `.kt` file. After every change in `build.gradle.kts`, click the Gradle refresh icon (“Load Gradle Changes”) so that IntelliJ downloads the dependencies."
            ]
        },
        {
            "title": "Directory layout",
            "text": [
                "The program code lives in `src/main/kotlin`, the tests in `src/test/kotlin`. The directories inside correspond to packages."
            ],
            "code": "library/\n├── settings.gradle.kts          project name\n├── build.gradle.kts             plugins, dependencies, main class\n├── gradlew, gradlew.bat         Gradle without installation (wrapper)\n└── src/\n    ├── main/kotlin/\n    │   ├── app/Main.kt          package app\n    │   └── model/Book.kt        package model\n    └── test/kotlin/\n        └── model/BookTest.kt    package model (the same as the tested class)",
            "lang": "plaintext"
        },
        {
            "title": "The file `build.gradle.kts`",
            "text": [
                "A minimal configuration with tests, MockK and running the program:"
            ],
            "code": "plugins {\n    kotlin(\"jvm\") version \"2.2.21\"\n    application\n}\n\nrepositories {\n    mavenCentral()\n}\n\ndependencies {\n    testImplementation(kotlin(\"test\"))\n    testImplementation(\"io.mockk:mockk:1.14.11\")\n}\n\nkotlin {\n    jvmToolchain(21)\n}\n\napplication {\n    mainClass.set(\"app.MainKt\")      // file app/Main.kt → class app.MainKt\n}\n\ntasks.test {\n    useJUnitPlatform()\n}",
            "lang": "kotlin",
            "after": [
                "The `application` plugin adds the `run` task. In `mainClass` you give the package and the file name with `Kt` appended: the function `main` from the file `app/Main.kt` ends up in the class `app.MainKt`."
            ]
        },
        {
            "title": "Packages and imports",
            "text": [
                "The first line of a file is the package declaration. Classes from another package have to be imported. A typical division in a project is `model` (data classes), `repository` (storage), `service` (logic) and `ui` (menu)."
            ],
            "code": "package app\n\nimport model.Book\n\nfun main(args: Array<String>) {\n    val now = args.firstOrNull()?.toIntOrNull() ?: 2026\n    val book = Book(\"Solaris\", 1961)\n    println(\"${book.title}: ${book.age(now)} years\")\n}",
            "lang": "kotlin",
            "links": [
                [
                    "Lesson: Visibility and accessors (`internal`, `private` in a file)",
                    "#/lekcja/visibility"
                ],
                [
                    "Lecture IIa: packages",
                    "#/wyklad/IIa"
                ]
            ]
        },
        {
            "title": "Running the program and its arguments",
            "list": [
                "From IntelliJ: the green arrow next to `fun main`. You give the arguments in “Run → Edit Configurations → Program arguments”.",
                "From the terminal: `./gradlew run`, and with arguments `./gradlew run --args=\"2030 --verbose\"` (on Windows `gradlew.bat`).",
                "The arguments go to `main(args: Array<String>)`. Check their number and format: `args.getOrNull(0)?.toIntOrNull()` instead of `args[0].toInt()`.",
                "Reading from the keyboard (`readln()`, `readLine()`) works in IntelliJ right away, but in `./gradlew run` only after you add the fragment below to `build.gradle.kts`."
            ],
            "code": "tasks.named<JavaExec>(\"run\") {\n    standardInput = System.`in`      // readln() also works in ./gradlew run\n}",
            "lang": "kotlin",
            "links": [
                [
                    "Lesson: Reading input",
                    "#/lekcja/input"
                ]
            ]
        },
        {
            "title": "Tests",
            "text": [
                "A test in `src/test/kotlin` with the `@Test` annotation from `kotlin.test`:"
            ],
            "code": "package model\n\nimport kotlin.test.Test\nimport kotlin.test.assertEquals\nimport kotlin.test.assertFailsWith\n\nclass BookTest {\n    @Test\n    fun `age is counted from the year of publication`() {\n        assertEquals(65, Book(\"Solaris\", 1961).age(2026))\n    }\n\n    @Test\n    fun `blank title is rejected`() {\n        assertFailsWith<IllegalArgumentException> { Book(\" \", 2000) }\n    }\n}",
            "lang": "kotlin",
            "list": [
                "Running: the green arrow next to the test class or `./gradlew test`.",
                "Report in the browser: `build/reports/tests/test/index.html` (you can include a screenshot of it in your lab report).",
                "The message “No tests found” usually means that `useJUnitPlatform()` is missing in `tasks.test`."
            ],
            "links": [
                [
                    "Lesson: Unit testing",
                    "#/lekcja/testing"
                ]
            ]
        },
        {
            "title": "Logging events to a file",
            "text": [
                "The standard `java.util.logging` is enough to write a log to a file and keep it from mixing with the menu on the console:"
            ],
            "code": "import java.util.logging.FileHandler\nimport java.util.logging.Level\nimport java.util.logging.Logger\nimport java.util.logging.SimpleFormatter\n\nval log: Logger = Logger.getLogger(\"app\").apply {\n    useParentHandlers = false                       // do not print to the console\n    addHandler(FileHandler(\"app.log\", true).apply { // true: append to the file\n        formatter = SimpleFormatter()\n    })\n}",
            "lang": "kotlin",
            "after": [
                "The file `app.log` is created in the working directory: with `./gradlew run` that is the project directory. With a `FileHandler` the library also creates a lock file, `app.log.lck`, which disappears when the program ends."
            ],
            "links": [
                [
                    "Lesson: Preventing failure",
                    "#/lekcja/failures"
                ]
            ]
        },
        {
            "title": "KDoc documentation",
            "text": [
                "A `/** ... */` comment above a class or function is KDoc. IntelliJ shows it when you hover over the name (Ctrl+Q / F1). Write it for interfaces, abstract classes and methods whose behavior is not obvious, not for every getter."
            ],
            "code": "package model\n\n/**\n * A book in the catalog.\n *\n * @property title the title, must not be blank\n * @property year the year of publication\n */\ndata class Book(val title: String, val year: Int) {\n    init {\n        require(title.isNotBlank()) { \"Blank title\" }\n    }\n\n    /**\n     * Returns the age of the book in years.\n     *\n     * @param now the current year\n     * @return the number of years since publication\n     * @throws IllegalArgumentException when [now] is earlier than [year]\n     */\n    fun age(now: Int): Int {\n        require(now >= year) { \"Year $now is before publication ($year)\" }\n        return now - year\n    }\n}",
            "lang": "kotlin"
        },
        {
            "title": "UML class diagram",
            "text": [
                "Every lab and the project require a class diagram. A separate guide describes the notation, relationships, multiplicities, common mistakes and how to write diagrams in PlantUML."
            ],
            "links": [
                [
                    "Guide: UML class diagrams",
                    "#/poradnik/uml"
                ],
                [
                    "Lecture IIa: UML class diagrams",
                    "#/wyklad/IIa"
                ]
            ]
        },
        {
            "title": "Most common problems",
            "list": [
                "“Unresolved reference: test” or “mockk”: a dependency is missing in `build.gradle.kts`, or IntelliJ has not reloaded Gradle.",
                "“Could not find or load main class”: a wrong name in `mainClass` (the package or the `Kt` suffix is missing).",
                "A class “does not see” another class: an `import` is missing, or the file lives in a different package than it declares.",
                "Tests pass in IntelliJ but not with `./gradlew test` (or the other way round): the tests depend on their order or on files in the working directory.",
                "A JDK version error: in IntelliJ, set “File → Project Structure → SDK” and “Settings → Build Tools → Gradle → Gradle JVM” to the same version."
            ]
        }
    ]
});
