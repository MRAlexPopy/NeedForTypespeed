//1. VARIABLES AND GLOBAL CONFIGS

//Definesc ordinea in care apar literele in modul de antrenament
var charach_order = "eniartlosudychgmpbkwvfzqxj0123456789.,'-;[]/=";

//Definesc dictionarele de cuvinte pentru limbile engleza si romana
var banca_cuvinte = {
    en: [
        "the", "near", "ear", "art", "rate", "tear", "net", "ten", "ant", "real", "let", "see", "sea", "one", "not",
        "too", "root", "soon", "star", "line", "list", "into", "site", "user", "data", "tree", "rose", "dust", "sand", "disk",
        "code", "java", "node", "json", "text", "type", "void", "main", "null", "true", "date", "file", "path", "hash", "loop",
        "input", "output", "print", "scan", "click", "mouse", "screen", "pixel", "linux", "apple", "win", "mac", "cmd", "alt",
        "keyboard", "monitor", "speaker", "router", "server", "client", "socket", "packet", "bridge", "switch", "cloud"
    ],
    ro: [
        "el", "ea", "ei", "ele", "noi", "voi", "tot", "rar", "iar", "ana", "are", "ere", "era", "ren", "tren", "trei", "lin",
        "rol", "val", "sol", "lan", "alt", "salt", "stai", "stau", "sare", "care", "tare", "mare", "dar", "dor", "nor", "cor",
        "cod", "net", "web", "bot", "bit", "set", "get", "put", "out", "in", "for", "if", "var", 
        "text", "tastatura", "date", "info", "curs", "start", "stop", "joaca", "joc", "fisc", "disc", "plisc", "strop", "scris",
        "program", "functie", "metoda", "clasa", "obiect", "sistem", "fisier", "folder", "acces", "server", "retea"
    ]
};

var texte_race = {
    en: [
        "The quick brown fox jumps over the lazy dog.",
        "To be or not to be, that is the question.",
        "All that glitters is not gold.",
        "A journey of a thousand miles begins with a single step.",
        "Programming is the art of telling another human what one wants the computer to do.",
        "Simplicity is the soul of efficiency.",
        "Sit at the chessboard and play with yourself"
    ],
    ro: [
        "Cine se trezeste de dimineata ,ajunge sa prezinte proiectul",
        "Daca nu stii ce sa faci pur si simplu nu fa nimic ",
        "Nu tot ce zboară se mănâncă, dar tot ce se mananca zboara ",
        "O călătorie de o mie de mile începe cu o sticla de bere si una de vin .",
        "Programarea este arta de a castiga multi bani ."
    ]
};

var traduceri = {
    en: {
        nav_home: "Home", nav_race: "Race", nav_training: "Training", nav_settings: "Settings",
        settings_title: "Settings", diff_title: "Difficulty", theme_title: "Theme", lang_title: "Language", reset_btn: "Reset Progress"
    },
    ro: {
        nav_home: "Acasă", nav_race: "Cursă", nav_training: "Antrenament", nav_settings: "Setări",
        settings_title: "Setări", diff_title: "Dificultate", theme_title: "Temă", lang_title: "Limbă", reset_btn: "Resetează Progresul"
    }
};

var setari_implicite = { theme: 'Dark', difficulty: 'Normal', lang: 'en', unlockedChars: 'enia' }; 


//2. USEFUL FUNCTIONS(LOADING AND SAVING)

document.addEventListener('DOMContentLoaded', function() {
    //Incarc user settings  din localStorage
    incarcasetari(); 
    
    //Verific URL ul  pentru a determina pe ce pagina se afla user ul 
    var cale = window.location.pathname;
    var parti = cale.split("/");
    var paginacurenta = parti[parti.length - 1];
    
    //initializez page urile curente
    if (paginacurenta == 'race.html') initmodcursa();
    if (paginacurenta == 'training.html') initmodantrenament();
    if (paginacurenta == 'settings.html') initpaginasetari();
    if (paginacurenta == 'index.html' || paginacurenta == '') initdashboard();
});

