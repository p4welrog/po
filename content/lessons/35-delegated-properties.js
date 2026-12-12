LESSONS.push({
    id: "delegated-properties",
    track: "oop",
    title: "Delegowane właściwości i inicjalizacja",
    lecture: "VI",
    labs: "projekt",
    atom: ["Property Delegation", "Property Delegation Tools", "Lazy Initialization", "Late Initialization"],
    intro: "Właściwość może oddać obsługę odczytu i zapisu innemu obiektowi: delegatowi. Gotowe delegaty z biblioteki standardowej liczą wartość dopiero przy pierwszym użyciu (`lazy`), odrzucają złe wartości (`vetoable`) albo reagują na zmiany (`observable`). Do tego `lateinit` pozwala ustawić właściwość później niż w konstruktorze.",
    java: `class Profile {
    private final String login;
    private String avatar;               // null = jeszcze nie policzone
    private int age = 18;
    private String email = "";
    private String city = "Lublin";

    Profile(String login) { this.login = login; }

    public String getAvatar() {          // zamiast by lazy
        if (avatar == null) {
            System.out.println("(generuję avatar)");
            avatar = login.substring(0, 2).toUpperCase();
        }
        return avatar;
    }

    public int getAge() { return age; }
    public void setAge(int age) {        // zamiast vetoable
        if (age >= 0 && age <= 130) this.age = age;
    }

    public void setEmail(String email) { // zamiast observable
        System.out.println("email: '" + this.email + "' -> '" + email + "'");
        this.email = email;
    }

    public void setCity(String city) {   // walidację trzeba powtarzać w każdym setterze
        if (city.isBlank()) throw new IllegalArgumentException("city nie może być puste");
        this.city = city;
    }
}

class Screen {
    String title;                        // zamiast lateinit: null do czasu ustawienia
    String show() { return title != null ? "[" + title + "]" : "[bez tytułu]"; }
}

public class Main {
    public static void main(String[] args) {
        Profile p = new Profile("alakot");
        System.out.println("utworzono");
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
    kt: `// Delegaty/Profile.kt
import kotlin.properties.Delegates
import kotlin.properties.ReadWriteProperty
import kotlin.reflect.KProperty

// własny delegat: walidacja w jednym miejscu, do użycia przy wielu właściwościach
class NonBlank(private var value: String) : ReadWriteProperty<Any?, String> {
    override fun getValue(thisRef: Any?, property: KProperty<*>) = value
    override fun setValue(thisRef: Any?, property: KProperty<*>, value: String) {
        require(value.isNotBlank()) { "\${property.name} nie może być puste" }
        this.value = value
    }
}

class Profile(val login: String) {
    val avatar: String by lazy {                         // liczone przy pierwszym odczycie
        println("(generuję avatar)")
        login.take(2).uppercase()
    }
    var age: Int by Delegates.vetoable(18) { _, _, new -> new in 0..130 }   // odrzuca złe
    var email: String by Delegates.observable("") { _, old, new ->
        println("email: '$old' -> '$new'")                // reaguje na każdą zmianę
    }
    var city: String by NonBlank("Lublin")
}

class Screen {
    lateinit var title: String                           // ustawiane później, przed użyciem
    fun show() = if (::title.isInitialized) "[$title]" else "[bez tytułu]"
}

fun main() {
    val p = Profile("alakot")
    println("utworzono")
    println(p.avatar)
    println(p.avatar)                                    // drugi raz bez obliczania
    p.age = 25
    p.age = -3                                           // weto: wartość bez zmian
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
utworzono
(generuję avatar)
AL
AL
25
email: '' -> 'ala@uni.pl'
city nie może być puste
[bez tytułu]
[Menu]
*/`,
    changes: [
        "`val x by lazy { ... }` liczy wartość przy pierwszym odczycie i zapamiętuje ją. Przydaje się, gdy obliczenie jest kosztowne albo nie zawsze potrzebne. W Javie: pole z `null` i sprawdzenie w getterze.",
        "`var x by Delegates.vetoable(start) { _, old, new -> warunek }` przyjmuje nową wartość tylko wtedy, gdy lambda zwróci `true`. Złe przypisanie jest po cichu ignorowane.",
        "`var x by Delegates.observable(start) { _, old, new -> ... }` wywołuje lambdę po każdej zmianie. Do logowania, odświeżania widoku, liczenia zmian.",
        "Własny delegat to klasa z metodami `getValue` i `setValue` (np. implementująca `ReadWriteProperty`). Walidację piszesz raz i używasz przy wielu właściwościach, zamiast powtarzać ją w każdym setterze jak w Javie. `property.name` podaje nazwę właściwości.",
        "`lateinit var` to właściwość bez wartości początkowej, którą ustawia się później, przed pierwszym użyciem (np. w `@BeforeTest` albo po wczytaniu konfiguracji). `::title.isInitialized` sprawdza, czy już ją ustawiono.",
        "`lateinit` działa tylko dla `var` typów non-null i nie dla typów prostych (`Int`, `Double`). `lazy` działa dla `val`."
    ],
    traps: [
        { text: "Odczyt `lateinit` przed przypisaniem rzuca `UninitializedPropertyAccessException`. To lepsze niż `null` w Javie, bo komunikat od razu podaje nazwę właściwości, ale nadal jest to błąd w czasie działania." },
        { text: "`vetoable` nie zgłasza błędu, tylko ignoruje wartość. Gdy wywołujący powinien wiedzieć, że dane są złe, użyj `require` w setterze albo własnego delegata, który rzuca wyjątek." },
        { text: "`lazy` liczy wartość raz. Jeśli wynik zależy od danych, które potem się zmieniają, `lazy` zwróci starą wartość. Wtedy lepszy jest zwykły getter: `val x get() = ...`." },
        { text: "Nie używaj `lateinit` tylko po to, żeby nie pisać konstruktora. Jeśli wartość jest znana przy tworzeniu obiektu, przekaż ją w konstruktorze." }
    ],
    extras: [
        {
            lang: "py",
            title: "cached_property i setter",
            text: "`functools.cached_property` działa jak `by lazy`: liczy wartość przy pierwszym odczycie. Odpowiednikiem `vetoable` jest `@property` z setterem, który decyduje, czy przyjąć wartość. Python nie ma ogólnego mechanizmu `by`, ale klasa z metodami `__get__` i `__set__` (deskryptor) pełni podobną rolę jak własny delegat.",
            code: `from functools import cached_property

class Profile:
    def __init__(self, login):
        self.login = login
        self._age = 18

    @cached_property                     # jak by lazy
    def avatar(self):
        print("(generuję avatar)")
        return self.login[:2].upper()

    @property
    def age(self):
        return self._age

    @age.setter                          # jak vetoable: setter decyduje
    def age(self, new):
        if 0 <= new <= 130:
            self._age = new

p = Profile("alakot")
print(p.avatar, p.avatar)                # (generuję avatar) / AL AL
p.age = -3
print(p.age)                             # 18`
        }
    ],
    exercise: {
        task: "Zamień `celsius` na delegat `Delegates.vetoable(20.0)`, który odrzuca wartości poniżej −273,15, a `scale` na `by lazy`, tak aby „(liczę)” pojawiło się dopiero przy pierwszym odczycie i tylko raz.",
        expected: "start\n25.5\n(liczę)\nCelsjusz\nCelsjusz",
        starter: `import kotlin.properties.Delegates

class Thermometer {
    // zamień na delegat Delegates.vetoable(20.0), który odrzuca wartości poniżej -273.15
    var celsius = 20.0

    // zamień na by lazy, tak aby napis "(liczę)" pojawił się tylko raz
    val scale: String = run {
        println("(liczę)")
        "Celsjusz"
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
        println("(liczę)")
        "Celsjusz"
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
        { from: "java", src: "setter z if (ok) this.x = x;", kt: "var x by Delegates.vetoable(...) { _, _, new -> ok }", note: "" },
        { from: "java", src: "setter z powiadomieniem", kt: "var x by Delegates.observable(...) { _, old, new -> ... }", note: "" },
        { from: "java", src: "String title;  (null do czasu ustawienia)", kt: "lateinit var title: String", note: "" },
        { from: "java", src: "title != null", kt: "::title.isInitialized", note: "" },
        { from: "py", src: "@functools.cached_property", kt: "val x by lazy { ... }", note: "" },
        { from: "py", src: "@x.setter", kt: "var x by Delegates.vetoable(...)", note: "lub własny setter" }
    ],
    keywords: "delegowane właściwości delegat by lazy lateinit vetoable observable Delegates ReadWriteProperty getValue setValue isInitialized inicjalizacja leniwa cached_property"
});
