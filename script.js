

let countryCode
async function getData() {
    const response = await fetch('https://api.country.is')
    const data = await response.json();
    return data;
}
getData().then(data => {
    //console.log(data)
});
getData().then(data => {
    ipAdress = data.ip
    countryCode = data.country
    city = data.city
    changeLanguage(countryCode)
    //return countryCode;
})
function changeLanguage(value, regionCode, city) {
    if (value === 'DE' || value == "AT" || value == "CH") {
        translate_de()
    }
    else if (value === 'GB') {
        //
    }
    else if (value === 'IE') {
        //
    }
    else if (value === 'SG') {
        //
    }
    else if (value === 'FR') {
        translate_fr()
    }
    else if (value === 'DK') {
        translate_dk()
    }
    else if (value === 'IT') {
        translate_it()
    }
    else if (value === 'CA' && (city === 'Quebec' || city === 'Montreal')) {
        translate_fr()
    }
    else if (value === 'SE') {
        translate_se()
    }
    else if (value === 'ES') {
        translate_es()
    }
    else if (value == "BE") {
        console.log('blabla')
        if (regionCode === 'BRU') {
            const randomNumber = Math.floor(Math.random() * 2);
            if (randomNumber === 0) {
                translate_dutch()
            } else {
                translate_fr()
            }
        } else if (regionCode === 'WBR' || regionCode === 'WHT' || regionCode === 'WLG' || regionCode === 'WLX' || regionCode === 'WNA' || regionCode === 'WAL') {
            translate_fr()
        }
        else {
            translate_dutch()
        }
    }
    else if (value == "NO") {
        translate_no()
    }
    else if (value == "CZ") {
        translate_cz()
    }
    else if (value == "GR") {
        translate_gr()
    }
    else if (value == "FI") {
        translate_fi()
    }
    else if (value == "PL") {
        translate_pl()
    }
    else if (value == "PT") {
        translate_pt()
    }
}

$("#clickButton").click(function () {
    /* if (countryCode === 'CH') {
         window.location.href = "https://1.ch01trckingmic.com/click?pid=210&offer_id=45&sub1=ss&sub2=BadooHole&sub3=BadooHole&l=1617043495";
     }*/
    if (countryCode === 'HU') {
        window.location.href = "https://1.hu01trckingmic.com/click?pid=210&offer_id=588&&sub2=BadooHole&l=1708528476";
    }
 
    else if (countryCode === 'HR') {
        window.location.href = "https://lgfmoney.g2afse.com/sl?id=5f95e983127bd6bcbd271fd2&pid=154&sub1=kiha&sub2=BadooHole"; //LGF
    }
     else if (countryCode === 'IT') {
                window.location.href = "https://lgfmoney.g2afse.com/sl?id=5f95e983127bd6bcbd271fd2&pid=154&sub1=gvg24&sub2=BadooHole"; //LGF
            }

    }
    else if (  countryCode === 'CH' ||
        countryCode === 'CA' || countryCode === 'DK' || countryCode === 'FI'  || countryCode === 'NO'
         || countryCode === 'CZ' || countryCode === 'NZ' || countryCode === 'AU') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/4S5Z3F2/?sub2=BadooHole";
    }
    else if (countryCode === 'AT') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/6CHN6MN/?sub2=BadooHole";
    }
    else if (countryCode === 'GB') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/6CB4MP8/?sub2=BadooHole";
    }
    else if (countryCode === 'NL') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/6CG99X3/?sub2=BadooHole";
    }
    else if (countryCode === 'US') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/6CLFZ4W/?sub2=BadooHole";
    }
    else if (countryCode === 'FR') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/6DRR5RG/?sub2=BadooHole";
    }
    else if (countryCode === 'ES') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/4S5Z3F2/?sub2=BadooHole";
    }
    else if (countryCode === 'DE') {
        window.location.href = "https://https://www.ds88trk.com/3LPDKC1/89QWMRW/?sub2=BadooHole";
    }
    else if (countryCode === 'BE') {
        window.location.href = "https://www.ds88trk.com/3LPDKC1/89PHR39/?sub2=BadooHole";



})

