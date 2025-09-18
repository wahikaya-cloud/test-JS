document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        {
            question: "Čo sú premenné v jazyku JavaScript?",
            answers: [
                { text: "Názvy pre funkcie, ktoré vždy vracajú výsledok.", isCorrect: false },
                { text: "Príkazy, ktoré pošlú žiadosť na API.", isCorrect: false },
                { text: "Miesto v pamäti počítača, kde je možné ukladať a meniť dáta počas behu programu.", isCorrect: true },
                { text: "Špeciálne znaky na oddeľovanie riadkov kódu.", isCorrect: false }
            ]
        },
        {
            question: "Čo sú dátové typy v programovaní?",
            answers: [
                { text: "Zoznam názvov premenných.", isCorrect: false },
                { text: "Typy hodnôt, ktoré môže premenná obsahovať.", isCorrect: true },
                { text: "Funkcie, ktoré naformátujú obyčajné číslo na text reprezentujúci peňažný obnos.", isCorrect: false },
                { text: "Metódy, ktoré zmenia číslo na text.", isCorrect: false }
            ]
        },
        {
            question: "Čo je funkcia v JavaScripte?",
            answers: [
                { text: "Séria príkazov, ktoré majú spoločnú úlohu, sú zabalené k sebe do spoločného bloku kódu, ktorý je možné opakovane volať.", isCorrect: true },
                { text: "Metóda na odosielanie dát na server.", isCorrect: false },
                { text: "Špeciálna premenná na uchovanie zoznamov.", isCorrect: false },
                { text: "Podmienka na porovnanie dvoch hodnôt.", isCorrect: false }
            ]
        },
        {
            question: "Na čo slúžia podmienky v programovaní?",
            answers: [
                { text: "Na evidenciu viacerých vlastností o jednej veci, vo formáte 'kľúč - hodnota'.", isCorrect: false },
                { text: "Na rozhodovanie, ktoré príkazy sa spustia na základe splnených kritérií.", isCorrect: true },
                { text: "Na opakované spúšťanie identických príkazov.", isCorrect: false },
                { text: "Na uchovanie viacerých hodnôt v jednej premennej.", isCorrect: false }
            ]
        },
        {
            question: "Čo sú polia v JavaScripte?",
            answers: [
                { text: "Funkcie, ktoré vracajú viacero hodnôt na základe splnenej podmienky.", isCorrect: false },
                { text: "Dátové typy dovoľujúce uchovať zoznam hodnôt.", isCorrect: true },
                { text: "Premenné, ktoré obsahujú iba textové reťazce.", isCorrect: false },
                { text: "Slučky, ktoré dovoľujú opakovane spustiť niektoré riadky kódu.", isCorrect: false }
            ]
        },
        {
            question: "Čo sú objekty v JavaScripte?",
            answers: [
                { text: "Dátové štruktúry dovoľujúce evidovať vlastnosti vo formáte 'kľúč-hodnota'.", isCorrect: true },
                { text: "Metódy na prácu s poľami.", isCorrect: false },
                { text: "Miesto v pamäti počítača, kde je možné ukladať a meniť dáta počas behu programu.", isCorrect: false },
                { text: "Bloky kódu, ktoré sa spustia iba za určitej podmienky.", isCorrect: false }
            ]
        },
        {
            question: "Čo je cyklus v JavaScripte?",
            answers: [
                { text: "Štruktúra, ktorá opakuje blok kódu, kým platí určitá podmienka.", isCorrect: true },
                { text: "Funkcia, ktorá kontroluje pravdivosť výrazu.", isCorrect: false },
                { text: "Zápis, ktorého jediná úloha je zistiť, či sa premenná je typu pole.", isCorrect: false },
                { text: "Metóda na získanie konkrétnej hodnoty z objektu.", isCorrect: false }
            ]
        },
        {
            question: "Čo znamená API v programovaní?",
            answers: [
                { text: "Špeciálny dátový typ, ktorý hovorí, že premenná je zámerne prázdna.", isCorrect: false },
                { text: "Nástroj na hľadanie a opravovanie chýb v kóde.", isCorrect: false },
                { text: "Rozhranie, ktoré umožňuje aplikáciám komunikovať medzi sebou.", isCorrect: true },
                { text: "Operátor na porovnávanie hodnôt.", isCorrect: false }
            ]
        },
        {
            question: "Čo sú argumenty vo funkcii?",
            answers: [
                { text: "Metódy na iterovanie cez pole.", isCorrect: false },
                { text: "Typy premenných, ktorú sú schopné evidovať zoznam hodnôt v určitom poradí.", isCorrect: false },
                { text: "Operátory na kontrolu pravdivosti podmienky.", isCorrect: false },
                { text: "Hodnoty, ktoré posielame funkcii, aby ich mohla použiť pri výpočtoch.", isCorrect: true }
            ]
        },
        {
            question: "Aký je rozdiel medzi undefined a null v JavaScripte?",
            answers: [
                { text: "undefined znamená, že hodnota neexistuje; null znamená, že hodnota je zámerne prázdna.", isCorrect: true },
                { text: "undefined je dátový typ; null je funkcia.", isCorrect: false },
                { text: "medzi undefined a null neexistujú rozdiely.", isCorrect: false },
                { text: "null znamená, že premenná neexistuje; undefined je pole, ktoré v sebe nemá žiadne hodnoty.", isCorrect: false }
            ]
        },
        {
            question: "Na čo slúži kľúčové slovo return vo funkcii?",
            answers: [
                { text: "Na vrátenie hodnoty z funkcie späť do miesta, kde bola funkcia zavolaná.", isCorrect: true },
                { text: "Na zastavenie cyklu.", isCorrect: false },
                { text: "Na vytvorenie novej premennej.", isCorrect: false },
                { text: "Na porovnávanie hodnôt v podmienkach.", isCorrect: false }
            ]
        },
        {
            question: "Na čo pri programovaní slúži debugger?",
            answers: [
                { text: "Metóda na testovanie rýchlosti aplikácie.", isCorrect: false },
                { text: "Funkcia na automatické odstránenie chýb z kódu.", isCorrect: false },
                { text: "Nástroj na zastavenie behu kódu a kontrolu jeho stavu v danom bode, často pomáhajúci s hľadaním chýb.", isCorrect: true },
                { text: "Je to séria príkazov, ktoré majú spoločnú úlohu, sú zabalené k sebe do spoločného bloku kódu, ktorý je možné opakovane volať.", isCorrect: false }
            ]
        },
        {
            question: "Čo sú udalosti (events) v JavaScripte?",
            answers: [
                { text: "Akcie, ktoré nastávajú na webe, ako kliknutie alebo stlačenie klávesy.", isCorrect: true },
                { text: "Dátové štruktúry dovoľujúce evidovať vlastnosti vo formáte 'kľúč-hodnota'.", isCorrect: false },
                { text: "Dátový typ na reprezentovanie reťazcov.", isCorrect: false },
                { text: "Špeciálne objekty na ukladanie funkcií.", isCorrect: false }
            ]
        },
        {
            question: "Čo robí event listener v JavaScripte?",
            answers: [
                { text: "Zastavuje spúšťanie funkcie, ak dôjde k chybe.", isCorrect: false },
                { text: "Opakuje blok kódu za predpokladu, že programátorom určená podmienka zostáva splnená.", isCorrect: false },
                { text: "Čaká na určitú udalosť (napríklad kliknutie) a spustí funkciu, keď udalosť nastane.", isCorrect: true },
                { text: "Pridáva hodnoty do poľa.", isCorrect: false }
            ]
        },
        {
            question: "Čo sú knižnice (libraries) v JavaScripte?",
            answers: [
                { text: "Zbierky predpripraveného kódu, ktoré môžeme použiť na zjednodušenie programovania.", isCorrect: true },
                { text: "Funkcie, ktoré zisťujú koľko slov alebo znakov sa nachádza v texte uloženom v premennej.", isCorrect: false },
                { text: "Nástroje na zisťovanie syntaxových chýb.", isCorrect: false },
                { text: "Hodnoty, ktoré posielame funkcii, aby ich mohla použiť pri výpočtoch.", isCorrect: false }
            ]
        },
        {
            question: "Ktorý z nasledujúcich zápisov správne vytvára novú premennú v JavaScripte?",
            answers: [
                { text: "variable score = 420;", isCorrect: false },
                { text: "let score = 420;", isCorrect: true },
                { text: "new score := 420;", isCorrect: false },
                { text: "create score 420;", isCorrect: false }
            ]
        },
        {
            question: "Ktorý zápis v JavaScripte spustí cyklus?",
            answers: [
                { text: "loop (i = 0; i < 5; i++) { console.log(i); }", isCorrect: false },
                { text: "cycle { i = 0; while i < 5 { i++; } }", isCorrect: false },
                { text: "for (let i = 0; i < 5; i++) { console.log(i); }", isCorrect: true },
                { text: "for i in 5: print(i)", isCorrect: false }
            ]
        },
        {
            question: "Ktorý zápis správne vytvorí novú funkciu v JavaScripte?",
            answers: [
                { text: "function greet() { console.log('Hello!'); }", isCorrect: true },
                { text: "function greet { print('Hello!'); }", isCorrect: false },
                { text: "createFunction greet() { console.log('Hello!'); }", isCorrect: false },
                { text: "def greet() { console.log('Hello!'); }", isCorrect: false }
            ]
        },
        {
            question: "Ktorý je správny zápis pre podmienku v JavaScripte?",
            answers: [
                { text: "if x > 10 then { console.log('Viac jak 10, menej jak Vašo!'); }", isCorrect: false },
                { text: "when (x > 10) { console.log('Viac jak 10, menej jak Vašo!'); }", isCorrect: false },
                { text: "if (x > 10) { console.log('Viac jak 10, menej jak Vašo!'); }", isCorrect: true },
                { text: "if x > 10: print('Viac jak 10, menej jak Vašo!')", isCorrect: false }
            ]
        },
        {
            question: "Ktorý kód správne vytvorí nové pole?",
            answers: [
                { text: "let numbers = [1, 2, 3, 4];", isCorrect: true },
                { text: "array numbers = [1, 2, 3, 4];", isCorrect: false },
                { text: "let numbers = {1, 2, 3, 4};", isCorrect: false },
                { text: "let numbers = (1, 2, 3, 4);", isCorrect: false }
            ]
        },
        {
            question: "Ktorý zápis správne vytvorí nový objekt?",
            answers: [
                { text: "let legend = { name: 'Vašo', age: 69 };", isCorrect: true },
                { text: "new object legend = { name = 'Vašo', age = 69 };", isCorrect: false },
                { text: "let legend = (name: 'Vašo', age: 69);", isCorrect: false },
                { text: "const legend = [ name: 'Vašo', age: 69 ];", isCorrect: false }
            ]
        },
        {
            question: "Ktorý kód správne spustí funkciu a využije všetky jej argumenty?",
            answers: [
                { text: "function add(a, b) { return a + b; } plus(3);", isCorrect: false },
                { text: "plus(3, 5) { function add(a, b) { return a + b; } }", isCorrect: false },
                { text: "function plus(a, b) { return a + b; } plus(3, 5);", isCorrect: true },
                { text: "add(3, 5); (Correct code is: add(a, b) { return a+b} add(3,5)", isCorrect: false }
            ]
        },
        {
            question: "Aký je hlavný rozdiel medzi let a const v JavaScripte?",
            answers: [
                { text: "const znamená, že premenná je vždy typu číslo.", isCorrect: false },
                { text: "let je starší spôsob deklarácie premenných.", isCorrect: false },
                { text: "const sa používa na vytvorenie konštánt, ktoré nemožno predefinovať.", isCorrect: true },
                { text: "let sa používa len na deklaráciu globálnych premenných.", isCorrect: false }
            ]
        },
        {
            question: "Ktorý kód správne zavolá funkciu createCard?",
            answers: [
                { text: "createCard => ();", isCorrect: false },
                { text: "call createCard;", isCorrect: false },
                { text: "function createCard();", isCorrect: false },
                { text: "createCard();", isCorrect: true }
            ]
        },
        {
            question: "Čo je npm?",
            answers: [
                { text: "Služba na hosťovanie webstránok tak, aby boli verejne prístupné.", isCorrect: false },
                { text: "Programovací jazyk pre prácu s databázou.", isCorrect: false },
                { text: "Knižnica na tvorbu animácií.", isCorrect: false },
                { text: "Program pre správu knižníc a balíčkov pre JavaScript.", isCorrect: true }
            ]
        },
        {
            question: "Na čo sa používa Node.js?",
            answers: [
                { text: "Na vytváranie responzívnych obrázkov.", isCorrect: false },
                { text: "Na ukladanie dát v dočasnej pamäti prehliadača.", isCorrect: false },
                { text: "Na spúšťanie JavaScriptu mimo webového prehliadača.", isCorrect: true },
                { text: "Na vytváranie CSS štýlov.", isCorrect: false }
            ]
        },
        {
            question: "Na čo slúži funkcia fetch v JavaScripte?",
            answers: [
                { text: "Na deklarovanie premenných a konštánt.", isCorrect: false },
                { text: "Na získavanie údajov z webových API.", isCorrect: true },
                { text: "Na pridávanie nových HTML elemetov do webstránky.", isCorrect: false },
                { text: "Na spúšťanie cyklov ak platí podnienka.", isCorrect: false }
            ]
        },
        {
            question: "Ktorý príklad správne používa fetch?",
            answers: [
                { text: "fetch(url) => { console.log(url.data); }", isCorrect: false },
                { text: "execute fetch({ url: 'https://api.example.com' })", isCorrect: false },
                { text: "getFetch('https://api.example.com');", isCorrect: false },
                { text: "fetch('https://api.example.com').then(response => response.json()).then(data => console.log(data));", isCorrect: true }
            ]
        },
        {
            question: "Aký je hlavný účel databáz v aplikáciách?",
            answers: [
                { text: "Ukladať a organizovať údaje.", isCorrect: true },
                { text: "Primárne na správne formátovanie dátumov.", isCorrect: false },
                { text: "Na generovanie náhodných čísel.", isCorrect: false },
                { text: "Na zjednodušenie písania CSS štýlov.", isCorrect: false }
            ]
        },
        {
            question: "Ktoré z týchto sú príklady reaktívnych UI frameworkov?",
            answers: [
                { text: "Flask, Express, Django", isCorrect: false },
                { text: "jQuery, Bootstrap, TailwindCSS", isCorrect: false },
                { text: "Angular, Vue, React", isCorrect: true },
                { text: "Node.js, Nginx, Apache", isCorrect: false }
            ]
        },
        {
            question: "Čo sa rozumie pod pojmom backend vo webovom programovaní?",
            answers: [
                { text: "Používateľské rozhranie aplikácie.", isCorrect: false },
                { text: "Časť aplikácie, ktorá beží na serveri a spracováva logiku, prípadne komunikuje s databázou.", isCorrect: true },
                { text: "Šablóna HTML stránky.", isCorrect: false },
                { text: "Softvér pre zjednodušenie písania JavaScript kódu.", isCorrect: false }
            ]
        },
        {
            question: "Čo sa rozumie pod pojmom frontend vo webovom programovaní?",
            answers: [
                { text: "Časť aplikácie, ktorá beží na serveri a spracováva dáta.", isCorrect: false },
                { text: "Používateľské rozhranie a interaktívna časť aplikácie.", isCorrect: true },
                { text: "Softvér na hosťovanie webových aplikácií.", isCorrect: false },
                { text: "Nástroj na debugovanie kódu.", isCorrect: false }
            ]
        },
        {
            question: "Čo je server v kontexte webového programovania?",
            answers: [
                { text: "Zariadenie alebo aplikácia, ktorá poskytuje služby alebo údaje klientovi.", isCorrect: true },
                { text: "Nástroj na vytváranie CSS animácií.", isCorrect: false },
                { text: "Hardvér, ktorý vykresľuje HTML stránky.", isCorrect: false },
                { text: "Program na spracovanie obrázkov.", isCorrect: false }
            ]
        },
        {
            question: "Čo je klient v kontexte webového programovania?",
            answers: [
                { text: "Zariadenie alebo aplikácia, ktorá prijíma a zobrazuje údaje od servera, napríklad webový prehliadač.", isCorrect: true },
                { text: "Časť aplikácie bežiaca na serveri.", isCorrect: false },
                { text: "Program na vytváranie, správu a optimalizáciu databáz.", isCorrect: false },
                { text: "Hardvér na spúšťanie backendového kódu.", isCorrect: false }
            ]
        },
        {
            question: "Aký je hlavný účel console.log() v JavaScripte?",
            answers: [
                { text: "Na spracovanie údajov zo servera.", isCorrect: false },
                { text: "Na vytváranie logických operácií.", isCorrect: false },
                { text: "Na vypísanie hodnôt do konzole, často pre účely debugovania.", isCorrect: true },
                { text: "Na odosielanie údajov na server, najčastejšie pomocou metódy POST.", isCorrect: false }
            ]
        },
        {
            question: "Ktorá z možností najlepšie vystihuje JavaScript?",
            answers: [
                { text: "JavaScript je štýlovací jazyk na úpravu vzhľadu webových stránok a aplikácií.", isCorrect: false },
                { text: "JavaScript je softvér pre písanie programátorského kódu.", isCorrect: false },
                { text: "JavaScript je databázový nástroj pre evidenciu údajov na strane servera.", isCorrect: false },
                { text: "JavaScript je programovací jazyk vytvorený primárne pre pridávanie interaktivity na webové stránky.", isCorrect: true }
            ]
        },
        {
            question: "Čo sa stane, ak v JavaScripte nepridáte bodkočiarku na koniec príkazu?",
            answers: [
                { text: "Kód nebude fungovať a spôsobí chybu a jej konkrétny text vypíše do konzole.", isCorrect: false },
                { text: "JavaScript automaticky pochopí koniec príkazu vo väčšine prípadov.", isCorrect: true },
                { text: "JavaScript automaticky pridá bodkočiarku len v komentároch.", isCorrect: false },
                { text: "Bodkočiarka nikdy nie je a nikdy nebola potrebná ani používaná v JavaScripte.", isCorrect: false }
            ]
        },
        {
            question: "Aký je výsledok operácie 5 + '5'?",
            answers: [
                { text: "10", isCorrect: false },
                { text: "NaN", isCorrect: false },
                { text: "'55'", isCorrect: true },
                { text: "undefined", isCorrect: false }
            ]
        },
        {
            question: "Ktorý operátor v JavaScripte kontroluje rovnosť hodnôt vrátane ich dátových typov?",
            answers: [
                { text: "===", isCorrect: true },
                { text: "==", isCorrect: false },
                { text: "=", isCorrect: false },
                { text: "!==", isCorrect: false }
            ]
        }
    ];

    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const startScreen = document.getElementById('start-screen');
    const questionCard = document.getElementById('question-card');
    const questionText = document.getElementById('question-text');
    const answersContainer = document.getElementById('answers-container');
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');

    let shuffledQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    function shuffleQuestions() {
        shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    }

    function startGame() {
        startScreen.classList.add('hidden');
        questionCard.classList.remove('hidden');
        nextBtn.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        score = 0;
        currentQuestionIndex = 0;
        shuffleQuestions();
        showQuestion(shuffledQuestions[currentQuestionIndex]);
    }

    function showQuestion(question) {
        // Clear previous answers
        answersContainer.innerHTML = '';
        
        // Display question text
        questionText.textContent = question.question;

        // Create and display answer buttons
        question.answers.forEach(answer => {
            const button = document.createElement('button');
            button.textContent = answer.text;
            button.classList.add('answer-btn');
            if (answer.isCorrect) {
                button.dataset.correct = answer.isCorrect;
            }
            button.addEventListener('click', selectAnswer);
            answersContainer.appendChild(button);
        });
    }

    function selectAnswer(e) {
        const selectedButton = e.target;
        const correct = selectedButton.dataset.correct === 'true';

        if (correct) {
            score++;
            selectedButton.classList.add('correct');
        } else {
            selectedButton.classList.add('wrong');
            // Show correct answer
            Array.from(answersContainer.children).forEach(button => {
                if (button.dataset.correct === 'true') {
                    button.classList.add('correct');
                }
            });
        }

        // Disable all buttons after one is selected
        Array.from(answersContainer.children).forEach(button => {
            button.disabled = true;
        });

        nextBtn.style.visibility = 'visible';
    }

    function setNextQuestion() {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            showQuestion(shuffledQuestions[currentQuestionIndex]);
            nextBtn.style.visibility = 'hidden';
        } else {
            showResults();
        }
    }

    function showResults() {
        questionCard.classList.add('hidden');
        nextBtn.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        resultText.textContent = `Váš výsledek: ${score} z ${shuffledQuestions.length}`;
    }

    // Event Listeners
    startBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', setNextQuestion);
    restartBtn.addEventListener('click', startGame);

    // Initial state setup
    nextBtn.style.visibility = 'hidden';
});