//aici pur si simplu vreau sa citescs din baza de saved settings
function obtinesetari() {
    var salvat = localStorage.getItem('nfts_settings');
    //Verific daca exista saved data  otherwise  returnez default settings
    if (salvat != null) {
        return JSON.parse(salvat);
    } else {
        return setari_implicite;
    }
}

//urmeaza sa implementez functia de save a noilor setari in browserr
function save_settingss(setarinoi) {
    var stringsetari = JSON.stringify(setarinoi);
    localStorage.setItem('nfts_settings', stringsetari);
    //Reincarc setarile pentru a aplica schimbarile vizuale
    incarcasetari();
}

function incarcasetari() {
    var s = obtinesetari();
    document.body.className = ''; 
    if (s.theme == 'Light') document.body.classList.add('light-theme');
    if (s.theme == 'Neon') document.body.classList.add('neon-theme');

    //aici ma ocup de elemtente/cuvinte pe care trebuie sa le traduc dintr o limba in alta
    var textetraduse = traduceri[s.lang];
    if (textetraduse) {
        var elemente = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < elemente.length; i++) {
            var el = elemente[i];
            var cheie = el.getAttribute('data-i18n');
            if (textetraduse[cheie]) {
                el.innerText = textetraduse[cheie];
            }
        }
    }
}


//3. SETTINGS

function initpaginasetari() {
    var setari = obtinesetari();
    function confg_group(selector, cheiesetare) {
        var butoane = document.querySelectorAll(selector + ' .setting-option');
        
        //parsez buton cu buton din grupul specifyed 
        for (var i = 0; i < butoane.length; i++) {
            var btn = butoane[i];
            var valoare = btn.getAttribute('data-val');
            if (valoare == null) {
                valoare = btn.innerText;
            }
            
            //Verific daca valoarea butonului corespunde cu state ul curent 
            if (valoare == setari[cheiesetare]) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }

            //Adaug un listener de eveniment pentru click
            btn.onclick = function() {
                var val_new = this.getAttribute('data-val');
                if (val_new == null) {
                    val_new = this.innerText;
                }
                var s = obtinesetari(); 
                s[cheiesetare] = val_new;
                save_settingss(s);
                location.reload(); 
            };
        }
    }

    //setez  grupurile de butoane in funcite de dificultate theme si language
    confg_group('.difficulty-opts', 'difficulty');
    confg_group('.theme-opts', 'theme');
    confg_group('.lang-opts', 'lang');

    //Verific si creez butonul de resetare a progresului daca nu exista
    var container = document.querySelector('.settings-container');
    var butonresetexist = document.getElementById('reset-progress-btn');
    
    if (!butonresetexist && container) {
        var new_sect = document.createElement('section');
        new_sect.className = 'setting-group';
        
        //Construiesc HTML-ul pentru danger zone  prin strings concatanation
        var cnt_html = '';
        cnt_html = cnt_html + '<h2 style="color: red; border-color: red;">DANGER ZONE</h2>';
        cnt_html = cnt_html + '<div class="options">';
        cnt_html = cnt_html + '<button id="reset-progress-btn" style="padding: 10px 20px; background: red; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">';
        cnt_html = cnt_html + 'RESET ALL PROGRESS';
        cnt_html = cnt_html + '</button>';
        cnt_html = cnt_html + '</div>';
        cnt_html = cnt_html + '<p style="color: #999; margin-top: 10px; font-size: 0.9rem;">Apasa aici daca ordinea literelor pare gresita.</p>';
        new_sect.innerHTML = cnt_html;
        container.appendChild(new_sect);
        document.getElementById('reset-progress-btn').onclick = function() {
            if(confirm("Esti sigur? Asta va sterge tot progresul si va repara ordinea literelor.")) {
                localStorage.removeItem('nfts_settings');
                location.reload();
            }
        };
    }
}


//4.TRAINING MODE