function translate_de() {
    $("#welcome").html("Willkommen zu BadooHole")
    $("#connect").html("Verbinde dich mit Hot Girls um dich herum BadooHole!!!")
    $("#free").html("100% Kostenlos beitreten<BR>Kostenlose wöchentliche Dating-Events<BR>Treffen Sie lokale Singles in wenigen Minuten")
    $("#btn").html("REINKOMMEN")
}
function translate_fr() {
    $("#welcome").html("Bienvenue à BadooHole")
    $("#connect").html("Connectez-vous avec Hot Girls autour de vous sur BadooHole!!!")
    $("#free").html("100% gratuit pour rejoindre<BR>Événements de rencontres hebdomadaires gratuits<BR>Rencontrez des célibataires locaux en quelques minutes")
    $("#btn").html("JOINDRE")
}
function translate_it() {
    $("#welcome").html("Benvenuo a BadooHole")
    $("#connect").html("Connettiti con ragazze calde intorno a te BadooHole!!!")
    $("#free").html("Iscrizione gratuita al 100%<BR>Eventi di appuntamenti settimanali gratuiti<BR>Incontra single locali in pochi minuti")
    $("#btn").html("ENTRARE GRATIS")
}
function translate_se() {
    $("#welcome").html("Välkommen till BadooHole")
    $("#connect").html("Anslut med Hot Girls runt dig på BadooHole!!!")
    $("#free").html("100% gratis att gå med<BR>Gratis dejtingsevenemang varje vecka<BR>Möt lokala singlar på några minuter")
    $("#btn").html("GÅ MED NU")
}
function translate_es() {
    $("#welcome").html("Bienvenido a BadooHole")
    $("#connect").html("Conéctate con chicas sexys a tu alrededor en BadooHole!!!")
    $("#free").html("100% gratis para unirse<BR>Eventos de citas semanales gratuitos<BR>Conoce a solteros locales en minutos")
    $("#btn").html("ÚNETE AHORA")
}
function translate_dutch() {
    $("#welcome").html("Welkom bij BadooHole")
    $("#connect").html("Maak contact met sexy meiden om je heen BadooHole!!!")
    $("#free").html("100% gratis om mee te doen<BR>Gratis wekelijkse datingevenementen<BR>Ontmoet Local Singles in minuten")
    $("#btn").html("GRATIS REGISTREREN")
}
function translate_no() {
    $("#welcome").html("Velkommen til BadooHole")
    $("#connect").html("Koble til sexy jenter rundt deg på BadooHole!!!")
    $("#free").html("100% Gratis å delta<BR>Gratis ukentlige dating hendelser<BR>Møt lokale singler på få minutter")
    $("#btn").html("KOM INN")
}
function translate_dk() {
    $("#welcome").html("Velkommen til BadooHole")
    $("#connect").html("Få kontakt med sexede piger omkring dig på BadooHole!!!")
    $("#free").html("100 % gratis at deltage<BR>Gratis ugentlige datingbegivenheder<BR>Mød lokale singler på få minutter")
    $("#btn").html("KOM IND")
}
function translate_cz() {
    $("#welcome").html("Vítejte v BadooHole")
    $("#connect").html("Spojte se s dívkami kolem vás !!!")
    $("#free").html("100% Zdarma pro připojení<BR>Zdarma týdenní seznamovací akce<BR>Seznamte se s místními singly během několika minut")
    $("#btn").html("NASTOUPIT")
}
function translate_gr() {
    $("#welcome").html("Καλώς ήρθατε στο BadooHole")
    $("#connect").html("Συνδεθείτε με σέξι κορίτσια γύρω σας στο BadooHole !!!")
    $("#free").html("100% Δωρεάν συμμετοχή σε<BR>Δωρεάν εβδομαδιαίες εκδηλώσεις γνωριμιών<BR>Γνωρίστε τοπικούς single σε λίγα λεπτά")
    $("#btn").html("ΠΕΡΑΣΕ ΜΕΣΑ")
}
function translate_fi() {
    $("#welcome").html("Tervetuloa BadooHole")
    $("#connect").html("Ota yhteyttä ympärilläsi oleviin kuumiin tyttöihin BadooHole !!!")
    $("#free").html("100 % ilmaiseksi liittyä<BR>ilmaisiin viikoittaisiin treffitapahtumiin<BR>Tapaa paikallisia sinkkuja muutamassa minuutissa")
    $("#btn").html("TULE SISÄÄN")
}
function translate_pl() {
    $("#welcome").html("Powitanie BadooHole")
    $("#connect").html("Połącz się z gorącymi dziewczynami wokół ciebie BadooHole !!!")
    $("#free").html("100% darmowe dołączenie<BR>Bezpłatne cotygodniowe wydarzenia randkowe<BR>Poznaj lokalnych singli w kilka minut")
    $("#btn").html("WCHODŹ")
}
function translate_pt() {
    $("#welcome").html("Bem-vindo BadooHole")
    $("#connect").html("Conecte-se com garotas gostosas ao seu redor BadooHole !!!")
    $("#free").html("100% grátis para participar<BR>Eventos de encontros semanais gratuitos<BR>Conheça solteiros locais em minutos")
    $("#btn").html("ENTRE")
}












