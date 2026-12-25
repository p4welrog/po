LESSONS.push({
    id: "delegated-properties",
    track: "oop",
    title: "Delegated properties and initialization",
    lecture: "VI",
    labs: "project",
    atom: ["Property Delegation", "Property Delegation Tools", "Lazy Initialization", "Late Initialization"],
    intro: "A property can hand over the handling of reads and writes to another object: a delegate. Ready-made delegates from the standard library compute a value only on first use (`lazy`), reject bad values (`vetoable`) or react to changes (`observable`). In addition, `lateinit` lets you set a property later than in the constructor.",
    java: `class Profile {
    private final String login;
    private String avatar;               // null = not computed yet
    private int age = 18;
    private String email = "";
    private String city = "Lublin";

    Profile(String login) { this.login = login; }

    public String getAvatar() {          // instead of by lazy
        if (avatar == null) {
            System.out.println("(generating avatar)");
            avatar = login.substring(0, 2).toUpperCase();
        }
        return avatar;
    }

    public int getAge() { return age; }
    public void setAge(int age) {        // instead of vetoable
        if (age >= 0 && age <= 130) this.age = age;
    }

    public void setEmail(String email) { // instead of observable
        System.out.println("email: '" + this.email + "' -> '" + email + "'");
        this.email = email;
    }

    public void setCity(String city) {   // the validation must be repeated in every setter
        if (city.isBlank()) throw new IllegalArgumentException("city must not be blank");
        this.city = city;
    }
}

class Screen {
    String title;                        // instead of lateinit: null until it is set
    String show() { return title != null ? "[" + title + "]" : "[untitled]"; }
}

public class Main {
    public static void main(String[] args) {
        Profile p = new Profile("alakot");
        System.out.println("created");
        System.out.println(p.getAvatar());
        System.out.println(p.getAvatar());
        p.setAge(25);
        p.setAge(-3);
        System.out.println(p.getAge());
        p.setEmail("ala@uni.pl");
        try {
            p.setCity(" ");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }

        Screen s = new Screen();
        System.out.println(s.show());
        s.title = "Menu";
        System.out.println(s.show());
    }
}`,
    kt: `// Delegates/Profile.kt
import kotlin.properties.Delegates
import kotlin.properties.ReadWriteProperty
import kotlin.reflect.KProperty

// custom delegate: validation in one place, usable with many properties
class NonBlank(private var value: String) : ReadWriteProperty<Any?, String> {
    override fun getValue(thisRef: Any?, property: KProperty<*>) = value
    override fun setValue(thisRef: Any?, property: KProperty<*>, value: String) {
        require(value.isNotBlank()) { "\${property.name} must not be blank" }
        this.value = value
    }
}

class Profile(val login: String) {
    val avatar: String by lazy {                         // computed on first read
        println("(generating avatar)")
        login.take(2).uppercase()
    }
    var age: Int by Delegates.vetoable(18) { _, _, new -> new in 0..130 }   // rejects bad values
    var email: String by Delegates.observable("") { _, old, new ->
        println("email: '$old' -> '$new'")                // reacts to every change
    }
    var city: String by NonBlank("Lublin")
}

class Screen {
    lateinit var title: String                           // set later, before use
    fun show() = if (::title.isInitialized) "[$title]" else "[untitled]"
}

fun main() {
    val p = Profile("alakot")
    println("created")
    println(p.avatar)
    println(p.avatar)                                    // no computing the second time
    p.age = 25
    p.age = -3                                           // veto: the value stays the same
    println(p.age)
    p.email = "ala@uni.pl"
    try {
        p.city = " "
    } catch (e: IllegalArgumentException) {
        println(e.message)
    }

    val s = Screen()
    println(s.show())
    s.title = "Menu"
    println(s.show())
}
/* Output:
created
(generating avatar)
AL
AL
25
email: '' -> 'ala@uni.pl'
city must not be blank
[untitled]
[Menu]
*/`,
    changes: [
        "`val x by lazy { ... }` computes the value on the first read and remembers it. It is useful when the computation is expensive or not always needed. In Java: a field with `null` and a check in the getter.",
        "`var x by Delegates.vetoable(start) { _, old, new -> condition }` accepts a new value only if the lambda returns `true`. A bad assignment is silently ignored.",
        "`var x by Delegates.observable(start) { _, old, new -> ... }` calls the lambda after every change. For logging, refreshing a view, counting changes.",
        "A custom delegate is a class with the methods `getValue` and `setValue` (e.g. one implementing `ReadWriteProperty`). You write the validation once and use it with many properties, instead of repeating it in every setter as in Java. `property.name` gives the name of the property.",
        "`lateinit var` is a property without an initial value that you set later, before the first use (e.g. in `@BeforeTest` or after reading a configuration). `::title.isInitialized` checks whether it has been set yet.",
        "`lateinit` works only for a `var` of a non-null type and not for primitive types (`Int`, `Double`). `lazy` works for `val`."
    ],
    traps: [
        { text: "Reading a `lateinit` property before it is assigned throws an `UninitializedPropertyAccessException`. This is better than `null` in Java, because the message gives the name of the property straight away, but it is still a runtime error." },
        { text: "`vetoable` does not report an error, it only ignores the value. When the caller should know that the data is bad, use `require` in a setter or a custom delegate that throws an exception." },
        { text: "`lazy` computes the value once. If the result depends on data that changes later, `lazy` returns the old value. A plain getter is better then: `val x get() = ...`." },
        { text: "Do not use `lateinit` just to avoid writing a constructor. If the value is known when the object is created, pass it in the constructor." }
    ],
    extras: [
        {
            lang: "py",
            title: "cached_property and a setter",
            text: "`functools.cached_property` works like `by lazy`: it computes the value on the first read. The equivalent of `vetoable` is a `@property` with a setter that decides whether to accept the value. Python has no general `by` mechanism, but a class with the methods `__get__` and `__set__` (a descriptor) plays a role similar to a custom delegate.",
            code: `from functools import cached_property

class Profile:
    def __init__(self, login):
        self.login = login
        self._age = 18

    @cached_property                     # like by lazy
    def avatar(self):
        print("(generating avatar)")
        return self.login[:2].upper()

    @property
    def age(self):
        return self._age

    @age.setter                          # like vetoable: the setter decides
    def age(self, new):
        if 0 <= new <= 130:
            self._age = new

p = Profile("alakot")
print(p.avatar, p.avatar)                # (generating avatar) / AL AL
p.age = -3
print(p.age)                             # 18`
        }
    ],
    exercise: {
        task: "Turn `celsius` into a `Delegates.vetoable(20.0)` delegate that rejects values below −273.15, and `scale` into `by lazy`, so that “(computing)” appears only on the first read and only once.",
        expected: "start\n25.5\n(computing)\nCelsius\nCelsius",
        starter: `import kotlin.properties.Delegates

class Thermometer {
    // turn this into a Delegates.vetoable(20.0) delegate that rejects values below -273.15
    var celsius = 20.0

    // turn this into by lazy, so that the text "(computing)" appears only once
    val scale: String = run {
        println("(computing)")
        "Celsius"
    }
}

fun main() {
    val t = Thermometer()
    println("start")
    t.celsius = 25.5
    t.celsius = -300.0
    println(t.celsius)
    println(t.scale)
    println(t.scale)
}`,
        solution: `import kotlin.properties.Delegates

class Thermometer {
    var celsius: Double by Delegates.vetoable(20.0) { _, _, new -> new >= -273.15 }

    val scale: String by lazy {
        println("(computing)")
        "Celsius"
    }
}

fun main() {
    val t = Thermometer()
    println("start")
    t.celsius = 25.5
    t.celsius = -300.0
    println(t.celsius)
    println(t.scale)
    println(t.scale)
}`
    },
    cheats: [
        { from: "java", src: "if (x == null) x = compute(); return x;", kt: "val x by lazy { compute() }", note: "" },
        { from: "java", src: "setter with if (ok) this.x = x;", kt: "var x by Delegates.vetoable(...) { _, _, new -> ok }", note: "" },
        { from: "java", src: "setter with a notification", kt: "var x by Delegates.observable(...) { _, old, new -> ... }", note: "" },
        { from: "java", src: "String title;  (null until it is set)", kt: "lateinit var title: String", note: "" },
        { from: "java", src: "title != null", kt: "::title.isInitialized", note: "" },
        { from: "py", src: "@functools.cached_property", kt: "val x by lazy { ... }", note: "" },
        { from: "py", src: "@x.setter", kt: "var x by Delegates.vetoable(...)", note: "or a custom setter" }
    ],
    keywords: "delegated properties delegate by lazy lateinit vetoable observable Delegates ReadWriteProperty getValue setValue isInitialized lazy initialization cached_property"
});