function initmodantrenament() {
    var setari = obtinesetari();
    var charac_unlocked = setari.unlockedChars; 
    var continut_prin = document.querySelector('.main-content');
    
    //Verific daca bara de progres exista deja in DOM
    var barprogres = document.getElementById('progression-bar');
    if (!barprogres) {
        barprogres = document.createElement('div');
        barprogres.id = 'progression-bar';
        barprogres.className = 'progression-bar';
        continut_prin.prepend(barprogres);
    }
    
    //implementez o functie care deseneaza vizual characrele deblocate in barprogress
    function draw_bar() {
        barprogres.innerHTML = ''; 
        var toatecharacrele = charach_order.split('');
        
        //Itereaz prin toate characrele posibile
        for (var i = 0; i < toatecharacrele.length; i++) {
            var characr = toatecharacrele[i];
            var cutie = document.createElement('div');
            cutie.className = 'prog-char';
            cutie.innerText = characr;
            
            //efectuwz verificarea characrelor sa vad daca se incadreaza in cele deja known
            var estedeblocat = false;
            for(var k=0; k<charac_unlocked.length; k++) {
                if(charac_unlocked[k] == characr) {
                    estedeblocat = true;
                }
            }

            if (estedeblocat) {
                cutie.classList.add('unlocked');
            }
            
            if (characr == charac_unlocked[charac_unlocked.length - 1]) {
                cutie.classList.add('current-target');
            }
            barprogres.appendChild(cutie);
        }
    }
    draw_bar();

    //Verific si creez zona de live statistics 
    var bar_stats = document.getElementById('training-stats');
    if (!bar_stats) {
        bar_stats = document.createElement('div');
        bar_stats.id = 'training-stats';
        bar_stats.style.display = "flex";
        bar_stats.style.justifyContent = "center";
        bar_stats.style.gap = "20px";
        bar_stats.style.fontSize = "1.2rem";
        bar_stats.style.marginBottom = "20px";
        bar_stats.style.color = "var(--secondary-color)";
        bar_stats.style.fontWeight = "bold";
       
        bar_stats.innerHTML = '<span id="tr-wpm">WPM: 0</span> | <span id="tr-acc">Acc: 100%</span> | <span id="tr-time">Time: 0s</span>';
       
        //Inserez bara de statistici inainte de containeru keyboard ului
        var zonaafisare = document.getElementById('training-display');
        if (zonaafisare) {
            continut_prin.insertBefore(bar_stats, zonaafisare);
        } else {
            var tastatura = document.querySelector('.keyboard-container');
            continut_prin.insertBefore(bar_stats, tastatura);
        }
    }

    //Creez zona unde va fi afisat textul de tastat
    var zona_txt = document.getElementById('training-display');
    if (!zona_txt) {
        zona_txt = document.createElement('div');
        zona_txt.id = 'training-display';
        zona_txt.style.fontSize = "2.5rem";
        zona_txt.style.marginBottom = "30px";
        zona_txt.style.fontFamily = "monospace";
        zona_txt.style.minHeight = "50px";
        zona_txt.style.letterSpacing = "2px";
        
        var tastaturadiv = document.querySelector('.keyboard-container');
        if(tastaturadiv) {
            continut_prin.insertBefore(zona_txt, tastaturadiv);
        }
    }

    //filtez cuvintele din dictionary bazar pe literele la care am dat unlock
    function obtinecuvintevalide() {
        var dictionar = banca_cuvinte[setari.lang];
        var cuvinteposibile = [];
        
        //Parcurg fiecare cuvant din dictionar
        for (var i = 0; i < dictionar.length; i++) {
            var cuvant = dictionar[i];
            var estevalid = true;
            
            //Verific fiecare litera a cuvantului curent
            for (var j = 0; j < cuvant.length; j++) {
                var litera = cuvant[j].toLowerCase();
                var gasit = false;
                
                //Verific daca litera exista in lista de characters unlocked
                for(var x = 0; x < charac_unlocked.length; x++) {
                    if(charac_unlocked[x] == litera) {
                        gasit = true;
                    }
                }

                //Daca o litera nu este gasita, cuvantul nu este valid
                if (gasit == false) {
                    estevalid = false;
                }
            }
            
            //Daca toate literele sunt cunoscute, adaug word ul  in list
            if (estevalid) {
                cuvinteposibile.push(cuvant);
            }
        }
        
        if (cuvinteposibile.length < 3) {
            return genereazapseudocuvinte(8);
        }
        return cuvinteposibile;
    }

    //Functie care genereaza random words din characrele cunoscute
    function genereazapseudocuvinte(numar) {
        var lista = [];
        for(var i=0; i<numar; i++) {
            var cuvantnou = "";
            var lungime = Math.floor(Math.random() * 3) + 2; 
            for(var j=0; j<lungime; j++) {
                var indexrandom = Math.floor(Math.random() * charac_unlocked.length);
                cuvantnou = cuvantnou + charac_unlocked[indexrandom];
            }
            lista.push(cuvantnou);
        }
        return lista;
    }

    //genrez bara de text pentru zona de training 
    function genereazalinie() {
        var cuvintevalide = obtinecuvintevalide();
        var linie = "";
        
        var literatinta = charac_unlocked[charac_unlocked.length - 1]; 
        
        //Generez 10 cuvinte per linie
        for (var i = 0; i < 10; i++) {
            var cuvintecutinta = [];
            
            //Caut cuvintele care contin litera pe care o invatam acum
            for (var k = 0; k < cuvintevalide.length; k++) {
                if (cuvintevalide[k].indexOf(literatinta) !== -1) {
                    cuvintecutinta.push(cuvintevalide[k]);
                }
            }
            
            var listafinala = cuvintevalide;
            //am decis sa setez sansa la 60 la suta cand vine vorba de randomness-ul cuvintelor care contin the new letter
            if (Math.random() > 0.4 && cuvintecutinta.length > 0) {
                listafinala = cuvintecutinta;
            }
            
            var indexal = Math.floor(Math.random() * listafinala.length);
            var cuvantales = listafinala[indexal];
            linie += cuvantales + " ";
        }
        return linie.trim();
    }

    var txt_curr = genereazalinie();
    var indexcharacr = 0;
    var tmp_start = null;
    var total_apasari = 0;
    var apasaricorecte = 0;
    var int_timer = null;

    //acum vreau ca textul meu sa fie afisat pe ecran letter by letter
    function rand_txt() {
        zona_txt.innerHTML = '';
        var characretext = txt_curr.split('');
        
        for (var i = 0; i < characretext.length; i++) {
            var characr = characretext[i];
            var span = document.createElement('span');
            span.innerText = characr;
            
            if (i < indexcharacr) { 
                span.style.color = 'var(--accent-color)'; 
                span.style.opacity = '0.5'; 
            } else if (i == indexcharacr) { 
                span.style.borderBottom = "3px solid var(--highlight-color)"; 
                span.style.backgroundColor = "rgba(255,255,255,0.1)"; 
            }
            zona_txt.appendChild(span);
        }
    }
    rand_txt();

    
    function actualiz_stats() {
        if (tmp_start == null) return;
        var acum = new Date();
        var minutess = (acum - tmp_start) / 1000 / 60; 
        
        var wpm = 0;
        if (minutess > 0) {
            wpm = Math.round((apasaricorecte / 5) / minutess);
        } 
        
        var accur = 100;
        if (total_apasari > 0) {
            accur = Math.round((apasaricorecte / total_apasari) * 100);
        }
        
        document.getElementById('tr-wpm').innerText = "WPM: " + wpm;
        document.getElementById('tr-acc').innerText = "Acc: " + accur + "%";
        document.getElementById('tr-time').innerText = "Time: " + Math.floor(minutess * 60) + "s";
    }

    document.addEventListener('keydown', function(e) {
        if(e.key.length > 1 && e.key !== 'Backspace') return;
        
        //pornes cronomectrul cand prinma tastaa este apasata 
        if (!tmp_start) { 
            tmp_start = new Date(); 
            int_timer = setInterval(actualiz_stats, 1000); 
        }

       
        var taste = document.querySelectorAll('.key');
        for (var i = 0; i < taste.length; i++) {
            var tasta = taste[i];
            if (tasta.innerText.toUpperCase() === e.key.toUpperCase()) {
                tasta.style.transform = "scale(0.9)";
                tasta.style.backgroundColor = "var(--highlight-color)";
                setTimeout(function() { 
                    tasta.style.transform = "scale(1)"; 
                    tasta.style.backgroundColor = ""; 
                }, 100);
                break;
            }
        }

        total_apasari++;
        var characrtinta = txt_curr[indexcharacr];
        
        //verific daca tasta apasata este cea corecta
        if (e.key === characrtinta) {
            apasaricorecte++;
            indexcharacr++;
            if (indexcharacr >= txt_curr.length) {
                check_unlock();
                txt_curr = genereazalinie();
                indexcharacr = 0;
            }
            rand_txt();
        } else {
            //Daca tasta e gresita, fac ecranul red 
            document.body.style.backgroundColor = "#300";
            setTimeout(function() { document.body.style.backgroundColor = ""; }, 100);
        }
        actualiz_stats();
    });

    //verific daca utilizatorul indeplineste conditiile pentru a debloca o noua litera
    function check_unlock() {
        if (charac_unlocked.length < charach_order.length) {
            var minutess = (new Date() - tmp_start) / 1000 / 60; 
            var wpmfinal = 0;
            if (minutess > 0) wpmfinal = Math.round((apasaricorecte / 5) / minutess);
            
            var accfinal = 0;
            if (total_apasari > 0) accfinal = Math.round((apasaricorecte / total_apasari) * 100);

            //am decis ca  Viteza peste 50wpm si accuraccy ul peste 95 la suta ar fi niste  limite minime rezonabile de a da unlock la noua litera
            if (wpmfinal > 50 && accfinal > 95) {
                var urmatorulcharacr = charach_order[charac_unlocked.length];
                setari.unlockedChars += urmatorulcharacr;
                save_settingss(setari);
                
                alert("IMPRESIONANT! \n\nWPM: " + wpmfinal + " | accur: " + accfinal + "%\n\nNIVEL NOU! characr deblocat: [ " + urmatorulcharacr.toUpperCase() + " ]");
                location.reload(); 
            } else {
                console.log("Continua antrenamentul. WPM: " + wpmfinal + " (Tinta: 50), Acc: " + accfinal + "% (Tinta: 95%)");
            }
        }
    }
}


 //5.RACE MODE
  
function initmodcursa() {
    var canvas = document.getElementById('raceCanvas');
    if(!canvas) return;
    
    var ctx = canvas.getContext('2d');
    var input = document.querySelector('input[type="text"]');
    var textdisplay = document.querySelector('.test-text');
    var elwpm = document.querySelector('.stats-section p:nth-child(1)');
    var elacc = document.querySelector('.stats-section p:nth-child(2)');
    var eltime = document.querySelector('.stats-section p:nth-child(3)');

    var setari = obtinesetari();
    
    var texte = texte_race[setari.lang];
    if (!texte) texte = texte_race['en'];
    
    var indexrand = Math.floor(Math.random() * texte.length);
    var text_cursa = texte[indexrand];
    var poz_player = 10;
    var poz_bot = 10;
    var cursa_activa = false; 
    var tmp_start = null;
    var int_timer = null;
    var t_tastat = 0;
    var taste_corecte = 0;
    
    var vitezabot = 1.2;
    
    if (setari.difficulty == 'Easy') vitezabot = 0.5;
    if (setari.difficulty == 'Hard') vitezabot = 2.5;
    
    function set_theme_colour(numevar) { 
        return getComputedStyle(document.body).getPropertyValue(numevar).trim(); 
    }

   
    function prep_afis_text() {
        textdisplay.innerHTML = '';
        var characre = text_cursa.split('');
        for (var i = 0; i < characre.length; i++) {
            var s = document.createElement('span');
            s.innerText = characre[i];
            textdisplay.appendChild(s);
        }
    }
    prep_afis_text();

    //desenez masinile pe modul de race
    function draw_car(x, y, culoare, eticheta) {
        ctx.fillStyle = culoare;
        ctx.fillRect(x, y + 10, 40, 15);
        ctx.fillRect(x + 10, y, 20, 10);
        ctx.fillStyle = '#fff'; 
        ctx.font = '10px Arial'; 
        ctx.fillText(eticheta, x, y - 5);
        
        ctx.fillStyle = '#333'; 
        ctx.beginPath(); 
        ctx.arc(x + 10, y + 25, 5, 0, Math.PI*2); 
        ctx.arc(x + 35, y + 25, 5, 0, Math.PI*2); 
        ctx.fill();
    }

    //fucntie de desn al jocului
    function deseneazajoc() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = set_theme_colour('--border-color');
        ctx.beginPath(); 
        ctx.moveTo(0, 75); 
        ctx.lineTo(canvas.width, 75); 
        ctx.stroke();
        
        //desenez linia de sosire
        ctx.fillStyle = '#fff'; 
        var xsosire = canvas.width - 40; 
        for(var i=0; i<150; i+=20) ctx.fillRect(xsosire, i, 10, 10);
        
        //desenez cele doua masini
        draw_car(poz_player, 20, set_theme_colour('--accent-color'), "TU");
        draw_car(poz_bot, 95, set_theme_colour('--highlight-color'), "BOT");
        
        if(cursa_activa) requestAnimationFrame(deseneazajoc);
    }

    //Calculez si afisez WPM si accura live
    function actualiz_statslive() {
        if(tmp_start == null) return;
        var sec = Math.floor((Date.now() - tmp_start) / 1000);
        
        var wpm = 0;
        if (sec > 0) wpm = Math.round((taste_corecte / 5) / (sec/60));
        
        var acc = 100;
        if (t_tastat > 0) acc = Math.round((taste_corecte / t_tastat) * 100);
        
        elwpm.innerText = "WPM: " + wpm;
        elacc.innerText = "Accuracy: " + acc + "%";
        eltime.innerText = "Time: " + sec + "s";
    }

  
    setInterval(function() {
        if(cursa_activa && poz_bot < canvas.width - 60) {
            poz_bot += vitezabot * (Math.random() + 0.5);
        } else if (cursa_activa && poz_bot >= canvas.width - 60) {
            termina_cursa("Bot");
        }
    }, 50);

   
    input.addEventListener('input', function(e) {
        if(!cursa_activa) {
            cursa_activa = true;
            tmp_start = Date.now();
            int_timer = setInterval(actualiz_statslive, 10);
            deseneazajoc();
        }
        var val = input.value;
        var spanuri = textdisplay.querySelectorAll('span');
        t_tastat++; 
        
        var numarcorecte = 0;
        var totulcorectpanaacum = true;
        
        //Verific every letter  din text si parcurgg DOM-ul 
        for (var i = 0; i < spanuri.length; i++) {
            var s = spanuri[i];
            if (val[i] == null) { 
                s.style.color = ''; 
                s.className = ''; 
            } else if (val[i] === s.innerText && totulcorectpanaacum) { 
                s.style.color = set_theme_colour('--accent-color'); 
                s.className = 'correct'; 
                numarcorecte++; 
            } else { 
                s.style.color = 'red'; 
                s.className = 'incorrect'; 
                totulcorectpanaacum = false; 
            }
        }
        
        taste_corecte = numarcorecte;
        actualiz_statslive();
        //Calculez pozitia masinii jucatorului raportat la progresull acestuia
        poz_player = 10 + ((numarcorecte / text_cursa.length) * (canvas.width - 70));
        
        if(val === text_cursa)termina_cursa("Player");
    });

    //am implementat o functie care atesta finalul cursei si declara castigatoruul cursei 
    function termina_cursa(castigator) {
        cursa_activa = false;
        clearInterval(int_timer);
        input.disabled = true;
        setTimeout(function() {
            var mesaj = (castigator == "Player") ? "AI CASTIGAT!" : "A CASTIGAT BOTUL!";
            alert(mesaj + "\nStatistici: " + elwpm.innerText);
            location.reload();
        }, 100);
    }
    deseneazajoc();
}

function initdashboard() {}