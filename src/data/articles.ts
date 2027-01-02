import type { Article } from '@/lib/articles';

/**
 * Gidsen in drie talen. Alle uitspraken over LEGO zijn op 18 oktober 2026 nagekeken aan de
 * bronnen hieronder. Die staan niet op de site, maar zet er geen claim in zonder bron of voorbehoud.
 */

export const SOURCES = {
  STONEWARS_NOV26: { label: 'Stonewars: LEGO November 2026 new releases', url: 'https://stonewars.com/news/lego-november-2026-new-releases/' },
  THEGAMER_NOV26: { label: 'TheGamer: every LEGO set release in November 2026', url: 'https://www.thegamer.com/every-lego-set-release-november-2026/' },
  MONSTERDEALZ_BF26: { label: 'MonsterDealz: LEGO Black Friday 2026', url: 'https://www.monsterdealz.de/magazin/lego-black-friday' },
  BRICKSET: { label: 'Brickset: Has LEGO become more expensive?', url: 'https://brickset.com/article/80205/has-lego-become-more-expensive' },
  BRICKFACT: { label: 'Brickfact: LEGO age guide for Duplo and classic bricks', url: 'https://brickfact.com/blog/guidebooks/lego-from-which-age-guide-for-duplo-and-co' },
  DUPLO: { label: 'Wikipedia: Lego Duplo', url: 'https://en.wikipedia.org/wiki/Lego_Duplo' },
  GALAXUS: { label: 'Galaxus: LEGO age ranges, recommendation rather than reality', url: 'https://www.galaxus.at/en/page/lego-age-ranges-recommendation-rather-than-reality-15025' },
  BRICKPICKER: { label: 'BrickPicker: LEGO set retirement (EOL)', url: 'https://brickpicker.com/blog/2014-11-16-lego-set-retirement-unlock-the-secrets-of-eol' },
  BAM: { label: 'BAM Good Bricks: guide to LEGO set retirement', url: 'https://bamgoodbricks.com/blogs/lego-news/the-complete-guide-to-lego%C2%AE-set-retirement-what-it-means-for-collectors' },
  HSE: { label: 'HSE University: retired LEGO sets as an investment', url: 'https://community.hse.ru/en/news/research/536477053.html' },
  BRICKFANATICS_OCT26: { label: 'Brick Fanatics: every LEGO set releasing in October 2026', url: 'https://www.brickfanatics.com/every-lego-set-releasing-in-october-2026-doomsday' },
  NEWELEMENTARY_OCT26: { label: 'New Elementary: new October 2026 LEGO sets and gifts', url: 'https://www.newelementary.com/2026/10/new-october-2026-lego-sets-and-gifts.html' },
  JAYS_OCT26: { label: 'Jay\'s Brick Blog: every new LEGO set releasing October 2026', url: 'https://jaysbrickblog.com/news/buying-guide-every-new-lego-set-releasing-october-2026/' },
  STONEWARS_2026: { label: 'Stonewars: LEGO 2026 sets', url: 'https://stonewars.com/news/lego-2026/' },
  NEWELEMENTARY_DEC26: { label: 'New Elementary: LEGO news, 2026', url: 'https://www.newelementary.com/2026/?m=0' },
  JAYS_NOV26: { label: 'Jay\'s Brick Blog: every new LEGO set releasing in November 2026', url: 'https://jaysbrickblog.com/lego-november-2026-sets/' },
  STONEWARS_DISNEY_JAN27: { label: 'Stonewars: LEGO Disney January 2027 new releases', url: 'https://stonewars.com/news/lego-disney-january-2027-new-sets/' },
  BRICKFANATICS_SW_JAN27: { label: 'Brick Fanatics: full LEGO Star Wars January 2027 wave rumours', url: 'https://www.brickfanatics.com/full-lego-star-wars-january-2027-wave-rumours' },
  STONEWARS_BOTANICALS_JAN27: { label: 'Stonewars: LEGO Botanicals January 2027', url: 'https://stonewars.com/news/lego-11518-lovely-plants-11229-creative-flowers-botanicals-jan-27/' },
  STONEWARS_FLOWERGARDEN_JAN27: { label: 'Stonewars: 11046 Creative Flower Garden and 40977 Hearts of Love', url: 'https://stonewars.com/news/lego-11046-flower-garden-40977-hearts-love/' },
  STONEWARS_SW_ANNIV_JAN27: { label: 'Stonewars: LEGO Star Wars January 2027, anniversary sets', url: 'https://stonewars.com/news/lego-star-wars-january-2027-anniversary-sets/' },
  STONEWARS_SW_MORE_JAN27: { label: 'Stonewars: LEGO Star Wars January 2027, two more sets', url: 'https://stonewars.com/news/lego-star-wars-january-2027-two-more-sets/' },
  NOTEBOOKCHECK_SW_JAN27: { label: 'Notebookcheck: New LEGO Star Wars sets scheduled for January 2027 have been unveiled', url: 'https://www.notebookcheck.net/New-LEGO-Star-Wars-sets-scheduled-for-January-2027-have-been-unveiled.1448763.0.html' },
  BRICKFANATICS_BOTANICALS_2027: { label: 'Brick Fanatics: LEGO Botanicals 2027 rumours', url: 'https://www.brickfanatics.com/lego-botanicals-2027-rumours-13-new-sets-reported' },
};

export const ARTICLES: Article[] = [
  {
    id: 'when-to-buy',
    published: '2026-10-18T08:00:00Z',
    updated: '2026-10-18T08:00:00Z',
    text: {
      nl: {
        slug: 'lego-set-kopen-nu-of-wachten',
        title: 'LEGO-set kopen: nu of wachten op een lagere prijs?',
        summary: 'Wat we weten over het prijsverloop van LEGO-sets, wanneer wachten loont en wanneer je beter nu bestelt.',
        body: [
          { h2: 'Elke shop bepaalt zijn eigen prijs' },
          { p: 'LEGO geeft een adviesprijs, maar een winkel mag zelf kiezen wat hij vraagt. Daarom kan dezelfde set in de ene shop meer of minder kosten dan in de andere. Bij een nieuwe set liggen de prijzen vaak dicht bij elkaar. Later gaan shops hun eigen weg, bijvoorbeeld met acties rond de feestdagen of bij het opruimen van voorraad. Een vaste regel voor het prijsverloop bestaat niet.' },
          { h2: 'Hoe lang een set in de winkel ligt' },
          { p: 'LEGO haalt sets na een tijd uit het assortiment. Schattingen van verzamelaarssites komen uit op gemiddeld ongeveer twee jaar, waarbij populaire sets soms vier jaar of langer blijven. LEGO maakt zelden vooraf bekend wanneer een set verdwijnt. Een diepe korting kan een teken zijn dat het einde nadert, maar zeker is dat nooit.' },
          { h2: 'Wat er na het verdwijnen gebeurt' },
          { p: 'Is de voorraad in de winkels op, dan vind je de set enkel nog op de tweedehandsmarkt. Onderzoek van HSE University naar sets uit 1987 tot 2015 vond dat de prijzen daar gemiddeld ongeveer 10 tot 11 procent per jaar stegen, vaak pas twee tot drie jaar na het verdwijnen uit de winkels. Verzamelaarssites wijzen er ook op dat veel sets gelijk blijven of zakken. Reken er dus niet op dat een set meer waard wordt.' },
          { h2: 'Wanneer wachten loont' },
          { ul: [
            'Je hebt geen haast en de set is overal ruim beschikbaar.',
            'De set staat nog op of dicht bij de adviesprijs.',
            'Je hebt een richtprijs in gedachten en vergelijkt meerdere shops.',
          ] },
          { h2: 'Wanneer je beter nu bestelt' },
          { ul: [
            'Je hebt de set nodig voor een verjaardag of een andere vaste datum.',
            'De set is bijna uitverkocht of staat als uitslaand aangeduid.',
            'Je ziet al een prijs die ruim onder de adviesprijs ligt.',
          ] },
          { h2: 'Zo pak je het slim aan' },
          { p: 'Bepaal vooraf welke prijs je redelijk vindt, bijvoorbeeld een bepaald bedrag onder de adviesprijs. Vergelijk daarna de shops. Wacht je langer dan gepland, controleer dan ook of de set nog leverbaar is. Op buildthatset zie je per set naast elkaar wat de shops vragen.' },
        ],
      },
      fr: {
        slug: 'acheter-set-lego-maintenant-ou-attendre',
        title: 'Acheter un set LEGO : maintenant ou attendre une baisse de prix ?',
        summary: 'Ce que l’on sait de l’évolution du prix des sets LEGO, quand attendre vaut la peine et quand il vaut mieux commander tout de suite.',
        body: [
          { h2: 'Chaque boutique fixe son propre prix' },
          { p: 'LEGO donne un prix conseillé, mais un magasin choisit lui-même ce qu’il demande. Le même set peut donc coûter plus ou moins cher d’une boutique à l’autre. Pour un nouveau set, les prix sont souvent proches. Plus tard, les boutiques font chacune leurs promotions, par exemple autour des fêtes ou pour écouler leur stock. Il n’existe pas de règle fixe pour l’évolution du prix.' },
          { h2: 'Combien de temps un set reste en magasin' },
          { p: 'LEGO retire ses sets du catalogue après un certain temps. Selon les estimations de sites de collectionneurs, un set reste en moyenne environ deux ans, et les sets populaires parfois quatre ans ou plus. LEGO annonce rarement à l’avance le retrait d’un set. Une forte réduction peut indiquer que la fin approche, mais ce n’est jamais certain.' },
          { h2: 'Ce qui se passe après le retrait' },
          { p: 'Quand le stock des magasins est épuisé, le set ne se trouve plus que sur le marché de l’occasion. Une étude de HSE University portant sur des sets de 1987 à 2015 y a relevé une hausse moyenne d’environ 10 à 11 % par an, souvent seulement deux à trois ans après le retrait des magasins. Des sites de collectionneurs soulignent aussi que beaucoup de sets restent stables ou baissent. Ne comptez donc pas sur une prise de valeur.' },
          { h2: 'Quand attendre vaut la peine' },
          { ul: [
            'Vous n’êtes pas pressé et le set est largement disponible partout.',
            'Le set est encore au prix conseillé ou proche de celui-ci.',
            'Vous avez un prix cible en tête et vous comparez plusieurs boutiques.',
          ] },
          { h2: 'Quand il vaut mieux commander maintenant' },
          { ul: [
            'Vous avez besoin du set pour un anniversaire ou une autre date précise.',
            'Le set est presque épuisé ou signalé comme retiré du catalogue.',
            'Vous voyez déjà un prix nettement inférieur au prix conseillé.',
          ] },
          { h2: 'Comment s’y prendre intelligemment' },
          { p: 'Décidez à l’avance quel prix vous semble raisonnable, par exemple un certain montant sous le prix conseillé. Comparez ensuite les boutiques. Si vous attendez plus longtemps que prévu, vérifiez aussi que le set est encore disponible. Sur buildthatset, vous voyez pour chaque set ce que demandent les boutiques, côte à côte.' },
        ],
      },
      de: {
        "slug": "lego-set-jetzt-kaufen-oder-warten",
        "title": "LEGO-Set kaufen: jetzt oder auf einen niedrigeren Preis warten?",
        "summary": "Was wir über die Preisentwicklung von LEGO-Sets wissen, wann sich Warten lohnt und wann du besser gleich bestellst.",
        "body": [
          {
            "h2": "Jeder Shop bestimmt seinen eigenen Preis"
          },
          {
            "p": "LEGO gibt eine unverbindliche Preisempfehlung, doch jeder Shop darf selbst entscheiden, was er verlangt. Deshalb kann dasselbe Set im einen Shop mehr oder weniger kosten als im anderen. Bei neuen Sets liegen die Preise oft nah beieinander. Später gehen die Shops eigene Wege, etwa mit Aktionen rund um die Feiertage oder beim Räumen des Lagers. Eine feste Regel für den Preisverlauf gibt es nicht."
          },
          {
            "h2": "Wie lange ein Set im Handel bleibt"
          },
          {
            "p": "LEGO nimmt Sets nach einer Weile aus dem Sortiment. Sammlerseiten schätzen im Schnitt etwa zwei Jahre, beliebte Sets bleiben manchmal vier Jahre oder länger. Wann ein Set verschwindet, kündigt LEGO selten im Voraus an. Ein großer Rabatt kann ein Zeichen sein, dass das Ende naht, sicher ist das aber nie."
          },
          {
            "h2": "Was passiert, wenn ein Set verschwindet"
          },
          {
            "p": "Sind die Lager der Shops leer, findest du das Set nur noch auf dem Gebrauchtmarkt. Eine Studie der HSE University zu Sets aus den Jahren 1987 bis 2015 ergab, dass die Preise dort im Schnitt um etwa 10 bis 11 Prozent pro Jahr stiegen, oft erst zwei bis drei Jahre nach dem Verschwinden aus dem Handel. Sammlerseiten weisen aber auch darauf hin, dass viele Sets gleich bleiben oder an Wert verlieren. Rechne also nicht damit, dass ein Set mehr wert wird."
          },
          {
            "h2": "Wann sich Warten lohnt"
          },
          {
            "ul": [
              "Du hast keine Eile und das Set ist überall gut erhältlich.",
              "Das Set liegt noch auf oder nahe der Preisempfehlung.",
              "Du hast einen Zielpreis im Kopf und vergleichst mehrere Shops."
            ]
          },
          {
            "h2": "Wann du besser gleich bestellst"
          },
          {
            "ul": [
              "Du brauchst das Set für einen Geburtstag oder ein anderes festes Datum.",
              "Das Set ist fast ausverkauft oder läuft laut Shop bald aus.",
              "Du siehst schon einen Preis, der deutlich unter der Preisempfehlung liegt."
            ]
          },
          {
            "h2": "So gehst du clever vor"
          },
          {
            "p": "Leg vorher fest, welchen Preis du angemessen findest, zum Beispiel einen bestimmten Betrag unter der Preisempfehlung. Vergleiche dann die Shops. Wartest du länger als geplant, prüf auch, ob das Set noch vorrätig ist. Auf buildthatset siehst du bei jedem Set nebeneinander, was die Shops verlangen."
          }
        ]
      },
      en: {
        slug: 'buy-lego-set-now-or-wait',
        title: 'Buying a LEGO set: now or wait for a lower price?',
        summary: 'What we know about how LEGO set prices develop, when waiting pays off and when you are better off ordering now.',
        body: [
          { h2: 'Every shop sets its own price' },
          { p: 'LEGO gives a recommended price, but a shop is free to choose what it charges. That is why the same set can cost more or less in one shop than in another. For a new set the prices are often close together. Later, shops go their own way, for example with promotions around the holidays or when clearing stock. There is no fixed rule for how a price develops.' },
          { h2: 'How long a set stays in the shops' },
          { p: 'LEGO removes sets from its range after a while. Estimates from collector sites put the average at about two years, with popular sets sometimes staying four years or longer. LEGO rarely announces in advance when a set will go. A deep discount can be a sign that the end is near, but it is never certain.' },
          { h2: 'What happens after a set disappears' },
          { p: 'Once shop stock runs out, the set can only be found on the second-hand market. A study by HSE University of sets from 1987 to 2015 found that prices there rose by about 10 to 11 percent a year on average, often only two to three years after the set left the shops. Collector sites also point out that many sets stay flat or fall in value. So do not count on a set becoming worth more.' },
          { h2: 'When waiting pays off' },
          { ul: [
            'You are in no hurry and the set is widely available everywhere.',
            'The set is still at or close to the recommended price.',
            'You have a target price in mind and compare several shops.',
          ] },
          { h2: 'When you are better off ordering now' },
          { ul: [
            'You need the set for a birthday or another fixed date.',
            'The set is nearly sold out or marked as retiring.',
            'You already see a price well below the recommended price.',
          ] },
          { h2: 'How to go about it smartly' },
          { p: 'Decide beforehand what price you find reasonable, for example a certain amount below the recommended price. Then compare the shops. If you wait longer than planned, also check that the set is still in stock. On buildthatset you see for each set what the shops charge, side by side.' },
        ],
      },
    },
  },
  {
    id: 'age-guide',
    published: '2026-10-18T07:00:00Z',
    updated: '2026-10-18T07:00:00Z',
    text: {
      nl: {
        slug: 'lego-set-kind-leeftijd-kiezen',
        title: 'LEGO voor een kind kiezen: zo lees je de leeftijdsaanduiding',
        summary: 'Wat het getal op de doos je vertelt, waar het veiligheidsadvies voor jonge kinderen begint en waar je op let bij een cadeau.',
        body: [
          { h2: 'Wat de leeftijdsaanduiding zegt' },
          { p: 'Op elke LEGO-doos staat een leeftijd, zoals 4+, 6+ of 9+. Die helpt je de moeilijkheid van een set in te schatten. Het aantal stukjes alleen zegt daar weinig over, want ook de mate van detail en de grootte van de set spelen mee. Het label is een richtlijn. Sommige kinderen bouwen sets boven hun leeftijdsadvies zonder moeite.' },
          { h2: 'Heel jonge kinderen' },
          { p: 'LEGO Duplo is gemaakt voor kinderen van ongeveer anderhalf tot vijf jaar. De blokken zijn in elke richting twee keer zo groot als gewone LEGO-stenen, waardoor ze makkelijker te hanteren zijn en minder snel ingeslikt worden. Gewone sets met kleine stukjes zijn niet geschikt voor kinderen onder de drie, ook niet onder toezicht. Sets met standaardstenen starten bij sommige reeksen vanaf 4 jaar. De doos geeft altijd het exacte advies.' },
          { h2: 'Tips voor een cadeau' },
          { ul: [
            'Kies een thema dat het kind al kent, zoals een film, een voertuig of een dier.',
            'Kies liever een iets kleinere set die het kind zelf kan afmaken dan een grote set die blijft liggen.',
            'Sets met 18+ op de doos richten zich op volwassen fans.',
            'Bekijk de afbeelding en het aantal stukjes in de shop, zo weet je wat je in huis haalt.',
          ] },
          { h2: 'Vergelijk daarna de prijs' },
          { p: 'Heb je een set gekozen, vergelijk dan de shops. Dezelfde set kan van shop tot shop verschillen in prijs. Op buildthatset zie je naast elkaar wat de shops vragen.' },
        ],
      },
      fr: {
        slug: 'choisir-set-lego-enfant-age',
        title: 'Choisir un LEGO pour un enfant : comment lire l’âge indiqué',
        summary: 'Ce que vous apprend le chiffre sur la boîte, à partir de quand s’applique l’avertissement de sécurité et à quoi faire attention pour un cadeau.',
        body: [
          { h2: 'Ce que dit l’âge indiqué' },
          { p: 'Chaque boîte LEGO porte un âge, comme 4+, 6+ ou 9+. Il vous aide à estimer la difficulté d’un set. Le nombre de pièces seul en dit peu, car le niveau de détail et la taille du set comptent aussi. Cet âge est une indication. Certains enfants construisent sans problème des sets au-dessus de l’âge recommandé.' },
          { h2: 'Les très jeunes enfants' },
          { p: 'LEGO Duplo est conçu pour les enfants d’environ un an et demi à cinq ans. Ses briques sont deux fois plus grandes que celles de LEGO classique dans chaque dimension, ce qui les rend plus faciles à manipuler et moins faciles à avaler. Les sets classiques à petites pièces ne conviennent pas aux enfants de moins de trois ans, même sous surveillance. Certaines gammes de sets en briques standard démarrent à 4 ans. La boîte donne toujours la recommandation exacte.' },
          { h2: 'Conseils pour un cadeau' },
          { ul: [
            'Choisissez un thème que l’enfant connaît déjà, comme un film, un véhicule ou un animal.',
            'Préférez un set un peu plus petit que l’enfant peut terminer seul à un grand set qui reste dans la boîte.',
            'Les sets marqués 18+ sur la boîte s’adressent aux fans adultes.',
            'Regardez l’image et le nombre de pièces dans la boutique, vous saurez ce que vous ramenez à la maison.',
          ] },
          { h2: 'Comparez ensuite le prix' },
          { p: 'Une fois le set choisi, comparez les boutiques. Le même set peut coûter un prix différent d’une boutique à l’autre. Sur buildthatset, vous voyez côte à côte ce que demandent les boutiques.' },
        ],
      },
      de: {
        "slug": "lego-set-nach-alter-waehlen",
        "title": "LEGO für Kinder auswählen: So liest du die Altersangabe",
        "summary": "Was die Zahl auf der Schachtel aussagt, wo der Sicherheitshinweis für kleine Kinder beginnt und worauf du beim Geschenkkauf achtest.",
        "body": [
          {
            "h2": "Was die Altersangabe aussagt"
          },
          {
            "p": "Auf jeder LEGO-Schachtel steht ein Alter, etwa 4+, 6+ oder 9+. Es hilft dir einzuschätzen, wie schwierig ein Set ist. Die Teilezahl allein sagt darüber wenig, denn auch der Detailgrad und die Größe des Sets spielen mit. Die Angabe ist ein Richtwert. Manche Kinder bauen Sets über ihrem empfohlenen Alter ohne Mühe."
          },
          {
            "h2": "Ganz kleine Kinder"
          },
          {
            "p": "LEGO DUPLO ist für Kinder von etwa anderthalb bis fünf Jahren gedacht. Die Steine sind in jede Richtung doppelt so groß wie normale LEGO Steine, dadurch lassen sie sich leichter greifen und schwerer verschlucken. Normale Sets mit kleinen Teilen eignen sich nicht für Kinder unter drei Jahren, auch nicht unter Aufsicht. Einige Reihen mit normalen Steinen beginnen bei 4 Jahren. Die genaue Empfehlung steht immer auf der Schachtel."
          },
          {
            "h2": "Tipps für ein Geschenk"
          },
          {
            "ul": [
              "Wähle ein Thema, das das Kind schon kennt, etwa einen Film, ein Fahrzeug oder ein Tier.",
              "Ein etwas kleineres Set, das das Kind allein fertig bauen kann, ist besser als ein großes Set, das in der Schachtel bleibt.",
              "Sets mit 18+ auf der Schachtel richten sich an erwachsene Fans.",
              "Sieh dir im Shop das Bild und die Teilezahl an, damit du weißt, was du nach Hause holst."
            ]
          },
          {
            "h2": "Dann den Preis vergleichen"
          },
          {
            "p": "Hast du ein Set gewählt, vergleiche die Shops. Dasselbe Set kann von Shop zu Shop unterschiedlich viel kosten. Auf buildthatset siehst du nebeneinander, was die Shops verlangen."
          }
        ]
      },
      en: {
        slug: 'choose-lego-set-for-child-age',
        title: 'Choosing LEGO for a child: how to read the age rating',
        summary: 'What the number on the box tells you, where the safety advice for young children starts and what to look for when buying a gift.',
        body: [
          { h2: 'What the age rating tells you' },
          { p: 'Every LEGO box shows an age, such as 4+, 6+ or 9+. It helps you judge how hard a set is. The number of pieces alone says little about that, because the level of detail and the size of the set matter too. The label is a guideline. Some children build sets above their recommended age without trouble.' },
          { h2: 'Very young children' },
          { p: 'LEGO Duplo is made for children from about one and a half to five. Its bricks are twice the size of standard LEGO bricks in every direction, which makes them easier to handle and harder to swallow. Regular sets with small pieces are not suitable for children under three, even under supervision. Some ranges with standard bricks start at 4 years. The box always gives the exact recommendation.' },
          { h2: 'Tips for a gift' },
          { ul: [
            'Pick a theme the child already knows, such as a film, a vehicle or an animal.',
            'Go for a slightly smaller set the child can finish alone over a large set that stays in the box.',
            'Sets marked 18+ on the box are aimed at adult fans.',
            'Check the picture and the number of pieces in the shop, so you know what you are bringing home.',
          ] },
          { h2: 'Then compare the price' },
          { p: 'Once you have chosen a set, compare the shops. The same set can cost a different price from shop to shop. On buildthatset you see what the shops charge, side by side.' },
        ],
      },
    },
  },
  {
    id: 'price-per-piece',
    published: '2026-10-18T06:00:00Z',
    updated: '2026-10-18T06:00:00Z',
    text: {
      nl: {
        slug: 'goede-prijs-lego-set',
        title: 'Wat is een goede prijs voor een LEGO-set? Reken met de prijs per steentje',
        summary: 'Met één deling zie je of een set duur of goedkoop is, en wanneer die vuistregel minder goed werkt.',
        body: [
          { h2: 'Zo bereken je de prijs per steentje' },
          { p: 'Deel de prijs van de set door het aantal stukjes. Een set van 1000 stukjes voor 100 euro kost 10 cent per stukje. Dezelfde set aan 80 euro komt op 8 cent per stukje. Het aantal stukjes staat op de doos en in elke shop bij de productgegevens.' },
          { h2: 'Een vuistregel om mee te vergelijken' },
          { p: 'Onder LEGO-fans geldt ongeveer 10 cent per stukje als goede prijs. De site Brickset noemt sets onder die grens een koopje. Bij licentiesets zoals Star Wars lag de prijs er vaak tussen 12 en 20 cent. Die cijfers zijn in Amerikaanse dollars, dus gebruik ze als grove richtlijn voor België.' },
          { h2: 'Wanneer de vuistregel minder goed werkt' },
          { ul: [
            'Grote sets komen per stukje vaak lager uit dan 10 cent. Kleine sets liggen er vaak boven, omdat verpakking en ontwerp zwaarder doorwegen.',
            'Sets met een licentie, zoals een film of een sportster, kosten per stukje vaak meer. Reeksen zonder licentie, zoals Technic, Creator, Ninjago en Friends, scoren volgens Brickset vaak beter.',
            'Stukjes verschillen in grootte. Een set met grote gegoten onderdelen telt anders dan een set met veel kleine stukjes.',
            'Minifiguren en speciale onderdelen zijn voor veel kopers een reden om te kopen, ook als de prijs per stukje hoog uitvalt.',
          ] },
          { h2: 'Gebruik het om kortingen te beoordelen' },
          { p: 'De prijs per stukje helpt om te zien of een korting echt de moeite loont. Een doorstreepprijs zegt niet altijd hoe de set eerder in de winkel stond, dus reken zelf even na wat je per stukje betaalt.' },
          { h2: 'Dezelfde set, meerdere prijzen' },
          { p: 'Op buildthatset zie je per set de prijzen van de shops naast elkaar. Zo zie je meteen waar dezelfde set het goedkoopst is.' },
        ],
      },
      fr: {
        slug: 'bon-prix-set-lego',
        title: 'Quel est un bon prix pour un set LEGO ? Calculez le prix par pièce',
        summary: 'Une simple division suffit pour voir si un set est cher ou bon marché, et quand cette règle pratique fonctionne moins bien.',
        body: [
          { h2: 'Comment calculer le prix par pièce' },
          { p: 'Divisez le prix du set par le nombre de pièces. Un set de 1000 pièces à 100 euros coûte 10 centimes par pièce. Le même set à 80 euros revient à 8 centimes par pièce. Le nombre de pièces figure sur la boîte et dans la fiche produit de chaque boutique.' },
          { h2: 'Une règle pratique pour comparer' },
          { p: 'Parmi les fans de LEGO, environ 10 centimes par pièce passent pour un bon prix. Le site Brickset qualifie d’affaire les sets sous ce seuil. Pour les sets sous licence comme Star Wars, le prix se situait souvent entre 12 et 20 centimes. Ces chiffres sont en dollars américains, utilisez-les donc comme repère approximatif pour la Belgique.' },
          { h2: 'Quand la règle fonctionne moins bien' },
          { ul: [
            'Les grands sets reviennent souvent à moins de 10 centimes par pièce. Les petits sets dépassent souvent ce seuil, car l’emballage et la conception pèsent davantage.',
            'Les sets sous licence, comme un film ou un sportif, coûtent souvent plus par pièce. Les gammes sans licence, comme Technic, Creator, Ninjago et Friends, s’en sortent souvent mieux selon Brickset.',
            'Les pièces diffèrent par la taille. Un set avec de grandes pièces moulées ne se compte pas comme un set de nombreuses petites pièces.',
            'Les minifigurines et les pièces spéciales sont pour beaucoup d’acheteurs une raison d’acheter, même si le prix par pièce est élevé.',
          ] },
          { h2: 'Utilisez-la pour juger les réductions' },
          { p: 'Le prix par pièce aide à voir si une réduction en vaut vraiment la peine. Un prix barré ne dit pas toujours à quel prix le set était vendu auparavant, alors calculez vous-même ce que vous payez par pièce.' },
          { h2: 'Le même set, plusieurs prix' },
          { p: 'Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte. Vous repérez ainsi tout de suite où le même set est le moins cher.' },
        ],
      },
      de: {
        "slug": "guter-preis-lego-set-preis-pro-teil",
        "title": "Was ist ein guter Preis für ein LEGO-Set? Rechne pro Teil",
        "summary": "Eine einfache Division zeigt, ob ein Set teuer oder günstig ist, und wann diese Faustregel weniger gut funktioniert.",
        "body": [
          {
            "h2": "So berechnest du den Preis pro Teil"
          },
          {
            "p": "Teile den Preis des Sets durch die Anzahl der Teile. Ein Set mit 1000 Teilen für 100 Euro kostet 10 Cent pro Teil. Dasselbe Set für 80 Euro kommt auf 8 Cent pro Teil. Die Teilezahl steht auf der Schachtel und in den Produktdetails jedes Shops."
          },
          {
            "h2": "Eine Faustregel zum Vergleichen"
          },
          {
            "p": "Unter LEGO-Fans gelten etwa 10 Cent pro Teil als guter Preis. Die Website Brickset nennt Sets unter dieser Grenze ein gutes Geschäft. Bei Lizenzsets wie Star Wars lag der Preis oft zwischen 12 und 20 Cent. Diese Zahlen sind in US-Dollar, nimm sie für Belgien also als groben Anhaltspunkt."
          },
          {
            "h2": "Wann die Faustregel weniger gut funktioniert"
          },
          {
            "ul": [
              "Große Sets kommen oft unter 10 Cent pro Teil. Kleine Sets liegen oft darüber, weil Verpackung und Design stärker ins Gewicht fallen.",
              "Lizenzsets, etwa zu einem Film oder einem Sportstar, kosten pro Teil oft mehr. Reihen ohne Lizenz wie Technic, Creator, Ninjago und Friends schneiden laut Brickset oft besser ab.",
              "Teile sind unterschiedlich groß. Ein Set mit großen Formteilen zählt anders als ein Set mit vielen kleinen Teilen.",
              "Minifiguren und besondere Teile sind für viele ein Kaufgrund, auch wenn der Preis pro Teil hoch ist."
            ]
          },
          {
            "h2": "So beurteilst du Rabatte"
          },
          {
            "p": "Der Preis pro Teil hilft dir zu sehen, ob sich ein Rabatt wirklich lohnt. Ein durchgestrichener Preis verrät nicht immer, was das Set vorher gekostet hat. Rechne also selbst aus, was du pro Teil zahlst."
          },
          {
            "h2": "Dasselbe Set, mehrere Preise"
          },
          {
            "p": "Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander. So erkennst du sofort, wo dasselbe Set am günstigsten ist."
          }
        ]
      },
      en: {
        slug: 'good-price-lego-set',
        title: 'What is a good price for a LEGO set? Work it out per piece',
        summary: 'One division shows whether a set is expensive or cheap, and when that rule of thumb works less well.',
        body: [
          { h2: 'How to calculate the price per piece' },
          { p: 'Divide the price of the set by the number of pieces. A set of 1000 pieces for 100 euros costs 10 cents per piece. The same set at 80 euros comes to 8 cents per piece. The number of pieces is on the box and in the product details of every shop.' },
          { h2: 'A rule of thumb to compare with' },
          { p: 'Among LEGO fans, about 10 cents per piece counts as a good price. The site Brickset calls sets below that line a bargain. For licensed sets such as Star Wars, the price was often between 12 and 20 cents. Those figures are in US dollars, so use them as a rough guide for Belgium.' },
          { h2: 'When the rule of thumb works less well' },
          { ul: [
            'Large sets often come out below 10 cents per piece. Small sets often sit above it, because packaging and design weigh more heavily.',
            'Licensed sets, such as a film or a sports star, often cost more per piece. Unlicensed ranges such as Technic, Creator, Ninjago and Friends often score better according to Brickset.',
            'Pieces differ in size. A set with large moulded parts counts differently from a set with many small pieces.',
            'Minifigures and special parts are a reason to buy for many people, even when the price per piece is high.',
          ] },
          { h2: 'Use it to judge discounts' },
          { p: 'The price per piece helps you see whether a discount is really worth it. A crossed-out price does not always tell you how the set was priced before, so work out for yourself what you pay per piece.' },
          { h2: 'The same set, several prices' },
          { p: 'On buildthatset you see the shop prices side by side for each set. That shows you right away where the same set is cheapest.' },
        ],
      },
    },
  },
  {
    id: 'bol-below-rrp-2026-10-19',
    published: '2026-10-19T12:30:00Z',
    updated: '2026-10-19T12:30:00Z',
    text: {
      nl: {
        slug: 'lego-sets-bij-bol-onder-de-adviesprijs-19-oktober',
        title: 'Acht LEGO-sets die bij bol ruim onder de adviesprijs staan',
        summary: 'Op 19 oktober 2026 staan acht LEGO-sets bij bol.com/be een derde of meer onder de adviesprijs, van Kevin en Dug tot de Hubble-telescoop.',
        body: [
          { p: 'Bij bol staan op 19 oktober 2026 een aantal LEGO-sets ruim onder de adviesprijs van LEGO. We keken elke prijs na op de productpagina van bol.com/be. Alle acht sets hieronder verkoopt bol zelf, ze zijn op voorraad en de verzending is inbegrepen.' },
          { h2: 'De acht sets, van groot naar klein verschil' },
          { ul: [
            'Disney Kevin en Dug (43290): € 29,99 bij bol, adviesprijs € 59,99. Dat is € 30,00 lager, ongeveer 50 procent.',
            'Botanicals Bloemenwand (11503): € 49,99 bij bol, adviesprijs € 89,99. Dat is € 40,00 lager, ongeveer 44 procent.',
            'Star Wars Grogu (75446): € 79,00 bij bol, adviesprijs € 129,99. Dat is € 50,99 lager, ongeveer 39 procent.',
            'McLaren MP4/4 en Ayrton Senna (10330): € 51,28 bij bol, adviesprijs € 79,99. Dat is € 28,71 lager, ongeveer 36 procent.',
            'KPop Demon Hunters Derpy Tiger en Sussie Bird (72537): € 44,99 bij bol, adviesprijs € 69,99. Dat is € 25,00 lager, ongeveer 36 procent.',
            'Botanicals Boeket met zonnebloemen (11502): € 38,99 bij bol, adviesprijs € 59,99. Dat is € 21,00 lager, ongeveer 35 procent.',
            'Scuderia Ferrari HP: helm van Lewis Hamilton (43022): € 59,99 bij bol, adviesprijs € 89,99. Dat is € 30,00 lager, ongeveer 33 procent.',
            'Icons Ruimtetelescoop Hubble (11382): € 87,77 bij bol, adviesprijs € 129,99. Dat is € 42,22 lager, ongeveer 32 procent.',
          ] },
          { h2: 'Wat opvalt' },
          { ul: [
            'Twee Botanicals-sets staan in de lijst: de Bloemenwand en het Boeket met zonnebloemen.',
            'De Ferrari-helm van Lewis Hamilton staat een derde onder de adviesprijs. Andere helmen uit dezelfde reeks hebben we niet nagekeken.',
            'De Grogu-set van 1200 onderdelen heeft het grootste verschil in euro: ruim 50 euro.',
          ] },
          { h2: 'Zo lees je deze prijzen' },
          { p: 'De adviesprijs is de prijs die LEGO aanbeveelt, zoals bol hem op de productpagina toont. Een winkel mag zelf kiezen wat hij vraagt en past prijzen vaak van dag tot dag aan. De bedragen hierboven gelden op 19 oktober 2026. Kijk de actuele prijs dus altijd na voor je bestelt. Op buildthatset zie je per set de prijzen van de shops naast elkaar.' },
        ],
      },
      fr: {
        slug: 'sets-lego-chez-bol-sous-le-prix-conseille-19-octobre',
        title: 'Huit sets LEGO nettement sous le prix conseillé chez bol',
        summary: 'Le 19 octobre 2026, huit sets LEGO sont à un tiers ou plus sous le prix conseillé chez bol.com/be, de Kevin et Dug au télescope Hubble.',
        body: [
          { p: 'Le 19 octobre 2026, plusieurs sets LEGO sont nettement sous le prix conseillé de LEGO chez bol. Nous avons vérifié chaque prix sur la fiche produit de bol.com/be. Les huit sets ci-dessous sont vendus par bol lui-même, ils sont en stock et la livraison est comprise.' },
          { h2: 'Les huit sets, de l’écart le plus fort au plus faible' },
          { ul: [
            'Disney Kevin et Dug (43290) : 29,99 € chez bol, prix conseillé 59,99 €. Soit 30,00 € de moins, environ 50 %.',
            'Botanicals Mur de fleurs (11503) : 49,99 € chez bol, prix conseillé 89,99 €. Soit 40,00 € de moins, environ 44 %.',
            'Star Wars Grogu (75446) : 79,00 € chez bol, prix conseillé 129,99 €. Soit 50,99 € de moins, environ 39 %.',
            'McLaren MP4/4 et Ayrton Senna (10330) : 51,28 € chez bol, prix conseillé 79,99 €. Soit 28,71 € de moins, environ 36 %.',
            'KPop Demon Hunters Derpy Tiger et Sussie Bird (72537) : 44,99 € chez bol, prix conseillé 69,99 €. Soit 25,00 € de moins, environ 36 %.',
            'Botanicals Bouquet de tournesols (11502) : 38,99 € chez bol, prix conseillé 59,99 €. Soit 21,00 € de moins, environ 35 %.',
            'Scuderia Ferrari HP : casque de Lewis Hamilton (43022) : 59,99 € chez bol, prix conseillé 89,99 €. Soit 30,00 € de moins, environ 33 %.',
            'Icons Télescope spatial Hubble (11382) : 87,77 € chez bol, prix conseillé 129,99 €. Soit 42,22 € de moins, environ 32 %.',
          ] },
          { h2: 'Ce qui frappe' },
          { ul: [
            'Deux sets Botanicals figurent dans la liste : le Mur de fleurs et le Bouquet de tournesols.',
            'Le casque Ferrari de Lewis Hamilton est un tiers sous le prix conseillé. Nous n’avons pas vérifié les autres casques de la même série.',
            'Le set Grogu de 1200 pièces affiche le plus grand écart en euros : plus de 50 euros.',
          ] },
          { h2: 'Comment lire ces prix' },
          { p: 'Le prix conseillé est celui que LEGO recommande, tel que bol l’affiche sur la fiche produit. Un magasin fixe lui-même son prix et le modifie souvent d’un jour à l’autre. Les montants ci-dessus valent pour le 19 octobre 2026. Vérifiez donc toujours le prix actuel avant de commander. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte.' },
        ],
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-19-oktober",
        "title": "Acht LEGO-Sets bei bol deutlich unter der Preisempfehlung",
        "summary": "Am 19. Oktober 2026 liegen acht LEGO-Sets bei bol.com/be ein Drittel oder mehr unter der Preisempfehlung, von Kevin und Dug bis zum Hubble-Teleskop.",
        "body": [
          {
            "p": "Am 19. Oktober 2026 liegen einige LEGO-Sets bei bol deutlich unter dem Preis, den LEGO empfiehlt. Wir haben jeden Preis auf der Produktseite von bol.com/be geprüft. bol verkauft alle acht Sets selbst, sie sind vorrätig und der Versand ist inbegriffen."
          },
          {
            "h2": "Die acht Sets, vom größten zum kleinsten Unterschied"
          },
          {
            "ul": [
              "Disney Kevin und Dug (43290): 29,99 € bei bol, Preisempfehlung 59,99 €. Das sind 30,00 € weniger, etwa 50 Prozent.",
              "Botanicals Blumenwand (11503): 49,99 € bei bol, Preisempfehlung 89,99 €. Das sind 40,00 € weniger, etwa 44 Prozent.",
              "Star Wars Grogu (75446): 79,00 € bei bol, Preisempfehlung 129,99 €. Das sind 50,99 € weniger, etwa 39 Prozent.",
              "McLaren MP4/4 und Ayrton Senna (10330): 51,28 € bei bol, Preisempfehlung 79,99 €. Das sind 28,71 € weniger, etwa 36 Prozent.",
              "KPop Demon Hunters Derpy Tiger und Sussie Bird (72537): 44,99 € bei bol, Preisempfehlung 69,99 €. Das sind 25,00 € weniger, etwa 36 Prozent.",
              "Botanicals Sonnenblumenstrauß (11502): 38,99 € bei bol, Preisempfehlung 59,99 €. Das sind 21,00 € weniger, etwa 35 Prozent.",
              "Scuderia Ferrari HP: Helm von Lewis Hamilton (43022): 59,99 € bei bol, Preisempfehlung 89,99 €. Das sind 30,00 € weniger, etwa 33 Prozent.",
              "Icons Hubble-Weltraumteleskop (11382): 87,77 € bei bol, Preisempfehlung 129,99 €. Das sind 42,22 € weniger, etwa 32 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Zwei Botanicals-Sets stehen in der Liste: die Blumenwand und der Sonnenblumenstrauß.",
              "Der Ferrari-Helm von Lewis Hamilton liegt ein Drittel unter der Preisempfehlung. Die anderen Helme derselben Reihe haben wir nicht geprüft.",
              "Das Grogu-Set mit 1200 Teilen hat den größten Unterschied in Euro: mehr als 50 Euro."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Die Preisempfehlung ist der Preis, den LEGO vorschlägt, so wie bol ihn auf der Produktseite zeigt. Ein Shop darf frei wählen, was er verlangt, und ändert Preise oft von einem Tag auf den anderen. Die Beträge oben gelten am 19. Oktober 2026, prüf also immer den aktuellen Preis, bevor du bestellst. Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander."
          }
        ]
      },
      en: {
        slug: 'lego-sets-at-bol-below-the-recommended-price-19-october',
        title: 'Eight LEGO sets priced well below the recommended price at bol',
        summary: 'On 19 October 2026, eight LEGO sets at bol.com/be sit a third or more below the recommended price, from Kevin and Dug to the Hubble telescope.',
        body: [
          { p: 'On 19 October 2026, a number of LEGO sets at bol sit well below the price LEGO recommends. We checked every price on the product page at bol.com/be. bol itself sells all eight sets below, they are in stock and shipping is included.' },
          { h2: 'The eight sets, from biggest to smallest difference' },
          { ul: [
            'Disney Kevin and Dug (43290): €29.99 at bol, recommended price €59.99. That is €30.00 lower, about 50 percent.',
            'Botanicals Flower Wall (11503): €49.99 at bol, recommended price €89.99. That is €40.00 lower, about 44 percent.',
            'Star Wars Grogu (75446): €79.00 at bol, recommended price €129.99. That is €50.99 lower, about 39 percent.',
            'McLaren MP4/4 and Ayrton Senna (10330): €51.28 at bol, recommended price €79.99. That is €28.71 lower, about 36 percent.',
            'KPop Demon Hunters Derpy Tiger and Sussie Bird (72537): €44.99 at bol, recommended price €69.99. That is €25.00 lower, about 36 percent.',
            'Botanicals Sunflower Bouquet (11502): €38.99 at bol, recommended price €59.99. That is €21.00 lower, about 35 percent.',
            'Scuderia Ferrari HP: Lewis Hamilton helmet (43022): €59.99 at bol, recommended price €89.99. That is €30.00 lower, about 33 percent.',
            'Icons Hubble Space Telescope (11382): €87.77 at bol, recommended price €129.99. That is €42.22 lower, about 32 percent.',
          ] },
          { h2: 'What stands out' },
          { ul: [
            'Two Botanicals sets are in the list: the Flower Wall and the Sunflower Bouquet.',
            'The Ferrari helmet of Lewis Hamilton is a third below the recommended price. We did not check the other helmets of the same series.',
            'The 1200-piece Grogu set has the biggest difference in euros: more than 50 euros.',
          ] },
          { h2: 'How to read these prices' },
          { p: 'The recommended price is the one LEGO suggests, as bol shows it on the product page. A shop is free to choose what it charges and often changes prices from one day to the next. The amounts above apply on 19 October 2026, so always confirm the current price before you order. On buildthatset you see the shop prices for each set side by side.' },
        ],
      },
    },
  },
  {
    id: 'new-sets-october-2026',
    published: '2026-10-19T12:31:00Z',
    updated: '2026-10-19T12:31:00Z',
    text: {
      nl: {
        slug: 'nieuwe-lego-sets-oktober-2026-prijzen-bij-bol',
        title: 'Nieuwe LEGO-sets van oktober: wat ze bij bol kosten en wanneer ze er zijn',
        summary: 'Avengers: Doomsday, Boekensteun, Downton Abbey en Executor: wat de nieuwe LEGO-sets van oktober 2026 bij bol.com/be kosten en wanneer ze leverbaar zijn.',
        body: [
          { p: 'LEGO bracht voor oktober 2026 ongeveer twintig nieuwe sets en extra’s uit, onder meer Avengers: Doomsday, Winter Village en Downton Abbey. We keken op 19 oktober na wat vijf ervan bij bol.com/be kosten en wanneer je ze krijgt. Bij elke set verkoopt bol zelf, tenzij we iets anders melden.' },
          { h2: 'Nu leverbaar bij bol' },
          { ul: [
            'Boekensteun: Boekhandel (11379): € 105,59, adviesprijs € 129,99. Op voorraad, verzending inbegrepen, morgen in huis bij bestelling voor 23:59.',
            'Marvel Ultieme strijd: Avengers: Doomsday (76348): € 77,99, adviesprijs € 99,99. Op voorraad, verzending inbegrepen.',
          ] },
          { h2: 'Te reserveren bij bol' },
          { ul: [
            'Downton Abbey (21373): € 289,99 bij bol, adviesprijs € 299,99. Bol toont “nog niet verschenen” met 4 januari 2027 als beschikbaarheidsdatum.',
            'Executor Super Star Destroyer (75457): € 749,00 bij bol, adviesprijs € 749,99. Bol toont “nog niet verschenen” met 1 februari 2027 als beschikbaarheidsdatum.',
          ] },
          { h2: 'Niet leverbaar bij bol' },
          { p: 'Wallace & Gromit (21371) staat op 19 oktober bij bol als niet leverbaar, met de mogelijkheid om een bericht te vragen. De adviesprijs is € 99,99.' },
          { h2: 'Zo ga je ermee om' },
          { p: 'Bij een nieuwe set liggen de prijzen vaak dicht bij de adviesprijs, en twee van deze sets staan bij bol al een stuk lager. Reserveer je een set die pas later komt, kijk dan nog eens na wat prijs en leverdatum bij de winkel zijn voor je bestelt. De bedragen hierboven gelden op 19 oktober 2026.' },
        ],
      },
      fr: {
        slug: 'nouveaux-sets-lego-octobre-2026-prix-chez-bol',
        title: 'Nouveaux sets LEGO d’octobre : leur prix chez bol et leur date de livraison',
        summary: 'Avengers: Doomsday, Bookshop, Downton Abbey et Executor : ce que coûtent les nouveaux sets LEGO d’octobre 2026 chez bol.com/be et quand ils arrivent.',
        body: [
          { p: 'LEGO a prévu une vingtaine de nouveaux sets et extras pour octobre 2026, dont Avengers: Doomsday, Winter Village et Downton Abbey. Le 19 octobre, nous avons vérifié le prix de cinq d’entre eux chez bol.com/be et la date à laquelle vous les recevez. Pour chaque set, c’est bol qui vend, sauf mention contraire.' },
          { h2: 'Disponibles chez bol' },
          { ul: [
            'Bookshop : Book Nook (11379) : 105,59 €, prix conseillé 129,99 €. En stock, livraison comprise, chez vous demain pour toute commande avant 23 h 59.',
            'Marvel Bataille ultime : Avengers: Doomsday (76348) : 77,99 €, prix conseillé 99,99 €. En stock, livraison comprise.',
          ] },
          { h2: 'À réserver chez bol' },
          { ul: [
            'Downton Abbey (21373) : 289,99 € chez bol, prix conseillé 299,99 €. Bol indique « pas encore paru » avec le 4 janvier 2027 comme date de disponibilité.',
            'Executor Super Star Destroyer (75457) : 749,00 € chez bol, prix conseillé 749,99 €. Bol indique « pas encore paru » avec le 1er février 2027 comme date de disponibilité.',
          ] },
          { h2: 'Indisponible chez bol' },
          { p: 'Wallace & Gromit (21371) est indiqué comme indisponible chez bol le 19 octobre, avec la possibilité de demander un message. Le prix conseillé est de 99,99 €.' },
          { h2: 'Comment s’y prendre' },
          { p: 'Pour un nouveau set, les prix restent souvent proches du prix conseillé, et deux de ces sets sont déjà nettement plus bas chez bol. Si vous réservez un set qui n’arrive que plus tard, vérifiez encore le prix et la date de livraison dans la boutique avant de commander. Les montants ci-dessus valent pour le 19 octobre 2026.' },
        ],
      },
      de: {
        "slug": "neue-lego-sets-oktober-2026-preise-bei-bol",
        "title": "Neue LEGO-Sets im Oktober: was sie bei bol kosten und wann sie kommen",
        "summary": "Avengers: Doomsday, Buchhandlung, Downton Abbey und Executor: was die neuen LEGO-Sets vom Oktober 2026 bei bol.com/be kosten und wann du sie bekommst.",
        "body": [
          {
            "p": "LEGO hat für Oktober 2026 rund zwanzig neue Sets und Extras geplant, darunter Avengers: Doomsday, Winter Village und Downton Abbey. Am 19. Oktober haben wir geprüft, was fünf davon bei bol.com/be kosten und wann du sie bekommst. bol verkauft jedes Set selbst, außer wir sagen etwas anderes."
          },
          {
            "h2": "Jetzt bei bol erhältlich"
          },
          {
            "ul": [
              "Buchhandlung: Book Nook (11379): 105,59 €, Preisempfehlung 129,99 €. Vorrätig, Versand inbegriffen, morgen bei dir, wenn du vor 23:59 Uhr bestellst.",
              "Marvel Epic Battle: Avengers: Doomsday (76348): 77,99 €, Preisempfehlung 99,99 €. Vorrätig, Versand inbegriffen."
            ]
          },
          {
            "h2": "Bei bol vorbestellbar"
          },
          {
            "ul": [
              "Downton Abbey (21373): 289,99 € bei bol, Preisempfehlung 299,99 €. bol zeigt „noch nicht erschienen“ mit dem 4. Januar 2027 als Verfügbarkeitsdatum.",
              "Executor Super Star Destroyer (75457): 749,00 € bei bol, Preisempfehlung 749,99 €. bol zeigt „noch nicht erschienen“ mit dem 1. Februar 2027 als Verfügbarkeitsdatum."
            ]
          },
          {
            "h2": "Bei bol nicht erhältlich"
          },
          {
            "p": "Wallace & Gromit (21371) steht am 19. Oktober bei bol als nicht erhältlich, mit der Möglichkeit, eine Benachrichtigung anzufordern. Die Preisempfehlung beträgt 99,99 €."
          },
          {
            "h2": "So gehst du damit um"
          },
          {
            "p": "Bei neuen Sets liegen die Preise oft nah an der Preisempfehlung, und zwei dieser Sets sind bei bol schon ein gutes Stück günstiger. Reservierst du ein Set, das erst später kommt, prüf Preis und Lieferdatum im Shop noch einmal, bevor du bestellst. Die Beträge oben gelten am 19. Oktober 2026."
          }
        ]
      },
      en: {
        slug: 'new-lego-sets-october-2026-prices-at-bol',
        title: 'New LEGO sets of October: what they cost at bol and when they arrive',
        summary: 'Avengers: Doomsday, Bookshop, Downton Abbey and Executor: what the new LEGO sets of October 2026 cost at bol.com/be and when you can get them.',
        body: [
          { p: 'LEGO planned about twenty new sets and extras for October 2026, among them Avengers: Doomsday, Winter Village and Downton Abbey. On 19 October we checked what five of them cost at bol.com/be and when you get them. bol itself sells every set unless we say otherwise.' },
          { h2: 'Available at bol now' },
          { ul: [
            'Bookshop: Book Nook (11379): €105.59, recommended price €129.99. In stock, shipping included, at your door tomorrow if you order before 23:59.',
            'Marvel Epic Battle: Avengers: Doomsday (76348): €77.99, recommended price €99.99. In stock, shipping included.',
          ] },
          { h2: 'Available to reserve at bol' },
          { ul: [
            'Downton Abbey (21373): €289.99 at bol, recommended price €299.99. bol shows “not yet released” with 4 January 2027 as the availability date.',
            'Executor Super Star Destroyer (75457): €749.00 at bol, recommended price €749.99. bol shows “not yet released” with 1 February 2027 as the availability date.',
          ] },
          { h2: 'Not available at bol' },
          { p: 'Wallace & Gromit (21371) is listed at bol as not available on 19 October, with the option to ask for a message. The recommended price is €99.99.' },
          { h2: 'How to handle it' },
          { p: 'With a new set, prices often sit close to the recommended price, and two of these sets are already a good bit lower at bol. If you reserve a set that only arrives later, check the price and delivery date at the shop again before you order. The amounts above apply on 19 October 2026.' },
        ],
      },
    },
  },
  {
    id: 'advent-calendars-2026',
    published: '2026-10-19T12:32:00Z',
    updated: '2026-10-19T12:32:00Z',
    text: {
      nl: {
        slug: 'lego-adventskalenders-2026-op-een-rij',
        title: 'Alle LEGO-adventskalenders van 2026 op een rij: prijs en inhoud bij bol',
        summary: 'Vijf LEGO-adventskalenders van 2026 naast elkaar: Star Wars, Marvel, Disney Princess, City en Friends, met de prijs bij bol.com/be en wat erin zit.',
        body: [
          { p: 'Vijf LEGO-adventskalenders voor 2026 liggen bij bol.com/be klaar. We zetten ze naast elkaar met de prijs van 19 oktober 2026 en wat je achter de 24 deurtjes vindt. Bol verkoopt ze zelf en alle vijf zijn op voorraad.' },
          { h2: 'LEGO Star Wars (75456): € 27,99' },
          { p: 'Adviesprijs € 34,99, 293 onderdelen, vanaf 6 jaar. Je vindt minifiguren van de Mandalorian, Moff Gideon, Grogu, een Pit Droid, Carson Teva, een Jawa en IG-11 in kerstoutfits, plus zeven minivoertuigen, onder meer de Razor Crest en een X-wing in kerstkleuren.' },
          { h2: 'LEGO Marvel (76340): € 27,99' },
          { p: 'Adviesprijs € 34,99, 317 onderdelen, vanaf 6 jaar. Zes minifiguren met winterse details: Spider-Man, Iron Man, Dr. Doom, Ghost-Spider, Captain America en Wolverine, plus kleine bouwsets zoals een sneeuwballenkanon, een helikopter en een X-Jet-slee.' },
          { h2: 'LEGO Disney Princess (43298): € 27,99' },
          { p: 'Adviesprijs € 34,99, 290 onderdelen, vanaf 5 jaar. Met onder meer Ariel, Sebastian, Assepoester, Vaiana, Pua, Mulan en Mushu. De doos verandert in een bordspel met een draaiwiel voor maximaal acht spelers.' },
          { h2: 'LEGO City (60510): € 21,99' },
          { p: 'Adviesprijs € 26,99, 252 onderdelen, vanaf 5 jaar. De Kerstman, de Kerstvrouw, drie elfen, een sneeuwman en een babyrendier, met een speelmat van de werkplaats van de Kerstman.' },
          { h2: 'LEGO Friends (42698): € 21,99' },
          { p: 'Adviesprijs € 26,99, 211 onderdelen, vanaf 6 jaar. Drie minifiguren (Nova, Liann en Aliya) en zes diertjes: een zeehond, een pony, een wezel, een ijsbeer, een pinguïn en een konijn.' },
          { h2: 'Prijs per deurtje' },
          { ul: [
            'City en Friends: ongeveer € 0,92 per deurtje.',
            'Star Wars, Marvel en Disney Princess: ongeveer € 1,17 per deurtje.',
          ] },
          { h2: 'Verzending' },
          { p: 'Bol verstuurt gratis vanaf € 25. City en Friends liggen met € 21,99 net onder die grens, dus bestel je er één alleen, dan komt de verzendkost erbij. Neem je er twee, of voeg je iets toe, dan betaal je geen verzending. De prijzen gelden op 19 oktober 2026, kijk de actuele prijs dus altijd na bij de winkel.' },
        ],
      },
      fr: {
        slug: 'calendriers-de-l-avent-lego-2026-comparatif',
        title: 'Tous les calendriers de l’Avent LEGO 2026 : prix et contenu chez bol',
        summary: 'Cinq calendriers de l’Avent LEGO 2026 côte à côte : Star Wars, Marvel, Disney Princess, City et Friends, avec le prix chez bol.com/be et leur contenu.',
        body: [
          { p: 'Cinq calendriers de l’Avent LEGO 2026 sont disponibles chez bol.com/be. Nous les comparons avec le prix du 19 octobre 2026 et ce que vous trouvez derrière les 24 portes. Bol les vend lui-même et les cinq sont en stock.' },
          { h2: 'LEGO Star Wars (75456) : 27,99 €' },
          { p: 'Prix conseillé 34,99 €, 293 pièces, à partir de 6 ans. Vous y trouvez des minifigurines du Mandalorian, de Moff Gideon, de Grogu, d’un Pit Droid, de Carson Teva, d’un Jawa et d’IG-11 en tenues de Noël, plus sept mini-véhicules, dont le Razor Crest et un X-wing aux couleurs de Noël.' },
          { h2: 'LEGO Marvel (76340) : 27,99 €' },
          { p: 'Prix conseillé 34,99 €, 317 pièces, à partir de 6 ans. Six minifigurines aux détails hivernaux : Spider-Man, Iron Man, Dr Doom, Ghost-Spider, Captain America et Wolverine, plus de petits modèles comme un canon à boules de neige, un hélicoptère et un traîneau X-Jet.' },
          { h2: 'LEGO Disney Princess (43298) : 27,99 €' },
          { p: 'Prix conseillé 34,99 €, 290 pièces, à partir de 5 ans. Avec notamment Ariel, Sébastien, Cendrillon, Vaiana, Pua, Mulan et Mushu. La boîte se transforme en jeu de plateau avec une roue pour huit joueurs au maximum.' },
          { h2: 'LEGO City (60510) : 21,99 €' },
          { p: 'Prix conseillé 26,99 €, 252 pièces, à partir de 5 ans. Le Père Noël, la Mère Noël, trois lutins, un bonhomme de neige et un bébé renne, avec un tapis de jeu représentant l’atelier du Père Noël.' },
          { h2: 'LEGO Friends (42698) : 21,99 €' },
          { p: 'Prix conseillé 26,99 €, 211 pièces, à partir de 6 ans. Trois minifigurines (Nova, Liann et Aliya) et six petits animaux : un phoque, un poney, une belette, un ours polaire, un pingouin et un lapin.' },
          { h2: 'Prix par porte' },
          { ul: [
            'City et Friends : environ 0,92 € par porte.',
            'Star Wars, Marvel et Disney Princess : environ 1,17 € par porte.',
          ] },
          { h2: 'Livraison' },
          { p: 'Bol livre gratuitement à partir de 25 €. City et Friends, à 21,99 €, sont juste en dessous de ce seuil : si vous en commandez un seul, les frais de livraison s’ajoutent. Avec deux calendriers, ou un autre article en plus, la livraison est gratuite. Les prix valent pour le 19 octobre 2026 : vérifiez donc toujours le prix actuel dans la boutique.' },
        ],
      },
      de: {
        "slug": "lego-adventskalender-2026-im-vergleich",
        "title": "Alle LEGO-Adventskalender 2026 nebeneinander: Preis und Inhalt bei bol",
        "summary": "Fünf LEGO-Adventskalender 2026 nebeneinander: Star Wars, Marvel, Disney Princess, City und Friends, mit dem Preis bei bol.com/be und dem Inhalt.",
        "body": [
          {
            "p": "Bei bol.com/be gibt es fünf LEGO-Adventskalender für 2026. Wir stellen sie nebeneinander, mit dem Preis vom 19. Oktober 2026 und dem, was du hinter den 24 Türchen findest. bol verkauft sie selbst und alle fünf sind vorrätig."
          },
          {
            "h2": "LEGO Star Wars (75456): 27,99 €"
          },
          {
            "p": "Preisempfehlung 34,99 €, 293 Teile, ab 6 Jahren. Du bekommst Minifiguren vom Mandalorianer, Moff Gideon, Grogu, einem Pit Droid, Carson Teva, einem Jawa und IG-11 in Weihnachtsoutfits, dazu sieben Mini-Fahrzeuge, darunter die Razor Crest und einen X-Wing in Weihnachtsfarben."
          },
          {
            "h2": "LEGO Marvel (76340): 27,99 €"
          },
          {
            "p": "Preisempfehlung 34,99 €, 317 Teile, ab 6 Jahren. Sechs Minifiguren mit winterlichen Details: Spider-Man, Iron Man, Dr. Doom, Ghost-Spider, Captain America und Wolverine, dazu kleine Modelle wie eine Schneeballkanone, ein Hubschrauber und ein X-Jet-Schlitten."
          },
          {
            "h2": "LEGO Disney Princess (43298): 27,99 €"
          },
          {
            "p": "Preisempfehlung 34,99 €, 290 Teile, ab 5 Jahren. Unter anderem mit Arielle, Sebastian, Cinderella, Vaiana, Pua, Mulan und Mushu. Die Schachtel wird zu einem Brettspiel mit Drehrad für bis zu acht Spieler."
          },
          {
            "h2": "LEGO City (60510): 21,99 €"
          },
          {
            "p": "Preisempfehlung 26,99 €, 252 Teile, ab 5 Jahren. Der Weihnachtsmann, Frau Weihnachtsmann, drei Elfen, ein Schneemann und ein Rentierbaby, mit einer Spielmatte der Weihnachtswerkstatt."
          },
          {
            "h2": "LEGO Friends (42698): 21,99 €"
          },
          {
            "p": "Preisempfehlung 26,99 €, 211 Teile, ab 6 Jahren. Drei Minifiguren (Nova, Liann und Aliya) und sechs kleine Tiere: eine Robbe, ein Pony, ein Wiesel, ein Eisbär, ein Pinguin und ein Häschen."
          },
          {
            "h2": "Preis pro Türchen"
          },
          {
            "ul": [
              "City und Friends: etwa 0,92 € pro Türchen.",
              "Star Wars, Marvel und Disney Princess: etwa 1,17 € pro Türchen."
            ]
          },
          {
            "h2": "Versand"
          },
          {
            "p": "bol liefert ab 25 € versandkostenfrei. City und Friends liegen mit 21,99 € knapp darunter: Bestellst du einen davon allein, kommen Versandkosten dazu. Nimmst du zwei oder legst du noch etwas dazu, zahlst du keinen Versand. Die Preise gelten am 19. Oktober 2026, prüf also immer den aktuellen Preis im Shop."
          }
        ]
      },
      en: {
        slug: 'lego-advent-calendars-2026-compared',
        title: 'All LEGO advent calendars of 2026 side by side: price and contents at bol',
        summary: 'Five 2026 LEGO advent calendars side by side: Star Wars, Marvel, Disney Princess, City and Friends, with the price at bol.com/be and what is inside.',
        body: [
          { p: 'Five LEGO advent calendars for 2026 are available at bol.com/be. We put them side by side with the price of 19 October 2026 and what you find behind the 24 doors. bol sells them itself and all five are in stock.' },
          { h2: 'LEGO Star Wars (75456): €27.99' },
          { p: 'Recommended price €34.99, 293 pieces, ages 6 and up. You get minifigures of the Mandalorian, Moff Gideon, Grogu, a Pit Droid, Carson Teva, a Jawa and IG-11 in Christmas outfits, plus seven mini vehicles, among them the Razor Crest and an X-wing in Christmas colours.' },
          { h2: 'LEGO Marvel (76340): €27.99' },
          { p: 'Recommended price €34.99, 317 pieces, ages 6 and up. Six minifigures with wintry details: Spider-Man, Iron Man, Dr. Doom, Ghost-Spider, Captain America and Wolverine, plus small builds such as a snowball cannon, a helicopter and an X-Jet sleigh.' },
          { h2: 'LEGO Disney Princess (43298): €27.99' },
          { p: 'Recommended price €34.99, 290 pieces, ages 5 and up. With Ariel, Sebastian, Cinderella, Moana, Pua, Mulan and Mushu, among others. The box turns into a board game with a spinning wheel for up to eight players.' },
          { h2: 'LEGO City (60510): €21.99' },
          { p: 'Recommended price €26.99, 252 pieces, ages 5 and up. Santa, Mrs. Claus, three elves, a snowman and a baby reindeer, with a play mat of Santa’s workshop.' },
          { h2: 'LEGO Friends (42698): €21.99' },
          { p: 'Recommended price €26.99, 211 pieces, ages 6 and up. Three minifigures (Nova, Liann and Aliya) and six small animals: a seal, a pony, a weasel, a polar bear, a penguin and a bunny.' },
          { h2: 'Price per door' },
          { ul: [
            'City and Friends: about €0.92 per door.',
            'Star Wars, Marvel and Disney Princess: about €1.17 per door.',
          ] },
          { h2: 'Shipping' },
          { p: 'bol ships for free from €25. City and Friends, at €21.99, sit just under that line, so if you order one on its own, shipping is added. Take two, or add something else, and you pay no shipping. The prices apply on 19 October 2026, so always confirm the current price at the shop.' },
        ],
      },
    },
  },
  {
    id: 'secondhand-buying-guide',
    published: '2026-10-23T09:00:00Z',
    updated: '2026-10-23T09:00:00Z',
    text: {
      nl: {
        slug: 'tweedehands-lego-kopen-waar-check-je-op',
        title: 'Tweedehands LEGO kopen: waar check je op?',
        summary: 'Een doos die goed oogt zegt niet veel. Zo controleer je of een tweedehands LEGO-set compleet, echt en zijn prijs waard is.',
        body: [
          { h2: 'Een doos die goed oogt zegt niet veel' },
          { p: 'Je vindt een set op een tweedehandsite. De foto\'s zien er prima uit, de verkoper reageert snel. Toch weet je op dat moment nog niets over wat er echt in die zak steentjes zit. Dat kom je pas te weten als je even doorvraagt en zelf kijkt.' },
          { h2: 'Check de inventaris' },
          { p: 'Elke set heeft een vaste lijst van onderdelen, terug te vinden bij de bouwinstructies op lego.com of op een fansite zoals Rebrickable. Loop die lijst af, of vraag de verkoper om een foto van alle stukjes samen. Let vooral op de unieke onderdelen, zoals een speciaal gevormd paneel of een minifiguur die alleen in die set zit. Die zijn moeilijker te vervangen dan een gewoon steentje.' },
          { h2: 'Kijk naar de stukjes zelf' },
          { ul: [
            'Krassen of verkleuring, vooral bij witte en lichte kleuren.',
            'Beet- of tandafdrukken, die wijzen op een set die bij jonge kinderen heeft gelegen.',
            'Scheurtjes bij kleine, kwetsbare onderdelen zoals scharnieren en klikjes.',
            'Bij minifiguren: hoofd, torso, benen en accessoires samen, niet los van elkaar.',
          ] },
          { h2: 'Is het wel LEGO' },
          { p: 'Echte steentjes hebben het LEGO-logo in de nop gestempeld. Bij klonen ontbreekt dat vaak, of staat het er onscherp op. Een doos en instructies in goede staat zijn een pluspunt, maar zeggen zelf niets over de inhoud. Vertrouw op de stukjes, niet op de verpakking.' },
          { h2: 'Mist er een stukje? Dat lost zich meestal op' },
          { p: 'Een paar ontbrekende steentjes zijn geen reden om af te haken. Via de Bricks & Pieces-service van LEGO zelf bestel je losse onderdelen met het achtcijferige setnummer, meestal voor een klein bedrag per stuk plus verzending. Ontbreken er hele zakjes, dan contacteer je best de klantendienst met het setnummer en welke zak je mist. Let wel: beschadigde of beschimmelde stukjes vervangt LEGO soms gratis, verloren stukjes betaal je zelf.' },
          { h2: 'Vergelijk de prijs ook hier' },
          { p: 'Een korting ten opzichte van de adviesprijs zegt niet automatisch dat je een goede koop doet, zeker niet als er onderdelen missen of als de set elders nog nieuw te vinden is. Kijk dus ook wat de set nieuw kost voor je toehapt. Op buildthatset zie je per set de prijzen van de shops naast elkaar.' },
        ],
      },
      fr: {
        slug: 'acheter-lego-occasion-a-quoi-faire-attention',
        title: 'Acheter du LEGO d’occasion : à quoi faire attention',
        summary: 'Une boîte qui a l’air en bon état ne dit pas grand-chose. Voici comment vérifier si un set LEGO d’occasion est complet, authentique et vaut son prix.',
        body: [
          { h2: 'Une boîte qui a l’air en bon état ne dit pas grand-chose' },
          { p: 'Vous trouvez un set sur un site de seconde main. Les photos sont correctes, le vendeur répond vite. Pourtant, à ce stade, vous ne savez encore rien de ce qui se trouve vraiment dans ce sac de pièces. Vous ne le saurez qu’en posant quelques questions et en regardant vous-même.' },
          { h2: 'Vérifiez l’inventaire' },
          { p: 'Chaque set a une liste fixe de pièces, que vous retrouvez avec les instructions de montage sur lego.com ou sur un site de fans comme Rebrickable. Parcourez cette liste, ou demandez au vendeur une photo de toutes les pièces réunies. Portez une attention particulière aux pièces uniques, comme un panneau de forme spéciale ou une minifigurine propre à ce set. Elles sont plus difficiles à remplacer qu’une brique ordinaire.' },
          { h2: 'Regardez les pièces elles-mêmes' },
          { ul: [
            'Rayures ou décoloration, surtout sur les teintes blanches et claires.',
            'Traces de dents ou de morsures, signe qu’un jeune enfant a joué avec le set.',
            'Petites fissures sur les éléments fragiles, comme les charnières et les clips.',
            'Pour les minifigurines : tête, torse, jambes et accessoires réunis, pas dispersés.',
          ] },
          { h2: 'Est-ce vraiment du LEGO' },
          { p: 'Les vraies pièces portent le logo LEGO estampé sur le plot. Chez les contrefaçons, il manque souvent, ou il est flou. Une boîte et des instructions en bon état sont un plus, mais ne disent rien du contenu en soi. Faites confiance aux pièces, pas à l’emballage.' },
          { h2: 'Il manque une pièce ? Ça se règle souvent' },
          { p: 'Quelques pièces manquantes ne sont pas une raison d’abandonner. Via le service Bricks & Pieces de LEGO lui-même, vous commandez des pièces détachées avec le numéro de set à huit chiffres, le plus souvent pour un petit montant par pièce plus les frais de port. S’il manque des sachets entiers, contactez plutôt le service client avec le numéro de set et le sachet concerné. Attention : LEGO remplace parfois gratuitement les pièces abîmées ou moisies, mais vous payez vous-même les pièces perdues.' },
          { h2: 'Comparez le prix ici aussi' },
          { p: 'Une réduction par rapport au prix conseillé ne signifie pas automatiquement une bonne affaire, surtout s’il manque des pièces ou si le set se trouve encore neuf ailleurs. Vérifiez donc aussi ce que coûte le set à l’état neuf avant de vous décider. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte.' },
        ],
      },
      de: {
        "slug": "gebrauchtes-lego-kaufen-worauf-achten",
        "title": "Gebrauchtes LEGO kaufen: worauf du achten solltest",
        "summary": "Eine ordentliche Schachtel sagt wenig aus. So prüfst du, ob ein gebrauchtes LEGO-Set vollständig und echt ist und seinen Preis wert.",
        "body": [
          {
            "h2": "Eine ordentliche Schachtel sagt wenig aus"
          },
          {
            "p": "Du findest ein Set auf einer Gebrauchtwarenseite. Die Fotos sehen gut aus, der Verkäufer antwortet schnell. Trotzdem weißt du in dem Moment noch nichts darüber, was wirklich in dem Beutel mit Teilen steckt. Das erfährst du erst, wenn du ein paar Fragen stellst und selbst hinschaust."
          },
          {
            "h2": "Prüf die Teileliste"
          },
          {
            "p": "Jedes Set hat eine feste Teileliste, die du neben der Bauanleitung auf lego.com oder auf einer Fanseite wie Rebrickable findest. Geh diese Liste durch oder bitte den Verkäufer um ein Foto aller Teile zusammen. Achte besonders auf die einzigartigen Teile, etwa ein speziell geformtes Paneel oder eine Minifigur, die es nur in diesem Set gibt. Die sind schwerer zu ersetzen als ein gewöhnlicher Stein."
          },
          {
            "h2": "Sieh dir die Teile selbst an"
          },
          {
            "ul": [
              "Kratzer oder Verfärbungen, vor allem bei Weiß und hellen Farben.",
              "Biss- oder Zahnspuren, ein Zeichen, dass kleine Kinder mit dem Set gespielt haben.",
              "Feine Risse in empfindlichen Teilen wie Scharnieren und Clips.",
              "Bei Minifiguren: Kopf, Oberkörper, Beine und Zubehör zusammen, nicht verstreut."
            ]
          },
          {
            "h2": "Ist es wirklich LEGO"
          },
          {
            "p": "Echte Teile tragen das LEGO Logo auf dem Noppen. Bei Nachbauten fehlt es oft, oder es ist unscharf. Schachtel und Anleitung in gutem Zustand sind ein Plus, sagen für sich aber nichts über den Inhalt. Verlass dich auf die Teile, nicht auf die Verpackung."
          },
          {
            "h2": "Fehlt ein Teil? Das lässt sich meist lösen"
          },
          {
            "p": "Ein paar fehlende Teile sind kein Grund, abzuspringen. Über den LEGO Service Bricks & Pieces bestellst du einzelne Teile mit der achtstelligen Setnummer, meist für einen kleinen Betrag pro Teil plus Versand. Fehlen ganze Beutel, wende dich besser mit der Setnummer und dem fehlenden Beutel an den Kundenservice. Gut zu wissen: Beschädigte oder schimmlige Teile ersetzt LEGO manchmal kostenlos, Teile, die du selbst verloren hast, bezahlst du."
          },
          {
            "h2": "Vergleiche auch hier den Preis"
          },
          {
            "p": "Ein Rabatt gegenüber der Preisempfehlung heißt nicht automatisch, dass sich der Kauf lohnt, vor allem wenn Teile fehlen oder das Set anderswo noch neu erhältlich ist. Prüf also, was das Set neu kostet, bevor du zusagst. Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander."
          }
        ]
      },
      en: {
        slug: 'buying-secondhand-lego-what-to-check',
        title: 'Buying secondhand LEGO: what to check',
        summary: 'A box that looks fine does not tell you much. Here is how to check whether a secondhand LEGO set is complete, genuine and worth its price.',
        body: [
          { h2: 'A box that looks fine does not tell you much' },
          { p: 'You find a set on a secondhand site. The photos look decent, the seller replies fast. Even so, at that point you still know nothing about what is really inside that bag of pieces. You only find that out by asking a few questions and looking for yourself.' },
          { h2: 'Check the inventory' },
          { p: 'Every set has a fixed parts list, found alongside the building instructions on lego.com or on a fan site such as Rebrickable. Go through that list, or ask the seller for a photo of all the pieces together. Pay close attention to the unique parts, such as a specially shaped panel or a minifigure that only comes with that set. Those are harder to replace than an ordinary brick.' },
          { h2: 'Look at the pieces themselves' },
          { ul: [
            'Scratches or discolouration, especially on white and light colours.',
            'Bite or tooth marks, a sign the set has been handled by young children.',
            'Small cracks in fragile parts such as hinges and clips.',
            'For minifigures: head, torso, legs and accessories together, not scattered.',
          ] },
          { h2: 'Is it actually LEGO' },
          { p: 'Genuine pieces have the LEGO logo stamped into the stud. Clones often lack it, or it comes out blurry. A box and instructions in good shape are a plus, but say nothing about the contents by themselves. Trust the pieces, not the packaging.' },
          { h2: 'Missing a piece? That usually sorts itself out' },
          { p: 'A few missing pieces are no reason to walk away. Through LEGO\'s own Bricks & Pieces service you can order loose parts using the eight-digit set number, usually for a small amount per piece plus shipping. If whole bags are missing, contact customer service instead with the set number and which bag is gone. One thing to note: LEGO sometimes replaces damaged or mouldy pieces for free, but pieces you lost yourself you pay for.' },
          { h2: 'Compare the price here too' },
          { p: 'A discount against the recommended price does not automatically mean a good deal, especially if pieces are missing or the set is still available new elsewhere. So check what the set costs new before you commit. On buildthatset you see the shop prices for each set side by side.' },
        ],
      },
    },
  },
  {
    "id": "bol-below-rrp-2026-10-26",
    "published": "2026-10-26T10:15:00.000Z",
    "updated": "2026-10-26T10:15:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-26-oktober",
        "title": "Acht LEGO-sets die bij bol minstens een kwart onder de adviesprijs staan",
        "summary": "Op 26 oktober 2026 staan acht LEGO-sets bij bol.com/be minstens een kwart onder de adviesprijs, van Paasei versieren tot Pikachu en Poké Ball.",
        "body": [
          {
            "p": "Op 26 oktober 2026 staan er bij bol weer LEGO-sets ruim onder de adviesprijs van LEGO. We lazen elke prijs na op de productpagina van bol.com/be. Alle acht sets verkoopt bol zelf en ze zijn op voorraad. Bij sets onder € 25 komt er € 2,99 verzending bij, de andere worden gratis geleverd."
          },
          {
            "h2": "De acht sets, van groot naar klein verschil"
          },
          {
            "ul": [
              "Paasei versieren (40816): € 10,39 bij bol, adviesprijs € 19,99. Dat is € 9,60 lager, ongeveer 48 procent. Met verzending € 13,38.",
              "Editions Lionel Messi (43018): € 99,99 bij bol, adviesprijs € 179,99. Dat is € 80,00 lager, ongeveer 44 procent.",
              "Editions Lionel Messi, Voetbalhoogtepunten (43011): € 16,99 bij bol, adviesprijs € 29,99. Dat is € 13,00 lager, ongeveer 43 procent. Met verzending € 19,98.",
              "Pokémon Pikachu en Poké Ball (72152): € 115,00 bij bol, adviesprijs € 199,99. Dat is € 84,99 lager, ongeveer 42 procent.",
              "Editions Lionel Messi, voetballegende (43015): € 49,99 bij bol, adviesprijs € 79,99. Dat is € 30,00 lager, ongeveer 38 procent.",
              "Editions Scuderia Ferrari HP, helm van Charles Leclerc (43014): € 59,99 bij bol, adviesprijs € 89,99. Dat is € 30,00 lager, ongeveer 33 procent.",
              "Editions Vinicius Jr., collectorplaat (43027): € 19,99 bij bol, adviesprijs € 29,99. Dat is € 10,00 lager, ongeveer 33 procent. Met verzending € 22,98.",
              "Speed Champions Jaguar Project 7 en Land Rover Defender (77264): € 40,00 bij bol, adviesprijs € 54,99. Dat is € 14,99 lager, ongeveer 27 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "Vijf van de acht sets komen uit de Editions-reeks rond voetbal en Formule 1, met drie sets over Lionel Messi.",
              "Pikachu en Poké Ball heeft het grootste verschil in euro: bijna 85 euro onder de adviesprijs.",
              "Twee sets die we in onze lijst nog boven de drempel zagen vielen af. Cristiano Ronaldo, voetballegende (43016) staat op € 60,04, net minder dan een kwart onder de adviesprijs van € 79,99. F1 Academy racewagen (77258) staat op € 21,99 bij een adviesprijs van € 27,99."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont, en dat is niet altijd de laagste prijs van de voorbije maanden. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen zijn gecontroleerd op 26 oktober 2026 op de productpagina van bol.com/be. Kijk de actuele prijs altijd na voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-26-octobre",
        "title": "Huit sets LEGO au moins un quart sous le prix conseillé chez bol",
        "summary": "Le 26 octobre 2026, huit sets LEGO sont chez bol.com/be au moins un quart sous le prix conseillé, de Décorer l’œuf de Pâques à Pikachu et Poké Ball.",
        "body": [
          {
            "p": "Le 26 octobre 2026, bol propose à nouveau des sets LEGO nettement sous le prix conseillé par LEGO. Nous avons relu chaque prix sur la page produit de bol.com/be. Bol vend lui-même ces huit sets et tous sont en stock. Pour les sets sous 25 €, 2,99 € de livraison s’ajoutent, les autres sont livrés gratuitement."
          },
          {
            "h2": "Les huit sets, de la plus grande à la plus petite différence"
          },
          {
            "ul": [
              "Décorer l’œuf de Pâques (40816) : 10,39 € chez bol, prix conseillé 19,99 €. Soit 9,60 € de moins, environ 48 pour cent. Livraison comprise : 13,38 €.",
              "Editions Lionel Messi (43018) : 99,99 € chez bol, prix conseillé 179,99 €. Soit 80,00 € de moins, environ 44 pour cent.",
              "Editions Lionel Messi, Temps forts du football (43011) : 16,99 € chez bol, prix conseillé 29,99 €. Soit 13,00 € de moins, environ 43 pour cent. Livraison comprise : 19,98 €.",
              "Pokémon Pikachu et Poké Ball (72152) : 115,00 € chez bol, prix conseillé 199,99 €. Soit 84,99 € de moins, environ 42 pour cent.",
              "Editions Lionel Messi, légende du football (43015) : 49,99 € chez bol, prix conseillé 79,99 €. Soit 30,00 € de moins, environ 38 pour cent.",
              "Editions Scuderia Ferrari HP, casque de Charles Leclerc (43014) : 59,99 € chez bol, prix conseillé 89,99 €. Soit 30,00 € de moins, environ 33 pour cent.",
              "Editions Vinicius Jr., plaque de collection (43027) : 19,99 € chez bol, prix conseillé 29,99 €. Soit 10,00 € de moins, environ 33 pour cent. Livraison comprise : 22,98 €.",
              "Speed Champions Jaguar Project 7 et Land Rover Defender (77264) : 40,00 € chez bol, prix conseillé 54,99 €. Soit 14,99 € de moins, environ 27 pour cent."
            ]
          },
          {
            "h2": "Ce qui frappe"
          },
          {
            "ul": [
              "Cinq des huit sets viennent de la gamme Editions autour du football et de la Formule 1, dont trois consacrés à Lionel Messi.",
              "Pikachu et Poké Ball affiche la plus grande différence en euros : près de 85 euros sous le prix conseillé.",
              "Deux sets qui figuraient encore au-dessus du seuil dans notre liste sont tombés. Cristiano Ronaldo, légende du football (43016) est à 60,04 €, un peu moins d’un quart sous le prix conseillé de 79,99 €. La voiture de course F1 Academy (77258) est à 21,99 € pour un prix conseillé de 27,99 €."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set, ce qui n’est pas toujours le prix le plus bas des derniers mois. Les prix changent souvent, parfois en une journée. Tous les montants ont été vérifiés le 26 octobre 2026 sur la page produit de bol.com/be. Vérifiez toujours le prix actuel avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-26-oktober",
        "title": "Acht LEGO-Sets bei bol mindestens ein Viertel unter der Preisempfehlung",
        "summary": "Am 26. Oktober 2026 liegen acht LEGO-Sets bei bol.com/be mindestens ein Viertel unter der Preisempfehlung, vom Osterei bis zu Pikachu und Pokéball.",
        "body": [
          {
            "p": "Am 26. Oktober 2026 hat bol wieder LEGO-Sets deutlich unter dem Preis, den LEGO empfiehlt. Wir haben jeden Preis auf der Produktseite von bol.com/be abgelesen. bol verkauft alle acht Sets selbst und alle sind vorrätig. Bei Sets unter 25 € kommen 2,99 € Versand dazu, die anderen werden kostenlos geliefert."
          },
          {
            "h2": "Die acht Sets, vom größten zum kleinsten Unterschied"
          },
          {
            "ul": [
              "Osterei verzieren (40816): 10,39 € bei bol, Preisempfehlung 19,99 €. Das sind 9,60 € weniger, etwa 48 Prozent. Mit Versand 13,38 €.",
              "Editions Lionel Messi (43018): 99,99 € bei bol, Preisempfehlung 179,99 €. Das sind 80,00 € weniger, etwa 44 Prozent.",
              "Editions Lionel Messi, Fußball-Highlights (43011): 16,99 € bei bol, Preisempfehlung 29,99 €. Das sind 13,00 € weniger, etwa 43 Prozent. Mit Versand 19,98 €.",
              "Pokémon Pikachu und Pokéball (72152): 115,00 € bei bol, Preisempfehlung 199,99 €. Das sind 84,99 € weniger, etwa 42 Prozent.",
              "Editions Lionel Messi, Fußballlegende (43015): 49,99 € bei bol, Preisempfehlung 79,99 €. Das sind 30,00 € weniger, etwa 38 Prozent.",
              "Editions Scuderia Ferrari HP, Helm von Charles Leclerc (43014): 59,99 € bei bol, Preisempfehlung 89,99 €. Das sind 30,00 € weniger, etwa 33 Prozent.",
              "Editions Vinicius Jr., Sammlerplakette (43027): 19,99 € bei bol, Preisempfehlung 29,99 €. Das sind 10,00 € weniger, etwa 33 Prozent. Mit Versand 22,98 €.",
              "Speed Champions Jaguar Project 7 und Land Rover Defender (77264): 40,00 € bei bol, Preisempfehlung 54,99 €. Das sind 14,99 € weniger, etwa 27 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Fünf der acht Sets stammen aus der Editions-Reihe rund um Fußball und Formel 1, drei davon drehen sich um Lionel Messi.",
              "Pikachu und Pokéball hat den größten Unterschied in Euro: fast 85 € unter der Preisempfehlung.",
              "Zwei Sets, die in unserer Liste über der Grenze zu liegen schienen, sind herausgefallen. Cristiano Ronaldo, Fußballlegende (43016) kostet 60,04 €, knapp weniger als ein Viertel unter der Preisempfehlung von 79,99 €. Der F1 Academy Rennwagen (77258) kostet 21,99 € bei einer Preisempfehlung von 27,99 €."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Das ist nicht immer der niedrigste Preis der letzten Monate. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge wurden am 26. Oktober 2026 auf der Produktseite von bol.com/be geprüft. Prüf immer den aktuellen Preis, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-26-october",
        "title": "Eight LEGO sets at least a quarter below the recommended price at bol",
        "summary": "On 26 October 2026, eight LEGO sets at bol.com/be are at least a quarter below the recommended price, from the Easter egg set to Pikachu and Poké Ball.",
        "body": [
          {
            "p": "On 26 October 2026, bol again has LEGO sets well below the price LEGO recommends. We read every price on the product page at bol.com/be. Bol sells all eight sets itself and all are in stock. Sets under €25 carry €2.99 shipping, the others ship free."
          },
          {
            "h2": "The eight sets, from largest to smallest difference"
          },
          {
            "ul": [
              "Decorate the Easter Egg (40816): €10.39 at bol, recommended price €19.99. That is €9.60 lower, about 48 percent. With shipping €13.38.",
              "Editions Lionel Messi (43018): €99.99 at bol, recommended price €179.99. That is €80.00 lower, about 44 percent.",
              "Editions Lionel Messi, Football Highlights (43011): €16.99 at bol, recommended price €29.99. That is €13.00 lower, about 43 percent. With shipping €19.98.",
              "Pokémon Pikachu and Poké Ball (72152): €115.00 at bol, recommended price €199.99. That is €84.99 lower, about 42 percent.",
              "Editions Lionel Messi, football legend (43015): €49.99 at bol, recommended price €79.99. That is €30.00 lower, about 38 percent.",
              "Editions Scuderia Ferrari HP, Charles Leclerc helmet (43014): €59.99 at bol, recommended price €89.99. That is €30.00 lower, about 33 percent.",
              "Editions Vinicius Jr., collector plaque (43027): €19.99 at bol, recommended price €29.99. That is €10.00 lower, about 33 percent. With shipping €22.98.",
              "Speed Champions Jaguar Project 7 and Land Rover Defender (77264): €40.00 at bol, recommended price €54.99. That is €14.99 lower, about 27 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "Five of the eight sets come from the Editions line around football and Formula 1, with three about Lionel Messi.",
              "Pikachu and Poké Ball has the biggest difference in euros: almost €85 below the recommended price.",
              "Two sets that looked above the threshold in our list dropped out. Cristiano Ronaldo, football legend (43016) is €60.04, just under a quarter below the €79.99 recommended price. The F1 Academy race car (77258) is €21.99 against a recommended price of €27.99."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price bol shows for the set, which is not always the lowest price of recent months. Prices change often, sometimes within a day. All amounts were checked on 26 October 2026 on the product page at bol.com/be. Always check the current price before you order."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-wednesday-avengers-2026-10-26",
    "published": "2026-10-26T10:17:00.000Z",
    "updated": "2026-10-26T10:17:00.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-sets-wednesday-avengers-wallace-gromit-bij-bol",
        "title": "Nieuwe LEGO-sets van oktober, deel twee: Wednesday, Avengers en Wallace & Gromit bij bol",
        "summary": "Wednesday, Avengers: Doomsday en Wallace & Gromit: wat deze nieuwe LEGO-sets bij bol.com/be kosten en welke nu leverbaar zijn. Gecontroleerd op 26 oktober.",
        "body": [
          {
            "p": "Vorige week bekeken we vijf nieuwe sets van oktober. Volgens de lijst van New Elementary behoren ook deze vijf tot de LEGO-nieuwigheden van oktober 2026. We keken op 26 oktober op bol.com/be wat ze kosten en of je ze kunt bestellen."
          },
          {
            "h2": "Nu leverbaar bij bol"
          },
          {
            "ul": [
              "Wednesday Rugzak (76787), 401 onderdelen: € 32,49, adviesprijs € 39,99. Op voorraad, verzending inbegrepen.",
              "Wednesday Nevermore Academie (76788), 890 onderdelen en 3 figuren: € 53,13, adviesprijs € 69,99. Op voorraad, verzending inbegrepen.",
              "Marvel Avengers: Doomsday Quinjet (76347): € 45,54, adviesprijs € 59,99. Op voorraad, verzending inbegrepen.",
              "Marvel Avengers: Doomsday Nieuwe Avengers Toren (76352): € 87,00, adviesprijs € 109,99. Op voorraad, verzending inbegrepen."
            ]
          },
          {
            "p": "Bij alle vier verkoopt bol zelf en zegt de pagina \"morgen in huis\" bij een bestelling voor sluitingstijd."
          },
          {
            "h2": "Nog niet te bestellen"
          },
          {
            "ul": [
              "Ideas Wallace & Gromit (21371): bol toont de set als niet leverbaar, zonder prijs of datum. Je kunt er een bericht voor aanvragen."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "p": "Alle vier de leverbare sets staan onder de adviesprijs, tussen 19 en 24 procent. De Avengers Toren heeft het grootste verschil in euro: € 22,99, ongeveer 21 procent. In procent zitten de Nevermore Academie en de Quinjet het hoogst, met ongeveer 24 procent. Prijzen kunnen snel weer veranderen."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "New Elementary: new October 2026 LEGO sets and gifts",
                "url": "https://www.newelementary.com/2026/10/new-october-2026-lego-sets-and-gifts.html"
              }
            ]
          },
          {
            "p": "Prijzen veranderen vaak, soms binnen een dag. Alle bedragen zijn gecontroleerd op 26 oktober 2026 op de productpagina van bol.com/be. Kijk de actuele prijs altijd na voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-wednesday-avengers-wallace-gromit-chez-bol",
        "title": "Nouveaux sets LEGO d’octobre, deuxième partie : Wednesday, Avengers et Wallace & Gromit chez bol",
        "summary": "Wednesday, Avengers : Doomsday et Wallace & Gromit : prix chez bol.com/be de ces nouveaux sets LEGO et ceux qui sont disponibles. Vérifié le 26 octobre.",
        "body": [
          {
            "p": "La semaine dernière, nous avons regardé cinq nouveautés d’octobre. D’après la liste de New Elementary, ces cinq-ci font aussi partie des nouveautés LEGO d’octobre 2026. Le 26 octobre, nous avons vérifié sur bol.com/be leur prix et s’il est possible de les commander."
          },
          {
            "h2": "Disponibles maintenant chez bol"
          },
          {
            "ul": [
              "Wednesday Sac à dos (76787), 401 pièces : 32,49 €, prix conseillé 39,99 €. En stock, livraison comprise.",
              "Wednesday Académie Nevermore (76788), 890 pièces et 3 figurines : 53,13 €, prix conseillé 69,99 €. En stock, livraison comprise.",
              "Marvel Avengers : Doomsday Quinjet (76347) : 45,54 €, prix conseillé 59,99 €. En stock, livraison comprise.",
              "Marvel Avengers : Doomsday Nouvelle tour des Avengers (76352) : 87,00 €, prix conseillé 109,99 €. En stock, livraison comprise."
            ]
          },
          {
            "p": "Pour ces quatre sets, bol est le vendeur et la page annonce « demain chez vous » pour une commande avant l’heure limite."
          },
          {
            "h2": "Pas encore commandable"
          },
          {
            "ul": [
              "Ideas Wallace & Gromit (21371) : bol affiche le set comme indisponible, sans prix ni date. Vous pouvez demander à être prévenu."
            ]
          },
          {
            "h2": "Ce qui frappe"
          },
          {
            "p": "Les quatre sets disponibles sont sous le prix conseillé, entre 19 et 24 pour cent. La Tour des Avengers affiche la plus grande différence en euros : 22,99 €, soit environ 21 pour cent. En pourcentage, l’Académie Nevermore et le Quinjet arrivent en tête, avec environ 24 pour cent. Les prix peuvent vite changer."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "New Elementary: new October 2026 LEGO sets and gifts",
                "url": "https://www.newelementary.com/2026/10/new-october-2026-lego-sets-and-gifts.html"
              }
            ]
          },
          {
            "p": "Les prix changent souvent, parfois en une journée. Tous les montants ont été vérifiés le 26 octobre 2026 sur la page produit de bol.com/be. Vérifiez toujours le prix actuel avant de commander."
          }
        ]
      },
      de: {
        "slug": "neue-lego-sets-wednesday-avengers-wallace-gromit-bei-bol",
        "title": "Neue LEGO-Sets im Oktober, Teil zwei: Wednesday, Avengers und Wallace & Gromit bei bol",
        "summary": "Wednesday, Avengers: Doomsday und Wallace & Gromit: was diese neuen LEGO-Sets bei bol.com/be kosten und welche du jetzt bestellen kannst. Geprüft am 26. Oktober.",
        "body": [
          {
            "p": "Letzte Woche haben wir uns fünf neue Sets vom Oktober angesehen. Laut der Liste von New Elementary gehören auch diese fünf zu den LEGO-Neuheiten vom Oktober 2026. Am 26. Oktober haben wir bei bol.com/be geprüft, was sie kosten und ob du sie bestellen kannst."
          },
          {
            "h2": "Jetzt bei bol erhältlich"
          },
          {
            "ul": [
              "Wednesday Rucksack (76787), 401 Teile: 32,49 €, Preisempfehlung 39,99 €. Vorrätig, Versand inbegriffen.",
              "Wednesday Nevermore Academy (76788), 890 Teile und 3 Figuren: 53,13 €, Preisempfehlung 69,99 €. Vorrätig, Versand inbegriffen.",
              "Marvel Avengers: Doomsday Quinjet (76347): 45,54 €, Preisempfehlung 59,99 €. Vorrätig, Versand inbegriffen.",
              "Marvel Avengers: Doomsday New Avengers Tower (76352): 87,00 €, Preisempfehlung 109,99 €. Vorrätig, Versand inbegriffen."
            ]
          },
          {
            "p": "bol verkauft alle vier selbst, und auf der Seite steht „morgen geliefert“ bei einer Bestellung vor dem Bestellschluss."
          },
          {
            "h2": "Noch nicht erhältlich"
          },
          {
            "ul": [
              "Ideas Wallace & Gromit (21371): bol zeigt das Set als nicht erhältlich, ohne Preis oder Datum. Du kannst dich benachrichtigen lassen."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "p": "Alle vier erhältlichen Sets liegen unter der Preisempfehlung, zwischen 19 und 24 Prozent. Der Avengers Tower hat den größten Unterschied in Euro: 22,99 €, etwa 21 Prozent. In Prozent liegen die Nevermore Academy und der Quinjet vorne, mit etwa 24 Prozent. Preise können sich schnell ändern."
          },
          {
            "h2": "Quellen"
          },
          {
            "src": [
              {
                "label": "New Elementary: new October 2026 LEGO sets and gifts",
                "url": "https://www.newelementary.com/2026/10/new-october-2026-lego-sets-and-gifts.html"
              }
            ]
          },
          {
            "p": "Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge wurden am 26. Oktober 2026 auf der Produktseite von bol.com/be geprüft. Prüf immer den aktuellen Preis, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "new-lego-sets-wednesday-avengers-wallace-gromit-at-bol",
        "title": "New LEGO sets of October, part two: Wednesday, Avengers and Wallace & Gromit at bol",
        "summary": "Wednesday, Avengers: Doomsday and Wallace & Gromit: what these new LEGO sets cost at bol.com/be and which you can order now. Checked on 26 October.",
        "body": [
          {
            "p": "Last week we looked at five new sets from October. According to the New Elementary list, these five are also among the LEGO novelties of October 2026. On 26 October we checked at bol.com/be what they cost and whether you can order them."
          },
          {
            "h2": "Available now at bol"
          },
          {
            "ul": [
              "Wednesday Backpack (76787), 401 pieces: €32.49, recommended price €39.99. In stock, shipping included.",
              "Wednesday Nevermore Academy (76788), 890 pieces and 3 figures: €53.13, recommended price €69.99. In stock, shipping included.",
              "Marvel Avengers: Doomsday Quinjet (76347): €45.54, recommended price €59.99. In stock, shipping included.",
              "Marvel Avengers: Doomsday New Avengers Tower (76352): €87.00, recommended price €109.99. In stock, shipping included."
            ]
          },
          {
            "p": "Bol sells all four itself, and the page says \"delivered tomorrow\" for an order before the cut-off time."
          },
          {
            "h2": "Not yet available"
          },
          {
            "ul": [
              "Ideas Wallace & Gromit (21371): bol shows the set as unavailable, with no price or date. You can ask to be notified."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "p": "All four available sets are below the recommended price, between 19 and 24 percent. The Avengers Tower has the biggest difference in euros: €22.99, about 21 percent. In percent, the Nevermore Academy and the Quinjet lead, with about 24 percent. Prices can change quickly."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "New Elementary: new October 2026 LEGO sets and gifts",
                "url": "https://www.newelementary.com/2026/10/new-october-2026-lego-sets-and-gifts.html"
              }
            ]
          },
          {
            "p": "Prices change often, sometimes within a day. All amounts were checked on 26 October 2026 on the product page at bol.com/be. Always check the current price before you order."
          }
        ]
      }
    }
  },
  {
    "id": "christmas-sets-2026",
    "published": "2026-10-26T10:19:00.000Z",
    "updated": "2026-10-26T10:19:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-kerstsets-2026-prijs-per-steen-bij-bol",
        "title": "Vijf LEGO-kerstsets voor tafel en boom: prijs en prijs per steen bij bol",
        "summary": "Vijf LEGO-kerstsets bij bol.com/be van € 9,00 tot € 119,99, met aantal stenen en prijs per steen. Gecontroleerd op 26 oktober 2026.",
        "body": [
          {
            "p": "Met Sinterklaas en kerst in zicht zetten we vijf LEGO-sets in de sfeer van de feestdagen op een rij, van klein naar groot. Bol verkoopt ze alle vijf zelf en ze zijn op voorraad. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending."
          },
          {
            "h2": "Sneeuwpopornamenten (40812): ongeveer € 0,05 per steen"
          },
          {
            "p": "Twee hangende sneeuwmannen van 168 stenen voor € 9,00, adviesprijs € 12,99. Onder de € 25 komt er € 2,99 verzending bij, samen € 11,99."
          },
          {
            "h2": "Kersttafeldecoratie met kaars en sterren (40743): ongeveer € 0,08 per steen"
          },
          {
            "p": "433 stenen voor € 32,99, adviesprijs € 39,99, verzending inbegrepen. Bol toont er het label \"LEGO laatste kans\" bij."
          },
          {
            "h2": "2-in-1 kersthuisje met Santa-kamer (40809): ongeveer € 0,07 per steen"
          },
          {
            "p": "498 stenen voor € 32,99, adviesprijs € 39,99, verzending inbegrepen."
          },
          {
            "h2": "Icons Kerstster Poinsettia (10370): ongeveer € 0,08 per steen"
          },
          {
            "p": "608 stenen voor € 49,99, verzending inbegrepen. Bol toont geen adviesprijs."
          },
          {
            "h2": "Icons Feestelijke Kersttrein (10361): ongeveer € 0,13 per steen"
          },
          {
            "p": "956 stenen voor € 119,99, verzending inbegrepen. Bol toont geen adviesprijs. Dit is de grootste set van de vijf."
          },
          {
            "h2": "Zo kies je"
          },
          {
            "ul": [
              "Voor een klein Sinterklaascadeau past het sneeuwmannenduo, zeker samen met een tweede set zodat de verzending wegvalt.",
              "Voor de kersttafel kijk je naar de Kersttafeldecoratie of het kersthuisje, die op dezelfde prijs staan.",
              "Voor een bouwproject voor volwassenen zijn de Poinsettia en de Kersttrein de Icons-sets in dit lijstje."
            ]
          },
          {
            "p": "Prijzen veranderen vaak, soms binnen een dag. Alle bedragen zijn gecontroleerd op 26 oktober 2026 op de productpagina van bol.com/be. Kijk de actuele prijs altijd na voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-noel-2026-prix-par-brique-chez-bol",
        "title": "Cinq sets LEGO de Noël pour la table et le sapin : prix et prix par brique chez bol",
        "summary": "Cinq sets LEGO de Noël chez bol.com/be de 9,00 € à 119,99 €, avec nombre de briques et prix par brique. Vérifié le 26 octobre 2026.",
        "body": [
          {
            "p": "À l’approche de la Saint-Nicolas et de Noël, nous avons aligné cinq sets LEGO aux couleurs des fêtes, du plus petit au plus grand. Bol vend lui-même ces cinq sets et tous sont en stock. Le prix par brique est le prix du set divisé par le nombre de briques, livraison non comprise."
          },
          {
            "h2": "Ornements bonhommes de neige (40812) : environ 0,05 € par brique"
          },
          {
            "p": "Deux bonhommes de neige à suspendre, 168 briques, pour 9,00 €, prix conseillé 12,99 €. Sous 25 €, 2,99 € de livraison s’ajoutent, soit 11,99 €."
          },
          {
            "h2": "Décoration de table de Noël, bougie et étoiles (40743) : environ 0,08 € par brique"
          },
          {
            "p": "433 briques pour 32,99 €, prix conseillé 39,99 €, livraison comprise. Bol y ajoute l’étiquette « LEGO dernière chance »."
          },
          {
            "h2": "Maisonnette de Noël 2 en 1 avec salon du Père Noël (40809) : environ 0,07 € par brique"
          },
          {
            "p": "498 briques pour 32,99 €, prix conseillé 39,99 €, livraison comprise."
          },
          {
            "h2": "Icons Étoile de Noël Poinsettia (10370) : environ 0,08 € par brique"
          },
          {
            "p": "608 briques pour 49,99 €, livraison comprise. Bol n’affiche pas de prix conseillé."
          },
          {
            "h2": "Icons Train de Noël festif (10361) : environ 0,13 € par brique"
          },
          {
            "p": "956 briques pour 119,99 €, livraison comprise. Bol n’affiche pas de prix conseillé. C’est le plus grand set des cinq."
          },
          {
            "h2": "Comment choisir"
          },
          {
            "ul": [
              "Pour un petit cadeau de Saint-Nicolas, le duo de bonhommes de neige convient, surtout avec un deuxième set pour éviter les frais de livraison.",
              "Pour la table de Noël, regardez la décoration de table ou la maisonnette, au même prix.",
              "Pour un projet de construction adulte, la Poinsettia et le train de Noël sont les sets Icons de cette liste."
            ]
          },
          {
            "p": "Les prix changent souvent, parfois en une journée. Tous les montants ont été vérifiés le 26 octobre 2026 sur la page produit de bol.com/be. Vérifiez toujours le prix actuel avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-weihnachtssets-2026-preis-pro-teil-bei-bol",
        "title": "Fünf LEGO-Weihnachtssets für Tisch und Baum: Preis und Preis pro Teil bei bol",
        "summary": "Fünf LEGO-Weihnachtssets bei bol.com/be von 9,00 € bis 119,99 €, mit Teilezahl und Preis pro Teil. Geprüft am 26. Oktober 2026.",
        "body": [
          {
            "p": "Mit Nikolaus und Weihnachten in Sicht haben wir fünf LEGO-Sets mit Festtagsstimmung zusammengestellt, von klein bis groß. bol verkauft alle fünf selbst und alle sind vorrätig. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl, ohne Versand."
          },
          {
            "h2": "Schneemann-Anhänger (40812): etwa 0,05 € pro Teil"
          },
          {
            "p": "Zwei Schneemänner zum Aufhängen mit 168 Teilen für 9,00 €, Preisempfehlung 12,99 €. Unter 25 € kommen 2,99 € Versand dazu, insgesamt 11,99 €."
          },
          {
            "h2": "Weihnachtliche Tischdeko mit Kerze und Sternen (40743): etwa 0,08 € pro Teil"
          },
          {
            "p": "433 Teile für 32,99 €, Preisempfehlung 39,99 €, Versand inbegriffen. bol versieht das Set mit dem Hinweis „LEGO letzte Chance“."
          },
          {
            "h2": "2-in-1-Weihnachtshaus mit Zimmer des Weihnachtsmanns (40809): etwa 0,07 € pro Teil"
          },
          {
            "p": "498 Teile für 32,99 €, Preisempfehlung 39,99 €, Versand inbegriffen."
          },
          {
            "h2": "Icons Weihnachtsstern (10370): etwa 0,08 € pro Teil"
          },
          {
            "p": "608 Teile für 49,99 €, Versand inbegriffen. bol zeigt keine Preisempfehlung."
          },
          {
            "h2": "Icons Festlicher Weihnachtszug (10361): etwa 0,13 € pro Teil"
          },
          {
            "p": "956 Teile für 119,99 €, Versand inbegriffen. bol zeigt keine Preisempfehlung. Das ist das größte der fünf Sets."
          },
          {
            "h2": "So wählst du"
          },
          {
            "ul": [
              "Für ein kleines Nikolausgeschenk passt das Schneemann-Duo, vor allem mit einem zweiten Set, damit der Versand wegfällt.",
              "Für den Weihnachtstisch schau dir die Tischdeko oder das Weihnachtshaus an, beide zum gleichen Preis.",
              "Für ein Bauprojekt für Erwachsene sind der Weihnachtsstern und der Weihnachtszug die Icons-Sets in dieser Liste."
            ]
          },
          {
            "p": "Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge wurden am 26. Oktober 2026 auf der Produktseite von bol.com/be geprüft. Prüf immer den aktuellen Preis, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-christmas-sets-2026-price-per-piece-at-bol",
        "title": "Five LEGO Christmas sets for table and tree: price and price per piece at bol",
        "summary": "Five LEGO Christmas sets at bol.com/be from €9.00 to €119.99, with piece count and price per piece. Checked on 26 October 2026.",
        "body": [
          {
            "p": "With Sinterklaas and Christmas in sight, we lined up five LEGO sets with a holiday feel, from small to large. Bol sells all five itself and all are in stock. Price per piece is the set price divided by the piece count, shipping not included."
          },
          {
            "h2": "Snowman Ornaments (40812): about €0.05 per piece"
          },
          {
            "p": "Two hanging snowmen of 168 pieces for €9.00, recommended price €12.99. Under €25, €2.99 shipping is added, €11.99 in total."
          },
          {
            "h2": "Christmas Table Decoration with candle and stars (40743): about €0.08 per piece"
          },
          {
            "p": "433 pieces for €32.99, recommended price €39.99, shipping included. Bol adds a \"LEGO last chance\" label."
          },
          {
            "h2": "2-in-1 Christmas house with Santa room (40809): about €0.07 per piece"
          },
          {
            "p": "498 pieces for €32.99, recommended price €39.99, shipping included."
          },
          {
            "h2": "Icons Poinsettia Christmas Star (10370): about €0.08 per piece"
          },
          {
            "p": "608 pieces for €49.99, shipping included. Bol shows no recommended price."
          },
          {
            "h2": "Icons Festive Christmas Train (10361): about €0.13 per piece"
          },
          {
            "p": "956 pieces for €119.99, shipping included. Bol shows no recommended price. This is the largest of the five."
          },
          {
            "h2": "How to choose"
          },
          {
            "ul": [
              "For a small Sinterklaas gift, the snowman pair fits, especially with a second set so the shipping drops away.",
              "For the Christmas table, look at the table decoration or the Christmas house, at the same price.",
              "For an adult building project, the Poinsettia and the Christmas Train are the Icons sets on this list."
            ]
          },
          {
            "p": "Prices change often, sometimes within a day. All amounts were checked on 26 October 2026 on the product page at bol.com/be. Always check the current price before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-11-03",
    "published": "2026-11-03T06:47:00.000Z",
    "updated": "2026-11-03T06:47:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-3-november",
        "title": "Negen LEGO-sets die bij bol minstens een kwart onder de adviesprijs staan",
        "summary": "Op 3 november 2026 staan negen LEGO-sets bij bol.com/be minstens een kwart onder de adviesprijs, van R2-D2 tot de McLaren P1 en Neuschwanstein.",
        "body": [
          {
            "p": "Op 3 november 2026 lazen we de prijs van negen LEGO-sets na op de productpagina van bol.com/be. Bol verkoopt ze zelf, ze zijn op voorraad en ze staan minstens een kwart onder de adviesprijs van LEGO. De verzending is bij alle negen inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De negen sets, van groot naar klein verschil"
          },
          {
            "ul": [
              "Technic McLaren P1 (42172): € 309,00 bij bol, adviesprijs € 449,99. Dat is € 140,99 lager, ongeveer 31 procent.",
              "One Piece Baratie, het drijvende restaurant (75640): € 208,07 bij bol, adviesprijs € 299,99. Dat is € 91,92 lager, ongeveer 31 procent.",
              "Technic Volvo EC500 Hybrid graafmachine (42215): € 279,00 bij bol, adviesprijs € 399,99. Dat is € 120,99 lager, ongeveer 30 procent.",
              "Architecture Slot Neuschwanstein (21063): € 188,78 bij bol, adviesprijs € 269,99. Dat is € 81,21 lager, ongeveer 30 procent.",
              "Star Wars R2-D2 (75379): € 69,99 bij bol, adviesprijs € 99,99. Dat is € 30,00 lager, ongeveer 30 procent.",
              "Rave Cave (interactieve achtbaan) (77082): € 141,49 bij bol, adviesprijs € 199,99. Dat is € 58,50 lager, ongeveer 29 procent.",
              "Marvel SHIELD-helikopter (76354): € 270,00 bij bol, adviesprijs € 369,99. Dat is € 99,99 lager, ongeveer 27 procent.",
              "Technic Mercedes-Benz G 500 Professional Line (42177): € 183,74 bij bol, adviesprijs € 249,99. Dat is € 66,25 lager, ongeveer 27 procent.",
              "Technic Megacar met V8-motor (42232): € 337,46 bij bol, adviesprijs € 449,99. Dat is € 112,53 lager, ongeveer 25 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De McLaren P1 heeft het grootste verschil in euro: bijna 141 euro onder de adviesprijs. De Volvo-graafmachine volgt met bijna 121 euro.",
              "Vier van de negen sets zijn Technic-sets: de McLaren P1, de Volvo EC500, de Mercedes-Benz G 500 en de Megacar.",
              "R2-D2 staat op precies 30 procent onder de adviesprijs en is met € 69,99 de set met de laagste prijs in dit overzicht.",
              "De Megacar zit met 25,0 procent net op de grens van een kwart."
            ]
          },
          {
            "h2": "Twee sets van partnerverkopers"
          },
          {
            "p": "Op bol verkopen ook partners LEGO-sets. Zij bepalen hun eigen adviesprijs, dus een bedrag onder die prijs zegt minder dan bij een set die bol zelf verkoopt. Op 3 november zagen we twee grote sets bij een partner: de Death Star (75419) voor € 928,25 bij een getoonde adviesprijs van € 1.395,81 en Kasteel Zweinstein, de Hoofdtoren (76454) voor € 174,99 bij een adviesprijs van € 249,99. Bol meldt bij beide dat de verzending inbegrepen is. Controleer dat bij de Death Star in de winkelwagen, want de pagina maakt daar een voorbehoud."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont, en dat is niet altijd de laagste prijs van de voorbije maanden. Prijzen veranderen vaak, soms binnen een dag. Van de sets in onze lijst lazen we de grootste verschillen live na, en enkel wat standhield staat hier. Alle bedragen zijn gecontroleerd op 3 november 2026 op de productpagina van bol.com/be. Kijk de actuele prijs altijd na voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-3-novembre",
        "title": "Neuf sets LEGO au moins un quart sous le prix conseillé chez bol",
        "summary": "Le 3 novembre 2026, neuf sets LEGO sont chez bol.com/be au moins un quart sous le prix conseillé, de R2-D2 à la McLaren P1 et à Neuschwanstein.",
        "body": [
          {
            "p": "Le 3 novembre 2026, nous avons relu le prix de neuf sets LEGO sur la page produit de bol.com/be. Bol les vend lui-même, ils sont en stock et ils se situent au moins un quart sous le prix conseillé par LEGO. La livraison est comprise pour les neuf, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les neuf sets, de la plus grande à la plus petite différence"
          },
          {
            "ul": [
              "Technic McLaren P1 (42172) : 309,00 € chez bol, prix conseillé 449,99 €. Soit 140,99 € de moins, environ 31 pour cent.",
              "One Piece Baratie, le restaurant flottant (75640) : 208,07 € chez bol, prix conseillé 299,99 €. Soit 91,92 € de moins, environ 31 pour cent.",
              "Technic Pelleteuse hybride Volvo EC500 (42215) : 279,00 € chez bol, prix conseillé 399,99 €. Soit 120,99 € de moins, environ 30 pour cent.",
              "Architecture Château de Neuschwanstein (21063) : 188,78 € chez bol, prix conseillé 269,99 €. Soit 81,21 € de moins, environ 30 pour cent.",
              "Star Wars R2-D2 (75379) : 69,99 € chez bol, prix conseillé 99,99 €. Soit 30,00 € de moins, environ 30 pour cent.",
              "Rave Cave (montagnes russes interactives) (77082) : 141,49 € chez bol, prix conseillé 199,99 €. Soit 58,50 € de moins, environ 29 pour cent.",
              "Marvel L’hélicoptère du SHIELD (76354) : 270,00 € chez bol, prix conseillé 369,99 €. Soit 99,99 € de moins, environ 27 pour cent.",
              "Technic Mercedes-Benz G 500 Professional Line (42177) : 183,74 € chez bol, prix conseillé 249,99 €. Soit 66,25 € de moins, environ 27 pour cent.",
              "Technic Mégacar à moteur V8 (42232) : 337,46 € chez bol, prix conseillé 449,99 €. Soit 112,53 € de moins, environ 25 pour cent."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "La McLaren P1 offre la plus grande différence en euros : près de 141 € sous le prix conseillé. La pelleteuse Volvo suit avec près de 121 €.",
              "Quatre des neuf sets sont des Technic : la McLaren P1, la Volvo EC500, la Mercedes-Benz G 500 et la Mégacar.",
              "R2-D2 se situe à exactement 30 pour cent sous le prix conseillé et, à 69,99 €, c’est le set au prix le plus bas de cette sélection.",
              "Avec 25,0 pour cent, la Mégacar est tout juste à la limite du quart."
            ]
          },
          {
            "h2": "Deux sets de vendeurs partenaires"
          },
          {
            "p": "Sur bol, des partenaires vendent aussi des sets LEGO. Ils fixent eux-mêmes leur prix conseillé : un montant sous ce prix en dit donc moins que pour un set vendu par bol. Le 3 novembre, nous avons vu deux grands sets chez un partenaire : la Death Star (75419) à 928,25 € pour un prix conseillé affiché de 1.395,81 € et le Château de Poudlard, la tour principale (76454) à 174,99 € pour un prix conseillé de 249,99 €. Bol indique la livraison comprise pour les deux. Vérifiez-le dans le panier pour la Death Star, car la page y ajoute une réserve."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set, qui n’est pas toujours le prix le plus bas des derniers mois. Les prix changent souvent, parfois en une journée. Parmi les sets de notre liste, nous avons relu en direct les plus grands écarts et seul ce qui a tenu figure ici. Tous les montants ont été vérifiés le 3 novembre 2026 sur la page produit de bol.com/be. Vérifiez toujours le prix actuel avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-3-november",
        "title": "Neun LEGO-Sets bei bol mindestens ein Viertel unter der Preisempfehlung",
        "summary": "Am 3. November 2026 liegen neun LEGO-Sets bei bol.com/be mindestens ein Viertel unter der Preisempfehlung, von R2-D2 bis zum McLaren P1 und Neuschwanstein.",
        "body": [
          {
            "p": "Am 3. November 2026 haben wir den Preis von neun LEGO-Sets auf der Produktseite von bol.com/be abgelesen. bol verkauft sie selbst, sie sind vorrätig und liegen mindestens ein Viertel unter der Preisempfehlung von LEGO. Bei allen neun ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die neun Sets, vom größten zum kleinsten Unterschied"
          },
          {
            "ul": [
              "Technic McLaren P1 (42172): 309,00 € bei bol, Preisempfehlung 449,99 €. Das sind 140,99 € weniger, etwa 31 Prozent.",
              "One Piece Schwimmendes Restaurant Baratie (75640): 208,07 € bei bol, Preisempfehlung 299,99 €. Das sind 91,92 € weniger, etwa 31 Prozent.",
              "Technic Volvo EC500 Hybrid-Bagger (42215): 279,00 € bei bol, Preisempfehlung 399,99 €. Das sind 120,99 € weniger, etwa 30 Prozent.",
              "Architecture Schloss Neuschwanstein (21063): 188,78 € bei bol, Preisempfehlung 269,99 €. Das sind 81,21 € weniger, etwa 30 Prozent.",
              "Star Wars R2-D2 (75379): 69,99 € bei bol, Preisempfehlung 99,99 €. Das sind 30,00 € weniger, etwa 30 Prozent.",
              "Rave Cave (interaktive Achterbahn) (77082): 141,49 € bei bol, Preisempfehlung 199,99 €. Das sind 58,50 € weniger, etwa 29 Prozent.",
              "Marvel S.H.I.E.L.D.-Hubschrauber (76354): 270,00 € bei bol, Preisempfehlung 369,99 €. Das sind 99,99 € weniger, etwa 27 Prozent.",
              "Technic Mercedes-Benz G 500 Professional Line (42177): 183,74 € bei bol, Preisempfehlung 249,99 €. Das sind 66,25 € weniger, etwa 27 Prozent.",
              "Technic Megacar mit V8-Motor (42232): 337,46 € bei bol, Preisempfehlung 449,99 €. Das sind 112,53 € weniger, etwa 25 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Der McLaren P1 hat den größten Unterschied in Euro: fast 141 € unter der Preisempfehlung. Der Volvo-Bagger folgt mit fast 121 €.",
              "Vier der neun sind Technic-Sets: der McLaren P1, der Volvo EC500, der Mercedes-Benz G 500 und das Megacar.",
              "R2-D2 liegt genau 30 Prozent unter der Preisempfehlung und hat mit 69,99 € den niedrigsten Preis dieser Liste.",
              "Mit 25,0 Prozent liegt das Megacar genau an der Grenze von einem Viertel."
            ]
          },
          {
            "h2": "Zwei Sets von Partnerverkäufern"
          },
          {
            "p": "Auf bol verkaufen auch Partner LEGO-Sets. Sie legen ihre eigene Preisempfehlung fest, ein Betrag darunter sagt also weniger aus als bei einem Set, das bol selbst verkauft. Am 3. November sahen wir zwei große Sets von einem Partner: den Todesstern (75419) für 928,25 € bei einer angezeigten Preisempfehlung von 1.395,81 € und Schloss Hogwarts, der Hauptturm (76454) für 174,99 € statt 249,99 €. bol gibt bei beiden an, dass der Versand inbegriffen ist. Prüf das beim Todesstern im Warenkorb, denn die Seite macht dort einen Vorbehalt."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Das ist nicht immer der niedrigste Preis der letzten Monate. Preise ändern sich oft, manchmal innerhalb eines Tages. Aus den Sets unserer Liste haben wir die größten Unterschiede live abgelesen, und nur was standhielt, steht hier. Alle Beträge wurden am 3. November 2026 auf der Produktseite von bol.com/be geprüft. Prüf immer den aktuellen Preis, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-recommended-price-3-november",
        "title": "Nine LEGO sets at least a quarter below the recommended price at bol",
        "summary": "On 3 November 2026 nine LEGO sets at bol.com/be sit at least a quarter below the recommended price, from R2-D2 to the McLaren P1 and Neuschwanstein.",
        "body": [
          {
            "p": "On 3 November 2026 we read the price of nine LEGO sets on the product page at bol.com/be. Bol sells them itself, they are in stock and they sit at least a quarter below LEGO’s recommended price. Shipping is included on all nine, because every set costs more than €25."
          },
          {
            "h2": "The nine sets, from biggest to smallest difference"
          },
          {
            "ul": [
              "Technic McLaren P1 (42172): €309.00 at bol, recommended price €449.99. That is €140.99 lower, about 31 percent.",
              "One Piece Baratie floating restaurant (75640): €208.07 at bol, recommended price €299.99. That is €91.92 lower, about 31 percent.",
              "Technic Volvo EC500 Hybrid excavator (42215): €279.00 at bol, recommended price €399.99. That is €120.99 lower, about 30 percent.",
              "Architecture Neuschwanstein Castle (21063): €188.78 at bol, recommended price €269.99. That is €81.21 lower, about 30 percent.",
              "Star Wars R2-D2 (75379): €69.99 at bol, recommended price €99.99. That is €30.00 lower, about 30 percent.",
              "Rave Cave (interactive roller coaster) (77082): €141.49 at bol, recommended price €199.99. That is €58.50 lower, about 29 percent.",
              "Marvel SHIELD helicopter (76354): €270.00 at bol, recommended price €369.99. That is €99.99 lower, about 27 percent.",
              "Technic Mercedes-Benz G 500 Professional Line (42177): €183.74 at bol, recommended price €249.99. That is €66.25 lower, about 27 percent.",
              "Technic Megacar with V8 engine (42232): €337.46 at bol, recommended price €449.99. That is €112.53 lower, about 25 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The McLaren P1 has the biggest difference in euros: almost €141 below the recommended price. The Volvo excavator follows with almost €121.",
              "Four of the nine are Technic sets: the McLaren P1, the Volvo EC500, the Mercedes-Benz G 500 and the Megacar.",
              "R2-D2 sits at exactly 30 percent below the recommended price and, at €69.99, has the lowest price on this list.",
              "At 25.0 percent the Megacar is right on the edge of a quarter."
            ]
          },
          {
            "h2": "Two sets from partner sellers"
          },
          {
            "p": "Partners also sell LEGO sets on bol. They set their own recommended price, so an amount below it says less than for a set that bol sells itself. On 3 November we saw two large sets from a partner: the Death Star (75419) at €928.25 against a displayed recommended price of €1,395.81, and Hogwarts Castle, the Main Tower (76454) at €174.99 against €249.99. Bol states that shipping is included for both. Check this for the Death Star in the basket, because the page adds a caveat there."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price that bol shows for the set, which is not always the lowest price of recent months. Prices change often, sometimes within a day. From the sets in our list we read the biggest differences live, and only what held up is included here. All amounts were checked on 3 November 2026 on the product page at bol.com/be. Always check the current price before you order."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-november-2026-cozy-plants",
    "published": "2026-11-04T07:50:00.000Z",
    "updated": "2026-11-04T07:50:00.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-sets-november-2026-cozy-plants-bij-bol",
        "title": "Nieuwe LEGO-sets van november: Cozy Plants te reserveren bij bol, drie grote sets nog niet gevonden",
        "summary": "Vier nieuwe LEGO-sets in november 2026. Cozy Plants staat bij bol.com/be voor € 19,99 te reserveren, voor de andere drie vonden we nog geen bolpagina.",
        "body": [
          {
            "p": "Volgens Jay's Brick Blog verschijnen er in november 2026 vier nieuwe LEGO-sets: Dragon Ball Shenron & Goku (11390, € 139,99), Sagrada Família (21065, € 749,99), Venetian Neighbourhood (11388, € 499,99) en Botanicals Cozy Plants (10371, € 19,99). De bron noemt 1 november als releasedatum, met Insiders-voorrang voor twee van de vier. Op 4 november keken we op bol.com/be wat er te vinden is."
          },
          {
            "h2": "Te reserveren bij bol"
          },
          {
            "ul": [
              "Botanicals Gezellige Plantjes, in het Engels Cozy Plants (10371), 248 onderdelen, vanaf 9 jaar: € 19,99 bij bol.com/be. De verkoper is bol zelf. De pagina toont \"nog niet verschenen\" met de mogelijkheid om een exemplaar te reserveren en noemt 3 november 2026 als beschikbaarheidsdatum. Die datum is intussen verstreken. Onder € 25 komt er verzending bij, want bol verstuurt gratis vanaf € 25."
            ]
          },
          {
            "p": "Dat komt neer op ongeveer 8 cent per onderdeel, verzending niet meegerekend. Een andere bollijst toonde dezelfde set die dag wel als \"op voorraad\". De status wisselt dus, en je ziet op de productpagina zelf of je kunt bestellen."
          },
          {
            "h2": "Drie sets zonder bolpagina"
          },
          {
            "ul": [
              "Dragon Ball Shenron & Goku (11390), Sagrada Família (21065) en Venetian Neighbourhood (11388): voor deze drie vonden we op 4 november geen productpagina bij bol.com/be. We noemen daarom geen bolprijs en geen leverstatus. De bedragen in de eerste alinea zijn de prijzen uit de bron, niet die van een winkel."
            ]
          },
          {
            "h2": "Wat dit betekent"
          },
          {
            "p": "Wie de Botanicals-set wil, kan hem nu bij bol reserveren of bestellen, afhankelijk van wat de pagina toont. Voor de grote sets blijft het afwachten. We bekijken ze opnieuw zodra bol ze toont."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              }
            ]
          },
          {
            "p": "Prijzen veranderen vaak, soms binnen een dag. Alle bolgegevens zijn gecontroleerd op 4 november 2026 op bol.com/be. Kijk de actuele prijs en status altijd na voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-novembre-2026-cozy-plants-chez-bol",
        "title": "Nouveaux sets LEGO de novembre : Cozy Plants à réserver chez bol, trois grands sets introuvables pour l’instant",
        "summary": "Quatre nouveaux sets LEGO en novembre 2026. Cozy Plants est à réserver chez bol.com/be pour 19,99 €. Pour les trois autres, pas encore de page bol.",
        "body": [
          {
            "p": "D’après Jay’s Brick Blog, quatre nouveaux sets LEGO sortent en novembre 2026 : Dragon Ball Shenron & Goku (11390, 139,99 €), Sagrada Família (21065, 749,99 €), Venetian Neighbourhood (11388, 499,99 €) et Botanicals Cozy Plants (10371, 19,99 €). La source indique le 1er novembre comme date de sortie, avec un accès anticipé pour les Insiders sur deux d’entre eux. Le 4 novembre, nous avons regardé ce que bol.com/be propose."
          },
          {
            "h2": "À réserver chez bol"
          },
          {
            "ul": [
              "Botanicals Cozy Plants (10371), 248 pièces, dès 9 ans : 19,99 € chez bol.com/be. Bol est le vendeur. La page affiche « nog niet verschenen » (pas encore paru) avec la possibilité de réserver un exemplaire, et indique le 3 novembre 2026 comme date de disponibilité. Cette date est déjà passée. Sous 25 €, la livraison s’ajoute, car bol livre gratuitement à partir de 25 €."
            ]
          },
          {
            "p": "Cela représente environ 8 centimes par pièce, livraison non comprise. Une autre liste de bol affichait le même set comme « en stock » ce jour-là. Le statut change donc, et la page produit montre si vous pouvez commander."
          },
          {
            "h2": "Trois sets sans page bol"
          },
          {
            "ul": [
              "Dragon Ball Shenron & Goku (11390), Sagrada Família (21065) et Venetian Neighbourhood (11388) : le 4 novembre, nous n’avons trouvé aucune page produit pour ces trois sets chez bol.com/be. Nous ne citons donc ni prix bol ni statut de livraison. Les montants du premier paragraphe viennent de la source, pas d’un magasin."
            ]
          },
          {
            "h2": "Ce que cela signifie"
          },
          {
            "p": "Si le set Botanicals vous tente, vous pouvez le réserver ou le commander chez bol, selon ce que la page affiche. Pour les grands sets, il faut patienter. Nous les regarderons à nouveau dès que bol les affichera."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              }
            ]
          },
          {
            "p": "Les prix changent souvent, parfois en une journée. Toutes les données de bol ont été vérifiées le 4 novembre 2026 sur bol.com/be. Vérifiez toujours le prix et le statut actuels avant de commander."
          }
        ]
      },
      de: {
        "slug": "neue-lego-sets-november-2026-cozy-plants-bei-bol",
        "title": "Neue LEGO-Sets im November: Cozy Plants bei bol vorbestellbar, drei große Sets noch nicht gefunden",
        "summary": "Vier neue LEGO-Sets im November 2026. Cozy Plants kannst du bei bol.com/be für 19,99 € reservieren. Für die anderen drei fanden wir noch keine bol-Seite.",
        "body": [
          {
            "p": "Laut Jay's Brick Blog kommen im November 2026 vier neue LEGO-Sets: Dragon Ball Shenron & Goku (11390, 139,99 €), Sagrada Família (21065, 749,99 €), Venezianisches Viertel (11388, 499,99 €) und Botanicals Cozy Plants (10371, 19,99 €). Die Quelle nennt den 1. November als Erscheinungstag, bei zwei der vier mit früherem Zugang für Insiders. Am 4. November haben wir geprüft, was bol.com/be davon hat."
          },
          {
            "h2": "Bei bol vorbestellbar"
          },
          {
            "ul": [
              "Botanicals Cozy Plants (10371), 248 Teile, ab 9 Jahren: 19,99 € bei bol.com/be. Verkäufer ist bol selbst. Die Seite zeigt „nog niet verschenen“ (noch nicht erschienen) mit der Möglichkeit, ein Exemplar zu reservieren, und nennt den 3. November 2026 als Verfügbarkeitsdatum. Dieses Datum ist schon vorbei. Unter 25 € kommen Versandkosten dazu, denn bol liefert ab 25 € kostenlos."
            ]
          },
          {
            "p": "Das sind etwa 8 Cent pro Teil, ohne Versand. Eine andere bol-Liste zeigte dasselbe Set an diesem Tag als „vorrätig“. Der Status ändert sich, ob du bestellen kannst, zeigt also die Produktseite selbst."
          },
          {
            "h2": "Drei Sets ohne bol-Seite"
          },
          {
            "ul": [
              "Dragon Ball Shenron & Goku (11390), Sagrada Família (21065) und Venezianisches Viertel (11388): Am 4. November fanden wir für diese drei keine Produktseite bei bol.com/be. Deshalb nennen wir keinen bol-Preis und keinen Lieferstatus. Die Beträge im ersten Absatz sind die Preise der Quelle, nicht die eines Shops."
            ]
          },
          {
            "h2": "Was das bedeutet"
          },
          {
            "p": "Möchtest du das Botanicals-Set, kannst du es bei bol jetzt reservieren oder bestellen, je nachdem, was die Seite zeigt. Bei den großen Sets heißt es warten. Wir schauen wieder nach, sobald bol sie anbietet."
          },
          {
            "h2": "Quellen"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              }
            ]
          },
          {
            "p": "Preise ändern sich oft, manchmal innerhalb eines Tages. Alle bol-Angaben wurden am 4. November 2026 auf bol.com/be geprüft. Prüf immer den aktuellen Preis und Status, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "new-lego-sets-november-2026-cozy-plants-at-bol",
        "title": "New LEGO sets of November: Cozy Plants can be reserved at bol, three big sets not found yet",
        "summary": "Four new LEGO sets in November 2026. Cozy Plants can be reserved at bol.com/be for €19.99. For the other three we found no bol page yet.",
        "body": [
          {
            "p": "According to Jay's Brick Blog, four new LEGO sets arrive in November 2026: Dragon Ball Shenron & Goku (11390, €139.99), Sagrada Família (21065, €749.99), Venetian Neighbourhood (11388, €499.99) and Botanicals Cozy Plants (10371, €19.99). The source gives 1 November as the release date, with Insiders early access for two of the four. On 4 November we checked what bol.com/be has."
          },
          {
            "h2": "Available to reserve at bol"
          },
          {
            "ul": [
              "Botanicals Cozy Plants (10371), 248 pieces, ages 9 and up: €19.99 at bol.com/be. The seller is bol itself. The page shows \"nog niet verschenen\" (not yet released) with the option to reserve a copy, and gives 3 November 2026 as the availability date. That date has already passed. Under €25, shipping is added, because bol ships free from €25."
            ]
          },
          {
            "p": "That works out at about 8 cents per piece, shipping not included. Another bol list showed the same set as \"in stock\" that day. The status changes, so the product page itself shows whether you can order."
          },
          {
            "h2": "Three sets without a bol page"
          },
          {
            "ul": [
              "Dragon Ball Shenron & Goku (11390), Sagrada Família (21065) and Venetian Neighbourhood (11388): on 4 November we found no product page for these three at bol.com/be. We therefore quote no bol price and no delivery status. The amounts in the first paragraph are the source's prices, not a shop's."
            ]
          },
          {
            "h2": "What this means"
          },
          {
            "p": "If you want the Botanicals set, you can reserve or order it at bol now, depending on what the page shows. For the big sets, it is a matter of waiting. We will look again as soon as bol lists them."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              }
            ]
          },
          {
            "p": "Prices change often, sometimes within a day. All bol details were checked on 4 November 2026 on bol.com/be. Always check the current price and status before you order."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-november-2026-part-two",
    "published": "2026-11-11T08:27:00.000Z",
    "updated": "2026-11-11T08:27:00.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-sets-november-2026-deel-twee-black-friday",
        "title": "Nieuwe LEGO-sets van november, deel twee: wat andere sites melden en wat er rond Black Friday vastligt",
        "summary": "Vier novembersets en Godzilla volgens drie sites, plus de data van Insiders Weekend en Black Friday. Nog geen deals live. Gelezen op 11 november 2026.",
        "body": [
          {
            "p": "Op 4 november schreven we over de vier LEGO-sets van november volgens Jay's Brick Blog. Nu zetten we de gegevens naast die van twee andere sites, Stonewars en TheGamer, en kijken we wat er al vaststaat over Black Friday. Alles hieronder komt uit die bronnen en is gelezen op 11 november 2026. Bol.com/be konden we vandaag niet raadplegen, dus bij geen enkele set noemen we een bolprijs of een leverstatus."
          },
          {
            "h2": "De vier novembersets bij drie bronnen"
          },
          {
            "ul": [
              "Venetian Neighbourhood (11388): € 499,99 volgens Jay's Brick Blog. Stonewars en TheGamer melden 5.682 onderdelen. Insiders konden vanaf 1 november bestellen. Volgens TheGamer start de gewone verkoop op 4 november.",
              "Dragon Ball Shenron & Goku (11390): € 139,99 volgens Jay's Brick Blog, met 1.764 onderdelen en één minifiguur volgens Stonewars en TheGamer. Het is de eerste set van het Dragon Ball-thema. Insiders konden vanaf 1 november bestellen.",
              "Sagrada Família (21065): € 749,99 volgens Jay's Brick Blog, met 12.060 onderdelen volgens Stonewars en TheGamer. De drie bronnen noemen 1 november als releasedatum.",
              "Botanicals Cozy Plants (10371): € 19,99 volgens Jay's Brick Blog, met 248 onderdelen volgens Stonewars en TheGamer. Release op 1 november. Stonewars schrijft dat deze set bij LEGO.com en geselecteerde winkels te koop is."
            ]
          },
          {
            "p": "De bronnen spreken elkaar over deze vier sets niet tegen, op één punt na: bij de gewone verkoopdatum van Venetian Neighbourhood noemt alleen TheGamer 4 november. Stonewars schrijft dat de nieuwe sets in Europa eerst enkel bij LEGO te koop zijn. Dat verklaart waarom we ze op 4 november niet bij bol vonden. Of dat nu anders is, weten we niet."
          },
          {
            "h2": "Godzilla (21375) volgt op 27 november"
          },
          {
            "p": "Stonewars en TheGamer melden voor LEGO Ideas Godzilla een releasedatum van 27 november, de dag van Black Friday. De prijs is volgens beide $ 449,99. Een prijs in euro vonden we niet. De bronnen verschillen over het aantal onderdelen: Stonewars noemt 5.463 en baseert zich op geruchten, TheGamer noemt 5.363 en haalt dat van de winkelpagina. TheGamer schrijft ook dat wie vóór 30 november bestelt een cadeautje krijgt. Of dat ook voor België geldt, staat er niet bij."
          },
          {
            "h2": "Wat er rond Black Friday vastligt"
          },
          {
            "ul": [
              "LEGO Insiders Weekend: zaterdag 21 en zondag 22 november 2026, enkel voor leden van het gratis Insiders-programma.",
              "LEGO Black Friday: vrijdag 27 tot en met maandag 30 november 2026, zolang de voorraad strekt.",
              "Deals die nu al lopen: in de bronnen die we lazen staat er geen. We vonden ook geen aankondiging van een Belgische of Nederlandse winkel met vroege Black Friday-deals voor LEGO. De bron met de datums dateert van eind oktober en bespreekt de Duitse LEGO-winkel.",
              "Welke aanbiedingen en cadeaus er komen, is nog niet bevestigd. Als voorbeeld uit het verleden: in 2025 kreeg je bij LEGO Duitsland een gratis set bij een bestelling vanaf € 170. Dat zegt niets zeker over 2026 of over België."
            ]
          },
          {
            "h2": "Wat dit voor jou betekent"
          },
          {
            "p": "Wil je een van deze sets, dan loont het om de productpagina bij bol in de gaten te houden en de prijs te vergelijken met de adviesprijs van LEGO. Wacht je op Black Friday, houd er dan rekening mee dat sets die net uitkwamen zelden meteen veel onder de adviesprijs komen. Dat is een algemene ervaring en geen belofte. Zodra er echte deals zijn, nemen we ze op nadat we de prijzen hebben nagekeken."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              },
              {
                "label": "Stonewars: LEGO November 2026 new releases",
                "url": "https://stonewars.com/news/lego-november-2026-new-releases/"
              },
              {
                "label": "TheGamer: every LEGO set release in November 2026",
                "url": "https://www.thegamer.com/every-lego-set-release-november-2026/"
              },
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-novembre-2026-partie-deux-black-friday",
        "title": "Nouveaux sets LEGO de novembre, deuxième partie : ce que disent d'autres sites et ce qui est acquis pour le Black Friday",
        "summary": "Quatre sets de novembre et Godzilla selon trois sites, plus les dates de l'Insiders Weekend et du Black Friday. Pas d'offres en ligne. Lu le 11/11/2026.",
        "body": [
          {
            "p": "Le 4 novembre, nous avons présenté les quatre sets LEGO de novembre d'après Jay's Brick Blog. Nous comparons maintenant avec deux autres sites, Stonewars et TheGamer, et nous regardons ce qui est déjà acquis pour le Black Friday. Tout ce qui suit vient de ces sources, lues le 11 novembre 2026. Nous n'avons pas pu consulter bol.com/be aujourd'hui : nous n'indiquons donc aucun prix bol ni aucun statut de livraison."
          },
          {
            "h2": "Les quatre sets de novembre chez trois sources"
          },
          {
            "ul": [
              "Venetian Neighbourhood (11388) : 499,99 € selon Jay's Brick Blog. Stonewars et TheGamer annoncent 5 682 pièces. Les Insiders pouvaient commander dès le 1er novembre. Selon TheGamer, la vente générale commence le 4 novembre.",
              "Dragon Ball Shenron & Goku (11390) : 139,99 € selon Jay's Brick Blog, avec 1 764 pièces et une figurine selon Stonewars et TheGamer. C'est le premier set de la gamme Dragon Ball. Les Insiders pouvaient commander dès le 1er novembre.",
              "Sagrada Família (21065) : 749,99 € selon Jay's Brick Blog, avec 12 060 pièces selon Stonewars et TheGamer. Les trois sources indiquent le 1er novembre comme date de sortie.",
              "Botanicals Cozy Plants (10371) : 19,99 € selon Jay's Brick Blog, avec 248 pièces selon Stonewars et TheGamer. Sortie le 1er novembre. Stonewars écrit que ce set est vendu sur LEGO.com et chez des revendeurs sélectionnés."
            ]
          },
          {
            "p": "Les sources ne se contredisent pas sur ces quatre sets, sauf sur un point : pour la date de vente générale du Venetian Neighbourhood, seul TheGamer cite le 4 novembre. Stonewars écrit qu'en Europe les nouveaux sets sont d'abord vendus uniquement chez LEGO. Cela explique pourquoi nous ne les avons pas trouvés chez bol le 4 novembre. Nous ignorons si c'est encore le cas."
          },
          {
            "h2": "Godzilla (21375) arrive le 27 novembre"
          },
          {
            "p": "Stonewars et TheGamer annoncent LEGO Ideas Godzilla pour le 27 novembre, jour du Black Friday. Le prix est de 449,99 $ selon les deux. Nous n'avons pas trouvé de prix en euros. Les sources divergent sur le nombre de pièces : Stonewars indique 5 463 en s'appuyant sur des rumeurs, TheGamer 5 363 d'après la page de la boutique. TheGamer écrit aussi qu'un cadeau est offert pour toute commande avant le 30 novembre. La source ne précise pas si cela vaut pour la Belgique."
          },
          {
            "h2": "Ce qui est acquis pour le Black Friday"
          },
          {
            "ul": [
              "LEGO Insiders Weekend : samedi 21 et dimanche 22 novembre 2026, réservé aux membres du programme Insiders gratuit.",
              "LEGO Black Friday : du vendredi 27 au lundi 30 novembre 2026, dans la limite des stocks.",
              "Offres déjà en ligne : les sources que nous avons lues n'en mentionnent aucune. Nous n'avons pas non plus trouvé d'annonce d'un revendeur belge ou néerlandais proposant des offres LEGO anticipées. La source des dates date de fin octobre et traite de la boutique LEGO allemande.",
              "Les offres et cadeaux à venir ne sont pas confirmés. À titre d'exemple passé : en 2025, LEGO Allemagne offrait un set gratuit pour toute commande à partir de 170 €. Cela ne dit rien de sûr pour 2026 ni pour la Belgique."
            ]
          },
          {
            "h2": "Ce que cela change pour vous"
          },
          {
            "p": "Si l'un de ces sets vous tente, surveillez la page produit chez bol et comparez le prix avec le prix conseillé de LEGO. Si vous attendez le Black Friday, gardez en tête que les sets tout juste sortis passent rarement très en dessous du prix conseillé. C'est un constat général et non une promesse. Dès que de vraies offres apparaîtront, nous les présenterons après vérification des prix."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              },
              {
                "label": "Stonewars: LEGO November 2026 new releases",
                "url": "https://stonewars.com/news/lego-november-2026-new-releases/"
              },
              {
                "label": "TheGamer: every LEGO set release in November 2026",
                "url": "https://www.thegamer.com/every-lego-set-release-november-2026/"
              },
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      },
      de: {
        "slug": "neue-lego-sets-november-2026-teil-zwei-black-friday",
        "title": "Neue LEGO-Sets im November, Teil zwei: was andere Seiten berichten und was für Black Friday feststeht",
        "summary": "Vier November-Sets und Godzilla laut drei Seiten, dazu die Daten von Insiders Weekend und Black Friday. Noch keine Angebote live. Gelesen am 11.11.2026.",
        "body": [
          {
            "p": "Am 4. November haben wir über die vier LEGO-Sets vom November laut Jay's Brick Blog geschrieben. Jetzt stellen wir das neben zwei andere Seiten, Stonewars und TheGamer, und schauen, was für Black Friday schon feststeht. Alles unten stammt aus diesen Quellen, gelesen am 11. November 2026. bol.com/be konnten wir heute nicht abrufen, deshalb nennen wir für kein Set einen bol-Preis oder Lieferstatus."
          },
          {
            "h2": "Die vier November-Sets in drei Quellen"
          },
          {
            "ul": [
              "Venezianisches Viertel (11388): 499,99 € laut Jay's Brick Blog. Stonewars und TheGamer nennen 5.682 Teile. Insiders konnten ab dem 1. November bestellen. Laut TheGamer beginnt der allgemeine Verkauf am 4. November.",
              "Dragon Ball Shenron & Goku (11390): 139,99 € laut Jay's Brick Blog, mit 1.764 Teilen und einer Minifigur laut Stonewars und TheGamer. Es ist das erste Set im Dragon-Ball-Thema. Insiders konnten ab dem 1. November bestellen.",
              "Sagrada Família (21065): 749,99 € laut Jay's Brick Blog, mit 12.060 Teilen laut Stonewars und TheGamer. Alle drei Quellen nennen den 1. November als Erscheinungstag.",
              "Botanicals Cozy Plants (10371): 19,99 € laut Jay's Brick Blog, mit 248 Teilen laut Stonewars und TheGamer. Erscheinungstag 1. November. Stonewars schreibt, dass dieses Set auf LEGO.com und bei ausgewählten Händlern verkauft wird."
            ]
          },
          {
            "p": "Bei diesen vier Sets widersprechen sich die Quellen nicht, bis auf einen Punkt: Für den allgemeinen Verkaufsstart des Venezianischen Viertels nennt nur TheGamer den 4. November. Stonewars schreibt, dass die neuen Sets in Europa zuerst nur bei LEGO verkauft werden. Das würde erklären, warum wir sie am 4. November nicht bei bol fanden. Ob sich das geändert hat, wissen wir nicht."
          },
          {
            "h2": "Godzilla (21375) folgt am 27. November"
          },
          {
            "p": "Stonewars und TheGamer nennen für LEGO Ideas Godzilla beide den 27. November als Erscheinungstag, den Tag von Black Friday. Der Preis beträgt laut beiden 449,99 US-Dollar. Einen Europreis fanden wir nicht. Bei der Teilezahl gehen die Quellen auseinander: Stonewars nennt 5.463 und stützt sich auf Gerüchte, TheGamer nennt 5.363 und hat die Zahl von der Shopseite. TheGamer schreibt außerdem, dass Bestellungen vor dem 30. November ein Geschenk bekommen. Ob das auch in Belgien gilt, sagt die Quelle nicht."
          },
          {
            "h2": "Was für Black Friday feststeht"
          },
          {
            "ul": [
              "LEGO Insiders Weekend: Samstag, 21., und Sonntag, 22. November 2026, nur für Mitglieder des kostenlosen Insiders-Programms.",
              "LEGO Black Friday: Freitag, 27., bis Montag, 30. November 2026, solange der Vorrat reicht.",
              "Angebote, die schon live sind: Die gelesenen Quellen nennen keine. Wir fanden auch keine Ankündigung eines belgischen oder niederländischen Händlers mit frühen LEGO-Angeboten zum Black Friday. Die Quelle mit den Daten stammt von Ende Oktober und betrifft den deutschen LEGO Store.",
              "Die kommenden Angebote und Geschenke sind nicht bestätigt. Als Beispiel aus der Vergangenheit: 2025 gab LEGO Deutschland ab einem Bestellwert von 170 € ein Set gratis dazu. Das sagt nichts Sicheres über 2026 oder über Belgien."
            ]
          },
          {
            "h2": "Was das für dich bedeutet"
          },
          {
            "p": "Möchtest du eines dieser Sets, behalte die Produktseite bei bol im Auge und vergleiche den Preis mit der Preisempfehlung von LEGO. Wartest du auf Black Friday, denk daran, dass gerade erschienene Sets selten sofort weit unter die Preisempfehlung fallen. Das ist eine allgemeine Beobachtung und kein Versprechen. Sobald echte Angebote auftauchen, berichten wir darüber, nachdem wir die Preise geprüft haben."
          },
          {
            "h2": "Quellen"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              },
              {
                "label": "Stonewars: LEGO November 2026 new releases",
                "url": "https://stonewars.com/news/lego-november-2026-new-releases/"
              },
              {
                "label": "TheGamer: every LEGO set release in November 2026",
                "url": "https://www.thegamer.com/every-lego-set-release-november-2026/"
              },
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "new-lego-sets-november-2026-part-two-black-friday",
        "title": "New LEGO sets in November, part two: what other sites report and what is settled for Black Friday",
        "summary": "Four November sets and Godzilla according to three sites, plus the dates for Insiders Weekend and Black Friday. No deals live yet. Read on 11 Nov 2026.",
        "body": [
          {
            "p": "On 4 November we wrote about the four November LEGO sets according to Jay's Brick Blog. Now we set that next to two other sites, Stonewars and TheGamer, and look at what is already settled for Black Friday. Everything below comes from those sources, read on 11 November 2026. We could not consult bol.com/be today, so we give no bol price and no delivery status for any set."
          },
          {
            "h2": "The four November sets in three sources"
          },
          {
            "ul": [
              "Venetian Neighbourhood (11388): €499.99 according to Jay's Brick Blog. Stonewars and TheGamer list 5,682 pieces. Insiders could order from 1 November. According to TheGamer, general sale starts on 4 November.",
              "Dragon Ball Shenron & Goku (11390): €139.99 according to Jay's Brick Blog, with 1,764 pieces and one minifigure according to Stonewars and TheGamer. It is the first set in the Dragon Ball theme. Insiders could order from 1 November.",
              "Sagrada Família (21065): €749.99 according to Jay's Brick Blog, with 12,060 pieces according to Stonewars and TheGamer. All three sources give 1 November as the release date.",
              "Botanicals Cozy Plants (10371): €19.99 according to Jay's Brick Blog, with 248 pieces according to Stonewars and TheGamer. Release on 1 November. Stonewars writes that this set is sold at LEGO.com and selected retailers."
            ]
          },
          {
            "p": "The sources do not contradict each other on these four sets, apart from one point: for the general sale date of Venetian Neighbourhood, only TheGamer names 4 November. Stonewars writes that in Europe the new sets are first sold only at LEGO. That would explain why we did not find them at bol on 4 November. We do not know whether that has changed."
          },
          {
            "h2": "Godzilla (21375) follows on 27 November"
          },
          {
            "p": "Stonewars and TheGamer both give LEGO Ideas Godzilla a release date of 27 November, the day of Black Friday. The price is $449.99 according to both. We found no euro price. The sources differ on the piece count: Stonewars says 5,463 and relies on rumours, TheGamer says 5,363 and takes it from the store page. TheGamer also writes that orders placed before 30 November get a gift. The source does not say whether that applies in Belgium."
          },
          {
            "h2": "What is settled for Black Friday"
          },
          {
            "ul": [
              "LEGO Insiders Weekend: Saturday 21 and Sunday 22 November 2026, for members of the free Insiders programme only.",
              "LEGO Black Friday: Friday 27 to Monday 30 November 2026, while stocks last.",
              "Deals already live: the sources we read mention none. We also found no announcement from a Belgian or Dutch retailer with early LEGO Black Friday deals. The source with the dates is from late October and covers the German LEGO store.",
              "The offers and gifts to come are not confirmed. As an example from the past: in 2025 LEGO Germany gave a free set with orders from €170. That says nothing certain about 2026 or about Belgium."
            ]
          },
          {
            "h2": "What this means for you"
          },
          {
            "p": "If you want one of these sets, keep an eye on the product page at bol and compare the price with LEGO's recommended price. If you are waiting for Black Friday, keep in mind that sets that have just come out rarely drop far below the recommended price right away. That is a general observation and not a promise. Once real deals appear, we will cover them after checking the prices."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Jay's Brick Blog: every new LEGO set releasing in November 2026",
                "url": "https://jaysbrickblog.com/lego-november-2026-sets/"
              },
              {
                "label": "Stonewars: LEGO November 2026 new releases",
                "url": "https://stonewars.com/news/lego-november-2026-new-releases/"
              },
              {
                "label": "TheGamer: every LEGO set release in November 2026",
                "url": "https://www.thegamer.com/every-lego-set-release-november-2026/"
              },
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "flowers-and-plants-2026-11-13",
    "published": "2026-11-13T07:57:47.000Z",
    "updated": "2026-11-13T07:57:47.000Z",
    "text": {
      "nl": {
        "slug": "lego-bloemen-en-planten-prijs-per-steen-bij-bol",
        "title": "Zes LEGO-bloemen en -planten voor volwassenen: prijs en prijs per steen bij bol",
        "summary": "Zes LEGO Icons- en Botanicals-sets bij bol.com/be met prijs, aantal stenen en prijs per steen. Prijzen van de controle van 13 november 2026.",
        "body": [
          {
            "p": "Bloemen en planten van LEGO zijn een vaste waarde voor wie iets voor de huiskamer wil bouwen. Bij bol.com/be staan zes sets uit de Icons- en Botanicals-reeksen, alle zes voor volwassenen (18+). We zetten ze van laag naar hoog op prijs per steen. Bol verkoopt ze zelf en ze staan in onze prijsdata op voorraad. De prijs per steen is de setprijs gedeeld door het aantal stenen. Alle zes staan boven € 25, dus de verzending is gratis. Alle prijzen komen uit onze prijsronde van 13 november 2026."
          },
          {
            "h2": "Wilde Bloemen Boeket (10313): ongeveer € 0,04 per steen"
          },
          {
            "p": "939 stenen voor € 38,65, verzending inbegrepen. De adviesprijs is € 59,99, dus 36 procent lager."
          },
          {
            "h2": "Miniplantjes (10329): ongeveer € 0,05 per steen"
          },
          {
            "p": "758 stenen voor € 37,19, verzending inbegrepen. De adviesprijs is € 49,99, dus 26 procent lager."
          },
          {
            "h2": "Botanicals Roze boeket (10342): ongeveer € 0,06 per steen"
          },
          {
            "p": "749 stenen voor € 43,31, verzending inbegrepen. De adviesprijs is € 59,99, dus 28 procent lager."
          },
          {
            "h2": "Orchidee (10311): ongeveer € 0,06 per steen"
          },
          {
            "p": "608 stenen voor € 36,96, verzending inbegrepen. De adviesprijs is € 49,99, dus 26 procent lager."
          },
          {
            "h2": "Botanicals Boeket met zonnebloemen (11502): ongeveer € 0,06 per steen"
          },
          {
            "p": "686 stenen voor € 42,61, verzending inbegrepen. De adviesprijs is € 59,99, dus 29 procent lager."
          },
          {
            "h2": "Botanicals Bloemenwand (11503): ongeveer € 0,06 per steen"
          },
          {
            "p": "879 stenen voor € 54,99, verzending inbegrepen. De adviesprijs is € 89,99, dus 39 procent lager."
          },
          {
            "h2": "Zo kies je"
          },
          {
            "ul": [
              "Voor de laagste prijs per steen kijk je naar het Wilde Bloemen Boeket (10313) en de Miniplantjes (10329).",
              "Voor een cadeau met één bloemsoort is de Orchidee (10311) de kleinste set van de zes.",
              "Voor aan de muur past de Bloemenwand (11503), die ook het verst onder de adviesprijs staat."
            ]
          },
          {
            "p": "Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit de prijsronde van 13 november 2026 van bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "fleurs-et-plantes-lego-prix-par-brique-chez-bol",
        "title": "Six fleurs et plantes LEGO pour adultes : prix et prix par brique chez bol",
        "summary": "Six sets LEGO Icons et Botanicals chez bol.com/be avec prix, nombre de briques et prix par brique. Prix du relevé du 13 novembre 2026.",
        "body": [
          {
            "p": "Les fleurs et les plantes LEGO ont leur place dans un salon. Chez bol.com/be, six sets des gammes Icons et Botanicals, tous pour adultes (18+), sont disponibles. Nous les classons du plus bas au plus haut prix par brique. Bol les vend lui-même et ils sont en stock dans nos données de prix. Le prix par brique est le prix du set divisé par le nombre de briques. Les six dépassent 25 €, la livraison est donc gratuite. Tous les prix proviennent de notre relevé du 13 novembre 2026."
          },
          {
            "h2": "Bouquet de fleurs sauvages (10313) : environ 0,04 € par brique"
          },
          {
            "p": "939 briques pour 38,65 €, livraison comprise. Le prix conseillé est de 59,99 €, soit 36 % de moins."
          },
          {
            "h2": "Mini plantes (10329) : environ 0,05 € par brique"
          },
          {
            "p": "758 briques pour 37,19 €, livraison comprise. Le prix conseillé est de 49,99 €, soit 26 % de moins."
          },
          {
            "h2": "Botanicals Bouquet rose (10342) : environ 0,06 € par brique"
          },
          {
            "p": "749 briques pour 43,31 €, livraison comprise. Le prix conseillé est de 59,99 €, soit 28 % de moins."
          },
          {
            "h2": "Orchidée (10311) : environ 0,06 € par brique"
          },
          {
            "p": "608 briques pour 36,96 €, livraison comprise. Le prix conseillé est de 49,99 €, soit 26 % de moins."
          },
          {
            "h2": "Botanicals Bouquet de tournesols (11502) : environ 0,06 € par brique"
          },
          {
            "p": "686 briques pour 42,61 €, livraison comprise. Le prix conseillé est de 59,99 €, soit 29 % de moins."
          },
          {
            "h2": "Botanicals Mur de fleurs (11503) : environ 0,06 € par brique"
          },
          {
            "p": "879 briques pour 54,99 €, livraison comprise. Le prix conseillé est de 89,99 €, soit 39 % de moins."
          },
          {
            "h2": "Comment choisir"
          },
          {
            "ul": [
              "Pour le prix par brique le plus bas, regardez le Bouquet de fleurs sauvages (10313) et les Mini plantes (10329).",
              "Pour un cadeau autour d’une seule fleur, l’Orchidée (10311) est le plus petit des six sets.",
              "Pour décorer un mur, le Mur de fleurs (11503) convient bien, et c’est aussi celui qui est le plus en dessous du prix conseillé."
            ]
          },
          {
            "p": "Les prix changent souvent, parfois en une journée. Tous les montants viennent du relevé du 13 novembre 2026 sur bol.com/be. Vérifiez toujours le prix actuel chez le marchand avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-blumen-und-pflanzen-preis-pro-teil-bei-bol",
        "title": "Sechs LEGO-Blumen- und Pflanzensets für Erwachsene: Preis und Preis pro Teil bei bol",
        "summary": "Sechs LEGO-Sets aus Icons und Botanicals bei bol.com/be mit Preis, Teilezahl und Preis pro Teil. Preise aus der Preisprüfung vom 13. November 2026.",
        "body": [
          {
            "p": "LEGO-Blumen und -Pflanzen sind eine sichere Wahl, wenn du etwas fürs Wohnzimmer bauen willst. Bei bol.com/be gibt es sechs Sets aus den Reihen Icons und Botanicals, alle für Erwachsene (18+). Wir listen sie vom niedrigsten zum höchsten Preis pro Teil. bol verkauft alle sechs selbst, in unseren Preisdaten sind sie vorrätig. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl. Alle sechs kosten mehr als 25 €, der Versand ist also kostenlos. Alle Preise stammen aus unserer Preisprüfung vom 13. November 2026."
          },
          {
            "h2": "Wildblumenstrauß (10313): etwa 0,04 € pro Teil"
          },
          {
            "p": "939 Teile für 38,65 €, Versand inbegriffen. Die Preisempfehlung beträgt 59,99 €, also 36 Prozent weniger."
          },
          {
            "h2": "Mini Pflanzen (10329): etwa 0,05 € pro Teil"
          },
          {
            "p": "758 Teile für 37,19 €, Versand inbegriffen. Die Preisempfehlung beträgt 49,99 €, also 26 Prozent weniger."
          },
          {
            "h2": "Botanicals Rosa Blumenstrauß (10342): etwa 0,06 € pro Teil"
          },
          {
            "p": "749 Teile für 43,31 €, Versand inbegriffen. Die Preisempfehlung beträgt 59,99 €, also 28 Prozent weniger."
          },
          {
            "h2": "Orchidee (10311): etwa 0,06 € pro Teil"
          },
          {
            "p": "608 Teile für 36,96 €, Versand inbegriffen. Die Preisempfehlung beträgt 49,99 €, also 26 Prozent weniger."
          },
          {
            "h2": "Botanicals Sonnenblumenstrauß (11502): etwa 0,06 € pro Teil"
          },
          {
            "p": "686 Teile für 42,61 €, Versand inbegriffen. Die Preisempfehlung beträgt 59,99 €, also 29 Prozent weniger."
          },
          {
            "h2": "Botanicals Blumenwand (11503): etwa 0,06 € pro Teil"
          },
          {
            "p": "879 Teile für 54,99 €, Versand inbegriffen. Die Preisempfehlung beträgt 89,99 €, also 39 Prozent weniger."
          },
          {
            "h2": "So wählst du"
          },
          {
            "ul": [
              "Für den niedrigsten Preis pro Teil schau dir den Wildblumenstrauß (10313) und die Mini Pflanzen (10329) an.",
              "Für ein Geschenk rund um eine einzelne Blume ist die Orchidee (10311) das kleinste der sechs Sets.",
              "Für eine Wand passt die Blumenwand (11503), die auch am weitesten unter ihrer Preisempfehlung liegt."
            ]
          },
          {
            "p": "Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus der Preisprüfung von bol.com/be vom 13. November 2026. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-flowers-and-plants-price-per-piece-at-bol",
        "title": "Six LEGO flower and plant sets for adults: price and price per piece at bol",
        "summary": "Six LEGO Icons and Botanicals sets at bol.com/be with price, piece count and price per piece. Prices from the price check of 13 November 2026.",
        "body": [
          {
            "p": "LEGO flowers and plants are a safe pick when you want to build something for the living room. At bol.com/be there are six sets from the Icons and Botanicals ranges, all for adults (18+). We list them from lowest to highest price per piece. Bol sells all six itself and they show as in stock in our price data. The price per piece is the set price divided by the piece count. All six are above €25, so shipping is free. All prices come from our price check of 13 November 2026."
          },
          {
            "h2": "Wildflower Bouquet (10313): about €0.04 per piece"
          },
          {
            "p": "939 pieces for €38.65, shipping included. The recommended price is €59.99, so 36 percent lower."
          },
          {
            "h2": "Tiny Plants (10329): about €0.05 per piece"
          },
          {
            "p": "758 pieces for €37.19, shipping included. The recommended price is €49.99, so 26 percent lower."
          },
          {
            "h2": "Botanicals Pink Bouquet (10342): about €0.06 per piece"
          },
          {
            "p": "749 pieces for €43.31, shipping included. The recommended price is €59.99, so 28 percent lower."
          },
          {
            "h2": "Orchid (10311): about €0.06 per piece"
          },
          {
            "p": "608 pieces for €36.96, shipping included. The recommended price is €49.99, so 26 percent lower."
          },
          {
            "h2": "Botanicals Sunflower Bouquet (11502): about €0.06 per piece"
          },
          {
            "p": "686 pieces for €42.61, shipping included. The recommended price is €59.99, so 29 percent lower."
          },
          {
            "h2": "Botanicals Flower Wall (11503): about €0.06 per piece"
          },
          {
            "p": "879 pieces for €54.99, shipping included. The recommended price is €89.99, so 39 percent lower."
          },
          {
            "h2": "How to choose"
          },
          {
            "ul": [
              "For the lowest price per piece, look at the Wildflower Bouquet (10313) and the Tiny Plants (10329).",
              "For a gift built around a single flower, the Orchid (10311) is the smallest of the six.",
              "For a wall, the Flower Wall (11503) fits, and it also sits furthest below its recommended price."
            ]
          },
          {
            "p": "Prices change often, sometimes within a day. All amounts come from the 13 November 2026 price check of bol.com/be. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-11-16",
    "published": "2026-11-16T07:55:00.000Z",
    "updated": "2026-11-16T07:55:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-16-november",
        "title": "Acht LEGO-sets die bij bol minstens een derde onder de adviesprijs staan",
        "summary": "Op 16 november 2026 staan acht LEGO-sets bij bol.com/be minstens 33 procent onder de adviesprijs, van de Racefiets tot het Melkwegstelsel.",
        "body": [
          {
            "p": "Bij de prijscontrole van 16 november 2026 stonden er in onze lijst heel wat LEGO-sets ruim onder de adviesprijs, nu Black Friday dichterbij komt. Hieronder staan acht sets die bol.com/be zelf verkoopt en die minstens een derde onder de adviesprijs staan. Sets die we in eerdere overzichten al noemden, laten we weg. De verzending is bij alle acht inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De acht sets, van groot naar klein verschil"
          },
          {
            "ul": [
              "Onderzoekstrein op de Noordpool (60470): € 118,99 bij bol, adviesprijs € 199,99. Dat is € 81,00 lager, ongeveer 41 procent.",
              "Passagiersvliegtuig (60367): € 59,99 bij bol, adviesprijs € 99,99. Dat is € 40,00 lager, ongeveer 40 procent.",
              "Racefiets (11380): € 74,34 bij bol, adviesprijs € 119,99. Dat is € 45,65 lager, ongeveer 38 procent.",
              "Star Wars ARC-170 Starfighter (75402): € 43,47 bij bol, adviesprijs € 69,99. Dat is € 26,52 lager, ongeveer 38 procent.",
              "BMW M4 GT3 Evo racewagen (42226): € 41,57 bij bol, adviesprijs € 64,99. Dat is € 23,42 lager, ongeveer 36 procent.",
              "E.T. the Extra-Terrestrial (21370): € 83,24 bij bol, adviesprijs € 129,99. Dat is € 46,75 lager, ongeveer 36 procent.",
              "The Lord of the Rings: de helm van Sauron (11373): € 48,99 bij bol, adviesprijs € 74,99. Dat is € 26,00 lager, ongeveer 35 procent.",
              "Het Melkwegstelsel (31212): € 134,00 bij bol, adviesprijs € 199,99. Dat is € 65,99 lager, ongeveer 33 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De Onderzoekstrein op de Noordpool (60470) heeft het grootste verschil in euro: € 81,00 onder de adviesprijs.",
              "De BMW M4 GT3 Evo racewagen (42226) heeft met € 41,57 de laagste prijs in dit overzicht.",
              "De sets komen uit verschillende themas, van City en Technic tot Star Wars, Icons en Ideas."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont, en dat is niet altijd de laagste prijs van de voorbije maanden. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 16 november 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-16-novembre",
        "title": "Huit sets LEGO au moins un tiers sous le prix conseillé chez bol",
        "summary": "Le 16 novembre 2026, huit sets LEGO sont chez bol.com/be au moins 33 % sous le prix conseillé, du Vélo de course à la Voie lactée.",
        "body": [
          {
            "p": "Lors du contrôle des prix du 16 novembre 2026, de nombreux sets LEGO de notre liste étaient nettement sous le prix conseillé, à l’approche du Black Friday. Voici huit sets que bol.com/be vend lui-même et qui se situent au moins un tiers sous le prix conseillé. Les sets déjà cités dans nos aperçus précédents sont écartés. La livraison est comprise pour les huit, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les huit sets, de la plus grande à la plus petite différence"
          },
          {
            "ul": [
              "Train d’exploration de l’Arctique (60470) : 118,99 € chez bol, prix conseillé 199,99 €. Soit 81,00 € de moins, environ 41 pour cent.",
              "Avion de ligne (60367) : 59,99 € chez bol, prix conseillé 99,99 €. Soit 40,00 € de moins, environ 40 pour cent.",
              "Vélo de course (11380) : 74,34 € chez bol, prix conseillé 119,99 €. Soit 45,65 € de moins, environ 38 pour cent.",
              "Star Wars ARC-170 Starfighter (75402) : 43,47 € chez bol, prix conseillé 69,99 €. Soit 26,52 € de moins, environ 38 pour cent.",
              "BMW M4 GT3 Evo voiture de course (42226) : 41,57 € chez bol, prix conseillé 64,99 €. Soit 23,42 € de moins, environ 36 pour cent.",
              "E.T. l’Extra-Terrestre (21370) : 83,24 € chez bol, prix conseillé 129,99 €. Soit 46,75 € de moins, environ 36 pour cent.",
              "Le Seigneur des anneaux : le casque de Sauron (11373) : 48,99 € chez bol, prix conseillé 74,99 €. Soit 26,00 € de moins, environ 35 pour cent.",
              "La Voie lactée (31212) : 134,00 € chez bol, prix conseillé 199,99 €. Soit 65,99 € de moins, environ 33 pour cent."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "Le set Train d’exploration de l’Arctique (60470) offre la plus grande différence en euros : 81,00 € sous le prix conseillé.",
              "Le set BMW M4 GT3 Evo voiture de course (42226) a, à 41,57 €, le prix le plus bas de cette sélection.",
              "Les huit sets viennent de thèmes variés, de City et Technic à Star Wars, Icons et Ideas."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set, qui n’est pas toujours le prix le plus bas des derniers mois. Les prix changent souvent, parfois en une journée. Tous les montants viennent de notre contrôle des prix du 16 novembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel dans la boutique avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-mindestens-ein-drittel-unter-der-preisempfehlung-16-november",
        "title": "Acht LEGO-Sets bei bol mindestens ein Drittel unter der Preisempfehlung",
        "summary": "Am 16. November 2026 liegen acht LEGO-Sets bei bol.com/be mindestens 33 Prozent unter der Preisempfehlung, vom Rennrad bis zur Milchstraße.",
        "body": [
          {
            "p": "Bei der Preisprüfung vom 16. November 2026 lagen viele LEGO-Sets aus unserer Liste deutlich unter der Preisempfehlung, jetzt wo Black Friday näher rückt. Unten stehen acht Sets, die bol.com/be selbst verkauft und die mindestens ein Drittel unter der Preisempfehlung liegen. Sets aus früheren Übersichten lassen wir weg. Bei allen acht ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die acht Sets, vom größten zum kleinsten Unterschied"
          },
          {
            "ul": [
              "Arktis-Forschungszug (60470): 118,99 € bei bol, Preisempfehlung 199,99 €. Das sind 81,00 € weniger, etwa 41 Prozent.",
              "Passagierflugzeug (60367): 59,99 € bei bol, Preisempfehlung 99,99 €. Das sind 40,00 € weniger, etwa 40 Prozent.",
              "Rennrad (11380): 74,34 € bei bol, Preisempfehlung 119,99 €. Das sind 45,65 € weniger, etwa 38 Prozent.",
              "Star Wars ARC-170 Starfighter (75402): 43,47 € bei bol, Preisempfehlung 69,99 €. Das sind 26,52 € weniger, etwa 38 Prozent.",
              "BMW M4 GT3 Evo Rennwagen (42226): 41,57 € bei bol, Preisempfehlung 64,99 €. Das sind 23,42 € weniger, etwa 36 Prozent.",
              "E.T. der Außerirdische (21370): 83,24 € bei bol, Preisempfehlung 129,99 €. Das sind 46,75 € weniger, etwa 36 Prozent.",
              "Der Herr der Ringe: Saurons Helm (11373): 48,99 € bei bol, Preisempfehlung 74,99 €. Das sind 26,00 € weniger, etwa 35 Prozent.",
              "Die Milchstraße (31212): 134,00 € bei bol, Preisempfehlung 199,99 €. Das sind 65,99 € weniger, etwa 33 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Der Arktis-Forschungszug (60470) hat den größten Unterschied in Euro: 81,00 € unter der Preisempfehlung.",
              "Der BMW M4 GT3 Evo Rennwagen (42226) hat mit 41,57 € den niedrigsten Preis dieser Übersicht.",
              "Die Sets stammen aus ganz unterschiedlichen Themen, von City und Technic bis Star Wars, Icons und Ideas."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Das ist nicht immer der niedrigste Preis der letzten Monate. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 16. November 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-at-least-a-third-below-recommended-price-16-november",
        "title": "Eight LEGO sets at least a third below the recommended price at bol",
        "summary": "On 16 November 2026 eight LEGO sets at bol.com/be sit at least 33 percent below the recommended price, from the Racing bike to the Milky Way.",
        "body": [
          {
            "p": "In the price check of 16 November 2026, plenty of LEGO sets in our list sat well below the recommended price as Black Friday gets closer. Below are eight sets that bol.com/be sells itself and that stand at least a third below the recommended price. Sets we named in earlier overviews are left out. Shipping is included on all eight, because every set costs more than €25."
          },
          {
            "h2": "The eight sets, from biggest to smallest difference"
          },
          {
            "ul": [
              "Arctic exploration train (60470): €118.99 at bol, recommended price €199.99. That is €81.00 lower, about 41 percent.",
              "Passenger airplane (60367): €59.99 at bol, recommended price €99.99. That is €40.00 lower, about 40 percent.",
              "Racing bike (11380): €74.34 at bol, recommended price €119.99. That is €45.65 lower, about 38 percent.",
              "Star Wars ARC-170 Starfighter (75402): €43.47 at bol, recommended price €69.99. That is €26.52 lower, about 38 percent.",
              "BMW M4 GT3 Evo race car (42226): €41.57 at bol, recommended price €64.99. That is €23.42 lower, about 36 percent.",
              "E.T. the Extra-Terrestrial (21370): €83.24 at bol, recommended price €129.99. That is €46.75 lower, about 36 percent.",
              "The Lord of the Rings: the Helm of Sauron (11373): €48.99 at bol, recommended price €74.99. That is €26.00 lower, about 35 percent.",
              "The Milky Way Galaxy (31212): €134.00 at bol, recommended price €199.99. That is €65.99 lower, about 33 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The Arctic exploration train (60470) has the biggest difference in euros: €81.00 below the recommended price.",
              "The BMW M4 GT3 Evo race car (42226) has the lowest price in this overview at €41.57.",
              "The sets come from a mix of themes, from City and Technic to Star Wars, Icons and Ideas."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price that bol shows for the set, which is not always the lowest price of recent months. Prices change often, sometimes within a day. All amounts come from our price check of 16 November 2026 at bol.com/be. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "adults-black-friday-2026-11-18",
    "published": "2026-11-18T07:58:00.000Z",
    "updated": "2026-11-18T07:58:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-voor-volwassenen-black-friday-2026-bij-bol",
        "title": "Black Friday 2026: acht LEGO-sets voor volwassenen die bij bol al onder de adviesprijs staan",
        "summary": "Acht LEGO-sets voor volwassenen bij bol.com/be die nu al ruim een derde onder de adviesprijs staan, voor Black Friday. Prijzen van 18 november 2026.",
        "body": [
          {
            "p": "Black Friday valt dit jaar op vrijdag 27 november 2026. Wie een LEGO-set voor volwassenen op het oog heeft, kan nu al kijken wat bol.com/be vraagt. Hieronder staan acht sets voor 18+ die bol zelf verkoopt en die in onze prijsdata op voorraad zijn. Ze staan minstens 33 procent onder de adviesprijs die bol toont. Sets die we in eerdere overzichten noemden, laten we weg. Alle acht kosten meer dan € 25, dus de verzending is gratis. Alle prijzen komen uit onze prijsronde van 18 november 2026."
          },
          {
            "h2": "De acht sets, van groot naar klein verschil in procent"
          },
          {
            "ul": [
              "Mario Kart™: Luigi en Mach 8 (72050): € 109,99 bij bol, adviesprijs € 179,99. Dat is € 70,00 lager, ongeveer 39 procent. 2234 stenen.",
              "Winnie de Poeh (43300): € 94,99 bij bol, adviesprijs € 149,99. Dat is € 55,00 lager, ongeveer 37 procent. 1399 stenen.",
              "Kasteel Zweinstein en terrein (76419): € 110,00 bij bol, adviesprijs € 169,99. Dat is € 59,99 lager, ongeveer 35 procent. 2660 stenen.",
              "McLaren MCL39 F1 Car (42228): € 150,00 bij bol, adviesprijs € 229,99. Dat is € 79,99 lager, ongeveer 35 procent. 1675 stenen.",
              "Japanse esdoorn bonsaiboompje (10348): € 38,99 bij bol, adviesprijs € 59,99. Dat is € 21,00 lager, ongeveer 35 procent. 474 stenen.",
              "Williams Racing FW14B en Nigel Mansell (10353): € 52,99 bij bol, adviesprijs € 79,99. Dat is € 27,00 lager, ongeveer 34 procent. 799 stenen.",
              "Rustgevende tuin (10315): € 68,99 bij bol, adviesprijs € 104,99. Dat is € 36,00 lager, ongeveer 34 procent. 1363 stenen.",
              "Disney Pixar Luxo Jr. (21357): € 46,99 bij bol, adviesprijs € 69,99. Dat is € 23,00 lager, ongeveer 33 procent. 613 stenen."
            ]
          },
          {
            "h2": "Wat we over Black Friday weten"
          },
          {
            "ul": [
              "Black Friday is op vrijdag 27 november 2026. Een bron die we eerder lazen noemt de LEGO-actie van vrijdag 27 tot en met maandag 30 november, zolang de voorraad strekt. Die bron bespreekt de Duitse LEGO-winkel.",
              "Over concrete Belgische deals voor LEGO op Black Friday vonden we op het moment van schrijven niets vast. Of deze sets nog lager gaan, weten we dus niet."
            ]
          },
          {
            "h2": "Zo pak je het aan"
          },
          {
            "p": "Zet de sets die je wilt naast elkaar met hun prijs van vandaag. Kijk op Black Friday zelf opnieuw naar de prijs bij bol en vergelijk met de bedragen hierboven en met de adviesprijs. Staat een set al een derde onder de adviesprijs, dan hoef je niet te wachten als het jouw prijs is. Zo hou je het eigen bedrag in de hand."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont. Die is niet altijd de laagste prijs van de voorbije maanden. Prijzen bij bol veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijsronde van 18 november 2026. Kijk de actuele prijs altijd na in de winkel voor je bestelt."
          },
          {
            "src": [
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "lego-pour-adultes-black-friday-2026-chez-bol",
        "title": "Black Friday 2026 : huit sets LEGO pour adultes déjà sous le prix conseillé chez bol",
        "summary": "Huit sets LEGO pour adultes chez bol.com/be déjà plus d’un tiers sous le prix conseillé, avant le Black Friday. Prix du contrôle du 18 novembre 2026.",
        "body": [
          {
            "p": "Cette année, le Black Friday tombe le vendredi 27 novembre 2026. Si vous avez un set LEGO pour adultes en tête, vous pouvez déjà regarder ce que demande bol.com/be. Voici huit sets 18+ que bol vend lui-même et qui sont en stock dans nos données de prix. Ils sont au moins 33 pour cent sous le prix conseillé affiché par bol. Nous écartons les sets cités dans nos aperçus précédents. Les huit coûtent plus de 25 €, la livraison est donc gratuite. Tous les prix viennent de notre contrôle du 18 novembre 2026."
          },
          {
            "h2": "Les huit sets, du plus grand au plus petit écart en pourcentage"
          },
          {
            "ul": [
              "Mario Kart™ : Luigi et Mach 8 (72050) : 109,99 € chez bol, prix conseillé 179,99 €. Soit 70,00 € de moins, environ 39 pour cent. 2234 pièces.",
              "Winnie l’ourson (43300) : 94,99 € chez bol, prix conseillé 149,99 €. Soit 55,00 € de moins, environ 37 pour cent. 1399 pièces.",
              "Château de Poudlard et son domaine (76419) : 110,00 € chez bol, prix conseillé 169,99 €. Soit 59,99 € de moins, environ 35 pour cent. 2660 pièces.",
              "McLaren MCL39 F1 Car (42228) : 150,00 € chez bol, prix conseillé 229,99 €. Soit 79,99 € de moins, environ 35 pour cent. 1675 pièces.",
              "Bonsaï d’érable japonais (10348) : 38,99 € chez bol, prix conseillé 59,99 €. Soit 21,00 € de moins, environ 35 pour cent. 474 pièces.",
              "Williams Racing FW14B et Nigel Mansell (10353) : 52,99 € chez bol, prix conseillé 79,99 €. Soit 27,00 € de moins, environ 34 pour cent. 799 pièces.",
              "Le jardin paisible (10315) : 68,99 € chez bol, prix conseillé 104,99 €. Soit 36,00 € de moins, environ 34 pour cent. 1363 pièces.",
              "Disney Pixar Luxo Jr. (21357) : 46,99 € chez bol, prix conseillé 69,99 €. Soit 23,00 € de moins, environ 33 pour cent. 613 pièces."
            ]
          },
          {
            "h2": "Ce que nous savons du Black Friday"
          },
          {
            "ul": [
              "Le Black Friday a lieu le vendredi 27 novembre 2026. Une source lue plus tôt situe l’action LEGO du vendredi 27 au lundi 30 novembre, dans la limite des stocks. Cette source parle de la boutique LEGO allemande.",
              "Nous n’avons trouvé, au moment d’écrire, aucune offre belge confirmée pour LEGO au Black Friday. Nous ne savons donc pas si ces sets baisseront encore."
            ]
          },
          {
            "h2": "Comment vous y prendre"
          },
          {
            "p": "Mettez côte à côte les sets qui vous intéressent, avec leur prix d’aujourd’hui. Le jour du Black Friday, regardez à nouveau le prix chez bol et comparez-le avec les montants ci-dessus et avec le prix conseillé. Si un set est déjà un tiers sous le prix conseillé et que ce prix vous convient, rien ne vous oblige à attendre. Vous gardez ainsi la main sur votre budget."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set, qui n’est pas toujours le prix le plus bas des derniers mois. Les prix changent souvent chez bol, parfois en une journée. Tous les montants viennent de notre contrôle du 18 novembre 2026. Vérifiez toujours le prix actuel dans la boutique avant de commander."
          },
          {
            "src": [
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      },
      de: {
        "slug": "lego-fuer-erwachsene-black-friday-2026-bei-bol",
        "title": "Black Friday 2026: acht LEGO-Sets für Erwachsene schon unter der Preisempfehlung bei bol",
        "summary": "Acht LEGO-Sets für Erwachsene bei bol.com/be schon vor Black Friday mehr als ein Drittel unter der Preisempfehlung. Preise vom 18.11.2026.",
        "body": [
          {
            "p": "Black Friday fällt dieses Jahr auf Freitag, den 27. November 2026. Hast du ein LEGO-Set für Erwachsene im Auge, kannst du jetzt schon sehen, was bol.com/be verlangt. Unten stehen acht 18+-Sets, die bol selbst verkauft und die in unseren Preisdaten vorrätig sind. Jedes liegt mindestens 33 Prozent unter der Preisempfehlung, die bol zeigt. Sets aus früheren Übersichten lassen wir weg. Alle acht kosten mehr als 25 €, der Versand ist also kostenlos. Alle Preise stammen aus unserer Preisprüfung vom 18. November 2026."
          },
          {
            "h2": "Die acht Sets, vom größten zum kleinsten Unterschied in Prozent"
          },
          {
            "ul": [
              "Mario Kart™: Luigi und Mach 8 (72050): 109,99 € bei bol, Preisempfehlung 179,99 €. Das sind 70,00 € weniger, etwa 39 Prozent. 2234 Teile.",
              "Winnie Puuh (43300): 94,99 € bei bol, Preisempfehlung 149,99 €. Das sind 55,00 € weniger, etwa 37 Prozent. 1399 Teile.",
              "Schloss Hogwarts mit Schlossgelände (76419): 110,00 € bei bol, Preisempfehlung 169,99 €. Das sind 59,99 € weniger, etwa 35 Prozent. 2660 Teile.",
              "McLaren MCL39 F1 Auto (42228): 150,00 € bei bol, Preisempfehlung 229,99 €. Das sind 79,99 € weniger, etwa 35 Prozent. 1675 Teile.",
              "Japanischer Ahorn-Bonsai (10348): 38,99 € bei bol, Preisempfehlung 59,99 €. Das sind 21,00 € weniger, etwa 35 Prozent. 474 Teile.",
              "Williams Racing FW14B und Nigel Mansell (10353): 52,99 € bei bol, Preisempfehlung 79,99 €. Das sind 27,00 € weniger, etwa 34 Prozent. 799 Teile.",
              "Japanischer Garten (10315): 68,99 € bei bol, Preisempfehlung 104,99 €. Das sind 36,00 € weniger, etwa 34 Prozent. 1363 Teile.",
              "Disney Pixar Luxo Jr. (21357): 46,99 € bei bol, Preisempfehlung 69,99 €. Das sind 23,00 € weniger, etwa 33 Prozent. 613 Teile."
            ]
          },
          {
            "h2": "Was wir über Black Friday wissen"
          },
          {
            "ul": [
              "Black Friday ist am Freitag, 27. November 2026. Eine Quelle, die wir früher gelesen haben, legt die LEGO-Aktion auf Freitag, 27., bis Montag, 30. November, solange der Vorrat reicht. Diese Quelle betrifft den deutschen LEGO Store.",
              "Zum Zeitpunkt des Schreibens fanden wir nichts Bestätigtes über belgische LEGO-Angebote zum Black Friday. Ob diese Sets noch günstiger werden, wissen wir also nicht."
            ]
          },
          {
            "h2": "So gehst du vor"
          },
          {
            "p": "Stell die Sets, die du möchtest, mit dem heutigen Preis zusammen. Am Black Friday selbst schaust du dir den Preis bei bol noch einmal an und vergleichst ihn mit den Beträgen oben und mit der Preisempfehlung. Liegt ein Set schon ein Drittel unter der Preisempfehlung und passt dir dieser Preis, musst du nicht warten. So behältst du dein Budget selbst in der Hand."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Das ist nicht immer der niedrigste Preis der letzten Monate. Die Preise bei bol ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 18. November 2026. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          },
          {
            "src": [
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "lego-for-adults-black-friday-2026-at-bol",
        "title": "Black Friday 2026: eight LEGO sets for adults already below the recommended price at bol",
        "summary": "Eight LEGO sets for adults at bol.com/be already more than a third below the recommended price, ahead of Black Friday. Prices of 18 Nov 2026.",
        "body": [
          {
            "p": "Black Friday falls on Friday 27 November 2026 this year. If you have a LEGO set for adults in mind, you can already see what bol.com/be asks. Below are eight 18+ sets that bol sells itself and that are in stock in our price data. Each stands at least 33 percent below the recommended price bol shows. Sets we named in earlier overviews are left out. All eight cost more than €25, so shipping is free. All prices come from our price check of 18 November 2026."
          },
          {
            "h2": "The eight sets, from biggest to smallest difference in percent"
          },
          {
            "ul": [
              "Mario Kart™: Luigi and Mach 8 (72050): €109.99 at bol, recommended price €179.99. That is €70.00 lower, about 39 percent. 2234 pieces.",
              "Winnie the Pooh (43300): €94.99 at bol, recommended price €149.99. That is €55.00 lower, about 37 percent. 1399 pieces.",
              "Hogwarts Castle and Grounds (76419): €110.00 at bol, recommended price €169.99. That is €59.99 lower, about 35 percent. 2660 pieces.",
              "McLaren MCL39 F1 Car (42228): €150.00 at bol, recommended price €229.99. That is €79.99 lower, about 35 percent. 1675 pieces.",
              "Japanese maple bonsai (10348): €38.99 at bol, recommended price €59.99. That is €21.00 lower, about 35 percent. 474 pieces.",
              "Williams Racing FW14B and Nigel Mansell (10353): €52.99 at bol, recommended price €79.99. That is €27.00 lower, about 34 percent. 799 pieces.",
              "Tranquil Garden (10315): €68.99 at bol, recommended price €104.99. That is €36.00 lower, about 34 percent. 1363 pieces.",
              "Disney Pixar Luxo Jr. (21357): €46.99 at bol, recommended price €69.99. That is €23.00 lower, about 33 percent. 613 pieces."
            ]
          },
          {
            "h2": "What we know about Black Friday"
          },
          {
            "ul": [
              "Black Friday is on Friday 27 November 2026. A source we read earlier puts the LEGO promotion from Friday 27 to Monday 30 November, while stocks last. That source covers the German LEGO store.",
              "At the time of writing we found nothing confirmed about Belgian LEGO deals on Black Friday. So we do not know whether these sets will go lower still."
            ]
          },
          {
            "h2": "How to approach it"
          },
          {
            "p": "Line up the sets you want with today’s price. On Black Friday itself, look at the price at bol again and compare it with the amounts above and with the recommended price. If a set already stands a third below the recommended price and that price suits you, there is no need to wait. That keeps your budget in your own hands."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price bol shows for the set, which is not always the lowest price of recent months. Prices at bol change often, sometimes within a day. All amounts come from our price check of 18 November 2026. Always check the current price at the shop before you order."
          },
          {
            "src": [
              {
                "label": "MonsterDealz: LEGO Black Friday 2026",
                "url": "https://www.monsterdealz.de/magazin/lego-black-friday"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "f1-dagdeal-2026-11-20",
    "published": "2026-11-20T07:50:00.000Z",
    "updated": "2026-11-20T07:50:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-f1-sets-bij-bol-dagdeal-20-november",
        "title": "LEGO F1-sets bij bol: de dagdeal van 20 november in prijzen",
        "summary": "Op 20 november 2026 stonden negentien LEGO F1-sets bij bol.com/be 30 tot 49 procent onder de adviesprijs. Alle prijzen op een rij, per reeks.",
        "body": [
          {
            "p": "Op vrijdag 20 november 2026 stond bij bol een dagdeal op LEGO F1-sets, met de vermelding laatste dag. In onze prijsdata van die dag staan negentien F1-sets die bol.com/be zelf verkoopt, en ze lagen allemaal ruim onder de adviesprijs. Hieronder staan ze per reeks, met de prijs bij bol, de adviesprijs en het verschil. Alle bedragen komen uit onze prijscontrole van 20 november 2026."
          },
          {
            "go": {
              "text": "Wil je al deze auto’s met de prijzen van alle Belgische shops naast elkaar zien?",
              "label": "Bekijk het overzicht van LEGO-auto’s",
              "path": "/onderwerp/autos"
            }
          },
          {
            "h2": "Speed Champions: zes keer € 17,49"
          },
          {
            "sets": [
              {
                "set": "77243",
                "name": "Oracle Red Bull Racing RB20",
                "text": ": € 17,49 bij bol, adviesprijs € 26,99. Dat is € 9,50 lager, ongeveer 35 procent. 251 stenen."
              },
              {
                "set": "77245",
                "name": "Aston Martin Aramco AMR24",
                "text": ": € 17,49 bij bol, adviesprijs € 26,99. Dat is € 9,50 lager, ongeveer 35 procent. 269 stenen."
              },
              {
                "set": "77246",
                "name": "Visa Cash App RB VCARB 01",
                "text": ": € 17,49 bij bol, adviesprijs € 26,99. Dat is € 9,50 lager, ongeveer 35 procent. 248 stenen."
              },
              {
                "set": "77248",
                "name": "BWT Alpine A524",
                "text": ": € 17,49 bij bol, adviesprijs € 26,99. Dat is € 9,50 lager, ongeveer 35 procent. 258 stenen."
              },
              {
                "set": "77249",
                "name": "Williams Racing FW46",
                "text": ": € 17,49 bij bol, adviesprijs € 26,99. Dat is € 9,50 lager, ongeveer 35 procent. 263 stenen."
              },
              {
                "set": "77250",
                "name": "MoneyGram Haas VF-24",
                "text": ": € 17,49 bij bol, adviesprijs € 26,99. Dat is € 9,50 lager, ongeveer 35 procent. 242 stenen."
              },
              {
                "set": "77259",
                "name": "Audi Revolut F1 Team R26",
                "text": ": € 18,99 bij bol, adviesprijs € 27,99. Dat is € 9,00 lager, ongeveer 32 procent. 216 stenen."
              }
            ]
          },
          {
            "h2": "Icons"
          },
          {
            "sets": [
              {
                "set": "10330",
                "name": "McLaren MP4/4 en Ayrton Senna",
                "text": ": € 45,99 bij bol, adviesprijs € 79,99. Dat is € 34,00 lager, ongeveer 43 procent. 693 stenen."
              },
              {
                "set": "10353",
                "name": "Williams Racing FW14B en Nigel Mansell",
                "text": ": € 48,99 bij bol, adviesprijs € 79,99. Dat is € 31,00 lager, ongeveer 39 procent. 799 stenen."
              },
              {
                "set": "11375",
                "name": "Ferrari F2004 en Michael Schumacher",
                "text": ": € 51,99 bij bol, adviesprijs € 89,99. Dat is € 38,00 lager, ongeveer 42 procent. 735 stenen."
              }
            ]
          },
          {
            "h2": "Technic"
          },
          {
            "sets": [
              {
                "set": "42228",
                "name": "McLaren MCL39",
                "text": ": € 128,99 bij bol, adviesprijs € 229,99. Dat is € 101,00 lager, ongeveer 44 procent. 1675 stenen."
              },
              {
                "set": "42171",
                "name": "Mercedes-AMG F1 W14 E Performance",
                "text": ": € 129,99 bij bol, adviesprijs € 219,99. Dat is € 90,00 lager, ongeveer 41 procent. 1642 stenen."
              },
              {
                "set": "42207",
                "name": "Ferrari SF-24",
                "text": ": € 129,99 bij bol, adviesprijs € 229,99. Dat is € 100,00 lager, ongeveer 43 procent. 1361 stenen."
              },
              {
                "set": "42206",
                "name": "Oracle Red Bull Racing RB20",
                "text": ": € 131,99 bij bol, adviesprijs € 229,99. Dat is € 98,00 lager, ongeveer 43 procent. 1639 stenen."
              }
            ]
          },
          {
            "h2": "Helmen, City en Duplo"
          },
          {
            "sets": [
              {
                "set": "43023",
                "name": "McLaren F1 Team: helm van Lando Norris",
                "text": ": € 45,99 bij bol, adviesprijs € 89,99. Dat is € 44,00 lager, ongeveer 49 procent. 793 stenen."
              },
              {
                "set": "43017",
                "name": "McLaren F1 Team: helm van Oscar Piastri",
                "text": ": € 45,99 bij bol, adviesprijs € 89,99. Dat is € 44,00 lager, ongeveer 49 procent. 793 stenen."
              },
              {
                "set": "60445",
                "name": "City F1 truck met RB20 en AMR24",
                "text": ": € 58,49 bij bol, adviesprijs € 99,99. Dat is € 41,50 lager, ongeveer 42 procent. 1086 stenen."
              },
              {
                "set": "10445",
                "name": "Duplo F1 team, racewagens en coureurs",
                "text": ": € 27,99 bij bol, adviesprijs € 44,99. Dat is € 17,00 lager, ongeveer 38 procent. 70 stenen."
              },
              {
                "set": "60464",
                "name": "City F1 Williams Racing en Haas F1 racewagens",
                "text": ": € 13,99 bij bol, adviesprijs € 19,99. Dat is € 6,00 lager, ongeveer 30 procent. 92 stenen."
              }
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De twee McLaren-helmen (43023 en 43017) hadden met ongeveer 49 procent het grootste verschil in procent.",
              "De Technic McLaren MCL39 (42228) had met € 101,00 het grootste verschil in euro.",
              "Bij de vier Technic-wagens kostte een steen tussen 7,7 en 9,6 cent.",
              "Zes van de zeven Speed Champions-wagens kostten precies hetzelfde: € 17,49."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont, en dat is niet altijd de laagste prijs van de voorbije maanden. Prijzen bij bol veranderen vaak, soms binnen een dag, en een dagdeal duurt kort. Alle bedragen komen uit onze prijscontrole van 20 november 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt. Black Friday valt op vrijdag 27 november 2026."
          },
          {
            "go": {
              "text": "Wil je al deze auto’s met de prijzen van alle Belgische shops naast elkaar zien?",
              "label": "Bekijk het overzicht van LEGO-auto’s",
              "path": "/onderwerp/autos"
            }
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-f1-chez-bol-offre-du-jour-20-novembre",
        "title": "Sets LEGO F1 chez bol : l’offre du jour du 20 novembre en prix",
        "summary": "Le 20 novembre 2026, dix-neuf sets LEGO F1 étaient chez bol.com/be de 30 à 49 % sous le prix conseillé. Tous les prix, gamme par gamme.",
        "body": [
          {
            "p": "Le vendredi 20 novembre 2026, bol proposait une offre du jour sur des sets LEGO F1, avec la mention « dernier jour ». Dans nos données de prix de ce jour-là, dix-neuf sets F1 vendus par bol.com/be lui-même se situaient nettement sous le prix conseillé. Vous les trouverez ci-dessous par gamme, avec le prix chez bol, le prix conseillé et la différence. Tous les montants viennent de notre contrôle des prix du 20 novembre 2026."
          },
          {
            "go": {
              "text": "Vous voulez voir toutes ces voitures avec les prix de toutes les boutiques belges côte à côte ?",
              "label": "Voir toutes les voitures LEGO",
              "path": "/onderwerp/autos"
            }
          },
          {
            "h2": "Speed Champions : six fois 17,49 €"
          },
          {
            "sets": [
              {
                "set": "77243",
                "name": "Oracle Red Bull Racing RB20",
                "text": " : 17,49 € chez bol, prix conseillé 26,99 €. Soit 9,50 € de moins, environ 35 pour cent. 251 pièces."
              },
              {
                "set": "77245",
                "name": "Aston Martin Aramco AMR24",
                "text": " : 17,49 € chez bol, prix conseillé 26,99 €. Soit 9,50 € de moins, environ 35 pour cent. 269 pièces."
              },
              {
                "set": "77246",
                "name": "Visa Cash App RB VCARB 01",
                "text": " : 17,49 € chez bol, prix conseillé 26,99 €. Soit 9,50 € de moins, environ 35 pour cent. 248 pièces."
              },
              {
                "set": "77248",
                "name": "BWT Alpine A524",
                "text": " : 17,49 € chez bol, prix conseillé 26,99 €. Soit 9,50 € de moins, environ 35 pour cent. 258 pièces."
              },
              {
                "set": "77249",
                "name": "Williams Racing FW46",
                "text": " : 17,49 € chez bol, prix conseillé 26,99 €. Soit 9,50 € de moins, environ 35 pour cent. 263 pièces."
              },
              {
                "set": "77250",
                "name": "MoneyGram Haas VF-24",
                "text": " : 17,49 € chez bol, prix conseillé 26,99 €. Soit 9,50 € de moins, environ 35 pour cent. 242 pièces."
              },
              {
                "set": "77259",
                "name": "Audi Revolut F1 Team R26",
                "text": " : 18,99 € chez bol, prix conseillé 27,99 €. Soit 9,00 € de moins, environ 32 pour cent. 216 pièces."
              }
            ]
          },
          {
            "h2": "Icons"
          },
          {
            "sets": [
              {
                "set": "10330",
                "name": "McLaren MP4/4 et Ayrton Senna",
                "text": " : 45,99 € chez bol, prix conseillé 79,99 €. Soit 34,00 € de moins, environ 43 pour cent. 693 pièces."
              },
              {
                "set": "10353",
                "name": "Williams Racing FW14B et Nigel Mansell",
                "text": " : 48,99 € chez bol, prix conseillé 79,99 €. Soit 31,00 € de moins, environ 39 pour cent. 799 pièces."
              },
              {
                "set": "11375",
                "name": "Ferrari F2004 et Michael Schumacher",
                "text": " : 51,99 € chez bol, prix conseillé 89,99 €. Soit 38,00 € de moins, environ 42 pour cent. 735 pièces."
              }
            ]
          },
          {
            "h2": "Technic"
          },
          {
            "sets": [
              {
                "set": "42228",
                "name": "McLaren MCL39",
                "text": " : 128,99 € chez bol, prix conseillé 229,99 €. Soit 101,00 € de moins, environ 44 pour cent. 1675 pièces."
              },
              {
                "set": "42171",
                "name": "Mercedes-AMG F1 W14 E Performance",
                "text": " : 129,99 € chez bol, prix conseillé 219,99 €. Soit 90,00 € de moins, environ 41 pour cent. 1642 pièces."
              },
              {
                "set": "42207",
                "name": "Ferrari SF-24",
                "text": " : 129,99 € chez bol, prix conseillé 229,99 €. Soit 100,00 € de moins, environ 43 pour cent. 1361 pièces."
              },
              {
                "set": "42206",
                "name": "Oracle Red Bull Racing RB20",
                "text": " : 131,99 € chez bol, prix conseillé 229,99 €. Soit 98,00 € de moins, environ 43 pour cent. 1639 pièces."
              }
            ]
          },
          {
            "h2": "Casques, City et Duplo"
          },
          {
            "sets": [
              {
                "set": "43023",
                "name": "McLaren F1 Team : casque de Lando Norris",
                "text": " : 45,99 € chez bol, prix conseillé 89,99 €. Soit 44,00 € de moins, environ 49 pour cent. 793 pièces."
              },
              {
                "set": "43017",
                "name": "McLaren F1 Team : casque d’Oscar Piastri",
                "text": " : 45,99 € chez bol, prix conseillé 89,99 €. Soit 44,00 € de moins, environ 49 pour cent. 793 pièces."
              },
              {
                "set": "60445",
                "name": "City camion F1 avec RB20 et AMR24",
                "text": " : 58,49 € chez bol, prix conseillé 99,99 €. Soit 41,50 € de moins, environ 42 pour cent. 1086 pièces."
              },
              {
                "set": "10445",
                "name": "Duplo équipe F1, voitures de course et pilotes",
                "text": " : 27,99 € chez bol, prix conseillé 44,99 €. Soit 17,00 € de moins, environ 38 pour cent. 70 pièces."
              },
              {
                "set": "60464",
                "name": "City F1 voitures Williams Racing et Haas F1",
                "text": " : 13,99 € chez bol, prix conseillé 19,99 €. Soit 6,00 € de moins, environ 30 pour cent. 92 pièces."
              }
            ]
          },
          {
            "h2": "Ce qui frappe"
          },
          {
            "ul": [
              "Les deux casques McLaren (43023 et 43017) avaient, avec environ 49 pour cent, la plus grande différence en pourcentage.",
              "La Technic McLaren MCL39 (42228) avait, avec 101,00 €, la plus grande différence en euros.",
              "Pour les quatre voitures Technic, une pièce coûtait entre 7,7 et 9,6 centimes.",
              "Six des sept voitures Speed Champions coûtaient exactement le même prix : 17,49 €."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set, qui n’est pas toujours le prix le plus bas des derniers mois. Les prix chez bol changent souvent, parfois en une journée, et une offre du jour est brève. Tous les montants viennent de notre contrôle des prix du 20 novembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel dans la boutique avant de commander. Le Black Friday tombe le vendredi 27 novembre 2026."
          },
          {
            "go": {
              "text": "Vous voulez voir toutes ces voitures avec les prix de toutes les boutiques belges côte à côte ?",
              "label": "Voir toutes les voitures LEGO",
              "path": "/onderwerp/autos"
            }
          }
        ]
      },
      de: {
        "slug": "lego-f1-sets-bei-bol-tagesangebot-20-november",
        "title": "LEGO-F1-Sets bei bol: das Tagesangebot vom 20. November in Preisen",
        "summary": "Am 20. November 2026 lagen neunzehn LEGO-F1-Sets bei bol.com/be 30 bis 49 Prozent unter der Preisempfehlung. Alle Preise auf einen Blick, Reihe für Reihe.",
        "body": [
          {
            "p": "Am Freitag, 20. November 2026, hatte bol ein Tagesangebot für LEGO-F1-Sets, als letzter Tag gekennzeichnet. In unseren Preisdaten von diesem Tag lagen neunzehn F1-Sets, die bol.com/be selbst verkauft, deutlich unter der Preisempfehlung. Unten stehen sie nach Reihe sortiert, mit dem bol-Preis, der Preisempfehlung und dem Unterschied. Alle Beträge stammen aus unserer Preisprüfung vom 20. November 2026."
          },
          {
            "go": {
              "text": "Möchtest du all diese Autos nebeneinander sehen, mit den Preisen aller belgischen Shops?",
              "label": "Alle LEGO-Autos ansehen",
              "path": "/onderwerp/autos"
            }
          },
          {
            "h2": "Speed Champions: sechsmal 17,49 €"
          },
          {
            "sets": [
              {
                "set": "77243",
                "name": "Oracle Red Bull Racing RB20",
                "text": ": 17,49 € bei bol, Preisempfehlung 26,99 €. Das sind 9,50 € weniger, etwa 35 Prozent. 251 Teile."
              },
              {
                "set": "77245",
                "name": "Aston Martin Aramco AMR24",
                "text": ": 17,49 € bei bol, Preisempfehlung 26,99 €. Das sind 9,50 € weniger, etwa 35 Prozent. 269 Teile."
              },
              {
                "set": "77246",
                "name": "Visa Cash App RB VCARB 01",
                "text": ": 17,49 € bei bol, Preisempfehlung 26,99 €. Das sind 9,50 € weniger, etwa 35 Prozent. 248 Teile."
              },
              {
                "set": "77248",
                "name": "BWT Alpine A524",
                "text": ": 17,49 € bei bol, Preisempfehlung 26,99 €. Das sind 9,50 € weniger, etwa 35 Prozent. 258 Teile."
              },
              {
                "set": "77249",
                "name": "Williams Racing FW46",
                "text": ": 17,49 € bei bol, Preisempfehlung 26,99 €. Das sind 9,50 € weniger, etwa 35 Prozent. 263 Teile."
              },
              {
                "set": "77250",
                "name": "MoneyGram Haas VF-24",
                "text": ": 17,49 € bei bol, Preisempfehlung 26,99 €. Das sind 9,50 € weniger, etwa 35 Prozent. 242 Teile."
              },
              {
                "set": "77259",
                "name": "Audi Revolut F1 Team R26",
                "text": ": 18,99 € bei bol, Preisempfehlung 27,99 €. Das sind 9,00 € weniger, etwa 32 Prozent. 216 Teile."
              }
            ]
          },
          {
            "h2": "Icons"
          },
          {
            "sets": [
              {
                "set": "10330",
                "name": "McLaren MP4/4 und Ayrton Senna",
                "text": ": 45,99 € bei bol, Preisempfehlung 79,99 €. Das sind 34,00 € weniger, etwa 43 Prozent. 693 Teile."
              },
              {
                "set": "10353",
                "name": "Williams Racing FW14B und Nigel Mansell",
                "text": ": 48,99 € bei bol, Preisempfehlung 79,99 €. Das sind 31,00 € weniger, etwa 39 Prozent. 799 Teile."
              },
              {
                "set": "11375",
                "name": "Ferrari F2004 und Michael Schumacher",
                "text": ": 51,99 € bei bol, Preisempfehlung 89,99 €. Das sind 38,00 € weniger, etwa 42 Prozent. 735 Teile."
              }
            ]
          },
          {
            "h2": "Technic"
          },
          {
            "sets": [
              {
                "set": "42228",
                "name": "McLaren MCL39",
                "text": ": 128,99 € bei bol, Preisempfehlung 229,99 €. Das sind 101,00 € weniger, etwa 44 Prozent. 1675 Teile."
              },
              {
                "set": "42171",
                "name": "Mercedes-AMG F1 W14 E Performance",
                "text": ": 129,99 € bei bol, Preisempfehlung 219,99 €. Das sind 90,00 € weniger, etwa 41 Prozent. 1642 Teile."
              },
              {
                "set": "42207",
                "name": "Ferrari SF-24",
                "text": ": 129,99 € bei bol, Preisempfehlung 229,99 €. Das sind 100,00 € weniger, etwa 43 Prozent. 1361 Teile."
              },
              {
                "set": "42206",
                "name": "Oracle Red Bull Racing RB20",
                "text": ": 131,99 € bei bol, Preisempfehlung 229,99 €. Das sind 98,00 € weniger, etwa 43 Prozent. 1639 Teile."
              }
            ]
          },
          {
            "h2": "Helme, City und DUPLO"
          },
          {
            "sets": [
              {
                "set": "43023",
                "name": "McLaren F1 Team: Helm von Lando Norris",
                "text": ": 45,99 € bei bol, Preisempfehlung 89,99 €. Das sind 44,00 € weniger, etwa 49 Prozent. 793 Teile."
              },
              {
                "set": "43017",
                "name": "McLaren F1 Team: Helm von Oscar Piastri",
                "text": ": 45,99 € bei bol, Preisempfehlung 89,99 €. Das sind 44,00 € weniger, etwa 49 Prozent. 793 Teile."
              },
              {
                "set": "60445",
                "name": "City F1 Truck mit RB20 und AMR24",
                "text": ": 58,49 € bei bol, Preisempfehlung 99,99 €. Das sind 41,50 € weniger, etwa 42 Prozent. 1086 Teile."
              },
              {
                "set": "10445",
                "name": "DUPLO F1 Team Rennwagen und Fahrer",
                "text": ": 27,99 € bei bol, Preisempfehlung 44,99 €. Das sind 17,00 € weniger, etwa 38 Prozent. 70 Teile."
              },
              {
                "set": "60464",
                "name": "City F1 Rennwagen von Williams Racing und Haas F1",
                "text": ": 13,99 € bei bol, Preisempfehlung 19,99 €. Das sind 6,00 € weniger, etwa 30 Prozent. 92 Teile."
              }
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Die beiden McLaren-Helme (43023 und 43017) hatten den größten Unterschied in Prozent, etwa 49 Prozent.",
              "Der Technic McLaren MCL39 (42228) hatte den größten Unterschied in Euro: 101,00 €.",
              "Bei den vier Technic-Autos kostete ein Teil zwischen 7,7 und 9,6 Cent.",
              "Sechs der sieben Speed-Champions-Autos kosteten genau gleich viel: 17,49 €."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Das ist nicht immer der niedrigste Preis der letzten Monate. Die Preise bei bol ändern sich oft, manchmal innerhalb eines Tages, und ein Tagesangebot ist kurz. Alle Beträge stammen aus unserer Preisprüfung vom 20. November 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst. Black Friday fällt auf Freitag, den 27. November 2026."
          },
          {
            "go": {
              "text": "Möchtest du all diese Autos nebeneinander sehen, mit den Preisen aller belgischen Shops?",
              "label": "Alle LEGO-Autos ansehen",
              "path": "/onderwerp/autos"
            }
          }
        ]
      },
      "en": {
        "slug": "lego-f1-sets-at-bol-deal-of-the-day-20-november",
        "title": "LEGO F1 sets at bol: the 20 November deal of the day in prices",
        "summary": "On 20 November 2026, nineteen LEGO F1 sets at bol.com/be sat 30 to 49 percent below the recommended price. All prices in one place, range by range.",
        "body": [
          {
            "p": "On Friday 20 November 2026, bol ran a deal of the day on LEGO F1 sets, marked as the last day. In our price data from that day, nineteen F1 sets sold by bol.com/be itself sat well below the recommended price. They are listed below by range, with the bol price, the recommended price and the difference. All amounts come from our price check of 20 November 2026."
          },
          {
            "go": {
              "text": "Want to see all these cars side by side with the prices of every Belgian shop?",
              "label": "See all LEGO cars",
              "path": "/onderwerp/autos"
            }
          },
          {
            "h2": "Speed Champions: six times €17.49"
          },
          {
            "sets": [
              {
                "set": "77243",
                "name": "Oracle Red Bull Racing RB20",
                "text": ": €17.49 at bol, recommended price €26.99. That is €9.50 lower, about 35 percent. 251 pieces."
              },
              {
                "set": "77245",
                "name": "Aston Martin Aramco AMR24",
                "text": ": €17.49 at bol, recommended price €26.99. That is €9.50 lower, about 35 percent. 269 pieces."
              },
              {
                "set": "77246",
                "name": "Visa Cash App RB VCARB 01",
                "text": ": €17.49 at bol, recommended price €26.99. That is €9.50 lower, about 35 percent. 248 pieces."
              },
              {
                "set": "77248",
                "name": "BWT Alpine A524",
                "text": ": €17.49 at bol, recommended price €26.99. That is €9.50 lower, about 35 percent. 258 pieces."
              },
              {
                "set": "77249",
                "name": "Williams Racing FW46",
                "text": ": €17.49 at bol, recommended price €26.99. That is €9.50 lower, about 35 percent. 263 pieces."
              },
              {
                "set": "77250",
                "name": "MoneyGram Haas VF-24",
                "text": ": €17.49 at bol, recommended price €26.99. That is €9.50 lower, about 35 percent. 242 pieces."
              },
              {
                "set": "77259",
                "name": "Audi Revolut F1 Team R26",
                "text": ": €18.99 at bol, recommended price €27.99. That is €9.00 lower, about 32 percent. 216 pieces."
              }
            ]
          },
          {
            "h2": "Icons"
          },
          {
            "sets": [
              {
                "set": "10330",
                "name": "McLaren MP4/4 and Ayrton Senna",
                "text": ": €45.99 at bol, recommended price €79.99. That is €34.00 lower, about 43 percent. 693 pieces."
              },
              {
                "set": "10353",
                "name": "Williams Racing FW14B and Nigel Mansell",
                "text": ": €48.99 at bol, recommended price €79.99. That is €31.00 lower, about 39 percent. 799 pieces."
              },
              {
                "set": "11375",
                "name": "Ferrari F2004 and Michael Schumacher",
                "text": ": €51.99 at bol, recommended price €89.99. That is €38.00 lower, about 42 percent. 735 pieces."
              }
            ]
          },
          {
            "h2": "Technic"
          },
          {
            "sets": [
              {
                "set": "42228",
                "name": "McLaren MCL39",
                "text": ": €128.99 at bol, recommended price €229.99. That is €101.00 lower, about 44 percent. 1675 pieces."
              },
              {
                "set": "42171",
                "name": "Mercedes-AMG F1 W14 E Performance",
                "text": ": €129.99 at bol, recommended price €219.99. That is €90.00 lower, about 41 percent. 1642 pieces."
              },
              {
                "set": "42207",
                "name": "Ferrari SF-24",
                "text": ": €129.99 at bol, recommended price €229.99. That is €100.00 lower, about 43 percent. 1361 pieces."
              },
              {
                "set": "42206",
                "name": "Oracle Red Bull Racing RB20",
                "text": ": €131.99 at bol, recommended price €229.99. That is €98.00 lower, about 43 percent. 1639 pieces."
              }
            ]
          },
          {
            "h2": "Helmets, City and Duplo"
          },
          {
            "sets": [
              {
                "set": "43023",
                "name": "McLaren F1 Team: helmet of Lando Norris",
                "text": ": €45.99 at bol, recommended price €89.99. That is €44.00 lower, about 49 percent. 793 pieces."
              },
              {
                "set": "43017",
                "name": "McLaren F1 Team: helmet of Oscar Piastri",
                "text": ": €45.99 at bol, recommended price €89.99. That is €44.00 lower, about 49 percent. 793 pieces."
              },
              {
                "set": "60445",
                "name": "City F1 truck with RB20 and AMR24",
                "text": ": €58.49 at bol, recommended price €99.99. That is €41.50 lower, about 42 percent. 1086 pieces."
              },
              {
                "set": "10445",
                "name": "Duplo F1 team race cars and drivers",
                "text": ": €27.99 at bol, recommended price €44.99. That is €17.00 lower, about 38 percent. 70 pieces."
              },
              {
                "set": "60464",
                "name": "City F1 Williams Racing and Haas F1 race cars",
                "text": ": €13.99 at bol, recommended price €19.99. That is €6.00 lower, about 30 percent. 92 pieces."
              }
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The two McLaren helmets (43023 and 43017) had the biggest difference in percent, about 49 percent.",
              "The Technic McLaren MCL39 (42228) had the biggest difference in euros: €101.00.",
              "For the four Technic cars, a piece cost between 7.7 and 9.6 cents.",
              "Six of the seven Speed Champions cars cost exactly the same: €17.49."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price bol shows for the set, which is not always the lowest price of recent months. Prices at bol change often, sometimes within a day, and a deal of the day is short. All amounts come from our price check of 20 November 2026 at bol.com/be. Always check the current price at the shop before you order. Black Friday falls on Friday 27 November 2026."
          },
          {
            "go": {
              "text": "Want to see all these cars side by side with the prices of every Belgian shop?",
              "label": "See all LEGO cars",
              "path": "/onderwerp/autos"
            }
          }
        ]
      }
    }
  },
  {
    "id": "technic-gifts-2026-11-20",
    "published": "2026-11-20T07:58:00.000Z",
    "updated": "2026-11-20T07:58:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-technic-sets-bij-bol-prijs-per-steen-20-november",
        "title": "LEGO Technic bij bol: vijf sets van 7 tot 18 jaar met prijs per steen",
        "summary": "Vijf LEGO Technic-sets bij bol.com/be van € 27,99 tot € 139,00, met stenen, leeftijd en prijs per steen. Prijzen van de controle van 20 november 2026.",
        "body": [
          {
            "p": "Met Sinterklaas en kerst in zicht zetten we vijf LEGO Technic-sets op een rij, van klein naar groot, met de leeftijd die LEGO erbij vermeldt. Bol.com/be verkoopt ze alle vijf zelf. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending. Sets uit onze eerdere artikels laten we weg."
          },
          {
            "h2": "Technic Monster Jam Thunderroarus pull-back truck (42200): ongeveer € 0,12 per steen"
          },
          {
            "p": "Een truck met 232 stenen, vanaf 7 jaar. Hij kost € 27,99 bij bol en dat is ook de adviesprijs. Boven € 25 is de verzending gratis."
          },
          {
            "h2": "Technic Ducati Desmo450 MX Factory Motor (42238): ongeveer € 0,09 per steen"
          },
          {
            "p": "Een crossmotor van 457 stenen, vanaf 10 jaar. Hij kost € 38,99 bij bol, adviesprijs € 49,99. Dat is € 11,00 lager, ongeveer 22 procent."
          },
          {
            "h2": "Technic Ford Bronco SUV (42213): ongeveer € 0,04 per steen"
          },
          {
            "p": "Een SUV van 943 stenen, vanaf 9 jaar. Hij kost € 41,99 bij bol, adviesprijs € 59,99. Dat is € 18,00 lager, ongeveer 30 procent. Daarmee heeft hij de laagste prijs per steen van de vijf."
          },
          {
            "h2": "Technic Volvo FMX-truck en EC230 elektrische graafmachine (42175): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een truck met graafmachine van 2.274 stenen, vanaf 10 jaar. Hij kost € 139,00 bij bol, adviesprijs € 199,99. Dat is € 60,99 lager, ongeveer 30 procent."
          },
          {
            "h2": "Technic 2022 Ford GT (42154): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een sportwagen van 1.468 stenen, vanaf 18 jaar. Hij kost € 86,31 bij bol, adviesprijs € 119,99. Dat is € 33,68 lager, ongeveer 28 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 20 november 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-technic-chez-bol-prix-par-brique-20-novembre",
        "title": "LEGO Technic chez bol : cinq sets de 7 à 18 ans avec prix par brique",
        "summary": "Cinq sets LEGO Technic chez bol.com/be de 27,99 € à 139,00 €, avec briques, âge et prix par brique. Prix du contrôle du 20 novembre 2026.",
        "body": [
          {
            "p": "La Saint-Nicolas et Noël approchent : voici cinq sets LEGO Technic, du plus petit au plus grand, avec l’âge indiqué par LEGO. Bol.com/be les vend tous les cinq lui-même. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison. Nous avons écarté les sets de nos articles précédents."
          },
          {
            "h2": "Technic Monster Jam Thunderroarus pull-back truck (42200) : environ 0,12 € par brique"
          },
          {
            "p": "Un camion de 232 briques, dès 7 ans. Il coûte 27,99 € chez bol, ce qui est aussi le prix conseillé. Au-dessus de 25 €, la livraison est gratuite."
          },
          {
            "h2": "Technic Ducati Desmo450 MX Factory (42238) : environ 0,09 € par brique"
          },
          {
            "p": "Une moto de cross de 457 briques, dès 10 ans. Elle coûte 38,99 € chez bol, prix conseillé 49,99 €. Soit 11,00 € de moins, environ 22 pour cent."
          },
          {
            "h2": "Technic Ford Bronco SUV (42213) : environ 0,04 € par brique"
          },
          {
            "p": "Un SUV de 943 briques, dès 9 ans. Il coûte 41,99 € chez bol, prix conseillé 59,99 €. Soit 18,00 € de moins, environ 30 pour cent. C’est le prix par brique le plus bas des cinq."
          },
          {
            "h2": "Technic Volvo FMX et pelleteuse électrique EC230 (42175) : environ 0,06 € par brique"
          },
          {
            "p": "Un camion avec pelleteuse de 2 274 briques, dès 10 ans. Il coûte 139,00 € chez bol, prix conseillé 199,99 €. Soit 60,99 € de moins, environ 30 pour cent."
          },
          {
            "h2": "Technic Ford GT 2022 (42154) : environ 0,06 € par brique"
          },
          {
            "p": "Une voiture de sport de 1 468 briques, dès 18 ans. Elle coûte 86,31 € chez bol, prix conseillé 119,99 €. Soit 33,68 € de moins, environ 28 pour cent."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set. Les prix changent souvent, parfois en une journée. Tous les montants proviennent de notre contrôle du 20 novembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel dans la boutique avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-technic-sets-bei-bol-preis-pro-teil-20-november",
        "title": "LEGO Technic bei bol: fünf Sets von 7 bis 18 Jahren mit Preis pro Teil",
        "summary": "Fünf LEGO-Technic-Sets bei bol.com/be von 27,99 € bis 139,00 €, mit Teilezahl, Alter und Preis pro Teil. Preise aus der Prüfung vom 20. November 2026.",
        "body": [
          {
            "p": "Mit Nikolaus und Weihnachten vor der Tür stellen wir fünf LEGO-Technic-Sets von klein bis groß vor, jeweils mit dem Alter, das LEGO angibt. bol.com/be verkauft alle fünf selbst. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl, ohne Versand. Sets aus unseren früheren Artikeln haben wir weggelassen."
          },
          {
            "h2": "Technic Monster Jam Thunderroarus Truck mit Rückziehmotor (42200): etwa 0,12 € pro Teil"
          },
          {
            "p": "Ein Truck mit 232 Teilen, ab 7 Jahren. Er kostet 27,99 € bei bol, das ist auch die Preisempfehlung. Über 25 € ist der Versand kostenlos."
          },
          {
            "h2": "Technic Ducati Desmo450 MX Factory Motorrad (42238): etwa 0,09 € pro Teil"
          },
          {
            "p": "Ein Motocross-Motorrad mit 457 Teilen, ab 10 Jahren. Es kostet 38,99 € bei bol, Preisempfehlung 49,99 €. Das sind 11,00 € weniger, etwa 22 Prozent."
          },
          {
            "h2": "Technic Ford Bronco SUV (42213): etwa 0,04 € pro Teil"
          },
          {
            "p": "Ein SUV mit 943 Teilen, ab 9 Jahren. Er kostet 41,99 € bei bol, Preisempfehlung 59,99 €. Das sind 18,00 € weniger, etwa 30 Prozent. Er hat den niedrigsten Preis pro Teil der fünf."
          },
          {
            "h2": "Technic Volvo FMX Lkw mit EC230 Electric Raupenbagger (42175): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Lkw mit Bagger und 2.274 Teilen, ab 10 Jahren. Er kostet 139,00 € bei bol, Preisempfehlung 199,99 €. Das sind 60,99 € weniger, etwa 30 Prozent."
          },
          {
            "h2": "Technic 2022 Ford GT (42154): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Sportwagen mit 1.468 Teilen, ab 18 Jahren. Er kostet 86,31 € bei bol, Preisempfehlung 119,99 €. Das sind 33,68 € weniger, etwa 28 Prozent."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 20. November 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-technic-sets-at-bol-price-per-brick-20-november",
        "title": "LEGO Technic at bol: five sets from age 7 to 18 with price per brick",
        "summary": "Five LEGO Technic sets at bol.com/be from €27.99 to €139.00, with bricks, age and price per brick. Prices from the check of 20 November 2026.",
        "body": [
          {
            "p": "With Saint Nicholas Day and Christmas on the way, here are five LEGO Technic sets from small to large, with the age LEGO gives for each. Bol.com/be sells all five itself. The price per brick is the set price divided by the number of bricks, without shipping. We left out sets from our earlier articles."
          },
          {
            "h2": "Technic Monster Jam Thunderroarus pull-back truck (42200): about €0.12 per brick"
          },
          {
            "p": "A truck with 232 bricks, from age 7. It costs €27.99 at bol, which is also the recommended price. Above €25 shipping is free."
          },
          {
            "h2": "Technic Ducati Desmo450 MX Factory Motorcycle (42238): about €0.09 per brick"
          },
          {
            "p": "A motocross bike with 457 bricks, from age 10. It costs €38.99 at bol, recommended price €49.99. That is €11.00 lower, about 22 percent."
          },
          {
            "h2": "Technic Ford Bronco SUV (42213): about €0.04 per brick"
          },
          {
            "p": "An SUV with 943 bricks, from age 9. It costs €41.99 at bol, recommended price €59.99. That is €18.00 lower, about 30 percent. It has the lowest price per brick of the five."
          },
          {
            "h2": "Technic Volvo FMX truck and EC230 electric excavator (42175): about €0.06 per brick"
          },
          {
            "p": "A truck with excavator and 2,274 bricks, from age 10. It costs €139.00 at bol, recommended price €199.99. That is €60.99 lower, about 30 percent."
          },
          {
            "h2": "Technic 2022 Ford GT (42154): about €0.06 per brick"
          },
          {
            "p": "A sports car with 1,468 bricks, from age 18. It costs €86.31 at bol, recommended price €119.99. That is €33.68 lower, about 28 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price that bol shows for the set. Prices change often, sometimes within a day. All amounts come from our price check of 20 November 2026 at bol.com/be. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "black-friday-2026-11-23",
    "published": "2026-11-23T07:00:00.000Z",
    "updated": "2026-11-23T07:00:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-black-friday-2026-wat-is-echt-scherp",
        "title": "LEGO Black Friday 2026: wat is echt scherp?",
        "summary": "Black Friday valt op 27 november. Tien LEGO-sets die bij bol nu al op hun laagste prijs sinds onze metingen staan, en zo beoordeel je een Black Friday-prijs.",
        "body": [
          {
            "p": "Black Friday valt op vrijdag 27 november 2026 en de LEGO-actie loopt tot en met Cyber Monday op 30 november. Welke sets in prijs dalen en welke cadeaus je bij je bestelling krijgt, maakte LEGO nog niet bekend. Wie slim wil kopen, kijkt dus best nu al welke prijzen bij bol echt laag zijn."
          },
          {
            "h2": "Wat LEGO bevestigde"
          },
          {
            "p": "Volgens de Black Friday-pagina van LEGO loopt de actie van vrijdag 27 november tot en met maandag 30 november, met kortingen, cadeaus bij je aankoop en meer. Het Insiders-weekend met exclusieve aanbiedingen voor Insiders-leden valt op 21 en 22 november. Vorig jaar liep de actie van 28 november tot en met 1 december."
          },
          {
            "h2": "Wat onze prijzen nu al laten zien"
          },
          {
            "p": "Sinds 19 oktober volgen we de prijzen van 657 LEGO-sets bij bol. Op 22 november staan er 55 sets op hun laagste prijs sinds we meten en minstens 10 procent onder hun gewone prijs. Met gewone prijs bedoelen we de middelste prijs uit onze eigen metingen sinds 19 oktober. Dat is niet de adviesprijs van LEGO en ook niet de doorgestreepte prijs op bol."
          },
          {
            "h2": "Tien sets om mee te beginnen"
          },
          {
            "sets": [
              {
                "set": "21590",
                "name": "De Wither-strijd",
                "text": ": € 37,39 bij bol op 22 november, gewone prijs € 53,99. Dat is 31 procent lager."
              },
              {
                "set": "75409",
                "name": "Jango Fetts Firespray-ruimteschip",
                "text": ": € 210,00 bij bol op 22 november, gewone prijs € 275,40. Dat is 24 procent lager."
              },
              {
                "set": "75440",
                "name": "AT-AT Walker",
                "text": ": € 37,09 bij bol op 22 november, gewone prijs € 47,60. Dat is 22 procent lager."
              },
              {
                "set": "75452",
                "name": "BB-8 (The Force Awakens)",
                "text": ": € 49,69 bij bol op 22 november, gewone prijs € 63,14. Dat is 21 procent lager."
              },
              {
                "set": "21061",
                "name": "Notre-Dame van Parijs",
                "text": ": € 134,99 bij bol op 22 november, gewone prijs € 169,98. Dat is 21 procent lager."
              },
              {
                "set": "76339",
                "name": "The Fantastic Four H.E.R.B.I.E.",
                "text": ": € 47,99 bij bol op 22 november, gewone prijs € 59,95. Dat is 20 procent lager."
              },
              {
                "set": "75456",
                "name": "LEGO Star Wars Adventskalender 2026",
                "text": ": € 21,99 bij bol op 22 november, gewone prijs € 26,99. Dat is 19 procent lager."
              },
              {
                "set": "21060",
                "name": "Kasteel Himeji",
                "text": ": € 95,99 bij bol op 22 november, gewone prijs € 119,00. Dat is 19 procent lager."
              },
              {
                "set": "42698",
                "name": "LEGO Friends Adventskalender 2026",
                "text": ": € 17,99 bij bol op 22 november, gewone prijs € 21,99. Dat is 18 procent lager."
              },
              {
                "set": "75367",
                "name": "Venator-klasse Republic aanvalskruiser",
                "text": ": € 449,99 bij bol op 22 november, gewone prijs € 540,60. Dat is 17 procent lager."
              }
            ]
          },
          {
            "p": "Prijzen van 22 november 2026 bij bol.com/be, inclusief btw. Ze veranderen vaak, soms binnen een dag. Kijk dus altijd naar de actuele prijs bij bol."
          },
          {
            "h2": "Zo koop je slim tijdens Black Friday"
          },
          {
            "p": "Leg het lijstje met prijzen van vandaag naast de prijzen van 27 november. Een korting is pas een korting als de prijs lager is dan wat hij daarvoor was."
          },
          {
            "p": "Staat een set bij bol al op zijn laagste prijs, dan moet LEGO op Black Friday echt iets extra's bieden om dat te verslaan, bijvoorbeeld een cadeau bij je bestelling. Zonder zo'n extraatje is wachten niet altijd de slimste keuze."
          },
          {
            "src": [
              {
                "label": "LEGO: Black Friday 2026",
                "url": "https://www.lego.com/en-ca/black-friday"
              },
              {
                "label": "LEGO: Insiders Weekend 2026",
                "url": "https://www.lego.com/en-ca/vip-weekend-deals"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "lego-black-friday-2026-quels-prix-sont-vraiment-bas",
        "title": "LEGO Black Friday 2026 : quels prix sont vraiment bas ?",
        "summary": "Le Black Friday tombe le 27 novembre. Dix sets LEGO déjà à leur prix le plus bas chez bol depuis nos relevés, et comment juger un prix de Black Friday.",
        "body": [
          {
            "p": "Le Black Friday tombe le vendredi 27 novembre 2026 et l’action LEGO dure jusqu’au Cyber Monday du 30 novembre. LEGO n’a pas encore annoncé quels sets baisseront ni quels cadeaux accompagneront votre commande. Si vous voulez acheter malin, regardez dès maintenant quels prix sont vraiment bas chez bol."
          },
          {
            "h2": "Ce que LEGO a confirmé"
          },
          {
            "p": "Selon la page Black Friday de LEGO, l’action court du vendredi 27 au lundi 30 novembre, avec des réductions, des cadeaux à l’achat et plus encore. Le week-end Insiders, avec des offres exclusives pour les membres Insiders, a lieu les 21 et 22 novembre. L’an dernier, l’action allait du 28 novembre au 1er décembre."
          },
          {
            "h2": "Ce que nos prix montrent déjà"
          },
          {
            "p": "Depuis le 19 octobre, nous suivons les prix de 657 sets LEGO chez bol. Au 22 novembre, 55 sets sont à leur prix le plus bas depuis nos relevés et au moins 10 pour cent sous leur prix habituel. Par prix habituel, nous entendons le prix médian de nos propres relevés depuis le 19 octobre. Ce n’est ni le prix conseillé par LEGO ni le prix barré chez bol."
          },
          {
            "h2": "Dix sets pour commencer"
          },
          {
            "sets": [
              {
                "set": "21590",
                "name": "La bataille du Wither",
                "text": " : 37,39 € chez bol le 22 novembre, prix habituel 53,99 €. Soit 31 pour cent de moins."
              },
              {
                "set": "75409",
                "name": "Le vaisseau Firespray de Jango Fett",
                "text": " : 210,00 € chez bol le 22 novembre, prix habituel 275,40 €. Soit 24 pour cent de moins."
              },
              {
                "set": "75440",
                "name": "AT-AT Walker",
                "text": " : 37,09 € chez bol le 22 novembre, prix habituel 47,60 €. Soit 22 pour cent de moins."
              },
              {
                "set": "75452",
                "name": "BB-8 (The Force Awakens)",
                "text": " : 49,69 € chez bol le 22 novembre, prix habituel 63,14 €. Soit 21 pour cent de moins."
              },
              {
                "set": "21061",
                "name": "Notre-Dame de Paris",
                "text": " : 134,99 € chez bol le 22 novembre, prix habituel 169,98 €. Soit 21 pour cent de moins."
              },
              {
                "set": "76339",
                "name": "Les Quatre Fantastiques H.E.R.B.I.E.",
                "text": " : 47,99 € chez bol le 22 novembre, prix habituel 59,95 €. Soit 20 pour cent de moins."
              },
              {
                "set": "75456",
                "name": "Calendrier de l’Avent LEGO Star Wars 2026",
                "text": " : 21,99 € chez bol le 22 novembre, prix habituel 26,99 €. Soit 19 pour cent de moins."
              },
              {
                "set": "21060",
                "name": "Château de Himeji",
                "text": " : 95,99 € chez bol le 22 novembre, prix habituel 119,00 €. Soit 19 pour cent de moins."
              },
              {
                "set": "42698",
                "name": "Calendrier de l’Avent LEGO Friends 2026",
                "text": " : 17,99 € chez bol le 22 novembre, prix habituel 21,99 €. Soit 18 pour cent de moins."
              },
              {
                "set": "75367",
                "name": "Croiseur d’attaque de la République classe Venator",
                "text": " : 449,99 € chez bol le 22 novembre, prix habituel 540,60 €. Soit 17 pour cent de moins."
              }
            ]
          },
          {
            "p": "Prix du 22 novembre 2026 chez bol.com/be, TVA comprise. Ils changent souvent, parfois en une journée. Regardez donc toujours le prix actuel chez bol."
          },
          {
            "h2": "Comment acheter malin pendant le Black Friday"
          },
          {
            "p": "Posez votre liste de prix d’aujourd’hui à côté des prix du 27 novembre. Une réduction n’en est une que si le prix est plus bas que ce qu’il était avant."
          },
          {
            "p": "Si un set est déjà à son prix le plus bas chez bol, LEGO devra offrir un vrai plus le jour du Black Friday pour faire mieux, par exemple un cadeau avec votre commande. Sans ce petit plus, attendre n’est pas toujours le meilleur choix."
          },
          {
            "src": [
              {
                "label": "LEGO: Black Friday 2026",
                "url": "https://www.lego.com/en-ca/black-friday"
              },
              {
                "label": "LEGO: Insiders Weekend 2026",
                "url": "https://www.lego.com/en-ca/vip-weekend-deals"
              }
            ]
          }
        ]
      },
      de: {
        "slug": "lego-black-friday-2026-welche-preise-wirklich-gut-sind",
        "title": "LEGO Black Friday 2026: Welche Preise sind wirklich gut?",
        "summary": "Black Friday ist am 27. November. Zehn LEGO-Sets bei bol schon auf dem tiefsten Preis seit Beginn unserer Messungen, und wie du einen Black-Friday-Preis beurteilst.",
        "body": [
          {
            "p": "Black Friday fällt auf Freitag, den 27. November 2026, und die LEGO-Aktion läuft bis Cyber Monday am 30. November. LEGO hat noch nicht gesagt, welche Sets günstiger werden oder welche Geschenke es zur Bestellung gibt. Willst du clever kaufen, hilft es, schon jetzt zu sehen, welche Preise bei bol wirklich niedrig sind."
          },
          {
            "h2": "Was LEGO bestätigt hat"
          },
          {
            "p": "Laut der Black-Friday-Seite von LEGO läuft die Aktion von Freitag, 27., bis Montag, 30. November, mit Rabatten, Geschenken zum Einkauf und mehr. Das Insiders Weekend mit exklusiven Angeboten für Insiders-Mitglieder findet am 21. und 22. November statt. Letztes Jahr lief die Aktion vom 28. November bis 1. Dezember."
          },
          {
            "h2": "Was unsere Preise schon zeigen"
          },
          {
            "p": "Seit dem 19. Oktober verfolgen wir die Preise von 657 LEGO-Sets bei bol. Am 22. November liegen 55 Sets auf ihrem tiefsten Preis seit Beginn unserer Messungen und mindestens 10 Prozent unter ihrem üblichen Preis. Mit üblichem Preis meinen wir den mittleren Preis aus unseren eigenen Messungen seit dem 19. Oktober. Das ist weder die Preisempfehlung von LEGO noch der durchgestrichene Preis bei bol."
          },
          {
            "h2": "Zehn Sets für den Anfang"
          },
          {
            "sets": [
              {
                "set": "21590",
                "name": "Das Duell mit dem Wither",
                "text": ": 37,39 € bei bol am 22. November, üblicher Preis 53,99 €. Das sind 31 Prozent weniger."
              },
              {
                "set": "75409",
                "name": "Jango Fetts Firespray-Raumschiff",
                "text": ": 210,00 € bei bol am 22. November, üblicher Preis 275,40 €. Das sind 24 Prozent weniger."
              },
              {
                "set": "75440",
                "name": "AT-AT",
                "text": ": 37,09 € bei bol am 22. November, üblicher Preis 47,60 €. Das sind 22 Prozent weniger."
              },
              {
                "set": "75452",
                "name": "BB-8 (Das Erwachen der Macht)",
                "text": ": 49,69 € bei bol am 22. November, üblicher Preis 63,14 €. Das sind 21 Prozent weniger."
              },
              {
                "set": "21061",
                "name": "Notre-Dame de Paris",
                "text": ": 134,99 € bei bol am 22. November, üblicher Preis 169,98 €. Das sind 21 Prozent weniger."
              },
              {
                "set": "76339",
                "name": "Die Fantastischen Vier: H.E.R.B.I.E.",
                "text": ": 47,99 € bei bol am 22. November, üblicher Preis 59,95 €. Das sind 20 Prozent weniger."
              },
              {
                "set": "75456",
                "name": "LEGO Star Wars Adventskalender 2026",
                "text": ": 21,99 € bei bol am 22. November, üblicher Preis 26,99 €. Das sind 19 Prozent weniger."
              },
              {
                "set": "21060",
                "name": "Burg Himeji",
                "text": ": 95,99 € bei bol am 22. November, üblicher Preis 119,00 €. Das sind 19 Prozent weniger."
              },
              {
                "set": "42698",
                "name": "LEGO Friends Adventskalender 2026",
                "text": ": 17,99 € bei bol am 22. November, üblicher Preis 21,99 €. Das sind 18 Prozent weniger."
              },
              {
                "set": "75367",
                "name": "Republikanischer Angriffskreuzer der Venator-Klasse",
                "text": ": 449,99 € bei bol am 22. November, üblicher Preis 540,60 €. Das sind 17 Prozent weniger."
              }
            ]
          },
          {
            "p": "Preise vom 22. November 2026 bei bol.com/be, inklusive MwSt. Sie ändern sich oft, manchmal innerhalb eines Tages. Schau dir immer den aktuellen Preis bei bol an."
          },
          {
            "h2": "So kaufst du am Black Friday clever"
          },
          {
            "p": "Leg die heutige Preisliste neben die Preise vom 27. November. Ein Rabatt ist nur dann ein Rabatt, wenn der Preis niedriger ist als vorher."
          },
          {
            "p": "Liegt ein Set bei bol schon auf seinem tiefsten Preis, muss LEGO am Black Friday etwas extra bieten, um das zu schlagen, zum Beispiel ein Geschenk zur Bestellung. Ohne dieses Extra ist Warten nicht immer die klügste Wahl."
          },
          {
            "src": [
              {
                "label": "LEGO: Black Friday 2026",
                "url": "https://www.lego.com/en-ca/black-friday"
              },
              {
                "label": "LEGO: Insiders Weekend 2026",
                "url": "https://www.lego.com/en-ca/vip-weekend-deals"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "lego-black-friday-2026-which-prices-are-really-good",
        "title": "LEGO Black Friday 2026: which prices are really good?",
        "summary": "Black Friday is on 27 November. Ten LEGO sets already at their lowest price at bol since we started tracking, and how to judge a Black Friday price.",
        "body": [
          {
            "p": "Black Friday falls on Friday 27 November 2026 and the LEGO event runs through Cyber Monday on 30 November. LEGO has not yet said which sets will drop in price or which gifts come with your order. If you want to buy smart, it helps to see now which prices at bol are really low."
          },
          {
            "h2": "What LEGO confirmed"
          },
          {
            "p": "According to LEGO’s Black Friday page, the event runs from Friday 27 to Monday 30 November, with discounts, gifts with purchase and more. The Insiders Weekend, with exclusive offers for Insiders members, takes place on 21 and 22 November. Last year the event ran from 28 November to 1 December."
          },
          {
            "h2": "What our prices already show"
          },
          {
            "p": "Since 19 October we have tracked the prices of 657 LEGO sets at bol. On 22 November, 55 sets are at their lowest price since we started measuring and at least 10 percent below their usual price. By usual price we mean the middle price from our own measurements since 19 October. That is not LEGO’s recommended price and not the struck-through price at bol."
          },
          {
            "h2": "Ten sets to start with"
          },
          {
            "sets": [
              {
                "set": "21590",
                "name": "The Wither Battle",
                "text": ": €37.39 at bol on 22 November, usual price €53.99. That is 31 percent lower."
              },
              {
                "set": "75409",
                "name": "Jango Fett's Firespray Starship",
                "text": ": €210.00 at bol on 22 November, usual price €275.40. That is 24 percent lower."
              },
              {
                "set": "75440",
                "name": "AT-AT Walker",
                "text": ": €37.09 at bol on 22 November, usual price €47.60. That is 22 percent lower."
              },
              {
                "set": "75452",
                "name": "BB-8 (The Force Awakens)",
                "text": ": €49.69 at bol on 22 November, usual price €63.14. That is 21 percent lower."
              },
              {
                "set": "21061",
                "name": "Notre-Dame de Paris",
                "text": ": €134.99 at bol on 22 November, usual price €169.98. That is 21 percent lower."
              },
              {
                "set": "76339",
                "name": "The Fantastic Four H.E.R.B.I.E.",
                "text": ": €47.99 at bol on 22 November, usual price €59.95. That is 20 percent lower."
              },
              {
                "set": "75456",
                "name": "LEGO Star Wars Advent Calendar 2026",
                "text": ": €21.99 at bol on 22 November, usual price €26.99. That is 19 percent lower."
              },
              {
                "set": "21060",
                "name": "Himeji Castle",
                "text": ": €95.99 at bol on 22 November, usual price €119.00. That is 19 percent lower."
              },
              {
                "set": "42698",
                "name": "LEGO Friends Advent Calendar 2026",
                "text": ": €17.99 at bol on 22 November, usual price €21.99. That is 18 percent lower."
              },
              {
                "set": "75367",
                "name": "Venator-class Republic Attack Cruiser",
                "text": ": €449.99 at bol on 22 November, usual price €540.60. That is 17 percent lower."
              }
            ]
          },
          {
            "p": "Prices of 22 November 2026 at bol.com/be, including VAT. They change often, sometimes within a day. Always look at the current price at bol."
          },
          {
            "h2": "How to buy smart on Black Friday"
          },
          {
            "p": "Put today’s list of prices next to the prices of 27 November. A discount is only a discount if the price is lower than it was before."
          },
          {
            "p": "If a set is already at its lowest price at bol, LEGO will have to offer something extra on Black Friday to beat it, such as a gift with your order. Without that extra, waiting is not always the smartest choice."
          },
          {
            "src": [
              {
                "label": "LEGO: Black Friday 2026",
                "url": "https://www.lego.com/en-ca/black-friday"
              },
              {
                "label": "LEGO: Insiders Weekend 2026",
                "url": "https://www.lego.com/en-ca/vip-weekend-deals"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-11-23",
    "published": "2026-11-23T07:55:00.000Z",
    "updated": "2026-11-23T07:55:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-23-november",
        "title": "Acht LEGO-sets die bij bol minstens 41 procent onder de adviesprijs staan",
        "summary": "Acht LEGO-sets staan bij bol.com/be minstens 41 procent onder de adviesprijs, van Chopper en C-3PO tot de Iron Man-verzameleditie.",
        "body": [
          {
            "p": "Bij bol.com/be staan weer heel wat LEGO-sets ruim onder de adviesprijs, nu Black Friday dichterbij komt. Hieronder staan acht sets die bol.com/be zelf verkoopt en die minstens 41 procent onder de adviesprijs staan. Sets uit eerdere overzichten laten we weg, en een set die bij de controle niet op voorraad was ook. De verzending is bij alle acht inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De acht sets, van groot naar klein verschil"
          },
          {
            "ul": [
              "De tuin en kas van Opa Big (10461): € 42,49 bij bol, adviesprijs € 79,99. Dat is € 37,50 lager, ongeveer 47 procent.",
              "Star Wars Chopper (C1-10P) Astromech Droid (75416): € 58,99 bij bol, adviesprijs € 109,99. Dat is € 51,00 lager, ongeveer 46 procent.",
              "The Mandalorian: Grogu met zweefkinderwagen (75403): € 55,99 bij bol, adviesprijs € 99,99. Dat is € 44,00 lager, ongeveer 44 procent.",
              "Star Wars C-3PO (75398): € 79,99 bij bol, adviesprijs € 139,99. Dat is € 60,00 lager, ongeveer 43 procent.",
              "Star Wars Anzellan Starship (75445): € 42,99 bij bol, adviesprijs € 74,99. Dat is € 32,00 lager, ongeveer 43 procent.",
              "Star Wars Millennium Falcon (75375): € 48,99 bij bol, adviesprijs € 84,99. Dat is € 36,00 lager, ongeveer 42 procent.",
              "Bouwbare figuren van Bluey en haar familie (11217): € 40,72 bij bol, adviesprijs € 69,99. Dat is € 29,27 lager, ongeveer 42 procent.",
              "Iron Man Mark 3, verzameleditie (76344): € 75,99 bij bol, adviesprijs € 129,99. Dat is € 54,00 lager, ongeveer 42 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "Vijf van de acht sets komen uit Star Wars: Chopper, Grogu met zweefkinderwagen, C-3PO, Anzellan Starship en de Millennium Falcon.",
              "C-3PO (75398) heeft het grootste verschil in euro: € 60,00 onder de adviesprijs.",
              "Bouwbare figuren van Bluey en haar familie (11217) heeft met € 40,72 de laagste prijs in dit overzicht."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont, en dat is niet altijd de laagste prijs van de voorbije maanden. Prijzen veranderen vaak, soms binnen een dag. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-23-novembre",
        "title": "Huit sets LEGO au moins 41 % sous le prix conseillé chez bol",
        "summary": "Huit sets LEGO sont chez bol.com/be au moins 41 % sous le prix conseillé, de Chopper et C-3PO à l’Iron Man collector.",
        "body": [
          {
            "p": "Chez bol.com/be, de nombreux sets LEGO sont de nouveau nettement sous le prix conseillé, à l’approche du Black Friday. Voici huit sets que bol.com/be vend lui-même et qui se situent au moins 41 % sous le prix conseillé. Nous écartons les sets cités dans nos aperçus précédents, ainsi qu’un set qui n’était pas en stock lors du contrôle. La livraison est comprise pour les huit, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les huit sets, de la plus grande à la plus petite différence"
          },
          {
            "ul": [
              "Le jardin et la serre d’Opa Big (10461) : 42,49 € chez bol, prix conseillé 79,99 €. Soit 37,50 € de moins, environ 47 pour cent.",
              "Star Wars Chopper (C1-10P) Astromech Droid (75416) : 58,99 € chez bol, prix conseillé 109,99 €. Soit 51,00 € de moins, environ 46 pour cent.",
              "The Mandalorian : Grogu avec poussette flottante (75403) : 55,99 € chez bol, prix conseillé 99,99 €. Soit 44,00 € de moins, environ 44 pour cent.",
              "Star Wars C-3PO (75398) : 79,99 € chez bol, prix conseillé 139,99 €. Soit 60,00 € de moins, environ 43 pour cent.",
              "Star Wars Anzellan Starship (75445) : 42,99 € chez bol, prix conseillé 74,99 €. Soit 32,00 € de moins, environ 43 pour cent.",
              "Star Wars Millennium Falcon (75375) : 48,99 € chez bol, prix conseillé 84,99 €. Soit 36,00 € de moins, environ 42 pour cent.",
              "Figurines à construire de Bluey et sa famille (11217) : 40,72 € chez bol, prix conseillé 69,99 €. Soit 29,27 € de moins, environ 42 pour cent.",
              "Iron Man Mark 3, édition collector (76344) : 75,99 € chez bol, prix conseillé 129,99 €. Soit 54,00 € de moins, environ 42 pour cent."
            ]
          },
          {
            "h2": "Ce qui frappe"
          },
          {
            "ul": [
              "Cinq des huit sets viennent de Star Wars : Chopper, Grogu avec poussette flottante, C-3PO, Anzellan Starship et le Millennium Falcon.",
              "C-3PO (75398) affiche la plus grande différence en euros : 60,00 € sous le prix conseillé.",
              "Les figurines à construire de Bluey et sa famille (11217) ont, avec 40,72 €, le prix le plus bas de cet aperçu."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set, qui n’est pas toujours le prix le plus bas des derniers mois. Les prix changent souvent, parfois en une journée. Vérifiez toujours le prix actuel dans la boutique avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-23-november",
        "title": "Acht LEGO-Sets bei bol mindestens 41 Prozent unter der Preisempfehlung",
        "summary": "Acht LEGO-Sets bei bol.com/be liegen mindestens 41 Prozent unter der Preisempfehlung, von Chopper bis zum Iron-Man-Set.",
        "body": [
          {
            "p": "Mit Black Friday in Sicht liegen bei bol.com/be wieder einige LEGO-Sets deutlich unter der Preisempfehlung. Unten stehen acht Sets, die bol.com/be selbst verkauft und die mindestens 41 Prozent unter der Preisempfehlung liegen. Sets aus früheren Übersichten lassen wir weg, ebenso ein Set, das bei der Prüfung nicht vorrätig war. Bei allen acht ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die acht Sets, vom größten zum kleinsten Unterschied"
          },
          {
            "ul": [
              "Opa Bigs Garten und Gewächshaus (10461): 42,49 € bei bol, Preisempfehlung 79,99 €. Das sind 37,50 € weniger, etwa 47 Prozent.",
              "Star Wars Chopper (C1-10P) Astromech-Droide (75416): 58,99 € bei bol, Preisempfehlung 109,99 €. Das sind 51,00 € weniger, etwa 46 Prozent.",
              "The Mandalorian: Grogu mit Schwebe-Kinderwagen (75403): 55,99 € bei bol, Preisempfehlung 99,99 €. Das sind 44,00 € weniger, etwa 44 Prozent.",
              "Star Wars C-3PO (75398): 79,99 € bei bol, Preisempfehlung 139,99 €. Das sind 60,00 € weniger, etwa 43 Prozent.",
              "Star Wars Anzellanisches Raumschiff (75445): 42,99 € bei bol, Preisempfehlung 74,99 €. Das sind 32,00 € weniger, etwa 43 Prozent.",
              "Star Wars Millennium Falke (75375): 48,99 € bei bol, Preisempfehlung 84,99 €. Das sind 36,00 € weniger, etwa 42 Prozent.",
              "Bluey und Familie als Baufiguren (11217): 40,72 € bei bol, Preisempfehlung 69,99 €. Das sind 29,27 € weniger, etwa 42 Prozent.",
              "Iron Man Mark 3 Sammleredition (76344): 75,99 € bei bol, Preisempfehlung 129,99 €. Das sind 54,00 € weniger, etwa 42 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Fünf der acht Sets sind Star Wars: Chopper, Grogu mit Schwebe-Kinderwagen, C-3PO, das Anzellanische Raumschiff und der Millennium Falke.",
              "C-3PO (75398) hat den größten Unterschied in Euro: 60,00 € unter der Preisempfehlung.",
              "Bluey und Familie als Baufiguren (11217) hat mit 40,72 € den niedrigsten Preis dieser Übersicht."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Das ist nicht immer der niedrigste Preis der letzten Monate. Preise ändern sich oft, manchmal innerhalb eines Tages. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-23-november",
        "title": "Eight LEGO sets at least 41 percent below the recommended price at bol",
        "summary": "Eight LEGO sets at bol.com/be sit at least 41 percent below the recommended price, from Chopper to the Iron Man set.",
        "body": [
          {
            "p": "Quite a few LEGO sets at bol.com/be again stand well below the recommended price, with Black Friday getting closer. Below are eight sets that bol.com/be sells itself and that sit at least 41 percent below the recommended price. We leave out sets from earlier overviews, and one set that was out of stock at the check. Shipping is included for all eight, because every set costs more than €25."
          },
          {
            "h2": "The eight sets, from biggest to smallest difference"
          },
          {
            "ul": [
              "Opa Big’s Garden and Greenhouse (10461): €42.49 at bol, recommended price €79.99. That is €37.50 lower, about 47 percent.",
              "Star Wars Chopper (C1-10P) Astromech Droid (75416): €58.99 at bol, recommended price €109.99. That is €51.00 lower, about 46 percent.",
              "The Mandalorian: Grogu with Hover Pram (75403): €55.99 at bol, recommended price €99.99. That is €44.00 lower, about 44 percent.",
              "Star Wars C-3PO (75398): €79.99 at bol, recommended price €139.99. That is €60.00 lower, about 43 percent.",
              "Star Wars Anzellan Starship (75445): €42.99 at bol, recommended price €74.99. That is €32.00 lower, about 43 percent.",
              "Star Wars Millennium Falcon (75375): €48.99 at bol, recommended price €84.99. That is €36.00 lower, about 42 percent.",
              "Bluey and Family Buildable Figures (11217): €40.72 at bol, recommended price €69.99. That is €29.27 lower, about 42 percent.",
              "Iron Man Mark 3 Collector Edition (76344): €75.99 at bol, recommended price €129.99. That is €54.00 lower, about 42 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "Five of the eight sets are Star Wars: Chopper, Grogu with Hover Pram, C-3PO, Anzellan Starship and the Millennium Falcon.",
              "C-3PO (75398) has the biggest difference in euros: €60.00 below the recommended price.",
              "Bluey and Family Buildable Figures (11217) has the lowest price in this overview at €40.72."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price that bol shows for the set, which is not always the lowest price of the past months. Prices change often, sometimes within a day. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "saint-nicholas-gifts-by-age-2026-11-27",
    "published": "2026-11-27T07:58:00.000Z",
    "updated": "2026-11-27T07:58:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sinterklaascadeaus-per-leeftijd-27-november",
        "title": "Sinterklaascadeaus per leeftijd: vijf LEGO-sets van 5 tot 12 jaar met prijs per steen",
        "summary": "Vijf LEGO-sets bij bol.com/be van € 15,00 tot € 64,99, een per leeftijdsgroep, met prijs per steen. Prijzen van de controle van 27 november 2026.",
        "body": [
          {
            "p": "Sinterklaas is op 5 en 6 december, kerst volgt snel. Daarom zetten we vijf LEGO-sets op een rij, een per leeftijdsgroep, met de leeftijd die LEGO erbij vermeldt. Bol.com/be verkoopt ze alle vijf zelf. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending. Sets uit onze eerdere artikels laten we weg."
          },
          {
            "h2": "Creatieve dinosaurussen (11041): ongeveer € 0,05 per steen"
          },
          {
            "p": "Een set van 450 stenen, vanaf 5 jaar. Hij kost € 24,68 bij bol, adviesprijs € 34,99. Dat is € 10,31 lager, ongeveer 29 procent."
          },
          {
            "h2": "City Sneeuwploeg (60490): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 263 stenen, vanaf 6 jaar. Hij kost € 15,00 bij bol, adviesprijs € 24,99. Dat is € 9,99 lager, ongeveer 40 procent."
          },
          {
            "h2": "Technic Bugatti Chiron Pur Sport Hypercar (42222): ongeveer € 0,05 per steen"
          },
          {
            "p": "Een set van 771 stenen, vanaf 9 jaar. Hij kost € 36,99 bij bol, adviesprijs € 64,99. Dat is € 28,00 lager, ongeveer 43 procent."
          },
          {
            "h2": "Technic De Aarde en de Maan in Beweging (42179): ongeveer € 0,09 per steen"
          },
          {
            "p": "Een set van 526 stenen, vanaf 10 jaar. Hij kost € 46,99 bij bol, adviesprijs € 79,99. Dat is € 33,00 lager, ongeveer 41 procent."
          },
          {
            "h2": "Batman Forever Batmobile (76304): ongeveer € 0,07 per steen"
          },
          {
            "p": "Een set van 909 stenen, vanaf 12 jaar. Hij kost € 64,99 bij bol, adviesprijs € 99,99. Dat is € 35,00 lager, ongeveer 35 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 27 november 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "cadeaux-lego-saint-nicolas-par-age-27-novembre",
        "title": "Cadeaux de Saint-Nicolas par âge : cinq sets LEGO de 5 à 12 ans avec prix par brique",
        "summary": "Cinq sets LEGO chez bol.com/be de 15,00 € à 64,99 €, un par tranche d’âge, avec prix par brique. Prix du contrôle du 27 novembre 2026.",
        "body": [
          {
            "p": "La Saint-Nicolas tombe les 5 et 6 décembre, et Noël suit de près. Voici donc cinq sets LEGO, un par tranche d’âge, avec l’âge indiqué par LEGO. Bol.com/be les vend tous les cinq lui-même. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison. Nous avons écarté les sets de nos articles précédents."
          },
          {
            "h2": "Classic Dinosaures créatifs (11041) : environ 0,05 € par brique"
          },
          {
            "p": "Un set de 450 briques, dès 5 ans. Il coûte 24,68 € chez bol, prix conseillé 34,99 €. Soit 10,31 € de moins, environ 29 pour cent."
          },
          {
            "h2": "City Chasse-neige (60490) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 263 briques, dès 6 ans. Il coûte 15,00 € chez bol, prix conseillé 24,99 €. Soit 9,99 € de moins, environ 40 pour cent."
          },
          {
            "h2": "Technic Bugatti Chiron Pur Sport Hypercar (42222) : environ 0,05 € par brique"
          },
          {
            "p": "Un set de 771 briques, dès 9 ans. Il coûte 36,99 € chez bol, prix conseillé 64,99 €. Soit 28,00 € de moins, environ 43 pour cent."
          },
          {
            "h2": "Technic La Terre et la Lune en mouvement (42179) : environ 0,09 € par brique"
          },
          {
            "p": "Un set de 526 briques, dès 10 ans. Il coûte 46,99 € chez bol, prix conseillé 79,99 €. Soit 33,00 € de moins, environ 41 pour cent."
          },
          {
            "h2": "Batman Forever Batmobile (76304) : environ 0,07 € par brique"
          },
          {
            "p": "Un set de 909 briques, dès 12 ans. Il coûte 64,99 € chez bol, prix conseillé 99,99 €. Soit 35,00 € de moins, environ 35 pour cent."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set. Les prix changent souvent, parfois en une journée. Tous les montants proviennent de notre contrôle du 27 novembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel dans la boutique avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-nikolausgeschenke-nach-alter-27-november",
        "title": "Nikolausgeschenke nach Alter: fünf LEGO-Sets von 5 bis 12 Jahren mit Preis pro Teil",
        "summary": "Fünf LEGO-Sets bei bol.com/be von 15,00 € bis 64,99 €, eines pro Altersgruppe, mit Preis pro Teil. Preise aus der Prüfung vom 27. November 2026.",
        "body": [
          {
            "p": "Der Nikolaus kommt am 5. und 6. Dezember, und Weihnachten folgt kurz danach. Deshalb hier fünf LEGO-Sets, eines pro Altersgruppe, jeweils mit dem Alter, das LEGO angibt. bol.com/be verkauft alle fünf selbst. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl, ohne Versand. Sets aus unseren früheren Artikeln haben wir weggelassen."
          },
          {
            "h2": "Classic Kreative Dinosaurier (11041): etwa 0,05 € pro Teil"
          },
          {
            "p": "Ein Set mit 450 Teilen, ab 5 Jahren. Es kostet 24,68 € bei bol, Preisempfehlung 34,99 €. Das sind 10,31 € weniger, etwa 29 Prozent."
          },
          {
            "h2": "City Schneepflug (60490): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Set mit 263 Teilen, ab 6 Jahren. Es kostet 15,00 € bei bol, Preisempfehlung 24,99 €. Das sind 9,99 € weniger, etwa 40 Prozent."
          },
          {
            "h2": "Technic Bugatti Chiron Pur Sport Hypercar (42222): etwa 0,05 € pro Teil"
          },
          {
            "p": "Ein Set mit 771 Teilen, ab 9 Jahren. Es kostet 36,99 € bei bol, Preisempfehlung 64,99 €. Das sind 28,00 € weniger, etwa 43 Prozent."
          },
          {
            "h2": "Technic Erde und Mond im Orbit (42179): etwa 0,09 € pro Teil"
          },
          {
            "p": "Ein Set mit 526 Teilen, ab 10 Jahren. Es kostet 46,99 € bei bol, Preisempfehlung 79,99 €. Das sind 33,00 € weniger, etwa 41 Prozent."
          },
          {
            "h2": "Batman Forever Batmobil (76304): etwa 0,07 € pro Teil"
          },
          {
            "p": "Ein Set mit 909 Teilen, ab 12 Jahren. Es kostet 64,99 € bei bol, Preisempfehlung 99,99 €. Das sind 35,00 € weniger, etwa 35 Prozent."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 27. November 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-saint-nicholas-gifts-by-age-27-november",
        "title": "Saint Nicholas gifts by age: five LEGO sets from age 5 to 12 with price per brick",
        "summary": "Five LEGO sets at bol.com/be from €15.00 to €64.99, one per age group, with price per brick. Prices from the check of 27 November 2026.",
        "body": [
          {
            "p": "Saint Nicholas Day is on 5 and 6 December, and Christmas follows soon after. So here are five LEGO sets, one per age group, with the age LEGO gives for each. Bol.com/be sells all five itself. The price per brick is the set price divided by the number of bricks, without shipping. We left out sets from our earlier articles."
          },
          {
            "h2": "Classic Creative Dinosaurs (11041): about €0.05 per brick"
          },
          {
            "p": "A set with 450 bricks, from age 5. It costs €24.68 at bol, recommended price €34.99. That is €10.31 lower, about 29 percent."
          },
          {
            "h2": "City Snowplow (60490): about €0.06 per brick"
          },
          {
            "p": "A set with 263 bricks, from age 6. It costs €15.00 at bol, recommended price €24.99. That is €9.99 lower, about 40 percent."
          },
          {
            "h2": "Technic Bugatti Chiron Pur Sport Hypercar (42222): about €0.05 per brick"
          },
          {
            "p": "A set with 771 bricks, from age 9. It costs €36.99 at bol, recommended price €64.99. That is €28.00 lower, about 43 percent."
          },
          {
            "h2": "Technic Earth and Moon in Orbit (42179): about €0.09 per brick"
          },
          {
            "p": "A set with 526 bricks, from age 10. It costs €46.99 at bol, recommended price €79.99. That is €33.00 lower, about 41 percent."
          },
          {
            "h2": "Batman Forever Batmobile (76304): about €0.07 per brick"
          },
          {
            "p": "A set with 909 bricks, from age 12. It costs €64.99 at bol, recommended price €99.99. That is €35.00 lower, about 35 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price that bol shows for the set. Prices change often, sometimes within a day. All amounts come from our price check of 27 November 2026 at bol.com/be. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-11-30",
    "published": "2026-11-30T08:03:00.000Z",
    "updated": "2026-11-30T08:03:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-30-november",
        "title": "Vier LEGO-sets die bij bol minstens 37 procent onder de adviesprijs staan",
        "summary": "Vier LEGO-sets staan op 30 november bij bol.com/be minstens 37 procent onder de adviesprijs, van de Lepelplant tot het Klassiek piratenschip.",
        "body": [
          {
            "p": "Op 30 november 2026 staan er weer LEGO-sets ruim onder de adviesprijs bij bol.com/be. Hieronder staan vier sets die bol zelf verkoopt en die minstens 37 procent onder de adviesprijs staan. Sets uit eerdere overzichten laten we weg, en sets die bij de controle niet op voorraad waren ook. De verzending is bij alle vier inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De vier sets, van groot naar klein verschil"
          },
          {
            "ul": [
              "Lepelplant (11504): € 32,99 bij bol, adviesprijs € 59,99. Dat is € 27,00 lager, ongeveer 45 procent.",
              "Disney Pixar WALL-E en EVE (43279): € 42,99 bij bol, adviesprijs € 69,99. Dat is € 27,00 lager, ongeveer 39 procent.",
              "Burgemeestershuis: griezelig landhuis (11383): € 67,99 bij bol, adviesprijs € 109,99. Dat is € 42,00 lager, ongeveer 38 procent.",
              "Creator Klassiek piratenschip (31387): € 62,99 bij bol, adviesprijs € 99,99. Dat is € 37,00 lager, ongeveer 37 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De Lepelplant en WALL-E en EVE hebben allebei een verschil van € 27,00.",
              "Het Burgemeestershuis heeft met € 42,00 het grootste verschil in euro, al is dat 38 procent en dus iets minder dan bij de Lepelplant.",
              "Met het Klassiek piratenschip staat er ook een set voor kinderen vanaf 9 jaar in de lijst, de andere drie zijn voor bouwers van 18 jaar en ouder."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "De adviesprijs is de prijs die LEGO aanbeveelt, zoals de productpagina hem toont. Een winkel mag zelf kiezen wat hij vraagt en past prijzen vaak van dag tot dag aan. Alle bedragen komen uit onze prijscontrole van 30 november 2026 bij bol.com/be. Kijk de actuele prijs dus altijd na bij de winkel voor je bestelt. Op buildthatset zie je per set de prijzen van de shops naast elkaar."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-30-novembre",
        "title": "Quatre sets LEGO au moins 37 % sous le prix conseillé chez bol",
        "summary": "Le 30 novembre, quatre sets LEGO sont au moins 37 % sous le prix conseillé chez bol.com/be, de la Plante cuillère au Bateau pirate classique.",
        "body": [
          {
            "p": "Le 30 novembre 2026, plusieurs sets LEGO sont de nouveau nettement sous le prix conseillé chez bol.com/be. Voici quatre sets que bol vend lui-même et qui sont au moins 37 % sous le prix conseillé. Nous avons écarté les sets d’aperçus précédents, ainsi que ceux qui n’étaient pas en stock lors du contrôle. La livraison est comprise pour les quatre, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les quatre sets, de l’écart le plus fort au plus faible"
          },
          {
            "ul": [
              "Plante cuillère (11504) : 32,99 € chez bol, prix conseillé 59,99 €. Soit 27,00 € de moins, environ 45 %.",
              "Disney Pixar WALL-E et EVE (43279) : 42,99 € chez bol, prix conseillé 69,99 €. Soit 27,00 € de moins, environ 39 %.",
              "Maison du maire : manoir hanté (11383) : 67,99 € chez bol, prix conseillé 109,99 €. Soit 42,00 € de moins, environ 38 %.",
              "Creator Bateau pirate classique (31387) : 62,99 € chez bol, prix conseillé 99,99 €. Soit 37,00 € de moins, environ 37 %."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "La Plante cuillère et WALL-E et EVE affichent tous deux un écart de 27,00 €.",
              "La Maison du maire a le plus grand écart en euros, 42,00 €, soit 38 %, un peu moins que la Plante cuillère.",
              "Le Bateau pirate classique est un set pour enfants dès 9 ans, les trois autres s’adressent aux constructeurs de 18 ans et plus."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Le prix conseillé est celui que LEGO recommande, tel que la fiche produit l’affiche. Un magasin fixe lui-même son prix et le modifie souvent d’un jour à l’autre. Tous les montants viennent de notre contrôle des prix du 30 novembre 2026 chez bol.com/be. Vérifiez donc toujours le prix actuel dans la boutique avant de commander. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-30-november",
        "title": "Vier LEGO-Sets bei bol mindestens 37 Prozent unter der Preisempfehlung",
        "summary": "Am 30. November liegen vier LEGO-Sets bei bol.com/be mindestens 37 Prozent unter der Preisempfehlung, von der Löffelpflanze bis zum Piratenschiff.",
        "body": [
          {
            "p": "Am 30. November 2026 liegen weitere LEGO-Sets bei bol.com/be deutlich unter der Preisempfehlung. Unten stehen vier Sets, die bol selbst verkauft und die mindestens 37 Prozent unter der Preisempfehlung liegen. Sets aus früheren Übersichten haben wir weggelassen, ebenso Sets, die bei der Prüfung nicht vorrätig waren. Bei allen vier ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die vier Sets, vom größten zum kleinsten Unterschied"
          },
          {
            "ul": [
              "Löffelpflanze (11504): 32,99 € bei bol, Preisempfehlung 59,99 €. Das sind 27,00 € weniger, etwa 45 Prozent.",
              "Disney Pixar WALL-E und EVE (43279): 42,99 € bei bol, Preisempfehlung 69,99 €. Das sind 27,00 € weniger, etwa 39 Prozent.",
              "Haus des Bürgermeisters: Spukvilla (11383): 67,99 € bei bol, Preisempfehlung 109,99 €. Das sind 42,00 € weniger, etwa 38 Prozent.",
              "Creator Klassisches Piratenschiff (31387): 62,99 € bei bol, Preisempfehlung 99,99 €. Das sind 37,00 € weniger, etwa 37 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Die Löffelpflanze und WALL-E und EVE zeigen beide einen Unterschied von 27,00 €.",
              "Das Haus des Bürgermeisters hat mit 42,00 € den größten Unterschied in Euro. Das sind 38 Prozent, also etwas weniger als bei der Löffelpflanze.",
              "Das Klassische Piratenschiff ist ein Set für Kinder ab 9 Jahren, die anderen drei sind für Bauer ab 18 Jahren."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Die Preisempfehlung ist der Preis, den LEGO vorschlägt, so wie die Produktseite ihn zeigt. Ein Shop darf frei wählen, was er verlangt, und ändert Preise oft von einem Tag auf den anderen. Alle Beträge stammen aus unserer Preisprüfung vom 30. November 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst. Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-30-november",
        "title": "Four LEGO sets at least 37 percent below the recommended price at bol",
        "summary": "On 30 November, four LEGO sets at bol.com/be sit at least 37 percent below the recommended price, from the Spoon Plant to the Classic Pirate Ship.",
        "body": [
          {
            "p": "On 30 November 2026, more LEGO sets at bol.com/be sit well below the recommended price. Below are four sets that bol sells itself and that stand at least 37 percent below the recommended price. We left out sets from earlier overviews, and sets that were not in stock at the check. Shipping is included for all four, because every set costs more than €25."
          },
          {
            "h2": "The four sets, from biggest to smallest difference"
          },
          {
            "ul": [
              "Spoon Plant (11504): €32.99 at bol, recommended price €59.99. That is €27.00 lower, about 45 percent.",
              "Disney Pixar WALL-E and EVE (43279): €42.99 at bol, recommended price €69.99. That is €27.00 lower, about 39 percent.",
              "Mayor’s House: spooky manor (11383): €67.99 at bol, recommended price €109.99. That is €42.00 lower, about 38 percent.",
              "Creator Classic Pirate Ship (31387): €62.99 at bol, recommended price €99.99. That is €37.00 lower, about 37 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The Spoon Plant and WALL-E and EVE both show a difference of €27.00.",
              "The Mayor’s House has the biggest difference in euros at €42.00, which is 38 percent and so a little less than the Spoon Plant.",
              "The Classic Pirate Ship is a set for children from age 9, the other three are for builders aged 18 and up."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "The recommended price is the one LEGO suggests, as the product page shows it. A shop is free to choose what it charges and often changes prices from one day to the next. All amounts come from our price check of 30 November 2026 at bol.com/be. Always check the current price at the shop before you order. On buildthatset you see the shop prices for each set side by side."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-december-2026",
    "published": "2026-12-02T08:00:00.000Z",
    "updated": "2026-12-02T08:00:00.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-sets-december-2026-chinees-nieuwjaar-en-cadeautjes",
        "title": "Nieuwe LEGO-sets van december: Chinees Nieuwjaar, Mini Poinsettias en Godzilla",
        "summary": "Wat er in december 2026 nieuw is bij LEGO volgens twee bronnen, en welke set er bij ons al in de prijslijst staat. Gelezen op 2 december 2026.",
        "body": [
          {
            "p": "December is bij LEGO een rustige maand voor nieuwe sets. Volgens New Elementary kwamen er op 1 december geen gewone sets uit. We lazen op 2 december twee bronnen na, Stonewars en New Elementary. Geen van de sets hieronder staat in onze prijslijst, dus we noemen er geen bolprijs of leverstatus bij. Wil je er een, kijk dan zelf na wat bol of LEGO vraagt."
          },
          {
            "h2": "Chinees Nieuwjaar: drie sets in december"
          },
          {
            "p": "Stonewars noemt drie sets rond Chinees Nieuwjaar met december 2026 als releasemaand. Een exacte dag staat er niet bij. De prijzen hieronder zijn de Europese adviesprijzen volgens Stonewars."
          },
          {
            "ul": [
              "Auspicious Pixiu Under Fortune Tree (80122): 879 onderdelen, € 69,99.",
              "Spring Festival Voyage (80123): 1.529 onderdelen, € 99,99.",
              "Prosperity Lion (40976): 411 onderdelen, € 29,99."
            ]
          },
          {
            "h2": "Mini Poinsettias (40903) krijg je bij een aankoop"
          },
          {
            "p": "Volgens New Elementary kwam Mini Poinsettias (40903) op 2 december uit als cadeau bij een aankoop. De set heeft 232 onderdelen. Welk bedrag je moet besteden en of de actie ook voor België geldt, staat er niet bij. Wie liever een grote poinsettia bouwt, vindt in onze lijst de Icons Kerstster Poinsettia (10370) met 608 onderdelen. Bij bol staat hij op € 49,99, volgens de prijzen van 2 december 2026."
          },
          {
            "h2": "Godzilla (21375) is sinds 27 november uit"
          },
          {
            "p": "In ons artikel van 11 november stond Godzilla nog als aankomend. New Elementary schrijft nu dat LEGO Ideas Godzilla op 27 november uitkwam, de dag van Black Friday, met 5.363 onderdelen. Een prijs in euro vonden we niet. Bij de eerste aankopen hoorde een cadeauset, Godzilla Logo & Footprint (40888). New Elementary meldt ook dat de cadeaus Retro Jukebox (40914) en Winter Snow Globe (40918) rond Black Friday terugkwamen."
          },
          {
            "h2": "Wat dit voor jou betekent"
          },
          {
            "p": "Nieuwe sets staan in het begin vaak enkel bij LEGO zelf te koop. Of en wanneer bol ze krijgt, weten we niet. Zodra een van deze sets in onze prijslijst staat, zie je de prijs van bol op de setpagina met de datum van de controle. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO 2026 sets",
                "url": "https://stonewars.com/news/lego-2026/"
              },
              {
                "label": "New Elementary: LEGO-nieuws van 4, 25 en 26 november en 2 december 2026",
                "url": "https://www.newelementary.com/2026/?m=0"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-decembre-2026-nouvel-an-chinois-et-cadeaux",
        "title": "Nouveaux sets LEGO de décembre : Nouvel An chinois, Mini Poinsettias et Godzilla",
        "summary": "Les nouveautés LEGO de décembre 2026 selon deux sources, et le set déjà présent dans notre liste de prix. Lu le 2 décembre 2026.",
        "body": [
          {
            "p": "Décembre est un mois calme pour les nouveaux sets LEGO. Selon New Elementary, aucun set classique n’est sorti le 1er décembre. Le 2 décembre, nous avons relu deux sources, Stonewars et New Elementary. Aucun des sets ci-dessous ne figure dans notre liste de prix, nous n’indiquons donc ni prix chez bol ni statut de livraison. Si l’un d’eux vous intéresse, vérifiez vous-même le prix chez bol ou chez LEGO."
          },
          {
            "h2": "Nouvel An chinois : trois sets en décembre"
          },
          {
            "p": "Stonewars cite trois sets autour du Nouvel An chinois avec décembre 2026 comme mois de sortie. Le jour exact n’est pas indiqué. Les prix ci-dessous sont les prix conseillés européens selon Stonewars."
          },
          {
            "ul": [
              "Auspicious Pixiu Under Fortune Tree (80122) : 879 pièces, 69,99 €.",
              "Spring Festival Voyage (80123) : 1 529 pièces, 99,99 €.",
              "Prosperity Lion (40976) : 411 pièces, 29,99 €."
            ]
          },
          {
            "h2": "Mini Poinsettias (40903) s’obtient avec un achat"
          },
          {
            "p": "Selon New Elementary, Mini Poinsettias (40903) est sorti le 2 décembre comme cadeau avec un achat. Le set compte 232 pièces. Le montant à dépenser et la validité de l’offre en Belgique ne sont pas précisés. Si vous préférez construire un grand poinsettia, notre liste contient l’Icons Étoile de Noël Poinsettia (10370) avec 608 pièces. Chez bol, il est à 49,99 € selon les prix du 2 décembre 2026."
          },
          {
            "h2": "Godzilla (21375) est sorti le 27 novembre"
          },
          {
            "p": "Dans notre article du 11 novembre, Godzilla était encore à venir. New Elementary écrit maintenant que LEGO Ideas Godzilla est sorti le 27 novembre, jour du Black Friday, avec 5 363 pièces. Nous n’avons pas trouvé de prix en euros. Les premiers achats s’accompagnaient d’un set cadeau, Godzilla Logo & Footprint (40888). New Elementary signale aussi que les cadeaux Retro Jukebox (40914) et Winter Snow Globe (40918) sont revenus autour du Black Friday."
          },
          {
            "h2": "Ce que cela signifie pour vous"
          },
          {
            "p": "Au début, les nouveaux sets ne se vendent souvent que chez LEGO. Nous ne savons pas si ni quand bol les proposera. Dès que l’un de ces sets figure dans notre liste de prix, vous voyez le prix de bol sur la page du set, avec la date du contrôle. Vérifiez toujours le prix actuel dans la boutique avant de commander."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars : sets LEGO 2026",
                "url": "https://stonewars.com/news/lego-2026/"
              },
              {
                "label": "New Elementary : actualités LEGO des 4, 25 et 26 novembre et du 2 décembre 2026",
                "url": "https://www.newelementary.com/2026/?m=0"
              }
            ]
          }
        ]
      },
      de: {
        "slug": "neue-lego-sets-dezember-2026-mondneujahr-und-geschenke",
        "title": "Neue LEGO-Sets im Dezember: Mondneujahr, Mini-Weihnachtssterne und Godzilla",
        "summary": "Was LEGO im Dezember 2026 laut zwei Quellen neu bringt und welches Set schon in unserer Preisliste steht. Gelesen am 2. Dezember 2026.",
        "body": [
          {
            "p": "Der Dezember ist ein ruhiger Monat für neue LEGO-Sets. Laut New Elementary sind am 1. Dezember keine regulären Sets erschienen. Am 2. Dezember haben wir zwei Quellen gelesen, Stonewars und New Elementary. Keines der Sets unten steht in unserer Preisliste, deshalb nennen wir keinen bol-Preis und keinen Lieferstatus. Möchtest du eines, prüf selbst, was bol oder LEGO verlangt."
          },
          {
            "h2": "Mondneujahr: drei Sets im Dezember"
          },
          {
            "p": "Stonewars nennt drei Sets zum Mondneujahr mit Dezember 2026 als Erscheinungsmonat. Einen genauen Tag gibt es nicht. Die Preise unten sind die europäischen Preisempfehlungen laut Stonewars."
          },
          {
            "ul": [
              "Glücksbringer Pixiu unter dem Glücksbaum (80122): 879 Teile, 69,99 €.",
              "Reise zum Frühlingsfest (80123): 1.529 Teile, 99,99 €.",
              "Löwe des Wohlstands (40976): 411 Teile, 29,99 €."
            ]
          },
          {
            "h2": "Mini-Weihnachtssterne (40903) gibt es zum Einkauf dazu"
          },
          {
            "p": "Laut New Elementary sind die Mini-Weihnachtssterne (40903) am 2. Dezember als Geschenk zum Einkauf erschienen. Das Set hat 232 Teile. Wie viel du dafür ausgeben musst und ob das Angebot in Belgien gilt, steht nicht dabei. Baust du lieber einen großen Weihnachtsstern, findest du in unserer Liste den Icons Weihnachtsstern (10370) mit 608 Teilen. Bei bol kostet er laut den Preisen vom 2. Dezember 2026 49,99 €."
          },
          {
            "h2": "Godzilla (21375) ist seit dem 27. November erhältlich"
          },
          {
            "p": "In unserem Artikel vom 11. November war Godzilla noch angekündigt. New Elementary schreibt jetzt, dass LEGO Ideas Godzilla am 27. November erschienen ist, am Black Friday, mit 5.363 Teilen. Einen Europreis fanden wir nicht. Zu den ersten Käufen gab es ein Geschenkset, Godzilla Logo & Fußabdruck (40888). New Elementary berichtet auch, dass die Geschenke Retro-Jukebox (40914) und Winterliche Schneekugel (40918) rund um Black Friday zurückkamen."
          },
          {
            "h2": "Was das für dich bedeutet"
          },
          {
            "p": "Neue Sets verkauft anfangs oft nur LEGO selbst. Ob und wann bol sie anbietet, wissen wir nicht. Sobald eines dieser Sets in unserer Preisliste steht, siehst du den Preis von bol auf der Setseite, mit dem Datum der Prüfung. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          },
          {
            "h2": "Quellen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO 2026 sets",
                "url": "https://stonewars.com/news/lego-2026/"
              },
              {
                "label": "New Elementary: LEGO news of 4, 25 and 26 November and 2 December 2026",
                "url": "https://www.newelementary.com/2026/?m=0"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "new-lego-sets-december-2026-lunar-new-year-and-gifts",
        "title": "New LEGO sets of December: Lunar New Year, Mini Poinsettias and Godzilla",
        "summary": "What is new from LEGO in December 2026 according to two sources, and which set is already in our price list. Read on 2 December 2026.",
        "body": [
          {
            "p": "December is a quiet month for new LEGO sets. According to New Elementary, no regular sets came out on 1 December. On 2 December we read two sources, Stonewars and New Elementary. None of the sets below is in our price list, so we give no bol price or delivery status for them. If you want one, check for yourself what bol or LEGO charges."
          },
          {
            "h2": "Lunar New Year: three sets in December"
          },
          {
            "p": "Stonewars lists three Lunar New Year sets with December 2026 as the release month. No exact day is given. The prices below are the European recommended prices according to Stonewars."
          },
          {
            "ul": [
              "Auspicious Pixiu Under Fortune Tree (80122): 879 pieces, €69.99.",
              "Spring Festival Voyage (80123): 1,529 pieces, €99.99.",
              "Prosperity Lion (40976): 411 pieces, €29.99."
            ]
          },
          {
            "h2": "Mini Poinsettias (40903) comes with a purchase"
          },
          {
            "p": "According to New Elementary, Mini Poinsettias (40903) came out on 2 December as a gift with purchase. The set has 232 pieces. It does not say how much you have to spend or whether the offer applies in Belgium. If you would rather build a large poinsettia, our list has the Icons Poinsettia (10370) with 608 pieces. At bol it is €49.99 according to the prices of 2 December 2026."
          },
          {
            "h2": "Godzilla (21375) has been out since 27 November"
          },
          {
            "p": "In our article of 11 November, Godzilla was still upcoming. New Elementary now writes that LEGO Ideas Godzilla came out on 27 November, Black Friday, with 5,363 pieces. We did not find a price in euros. The first purchases came with a gift set, Godzilla Logo & Footprint (40888). New Elementary also reports that the gifts Retro Jukebox (40914) and Winter Snow Globe (40918) returned around Black Friday."
          },
          {
            "h2": "What this means for you"
          },
          {
            "p": "New sets are often sold only by LEGO itself at first. We do not know if or when bol will carry them. As soon as one of these sets is in our price list, you will see bol’s price on the set page with the date of the check. Always check the current price at the shop before you order."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO 2026 sets",
                "url": "https://stonewars.com/news/lego-2026/"
              },
              {
                "label": "New Elementary: LEGO news of 4, 25 and 26 November and 2 December 2026",
                "url": "https://www.newelementary.com/2026/?m=0"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "star-wars-2026-12-04",
    "published": "2026-12-04T07:55:00.000Z",
    "updated": "2026-12-04T07:55:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-star-wars-bij-bol-prijs-per-steen-4-december",
        "title": "LEGO Star Wars bij bol: zes sets van € 44,99 tot € 111,00 met prijs per steen",
        "summary": "Zes LEGO Star Wars-sets bij bol.com/be van € 44,99 tot € 111,00, met stenen, leeftijd en prijs per steen. Prijzen van de controle van 4 december 2026.",
        "body": [
          {
            "p": "Met Sinterklaas en kerst in zicht zetten we zes LEGO Star Wars-sets op een rij, van de laagste naar de hoogste prijs, met de leeftijd die LEGO erbij vermeldt. Bol.com/be verkoopt ze alle zes zelf. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending. Sets uit onze eerdere artikels laten we weg."
          },
          {
            "h2": "The Clone Wars: V-19 Torrent Starfighter (75432): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een sterrenjager van 567 stenen, vanaf 9 jaar. Hij kost € 44,99 bij bol, adviesprijs € 64,99. Dat is € 20,00 lager, ongeveer 31 procent."
          },
          {
            "h2": "Andor: Rebel U-Wing Starfighter (75399): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een sterrenjager van 594 stenen, vanaf 8 jaar. Hij kost € 49,99 bij bol, adviesprijs € 69,99. Dat is € 20,00 lager, ongeveer 29 procent."
          },
          {
            "h2": "Venator-klasse aanvalskruiser (75441): ongeveer € 0,10 per steen"
          },
          {
            "p": "Een aanvalskruiser van 643 stenen, vanaf 18 jaar. Hij kost € 64,95 bij bol, adviesprijs € 79,99. Dat is € 15,04 lager, ongeveer 19 procent."
          },
          {
            "h2": "The Razor Crest (75447): ongeveer € 0,11 per steen"
          },
          {
            "p": "Een ruimteschip van 930 stenen, vanaf 10 jaar. Hij kost € 97,99 bij bol, adviesprijs € 149,99. Dat is € 52,00 lager, ongeveer 35 procent."
          },
          {
            "h2": "Imperial Remnant AT-AT (75454): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een AT-AT van 1.453 stenen, vanaf 10 jaar. Hij kost € 110,87 bij bol, adviesprijs € 159,99. Dat is € 49,12 lager, ongeveer 31 procent."
          },
          {
            "h2": "Boba Fett (75455): ongeveer € 0,07 per steen"
          },
          {
            "p": "Een figuur van Boba Fett van 1.544 stenen, vanaf 18 jaar. Hij kost € 111,00 bij bol, adviesprijs € 169,99. Dat is € 58,99 lager, ongeveer 35 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 4 december 2026 bij bol.com/be. Boven € 25 is de verzending gratis. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-star-wars-chez-bol-prix-par-brique-4-decembre",
        "title": "LEGO Star Wars chez bol : six sets de 44,99 € à 111,00 € avec prix par brique",
        "summary": "Six sets LEGO Star Wars chez bol.com/be de 44,99 € à 111,00 €, avec briques, âge et prix par brique. Prix du contrôle du 4 décembre 2026.",
        "body": [
          {
            "p": "Avec la Saint-Nicolas et Noël en vue, voici six sets LEGO Star Wars, du prix le plus bas au plus élevé, avec l’âge indiqué par LEGO. Bol.com/be les vend tous les six lui-même. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison. Nous laissons de côté les sets de nos articles précédents."
          },
          {
            "h2": "Clone Wars : V-19 Torrent Starfighter (75432) : environ 0,08 € par brique"
          },
          {
            "p": "Un chasseur stellaire de 567 briques, dès 9 ans. Il coûte 44,99 € chez bol, prix conseillé 64,99 €. C’est 20,00 € de moins, environ 31 %."
          },
          {
            "h2": "Andor : Rebel U-Wing Starfighter (75399) : environ 0,08 € par brique"
          },
          {
            "p": "Un chasseur stellaire de 594 briques, dès 8 ans. Il coûte 49,99 € chez bol, prix conseillé 69,99 €. C’est 20,00 € de moins, environ 29 %."
          },
          {
            "h2": "Croiseur d’assaut de classe Venator (75441) : environ 0,10 € par brique"
          },
          {
            "p": "Un croiseur d’assaut de 643 briques, dès 18 ans. Il coûte 64,95 € chez bol, prix conseillé 79,99 €. C’est 15,04 € de moins, environ 19 %."
          },
          {
            "h2": "Le Razor Crest (75447) : environ 0,11 € par brique"
          },
          {
            "p": "Un vaisseau de 930 briques, dès 10 ans. Il coûte 97,99 € chez bol, prix conseillé 149,99 €. C’est 52,00 € de moins, environ 35 %."
          },
          {
            "h2": "AT-AT Imperial Remnant (75454) : environ 0,08 € par brique"
          },
          {
            "p": "Un AT-AT de 1 453 briques, dès 10 ans. Il coûte 110,87 € chez bol, prix conseillé 159,99 €. C’est 49,12 € de moins, environ 31 %."
          },
          {
            "h2": "Boba Fett (75455) : environ 0,07 € par brique"
          },
          {
            "p": "Une figurine de Boba Fett de 1 544 briques, dès 18 ans. Il coûte 111,00 € chez bol, prix conseillé 169,99 €. C’est 58,99 € de moins, environ 35 %."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set. Les prix changent souvent, parfois en une journée. Tous les montants viennent de notre contrôle du 4 décembre 2026 chez bol.com/be. Au-dessus de 25 €, la livraison est gratuite. Vérifiez toujours le prix actuel en magasin avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-star-wars-bei-bol-preis-pro-teil-4-dezember",
        "title": "LEGO Star Wars bei bol: sechs Sets von 44,99 € bis 111,00 € mit Preis pro Teil",
        "summary": "Sechs LEGO-Star-Wars-Sets bei bol.com/be von 44,99 € bis 111,00 €, mit Teilezahl, Alter und Preis pro Teil. Preise aus der Prüfung vom 4. Dezember 2026.",
        "body": [
          {
            "p": "Mit Nikolaus und Weihnachten in Sicht stellen wir sechs LEGO-Star-Wars-Sets vor, vom niedrigeren zum höheren Preis, jeweils mit dem Alter, das LEGO angibt. bol.com/be verkauft alle sechs selbst. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl, ohne Versand. Sets aus unseren früheren Artikeln lassen wir weg."
          },
          {
            "h2": "The Clone Wars: V-19 Torrent Starfighter (75432): etwa 0,08 € pro Teil"
          },
          {
            "p": "Ein Raumjäger mit 567 Teilen, ab 9 Jahren. Er kostet 44,99 € bei bol, Preisempfehlung 64,99 €. Das sind 20,00 € weniger, etwa 31 Prozent."
          },
          {
            "h2": "Andor: U-Wing Starfighter der Rebellen (75399): etwa 0,08 € pro Teil"
          },
          {
            "p": "Ein Raumjäger mit 594 Teilen, ab 8 Jahren. Er kostet 49,99 € bei bol, Preisempfehlung 69,99 €. Das sind 20,00 € weniger, etwa 29 Prozent."
          },
          {
            "h2": "Angriffskreuzer der Venator-Klasse (75441): etwa 0,10 € pro Teil"
          },
          {
            "p": "Ein Angriffskreuzer mit 643 Teilen, ab 18 Jahren. Er kostet 64,95 € bei bol, Preisempfehlung 79,99 €. Das sind 15,04 € weniger, etwa 19 Prozent."
          },
          {
            "h2": "Die Razor Crest (75447): etwa 0,11 € pro Teil"
          },
          {
            "p": "Ein Raumschiff mit 930 Teilen, ab 10 Jahren. Es kostet 97,99 € bei bol, Preisempfehlung 149,99 €. Das sind 52,00 € weniger, etwa 35 Prozent."
          },
          {
            "h2": "AT-AT der imperialen Restflotte (75454): etwa 0,08 € pro Teil"
          },
          {
            "p": "Ein AT-AT mit 1.453 Teilen, ab 10 Jahren. Er kostet 110,87 € bei bol, Preisempfehlung 159,99 €. Das sind 49,12 € weniger, etwa 31 Prozent."
          },
          {
            "h2": "Boba Fett (75455): etwa 0,07 € pro Teil"
          },
          {
            "p": "Eine Boba-Fett-Figur mit 1.544 Teilen, ab 18 Jahren. Sie kostet 111,00 € bei bol, Preisempfehlung 169,99 €. Das sind 58,99 € weniger, etwa 35 Prozent."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 4. Dezember 2026 bei bol.com/be. Über 25 € ist der Versand kostenlos. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-star-wars-at-bol-price-per-brick-4-december",
        "title": "LEGO Star Wars at bol: six sets from €44.99 to €111.00 with price per brick",
        "summary": "Six LEGO Star Wars sets at bol.com/be from €44.99 to €111.00, with bricks, age and price per brick. Prices from the check of 4 December 2026.",
        "body": [
          {
            "p": "With Saint Nicholas and Christmas in sight, we line up six LEGO Star Wars sets, from lower to higher price, with the age LEGO lists. Bol.com/be sells all six itself. The price per brick is the set price divided by the number of bricks, without shipping. We leave out sets from our earlier articles."
          },
          {
            "h2": "The Clone Wars: V-19 Torrent Starfighter (75432): about €0.08 per brick"
          },
          {
            "p": "A starfighter of 567 bricks, from age 9. It costs €44.99 at bol, recommended price €64.99. That is €20.00 lower, about 31 percent."
          },
          {
            "h2": "Andor: Rebel U-Wing Starfighter (75399): about €0.08 per brick"
          },
          {
            "p": "A starfighter of 594 bricks, from age 8. It costs €49.99 at bol, recommended price €69.99. That is €20.00 lower, about 29 percent."
          },
          {
            "h2": "Venator-class attack cruiser (75441): about €0.10 per brick"
          },
          {
            "p": "An attack cruiser of 643 bricks, from age 18. It costs €64.95 at bol, recommended price €79.99. That is €15.04 lower, about 19 percent."
          },
          {
            "h2": "The Razor Crest (75447): about €0.11 per brick"
          },
          {
            "p": "A spaceship of 930 bricks, from age 10. It costs €97.99 at bol, recommended price €149.99. That is €52.00 lower, about 35 percent."
          },
          {
            "h2": "Imperial Remnant AT-AT (75454): about €0.08 per brick"
          },
          {
            "p": "An AT-AT walker of 1,453 bricks, from age 10. It costs €110.87 at bol, recommended price €159.99. That is €49.12 lower, about 31 percent."
          },
          {
            "h2": "Boba Fett (75455): about €0.07 per brick"
          },
          {
            "p": "A Boba Fett figure of 1,544 bricks, from age 18. It costs €111.00 at bol, recommended price €169.99. That is €58.99 lower, about 35 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price that bol shows for the set. Prices change often, sometimes within a day. All amounts come from our price check of 4 December 2026 at bol.com/be. Shipping is free above €25. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-12-07",
    "published": "2026-12-07T08:00:00.000Z",
    "updated": "2026-12-07T08:00:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-7-december",
        "title": "Vier LEGO-sets die bij bol minstens 36 procent onder de adviesprijs staan",
        "summary": "Vier LEGO-sets staan op 7 december bij bol.com/be minstens 36 procent onder de adviesprijs, van de Spider-Man heldenfiguur tot de Zeeotters.",
        "body": [
          {
            "p": "Op 7 december 2026 staan er opnieuw LEGO-sets ruim onder de adviesprijs bij bol.com/be. Hieronder staan vier sets die bol zelf verkoopt en die minstens 36 procent onder de adviesprijs staan. Sets uit eerdere overzichten laten we weg, en sets die bij de controle niet op voorraad waren ook. De verzending is bij alle vier inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De vier sets, van groot naar klein verschil in procent"
          },
          {
            "ul": [
              "Spider-Man heldenfiguur (76346): € 62,99 bij bol, adviesprijs € 99,99. Dat is € 37,00 lager, ongeveer 37 procent.",
              "Wyldfyre's transformerende drakenmecha (71868): € 56,99 bij bol, adviesprijs € 89,99. Dat is € 33,00 lager, ongeveer 37 procent.",
              "Ultra drakenstrijd (71872): € 127,00 bij bol, adviesprijs € 199,99. Dat is € 72,99 lager, ongeveer 37 procent.",
              "Drijvende Zeeotters (21366): € 69,99 bij bol, adviesprijs € 109,99. Dat is € 40,00 lager, ongeveer 36 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De Ultra drakenstrijd heeft met € 72,99 het grootste verschil in euro, al is dat 37 procent en dus even veel als bij de Spider-Man heldenfiguur.",
              "De Spider-Man heldenfiguur en de drakenmecha van Wyldfyre zijn sets voor kinderen vanaf 12 en 9 jaar.",
              "De Drijvende Zeeotters is met 18 jaar en ouder de enige set in de lijst voor volwassen bouwers."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "De adviesprijs is de prijs die LEGO aanbeveelt, zoals de productpagina hem toont. Een winkel mag zelf kiezen wat hij vraagt en past prijzen vaak van dag tot dag aan. Alle bedragen komen uit onze prijscontrole van 7 december 2026 bij bol.com/be. Kijk de actuele prijs dus altijd na bij de winkel voor je bestelt. Op buildthatset zie je per set de prijzen van de shops naast elkaar."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-7-decembre",
        "title": "Quatre sets LEGO au moins 36 % sous le prix conseillé chez bol",
        "summary": "Le 7 décembre, quatre sets LEGO sont au moins 36 % sous le prix conseillé chez bol.com/be, du Héros Spider-Man aux Loutres de mer flottantes.",
        "body": [
          {
            "p": "Le 7 décembre 2026, plusieurs sets LEGO sont de nouveau nettement sous le prix conseillé chez bol.com/be. Voici quatre sets que bol vend lui-même et qui sont au moins 36 % sous le prix conseillé. Nous avons écarté les sets d’aperçus précédents, ainsi que ceux qui n’étaient pas en stock lors du contrôle. La livraison est comprise pour les quatre, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les quatre sets, de l’écart le plus fort au plus faible en pourcentage"
          },
          {
            "ul": [
              "Héros Spider-Man (76346) : 62,99 € chez bol, prix conseillé 99,99 €. Soit 37,00 € de moins, environ 37 %.",
              "Mécha-dragon transformable de Wyldfyre (71868) : 56,99 € chez bol, prix conseillé 89,99 €. Soit 33,00 € de moins, environ 37 %.",
              "Ultime combat de dragons (71872) : 127,00 € chez bol, prix conseillé 199,99 €. Soit 72,99 € de moins, environ 37 %.",
              "Loutres de mer flottantes (21366) : 69,99 € chez bol, prix conseillé 109,99 €. Soit 40,00 € de moins, environ 36 %."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "L’Ultime combat de dragons a le plus grand écart en euros, 72,99 €, soit 37 %, autant que le Héros Spider-Man.",
              "Le Héros Spider-Man et le mécha-dragon de Wyldfyre sont des sets pour enfants dès 12 et 9 ans.",
              "Les Loutres de mer flottantes, dès 18 ans, sont le seul set de la liste destiné aux constructeurs adultes."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Le prix conseillé est celui que LEGO recommande, tel que la fiche produit l’affiche. Un magasin fixe lui-même son prix et le modifie souvent d’un jour à l’autre. Tous les montants viennent de notre contrôle des prix du 7 décembre 2026 chez bol.com/be. Vérifiez donc toujours le prix actuel dans la boutique avant de commander. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-7-dezember",
        "title": "Vier LEGO-Sets bei bol mindestens 36 Prozent unter der Preisempfehlung",
        "summary": "Am 7. Dezember liegen vier LEGO-Sets bei bol.com/be mindestens 36 Prozent unter der Preisempfehlung, von der Spider-Man Heldenfigur bis zu den Seeottern.",
        "body": [
          {
            "p": "Am 7. Dezember 2026 liegen weitere LEGO-Sets bei bol.com/be deutlich unter der Preisempfehlung. Unten stehen vier Sets, die bol selbst verkauft und die mindestens 36 Prozent unter der Preisempfehlung liegen. Sets aus früheren Übersichten haben wir weggelassen, ebenso Sets, die bei der Prüfung nicht vorrätig waren. Bei allen vier ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die vier Sets, vom größten zum kleinsten Unterschied in Prozent"
          },
          {
            "ul": [
              "Spider-Man Heldenfigur (76346): 62,99 € bei bol, Preisempfehlung 99,99 €. Das sind 37,00 € weniger, etwa 37 Prozent.",
              "Wyldfyres verwandelbarer Drachenmech (71868): 56,99 € bei bol, Preisempfehlung 89,99 €. Das sind 33,00 € weniger, etwa 37 Prozent.",
              "Ultra-Drachenduell (71872): 127,00 € bei bol, Preisempfehlung 199,99 €. Das sind 72,99 € weniger, etwa 37 Prozent.",
              "Schwimmende Seeotter (21366): 69,99 € bei bol, Preisempfehlung 109,99 €. Das sind 40,00 € weniger, etwa 36 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Das Ultra-Drachenduell hat mit 72,99 € den größten Unterschied in Euro. Das sind 37 Prozent, genauso viel wie bei der Spider-Man Heldenfigur.",
              "Die Spider-Man Heldenfigur und Wyldfyres Drachenmech sind Sets für Kinder ab 12 und ab 9 Jahren.",
              "Die Schwimmenden Seeotter, ab 18 Jahren, sind das einzige Set der Liste für erwachsene Bauer."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Die Preisempfehlung ist der Preis, den LEGO vorschlägt, so wie die Produktseite ihn zeigt. Ein Shop darf frei wählen, was er verlangt, und ändert Preise oft von einem Tag auf den anderen. Alle Beträge stammen aus unserer Preisprüfung vom 7. Dezember 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst. Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-7-december",
        "title": "Four LEGO sets at least 36 percent below the recommended price at bol",
        "summary": "On 7 December, four LEGO sets at bol.com/be sit at least 36 percent below the recommended price, from the Spider-Man Hero Figure to the Sea Otters.",
        "body": [
          {
            "p": "On 7 December 2026, more LEGO sets at bol.com/be sit well below the recommended price. Below are four sets that bol sells itself and that stand at least 36 percent below the recommended price. We left out sets from earlier overviews, and sets that were not in stock at the check. Shipping is included for all four, because every set costs more than €25."
          },
          {
            "h2": "The four sets, from biggest to smallest difference in percent"
          },
          {
            "ul": [
              "Spider-Man Hero Figure (76346): €62.99 at bol, recommended price €99.99. That is €37.00 lower, about 37 percent.",
              "Wyldfyre's Transforming Dragon Mech (71868): €56.99 at bol, recommended price €89.99. That is €33.00 lower, about 37 percent.",
              "Ultra Dragon Battle (71872): €127.00 at bol, recommended price €199.99. That is €72.99 lower, about 37 percent.",
              "Floating Sea Otters (21366): €69.99 at bol, recommended price €109.99. That is €40.00 lower, about 36 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The Ultra Dragon Battle has the biggest difference in euros at €72.99, which is 37 percent, the same as the Spider-Man Hero Figure.",
              "The Spider-Man Hero Figure and Wyldfyre's dragon mech are sets for children from age 12 and 9.",
              "Floating Sea Otters, from age 18, is the only set on the list for adult builders."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "The recommended price is the one LEGO suggests, as the product page shows it. A shop is free to choose what it charges and often changes prices from one day to the next. All amounts come from our price check of 7 December 2026 at bol.com/be. Always check the current price at the shop before you order. On buildthatset you see the shop prices for each set side by side."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-disney-january-2027",
    "published": "2026-12-09T07:56:00.000Z",
    "updated": "2026-12-09T07:56:00.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-disney-sets-januari-2027",
        "title": "Nieuwe LEGO Disney-sets van januari 2027: Lady en de Vagebond, Sulley, Mike en Boo",
        "summary": "Zes Disney-sets komen volgens Stonewars op 1 januari 2027 uit. Welke, wat ze kosten en welke Stitch-sets al bij bol staan (prijzen van 9 december).",
        "body": [
          {
            "p": "Op 1 januari 2027 komt er een nieuwe golf LEGO Disney-sets. Stonewars toont afbeeldingen die vroeg uitlekten en noemt zes sets met die datum, plus zes andere voor januari zonder exacte dag. De bedragen hieronder zijn de Europese adviesprijzen volgens Stonewars. LEGO heeft ze zelf nog niet bevestigd, dus details kunnen nog wijzigen. Geen van deze sets staat in onze prijslijst, dus we noemen er geen bolprijs of leverstatus bij."
          },
          {
            "h2": "Zes sets op 1 januari 2027"
          },
          {
            "ul": [
              "Sulley, Mike & Boo (43340): 1.052 onderdelen, € 99,99.",
              "Lady en de Vagebond (43324): 1.044 onderdelen, € 79,99.",
              "Elsa en de Nokk (43315): 97 onderdelen, € 19,99.",
              "Aurora's minikasteel (43310): 132 onderdelen, € 19,99.",
              "Draaiende Olaf en Bruni (43309): 97 onderdelen, € 9,99.",
              "Draaiende Elsa en de Snowgies (43308): 98 onderdelen, € 9,99."
            ]
          },
          {
            "p": "De namen zijn de Engelse titels vertaald door ons. Nederlandse titels van LEGO kunnen anders luiden."
          },
          {
            "h2": "Later in januari"
          },
          {
            "p": "Voor januari 2027 noemt Stonewars ook Hula Stitch en Experiment 626 (40993, 333 onderdelen, € 24,99), Jasmines minipaleis (43311, 116 onderdelen, € 19,99), Ariels magische onderwaterpaleis (43313, 117 onderdelen, € 29,99) en Katten en honden in het magische kasteel (43314, 283 onderdelen, € 39,99). Prinses Belle in het betoverde kasteel (11088, 40 onderdelen) kost € 29,99 en Annes sandwichkraam (30745, 38 onderdelen) € 3,99. In maart volgen volgens dezelfde bron onder meer Eeyore (43325, 1.661 onderdelen, € 149,99) en Judy en Nick uit Zootropolis (43332, 560 onderdelen, € 59,99)."
          },
          {
            "h2": "Star Wars in januari: nog geruchten"
          },
          {
            "p": "Brick Fanatics meldt op gezag van BrickTap acht Star Wars-sets voor januari 2027, onder meer een X-wing Microfighter en Mustafar Duel. LEGO heeft niets aangekondigd en de aantallen onderdelen ontbreken nog. Reken er dus nog niet op."
          },
          {
            "h2": "Stitch staat al bij bol"
          },
          {
            "p": "Wie niet tot januari wil wachten, vindt in onze lijst al twee Stitch-sets die bol zelf verkoopt. Stitch en Scrump (43296, 713 onderdelen, vanaf 9 jaar) staat op € 50,00 bij een adviesprijs van € 69,99. Stitch (43249, 730 onderdelen, vanaf 9 jaar) staat op € 39,99 bij een adviesprijs van € 64,99. Beide kosten meer dan € 25 en komen dus zonder verzendkosten. Dit zijn de prijzen van de controle van 9 december 2026."
          },
          {
            "h2": "Wat dit voor jou betekent"
          },
          {
            "p": "Nieuwe sets staan in het begin vaak enkel bij LEGO zelf. Of en wanneer bol ze krijgt, weten we niet. Zodra een set in onze prijslijst staat, zie je de prijs van bol op de setpagina met de datum van de controle. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Disney January 2027 new releases",
                "url": "https://stonewars.com/news/lego-disney-january-2027-new-sets/"
              },
              {
                "label": "Brick Fanatics: full LEGO Star Wars January 2027 wave rumours",
                "url": "https://www.brickfanatics.com/full-lego-star-wars-january-2027-wave-rumours"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-disney-janvier-2027",
        "title": "Nouveaux sets LEGO Disney de janvier 2027 : La Belle et le Clochard, Sulli, Bob et Boo",
        "summary": "Six sets Disney sortent le 1er janvier 2027 selon Stonewars. Lesquels, à quel prix, et quels sets Stitch sont déjà chez bol (prix du 9 décembre).",
        "body": [
          {
            "p": "Le 1er janvier 2027, une nouvelle vague de sets LEGO Disney arrive. Stonewars montre des images sorties en avance et cite six sets avec cette date, plus six autres pour janvier sans jour précis. Les montants ci-dessous sont les prix conseillés européens selon Stonewars. LEGO ne les a pas encore confirmés, des détails peuvent donc changer. Aucun de ces sets ne figure dans notre liste de prix, nous n’indiquons donc ni prix bol ni disponibilité."
          },
          {
            "h2": "Six sets le 1er janvier 2027"
          },
          {
            "ul": [
              "Sulley, Mike & Boo (43340) : 1 052 pièces, 99,99 €.",
              "La Belle et le Clochard (43324) : 1 044 pièces, 79,99 €.",
              "Elsa et le Nokk (43315) : 97 pièces, 19,99 €.",
              "Mini-château d’Aurore (43310) : 132 pièces, 19,99 €.",
              "Olaf et Bruni qui tournent (43309) : 97 pièces, 9,99 €.",
              "Elsa et les Snowgies qui tournent (43308) : 98 pièces, 9,99 €."
            ]
          },
          {
            "p": "Les noms sont les titres anglais traduits par nos soins. Les titres français officiels de LEGO peuvent différer."
          },
          {
            "h2": "Plus tard en janvier"
          },
          {
            "p": "Pour janvier 2027, Stonewars cite aussi Hula Stitch et Expérience 626 (40993, 333 pièces, 24,99 €), le mini-palais de Jasmine (43311, 116 pièces, 19,99 €), le palais sous-marin magique d’Ariel (43313, 117 pièces, 29,99 €) et Chats et chiens au château magique (43314, 283 pièces, 39,99 €). La Belle dans le château enchanté (11088, 40 pièces) coûte 29,99 € et le stand de sandwichs d’Anna (30745, 38 pièces) 3,99 €. En mars suivent selon la même source Bourriquet (43325, 1 661 pièces, 149,99 €) et Judy et Nick de Zootopie (43332, 560 pièces, 59,99 €)."
          },
          {
            "h2": "Star Wars en janvier : encore des rumeurs"
          },
          {
            "p": "Brick Fanatics, citant BrickTap, parle de huit sets Star Wars pour janvier 2027, dont un X-wing Microfighter et Mustafar Duel. LEGO n’a rien annoncé et le nombre de pièces manque encore. Mieux vaut donc ne pas compter dessus."
          },
          {
            "h2": "Stitch est déjà chez bol"
          },
          {
            "p": "Si vous ne voulez pas attendre janvier, notre liste contient déjà deux sets Stitch que bol vend lui-même. Stitch et Scrump (43296, 713 pièces, dès 9 ans) est à 50,00 € pour un prix conseillé de 69,99 €. Stitch (43249, 730 pièces, dès 9 ans) est à 39,99 € pour un prix conseillé de 64,99 €. Les deux coûtent plus de 25 € et sont donc livrés sans frais. Ce sont les prix du contrôle du 9 décembre 2026."
          },
          {
            "h2": "Ce que cela change pour vous"
          },
          {
            "p": "Les nouveaux sets sont souvent d’abord vendus par LEGO seul. Nous ne savons pas si ni quand bol les proposera. Dès qu’un set apparaît dans notre liste, vous voyez le prix de bol sur la page du set avec la date du contrôle. Vérifiez toujours le prix actuel chez le vendeur avant de commander."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Disney January 2027 new releases",
                "url": "https://stonewars.com/news/lego-disney-january-2027-new-sets/"
              },
              {
                "label": "Brick Fanatics: full LEGO Star Wars January 2027 wave rumours",
                "url": "https://www.brickfanatics.com/full-lego-star-wars-january-2027-wave-rumours"
              }
            ]
          }
        ]
      },
      de: {
        "slug": "neue-lego-disney-sets-januar-2027",
        "title": "Neue LEGO-Disney-Sets im Januar 2027: Susi und Strolch, Sulley, Mike & Buh",
        "summary": "Laut Stonewars starten am 1. Januar 2027 sechs Disney-Sets. Welche, was sie kosten und welche Stitch-Sets es schon bei bol gibt (Preise vom 9. Dezember).",
        "body": [
          {
            "p": "Am 1. Januar 2027 kommt eine neue Welle von LEGO-Disney-Sets. Stonewars zeigt Bilder, die früh durchgesickert sind, und nennt sechs Sets mit diesem Datum, dazu sechs weitere für Januar ohne genauen Tag. Die Beträge unten sind die europäischen Preisempfehlungen laut Stonewars. LEGO hat sie selbst noch nicht bestätigt, Details können sich also noch ändern. Keines dieser Sets steht in unserer Preisliste, deshalb zeigen wir keinen bol-Preis und keine Verfügbarkeit."
          },
          {
            "h2": "Sechs Sets am 1. Januar 2027"
          },
          {
            "ul": [
              "Sulley, Mike & Buh (43340): 1.052 Teile, 99,99 €.",
              "Susi und Strolch (43324): 1.044 Teile, 79,99 €.",
              "Elsas und Nokks Abenteuer (43315): 97 Teile, 19,99 €.",
              "Auroras Mini-Schloss (43310): 132 Teile, 19,99 €.",
              "Wirbelnde Olaf & Bruni (43309): 97 Teile, 9,99 €.",
              "Wirbelnde Elsa & Schneemännchen (43308): 98 Teile, 9,99 €."
            ]
          },
          {
            "h2": "Später im Januar"
          },
          {
            "p": "Für Januar 2027 nennt Stonewars außerdem Hula-Stitch & Experiment 626 (40993, 333 Teile, 24,99 €), Jasmins Mini-Palast (43311, 116 Teile, 19,99 €), Arielles magischer Unterwasserpalast (43313, 117 Teile, 29,99 €) und Magischer Schlossspaß mit Katzen und Hunden (43314, 283 Teile, 39,99 €). Prinzessin Belle im verzauberten Schloss (11088, 40 Teile) kostet 29,99 € und Annas Besuch am Sandwichstand (30745, 38 Teile) 3,99 €. Für März nennt dieselbe Quelle I-Aah (43325, 1.661 Teile, 149,99 €) und Judy & Nick aus Zoomania (43332, 560 Teile, 59,99 €)."
          },
          {
            "h2": "Star Wars im Januar: noch Gerüchte"
          },
          {
            "p": "Brick Fanatics berichtet unter Berufung auf BrickTap von acht Star-Wars-Sets für Januar 2027, darunter ein X-Wing Microfighter und Duell auf Mustafar. LEGO hat nichts angekündigt und die Teilezahlen fehlen noch. Verlass dich also noch nicht darauf."
          },
          {
            "h2": "Stitch gibt es schon bei bol"
          },
          {
            "p": "Willst du nicht bis Januar warten, stehen in unserer Liste schon zwei Stitch-Sets, die bol selbst verkauft. Stitch und Scrump (43296, 713 Teile, ab 9 Jahren) kostet 50,00 € bei einer Preisempfehlung von 69,99 €. Stitch (43249, 730 Teile, ab 9 Jahren) kostet 39,99 € bei einer Preisempfehlung von 64,99 €. Beide kosten mehr als 25 €, der Versand ist also kostenlos. Das sind die Preise aus der Prüfung vom 9. Dezember 2026."
          },
          {
            "h2": "Was das für dich bedeutet"
          },
          {
            "p": "Neue Sets verkauft anfangs oft nur LEGO. Ob und wann bol sie anbietet, wissen wir nicht. Sobald ein Set in unserer Preisliste steht, siehst du den bol-Preis auf der Setseite, mit dem Datum der Prüfung. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          },
          {
            "h2": "Quellen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Disney January 2027 new releases",
                "url": "https://stonewars.com/news/lego-disney-january-2027-new-sets/"
              },
              {
                "label": "Brick Fanatics: full LEGO Star Wars January 2027 wave rumours",
                "url": "https://www.brickfanatics.com/full-lego-star-wars-january-2027-wave-rumours"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "new-lego-disney-sets-january-2027",
        "title": "New LEGO Disney sets for January 2027: Lady and the Tramp, Sulley, Mike & Boo",
        "summary": "Six Disney sets launch on 1 January 2027 per Stonewars. Which ones, what they cost and which Stitch sets are already at bol (prices of 9 December).",
        "body": [
          {
            "p": "A new wave of LEGO Disney sets arrives on 1 January 2027. Stonewars shows images that leaked early and names six sets with that date, plus six more for January without an exact day. The amounts below are the European recommended prices according to Stonewars. LEGO has not confirmed them itself yet, so details may still change. None of these sets is in our price list, so we show no bol price or availability for them."
          },
          {
            "h2": "Six sets on 1 January 2027"
          },
          {
            "ul": [
              "Sulley, Mike & Boo (43340): 1,052 pieces, € 99.99.",
              "Lady and the Tramp (43324): 1,044 pieces, € 79.99.",
              "Elsa and The Nokk's Adventure (43315): 97 pieces, € 19.99.",
              "Aurora's Mini Castle (43310): 132 pieces, € 19.99.",
              "Twirling Olaf & Bruni (43309): 97 pieces, € 9.99.",
              "Twirling Elsa & Snowgies (43308): 98 pieces, € 9.99."
            ]
          },
          {
            "h2": "Later in January"
          },
          {
            "p": "For January 2027 Stonewars also lists Hula Stitch & Experiment 626 (40993, 333 pieces, € 24.99), Jasmine's Mini Palace (43311, 116 pieces, € 19.99), Ariel's Magical Underwater Palace (43313, 117 pieces, € 29.99) and Cats and Dogs Magical Castle Fun (43314, 283 pieces, € 39.99). Princess Belle in the Enchanted Castle (11088, 40 pieces) is € 29.99 and Anna's Sandwich Stand Visit (30745, 38 pieces) is € 3.99. In March the same source lists Eeyore (43325, 1,661 pieces, € 149.99) and Zootopia's Judy & Nick (43332, 560 pieces, € 59.99)."
          },
          {
            "h2": "Star Wars in January: still rumours"
          },
          {
            "p": "Brick Fanatics, citing BrickTap, reports eight Star Wars sets for January 2027, including an X-wing Microfighter and Mustafar Duel. LEGO has announced nothing and the piece counts are still missing. Don't count on them yet."
          },
          {
            "h2": "Stitch is already at bol"
          },
          {
            "p": "If you don't want to wait until January, our list already holds two Stitch sets that bol sells itself. Stitch and Scrump (43296, 713 pieces, ages 9 and up) is € 50.00 against a recommended price of € 69.99. Stitch (43249, 730 pieces, ages 9 and up) is € 39.99 against a recommended price of € 64.99. Both cost more than € 25, so shipping is free. These are the prices from the check of 9 December 2026."
          },
          {
            "h2": "What this means for you"
          },
          {
            "p": "New sets are often sold only by LEGO at first. We don't know if or when bol will stock them. Once a set is in our price list, you see the bol price on the set page with the date of the check. Always check the current price at the shop before you order."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Disney January 2027 new releases",
                "url": "https://stonewars.com/news/lego-disney-january-2027-new-sets/"
              },
              {
                "label": "Brick Fanatics: full LEGO Star Wars January 2027 wave rumours",
                "url": "https://www.brickfanatics.com/full-lego-star-wars-january-2027-wave-rumours"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "harry-potter-2026-12-11",
    "published": "2026-12-11T08:00:00.000Z",
    "updated": "2026-12-11T08:00:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-harry-potter-bij-bol-prijs-per-steen-11-december",
        "title": "LEGO Harry Potter bij bol: vijf sets van € 17,99 tot € 116,00 met prijs per steen",
        "summary": "Vijf LEGO Harry Potter-sets bij bol.com/be van € 17,99 tot € 116,00, met stenen, leeftijd en prijs per steen. Prijzen van de controle van 11 december 2026.",
        "body": [
          {
            "p": "Harry Potter is een van de geliefdste thema's onder de kerstboom. Daarom zetten we vijf LEGO Harry Potter-sets op een rij, van de laagste naar de hoogste prijs, met de leeftijd die LEGO erbij vermeldt. Bol.com/be verkoopt ze alle vijf zelf. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending."
          },
          {
            "h2": "Kasteel Zweinstein: toverspreukenles (76442): ongeveer € 0,09 per steen"
          },
          {
            "p": "Een set van 204 stenen, vanaf 8 jaar. Hij kost € 17,99 bij bol, adviesprijs € 19,99. Dat is € 2,00 lager, ongeveer 10 procent."
          },
          {
            "h2": "Magicobus (76446): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een set van 499 stenen, vanaf 8 jaar. Hij kost € 40,99 bij bol, adviesprijs € 49,99. Dat is € 9,00 lager, ongeveer 18 procent."
          },
          {
            "h2": "De ketel: het geheime toverdrankenlokaal (76464): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een set van 652 stenen, vanaf 10 jaar. Hij kost € 48,99 bij bol, adviesprijs € 59,99. Dat is € 11,00 lager, ongeveer 18 procent."
          },
          {
            "h2": "Kasteel Zweinstein Ziekenzaal (76463): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een set van 907 stenen, vanaf 9 jaar. Hij kost € 68,99 bij bol, adviesprijs € 99,99. Dat is € 31,00 lager, ongeveer 31 procent."
          },
          {
            "h2": "De Steen der Wijzen (76466): ongeveer € 0,07 per steen"
          },
          {
            "p": "Een set van 1.571 stenen, vanaf 18 jaar. Hij kost € 116,00 bij bol, adviesprijs € 159,99. Dat is € 43,99 lager, ongeveer 27 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "Alleen de eerste set staat onder € 25. Daar komt bij bol € 2,99 verzending bij. Vanaf € 25 is de verzending gratis. We vergelijken met de adviesprijs die bol bij de set toont. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 11 december 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-harry-potter-chez-bol-prix-par-brique-11-decembre",
        "title": "LEGO Harry Potter chez bol : cinq sets de 17,99 € à 116,00 € avec prix par brique",
        "summary": "Cinq sets LEGO Harry Potter chez bol.com/be de 17,99 € à 116,00 €, avec briques, âge et prix par brique. Prix du contrôle du 11 décembre 2026.",
        "body": [
          {
            "p": "Harry Potter reste l’un des thèmes préférés au pied du sapin. Nous avons donc mis cinq sets LEGO Harry Potter côte à côte, du prix le plus bas au plus élevé, avec l’âge indiqué par LEGO. Bol.com/be les vend tous les cinq lui-même. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison."
          },
          {
            "h2": "Le château de Poudlard : le cours de sortilèges (76442): environ 0,09 € par brique"
          },
          {
            "p": "Un set de 204 briques, dès 8 ans. Il coûte 17,99 € chez bol, prix conseillé 19,99 €. Soit 2,00 € de moins, environ 10 %."
          },
          {
            "h2": "Aventure en Magicobus (76446): environ 0,08 € par brique"
          },
          {
            "p": "Un set de 499 briques, dès 8 ans. Il coûte 40,99 € chez bol, prix conseillé 49,99 €. Soit 9,00 € de moins, environ 18 %."
          },
          {
            "h2": "Le chaudron : le cours de potions caché (76464): environ 0,08 € par brique"
          },
          {
            "p": "Un set de 652 briques, dès 10 ans. Il coûte 48,99 € chez bol, prix conseillé 59,99 €. Soit 11,00 € de moins, environ 18 %."
          },
          {
            "h2": "Le château de Poudlard : l’infirmerie (76463): environ 0,08 € par brique"
          },
          {
            "p": "Un set de 907 briques, dès 9 ans. Il coûte 68,99 € chez bol, prix conseillé 99,99 €. Soit 31,00 € de moins, environ 31 %."
          },
          {
            "h2": "L’école des sorciers, édition collector (76466): environ 0,07 € par brique"
          },
          {
            "p": "Un set de 1 571 briques, dès 18 ans. Il coûte 116,00 € chez bol, prix conseillé 159,99 €. Soit 43,99 € de moins, environ 27 %."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Seul le premier set est à moins de 25 €. Chez bol, 2,99 € de livraison s’y ajoutent. Dès 25 €, la livraison est gratuite. Nous comparons avec le prix conseillé que bol affiche sur la fiche du set. Les prix changent souvent, parfois en une journée. Tous les montants viennent de notre contrôle du 11 décembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel en boutique avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-harry-potter-bei-bol-preis-pro-teil-11-dezember",
        "title": "LEGO Harry Potter bei bol: fünf Sets von 17,99 € bis 116,00 € mit Preis pro Teil",
        "summary": "Fünf LEGO-Harry-Potter-Sets bei bol.com/be von 17,99 € bis 116,00 €, mit Teilezahl, Alter und Preis pro Teil. Preise aus der Prüfung vom 11. Dezember 2026.",
        "body": [
          {
            "p": "Harry Potter gehört zu den Lieblingsthemen unter dem Weihnachtsbaum. Deshalb hier fünf LEGO-Harry-Potter-Sets, vom niedrigsten zum höchsten Preis, jeweils mit dem Alter, das LEGO angibt. bol.com/be verkauft alle fünf selbst. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl, ohne Versand."
          },
          {
            "h2": "Schloss Hogwarts: Zauberkunstunterricht (76442): etwa 0,09 € pro Teil"
          },
          {
            "p": "Ein Set mit 204 Teilen, ab 8 Jahren. Es kostet 17,99 € bei bol, Preisempfehlung 19,99 €. Das sind 2,00 € weniger, etwa 10 Prozent."
          },
          {
            "h2": "Abenteuer mit dem Fahrenden Ritter (76446): etwa 0,08 € pro Teil"
          },
          {
            "p": "Ein Set mit 499 Teilen, ab 8 Jahren. Es kostet 40,99 € bei bol, Preisempfehlung 49,99 €. Das sind 9,00 € weniger, etwa 18 Prozent."
          },
          {
            "h2": "Zaubertrankkessel: Geheimes Klassenzimmer (76464): etwa 0,08 € pro Teil"
          },
          {
            "p": "Ein Set mit 652 Teilen, ab 10 Jahren. Es kostet 48,99 € bei bol, Preisempfehlung 59,99 €. Das sind 11,00 € weniger, etwa 18 Prozent."
          },
          {
            "h2": "Schloss Hogwarts: Krankenflügel (76463): etwa 0,08 € pro Teil"
          },
          {
            "p": "Ein Set mit 907 Teilen, ab 9 Jahren. Es kostet 68,99 € bei bol, Preisempfehlung 99,99 €. Das sind 31,00 € weniger, etwa 31 Prozent."
          },
          {
            "h2": "Der Stein der Weisen Sammleredition (76466): etwa 0,07 € pro Teil"
          },
          {
            "p": "Ein Set mit 1.571 Teilen, ab 18 Jahren. Es kostet 116,00 € bei bol, Preisempfehlung 159,99 €. Das sind 43,99 € weniger, etwa 27 Prozent."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Nur das erste Set kostet weniger als 25 €. Dafür rechnet bol 2,99 € Versand. Ab 25 € ist der Versand kostenlos. Wir vergleichen mit der Preisempfehlung, die bol auf der Setseite zeigt. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 11. Dezember 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-harry-potter-at-bol-price-per-piece-11-december",
        "title": "LEGO Harry Potter at bol: five sets from €17.99 to €116.00 with price per piece",
        "summary": "Five LEGO Harry Potter sets at bol.com/be from €17.99 to €116.00, with pieces, age and price per piece. Prices from the check of 11 December 2026.",
        "body": [
          {
            "p": "Harry Potter is one of the favourite themes under the Christmas tree. So here are five LEGO Harry Potter sets, from the lowest to the highest price, with the age LEGO lists. Bol.com/be sells all five itself. The price per piece is the set price divided by the number of pieces, without shipping."
          },
          {
            "h2": "Hogwarts Castle: Charms Class (76442): about €0.09 per piece"
          },
          {
            "p": "A set of 204 pieces, ages 8 and up. It costs €17.99 at bol, recommended price €19.99. That is €2.00 lower, about 10 percent."
          },
          {
            "h2": "Knight Bus Adventure (76446): about €0.08 per piece"
          },
          {
            "p": "A set of 499 pieces, ages 8 and up. It costs €40.99 at bol, recommended price €49.99. That is €9.00 lower, about 18 percent."
          },
          {
            "h2": "Cauldron: Secret Potions Classroom (76464): about €0.08 per piece"
          },
          {
            "p": "A set of 652 pieces, ages 10 and up. It costs €48.99 at bol, recommended price €59.99. That is €11.00 lower, about 18 percent."
          },
          {
            "h2": "Hogwarts Castle: Hospital Wing (76463): about €0.08 per piece"
          },
          {
            "p": "A set of 907 pieces, ages 9 and up. It costs €68.99 at bol, recommended price €99.99. That is €31.00 lower, about 31 percent."
          },
          {
            "h2": "Philosopher's Stone Collectors' Edition (76466): about €0.07 per piece"
          },
          {
            "p": "A set of 1,571 pieces, ages 18 and up. It costs €116.00 at bol, recommended price €159.99. That is €43.99 lower, about 27 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "Only the first set is under €25. Bol adds €2.99 shipping to it. From €25, shipping is free. We compare with the recommended price that bol shows on the set page. Prices change often, sometimes within a day. All amounts come from our price check of 11 December 2026 at bol.com/be. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-12-14",
    "published": "2026-12-14T08:05:00.000Z",
    "updated": "2026-12-14T08:05:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-14-december",
        "title": "Vijf LEGO-sets die bij bol minstens 36 procent onder de adviesprijs staan",
        "summary": "Vijf LEGO-sets staan op 14 december bij bol.com/be minstens 36 procent onder de adviesprijs, van de Verdonkeremaansteeg tot de Vintage stoomtrein.",
        "body": [
          {
            "p": "Op 14 december 2026 staan er opnieuw LEGO-sets ruim onder de adviesprijs bij bol.com/be. Hieronder staan vijf sets die bol zelf verkoopt en die minstens 36 procent onder de adviesprijs staan. Sets uit eerdere overzichten laten we weg. De verzending is bij alle vijf inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De vijf sets, van groot naar klein verschil in procent"
          },
          {
            "ul": [
              "Verdonkeremaansteeg tovenaarswinkels (76471): € 56,99 bij bol, adviesprijs € 99,99. Dat is € 43,00 lager, ongeveer 43 procent.",
              "Peanuts: Snoopy's hondenhok (21368): € 49,99 bij bol, adviesprijs € 79,99. Dat is € 30,00 lager, ongeveer 38 procent.",
              "Boomhut voor de vrienden (42652): € 44,99 bij bol, adviesprijs € 69,99. Dat is € 25,00 lager, ongeveer 36 procent.",
              "Vintage stoomtrein (60511): € 57,99 bij bol, adviesprijs € 89,99. Dat is € 32,00 lager, ongeveer 36 procent.",
              "Bospaddenstoelen (11505): € 50,99 bij bol, adviesprijs € 79,99. Dat is € 29,00 lager, ongeveer 36 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De Verdonkeremaansteeg tovenaarswinkels (76471) heeft met € 43,00 het grootste verschil in euro en procent van de vijf.",
              "Peanuts: Snoopy's hondenhok is met 18 jaar en ouder een set voor volwassen bouwers, net als de Bospaddenstoelen.",
              "De Boomhut voor de vrienden en de Vintage stoomtrein zijn sets voor kinderen vanaf 8 en 7 jaar."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "De adviesprijs is de prijs die LEGO aanbeveelt, zoals de productpagina hem toont. Een winkel mag zelf kiezen wat hij vraagt en past prijzen vaak van dag tot dag aan. Alle bedragen komen uit onze prijscontrole van 14 december 2026 bij bol.com/be. Kijk de actuele prijs dus altijd na bij de winkel voor je bestelt. Op buildthatset zie je per set de prijzen van de shops naast elkaar."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-14-decembre",
        "title": "Cinq sets LEGO au moins 36 % sous le prix conseillé chez bol",
        "summary": "Le 14 décembre, cinq sets LEGO sont au moins 36 % sous le prix conseillé chez bol.com/be, de l’Allée des Embrumes au train à vapeur rétro.",
        "body": [
          {
            "p": "Le 14 décembre 2026, plusieurs sets LEGO sont de nouveau nettement sous le prix conseillé chez bol.com/be. Voici cinq sets que bol vend lui-même et qui sont au moins 36 % sous le prix conseillé. Nous avons écarté les sets d’aperçus précédents. La livraison est comprise pour les cinq, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les cinq sets, de l’écart le plus fort au plus faible en pourcentage"
          },
          {
            "ul": [
              "Les boutiques magiques de l’Allée des Embrumes (76471) : 56,99 € chez bol, prix conseillé 99,99 €. Soit 43,00 € de moins, environ 43 %.",
              "Peanuts : la niche de Snoopy (21368) : 49,99 € chez bol, prix conseillé 79,99 €. Soit 30,00 € de moins, environ 38 %.",
              "La cabane de l'amitié (42652) : 44,99 € chez bol, prix conseillé 69,99 €. Soit 25,00 € de moins, environ 36 %.",
              "Le train à vapeur rétro (60511) : 57,99 € chez bol, prix conseillé 89,99 €. Soit 32,00 € de moins, environ 36 %.",
              "Les champignons des bois (11505) : 50,99 € chez bol, prix conseillé 79,99 €. Soit 29,00 € de moins, environ 36 %."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "Les boutiques magiques de l’Allée des Embrumes (76471) affichent le plus grand écart en euros (43,00 €) comme en pourcentage.",
              "La niche de Snoopy et Les champignons des bois sont des sets pour constructeurs adultes, à partir de 18 ans.",
              "La cabane de l’amitié et Le train à vapeur rétro s’adressent aux enfants à partir de 8 et 7 ans."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Le prix conseillé est celui que LEGO recommande, tel que la fiche produit l’affiche. Un magasin fixe lui-même son prix et le modifie souvent d’un jour à l’autre. Tous les montants viennent de notre contrôle des prix du 14 décembre 2026 chez bol.com/be. Vérifiez donc toujours le prix actuel dans la boutique avant de commander. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-14-dezember",
        "title": "Fünf LEGO-Sets bei bol mindestens 36 Prozent unter der Preisempfehlung",
        "summary": "Am 14. Dezember liegen fünf LEGO-Sets bei bol.com/be mindestens 36 Prozent unter der Preisempfehlung, von der Nokturngasse bis zur Dampflok.",
        "body": [
          {
            "p": "Am 14. Dezember 2026 liegen weitere LEGO-Sets bei bol.com/be deutlich unter der Preisempfehlung. Unten stehen fünf Sets, die bol selbst verkauft und die mindestens 36 Prozent unter der Preisempfehlung liegen. Sets aus früheren Übersichten haben wir weggelassen. Bei allen fünf ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die fünf Sets, vom größten zum kleinsten Unterschied in Prozent"
          },
          {
            "ul": [
              "Nokturngasse™ Zauberläden (76471): 56,99 € bei bol, Preisempfehlung 99,99 €. Das sind 43,00 € weniger, etwa 43 Prozent.",
              "Peanuts: Snoopys Hundehütte (21368): 49,99 € bei bol, Preisempfehlung 79,99 €. Das sind 30,00 € weniger, etwa 38 Prozent.",
              "Freundschafts-Baumhaus (42652): 44,99 € bei bol, Preisempfehlung 69,99 €. Das sind 25,00 € weniger, etwa 36 Prozent.",
              "Nostalgische Dampflok (60511): 57,99 € bei bol, Preisempfehlung 89,99 €. Das sind 32,00 € weniger, etwa 36 Prozent.",
              "Waldpilze (11505): 50,99 € bei bol, Preisempfehlung 79,99 €. Das sind 29,00 € weniger, etwa 36 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Die Nokturngasse Zauberläden (76471) haben den größten Unterschied in Euro (43,00 €) und in Prozent.",
              "Peanuts: Snoopys Hundehütte und die Waldpilze sind Sets für erwachsene Bauer ab 18 Jahren.",
              "Das Freundschafts-Baumhaus und die Nostalgische Dampflok sind Sets für Kinder ab 8 und ab 7 Jahren."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Die Preisempfehlung ist der Preis, den LEGO vorschlägt, so wie die Produktseite ihn zeigt. Ein Shop darf frei wählen, was er verlangt, und ändert Preise oft von einem Tag auf den anderen. Alle Beträge stammen aus unserer Preisprüfung vom 14. Dezember 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst. Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-14-december",
        "title": "Five LEGO sets at least 36 percent below the recommended price at bol",
        "summary": "On 14 December, five LEGO sets at bol.com/be sit at least 36 percent below the recommended price, from Knockturn Alley to the Vintage Steam Train.",
        "body": [
          {
            "p": "On 14 December 2026, more LEGO sets at bol.com/be sit well below the recommended price. Below are five sets that bol sells itself and that sit at least 36 percent below the recommended price. We left out sets from earlier overviews. Shipping is included for all five, because every set costs more than €25."
          },
          {
            "h2": "The five sets, from biggest to smallest difference in percent"
          },
          {
            "ul": [
              "Knockturn Alley™ Wizarding Shops (76471): €56.99 at bol, recommended price €99.99. That is €43.00 lower, about 43 percent.",
              "Peanuts: Snoopy's Doghouse (21368): €49.99 at bol, recommended price €79.99. That is €30.00 lower, about 38 percent.",
              "Friendship Tree House Hangout (42652): €44.99 at bol, recommended price €69.99. That is €25.00 lower, about 36 percent.",
              "Vintage Steam Train (60511): €57.99 at bol, recommended price €89.99. That is €32.00 lower, about 36 percent.",
              "Woodland Mushrooms (11505): €50.99 at bol, recommended price €79.99. That is €29.00 lower, about 36 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "Knockturn Alley Wizarding Shops (76471) has the biggest difference in euros (€43.00) and in percent.",
              "Peanuts: Snoopy's Doghouse and Woodland Mushrooms are sets for adult builders, aged 18 and up.",
              "The Friendship Tree House Hangout and the Vintage Steam Train are sets for children aged 8 and up and 7 and up."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "The recommended price is the one LEGO suggests, as the product page shows it. A shop is free to choose what it charges and often changes prices from one day to the next. All amounts come from our price check of 14 December 2026 at bol.com/be. Always check the current price at the shop before you order. On buildthatset you see the shop prices for each set side by side."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-botanicals-january-2027",
    "published": "2026-12-16T08:05:00.000Z",
    "updated": "2026-12-16T08:05:00.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-botanicals-sets-januari-2027",
        "title": "Nieuwe LEGO Botanicals van januari 2027: Boeket pioenrozen, Kersenbloesemtakken en Lovely Plants",
        "summary": "Nieuwe bloemensets van januari 2027 volgens Stonewars, en drie Botanicals die al bij bol staan met prijs (prijzen van 16 december).",
        "body": [
          {
            "p": "In januari 2027 komt er een nieuwe reeks bloemen- en plantensets van LEGO. Stonewars toont ze met Europese adviesprijzen en noemt 1 januari 2027 voor een deel ervan. Brick Fanatics beschreef dezelfde reeks eerder als geruchten, afkomstig van een Instagram-account met uitgelekte sets. Hou er dus rekening mee dat data en aantallen nog kunnen wijzigen. Drie van de sets staan al in onze prijslijst, de rest niet. Daarbij noemen we geen bolprijs of leverstatus."
          },
          {
            "h2": "Op 1 januari 2027"
          },
          {
            "ul": [
              "Lovely Plants (11518): 274 onderdelen, vanaf 9 jaar, € 19,99.",
              "Creative Flowers (11229): 117 onderdelen, vanaf 4 jaar, € 14,99.",
              "Creative Flower Garden with Animals (11046, LEGO Classic): 333 onderdelen, € 24,99.",
              "Hearts of Love (40977, versiering voor Valentijn): 158 onderdelen, € 12,99."
            ]
          },
          {
            "p": "De namen zijn de Engelse titels van de bron. Nederlandse titels van LEGO kunnen anders luiden."
          },
          {
            "h2": "Later in januari en in het voorjaar"
          },
          {
            "p": "Stonewars noemt voor januari ook zes kleine bloemetjes van € 4,99 elk: Buttercup (11532), Malva (11533), Bluebell (11534), Sweet Pea (11535), Nasturtium (11536) en Chicory Flowers (11537), met 56 tot 78 onderdelen. Wild Orchid (11519, 606 onderdelen, € 59,99) staat bij Stonewars op januari, terwijl Brick Fanatics maart noemt. Perfectly Pastel Flower Bouquet (11522) komt in februari. In maart volgen volgens Stonewars Wisteria Bonsai Tree (11521, 774 onderdelen, € 59,99) en Modern Ikebana Flower Arrangement (11529, 644 onderdelen, € 49,99). Voor die twee ontbreken nog een winkellink en een echte afbeelding."
          },
          {
            "h2": "Drie Botanicals staan al bij bol"
          },
          {
            "p": "Drie sets uit deze reeks vind je al in onze lijst. Ze worden door bol zelf verkocht en zijn voor volwassenen (vanaf 18 jaar). Stonewars noemt voor alle drie het bedrag dat je hieronder als adviesprijs ziet."
          },
          {
            "ul": [
              "Boeket pioenrozen (11515): 633 onderdelen, € 52,99 bij bol. Adviesprijs volgens Stonewars: € 59,99. Gratis verzending.",
              "Pastelkleurig bloemenboeket (11522): 650 onderdelen, € 52,99 bij bol, bij een adviesprijs van € 59,99. Gratis verzending.",
              "Kersenbloesemtakken (11516): 405 onderdelen, € 24,99 bij bol, adviesprijs volgens Stonewars € 29,99. Met € 2,99 verzending kom je op € 27,98, want bol levert pas gratis vanaf € 25."
            ]
          },
          {
            "p": "Dit zijn de prijzen van de controle van 16 december 2026. Of een set al meteen leverbaar is of dat je vooruit bestelt, zie je bij bol zelf."
          },
          {
            "h2": "Wat dit voor jou betekent"
          },
          {
            "p": "Wie een bloemenset wil geven voor Valentijn of voor het voorjaar, kan nu al kijken wat bol vraagt. De overige sets uit deze reeks staan nog niet in onze lijst. Zodra dat zo is, zie je de prijs van bol op de setpagina met de datum van de controle. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Botanicals 11518 Lovely Plants, 11229 Creative Flowers and more, January 2027",
                "url": "https://stonewars.com/news/lego-11518-lovely-plants-11229-creative-flowers-botanicals-jan-27/"
              },
              {
                "label": "Stonewars: LEGO 11046 Creative Flower Garden with Animals and 40977 Hearts of Love",
                "url": "https://stonewars.com/news/lego-11046-flower-garden-40977-hearts-love/"
              },
              {
                "label": "Brick Fanatics: LEGO Botanicals 2027 rumours, 13 new sets reported",
                "url": "https://www.brickfanatics.com/lego-botanicals-2027-rumours-13-new-sets-reported"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-botanicals-janvier-2027",
        "title": "Nouveaux LEGO Botanicals de janvier 2027 : Bouquet de pivoines, Branches de cerisier et Lovely Plants",
        "summary": "Les nouveaux sets de fleurs de janvier 2027 selon Stonewars, et trois Botanicals déjà chez bol avec leur prix (prix du 16 décembre).",
        "body": [
          {
            "p": "En janvier 2027, LEGO sort une nouvelle série de sets de fleurs et de plantes. Stonewars les présente avec les prix conseillés européens et indique le 1er janvier 2027 pour une partie d’entre eux. Brick Fanatics avait décrit la même série comme une rumeur venue d’une fuite sur Instagram. Dates et nombres de pièces peuvent donc encore changer. Trois des sets figurent déjà dans notre liste de prix, les autres non. Pour ceux-là, nous n’indiquons ni prix bol ni disponibilité."
          },
          {
            "h2": "Le 1er janvier 2027"
          },
          {
            "ul": [
              "Lovely Plants (11518) : 274 pièces, dès 9 ans, 19,99 €.",
              "Creative Flowers (11229) : 117 pièces, dès 4 ans, 14,99 €.",
              "Creative Flower Garden with Animals (11046, LEGO Classic) : 333 pièces, 24,99 €.",
              "Hearts of Love (40977, décoration pour la Saint-Valentin) : 158 pièces, 12,99 €."
            ]
          },
          {
            "p": "Les noms sont les titres anglais de la source. Les titres français officiels de LEGO peuvent différer."
          },
          {
            "h2": "Plus tard en janvier et au printemps"
          },
          {
            "p": "Pour janvier, Stonewars cite aussi six petites fleurs à 4,99 € pièce : Buttercup (11532), Malva (11533), Bluebell (11534), Sweet Pea (11535), Nasturtium (11536) et Chicory Flowers (11537), de 56 à 78 pièces. Wild Orchid (11519, 606 pièces, 59,99 €) figure en janvier chez Stonewars, alors que Brick Fanatics parle de mars. Le Perfectly Pastel Flower Bouquet (11522) arrive en février. En mars suivent selon Stonewars Wisteria Bonsai Tree (11521, 774 pièces, 59,99 €) et Modern Ikebana Flower Arrangement (11529, 644 pièces, 49,99 €). Pour ces deux-là, le lien vers la boutique et une vraie image manquent encore."
          },
          {
            "h2": "Trois Botanicals sont déjà chez bol"
          },
          {
            "p": "Trois sets de cette série figurent déjà dans notre liste. Ils sont vendus par bol même et destinés aux adultes (dès 18 ans). Stonewars cite pour les trois le montant que vous voyez ci-dessous comme prix conseillé."
          },
          {
            "ul": [
              "Bouquet de pivoines (11515) : 633 pièces, 52,99 € chez bol. Prix conseillé selon Stonewars : 59,99 €. Livraison gratuite.",
              "Bouquet de fleurs pastel (11522) : 650 pièces, 52,99 € chez bol, pour un prix conseillé de 59,99 €. Livraison gratuite.",
              "Branches de cerisier en fleurs (11516) : 405 pièces, 24,99 € chez bol, prix conseillé selon Stonewars 29,99 €. Avec 2,99 € de livraison, vous arrivez à 27,98 €, car bol livre gratuitement seulement à partir de 25 €."
            ]
          },
          {
            "p": "Ce sont les prix du relevé du 16 décembre 2026. Pour savoir si un set est livrable tout de suite ou à précommander, consultez bol directement."
          },
          {
            "h2": "Ce que cela change pour vous"
          },
          {
            "p": "Si vous cherchez un set de fleurs pour la Saint-Valentin ou le printemps, vous pouvez déjà voir ce que demande bol. Les autres sets de cette série ne figurent pas encore dans notre liste. Dès que ce sera le cas, vous verrez le prix de bol sur la page du set avec la date du relevé. Vérifiez toujours le prix actuel en boutique avant de commander."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Botanicals 11518 Lovely Plants, 11229 Creative Flowers and more, January 2027",
                "url": "https://stonewars.com/news/lego-11518-lovely-plants-11229-creative-flowers-botanicals-jan-27/"
              },
              {
                "label": "Stonewars: LEGO 11046 Creative Flower Garden with Animals and 40977 Hearts of Love",
                "url": "https://stonewars.com/news/lego-11046-flower-garden-40977-hearts-love/"
              },
              {
                "label": "Brick Fanatics: LEGO Botanicals 2027 rumours, 13 new sets reported",
                "url": "https://www.brickfanatics.com/lego-botanicals-2027-rumours-13-new-sets-reported"
              }
            ]
          }
        ]
      },
      de: {
        "slug": "neue-lego-botanicals-januar-2027",
        "title": "Neue LEGO Botanicals im Januar 2027: Pfingstrosenstrauß, Kirschblütenzweige und Lovely Plants",
        "summary": "Neue Blumensets für Januar 2027 laut Stonewars, und drei Botanicals, die es schon mit Preis bei bol gibt (Preise vom 16. Dezember).",
        "body": [
          {
            "p": "Im Januar 2027 bringt LEGO eine neue Reihe von Blumen- und Pflanzensets. Stonewars zeigt sie mit europäischen Preisempfehlungen und nennt für einige den 1. Januar 2027. Brick Fanatics beschrieb dieselbe Reihe früher als Gerüchte eines Leakers auf Instagram. Daten und Teilezahlen können sich also noch ändern. Drei der Sets stehen schon in unserer Preisliste, die anderen nicht. Für diese nennen wir keinen bol-Preis und keine Verfügbarkeit."
          },
          {
            "h2": "Am 1. Januar 2027"
          },
          {
            "ul": [
              "Lovely Plants (11518): 274 Teile, ab 9 Jahren, 19,99 €.",
              "Kreative Blumen (11229): 117 Teile, ab 4 Jahren, 14,99 €.",
              "Kreativer Blumengarten mit Tieren (11046, LEGO Classic): 333 Teile, 24,99 €.",
              "Herzen der Liebe (40977, Valentinsdeko): 158 Teile, 12,99 €."
            ]
          },
          {
            "h2": "Später im Januar und im Frühling"
          },
          {
            "p": "Für Januar nennt Stonewars außerdem sechs kleine Blumen zu je 4,99 €: Hahnenfuß (11532), Malve (11533), Glockenblume (11534), Wicke (11535), Kapuzinerkresse (11536) und Wegwarte (11537), mit 56 bis 78 Teilen. Die Wilde Orchidee (11519, 606 Teile, 59,99 €) steht bei Stonewars im Januar, Brick Fanatics nennt März. Der Pastell-Blumenstrauß (11522) folgt im Februar. Im März kommen laut Stonewars der Glyzinien-Bonsai (11521, 774 Teile, 59,99 €) und das Moderne Ikebana-Blumenarrangement (11529, 644 Teile, 49,99 €). Für diese beiden fehlen noch ein Shoplink und ein echtes Bild."
          },
          {
            "h2": "Drei Botanicals gibt es schon bei bol"
          },
          {
            "p": "Drei Sets dieser Reihe stehen schon in unserer Liste. bol verkauft sie selbst, sie sind für Erwachsene gedacht (ab 18 Jahren). Stonewars nennt für alle drei den Betrag unten als Preisempfehlung."
          },
          {
            "ul": [
              "Pfingstrosenstrauß (11515): 633 Teile, 52,99 € bei bol. Preisempfehlung laut Stonewars: 59,99 €. Kostenloser Versand.",
              "Pastell-Blumenstrauß (11522): 650 Teile, 52,99 € bei bol, bei einer Preisempfehlung von 59,99 €. Kostenloser Versand.",
              "Kirschblütenzweige (11516): 405 Teile, 24,99 € bei bol, Preisempfehlung laut Stonewars 29,99 €. Mit 2,99 € Versand kommst du auf 27,98 €, denn bol liefert erst ab 25 € kostenlos."
            ]
          },
          {
            "p": "Das sind die Preise aus der Prüfung vom 16. Dezember 2026. Ob ein Set sofort lieferbar oder eine Vorbestellung ist, siehst du bei bol selbst."
          },
          {
            "h2": "Was das für dich bedeutet"
          },
          {
            "p": "Möchtest du ein Blumenset für den Valentinstag oder den Frühling, siehst du jetzt schon, was bol verlangt. Die anderen Sets dieser Reihe stehen noch nicht in unserer Liste. Sobald sie dort sind, siehst du den bol-Preis auf der Setseite, mit dem Datum der Prüfung. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          },
          {
            "h2": "Quellen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Botanicals 11518 Lovely Plants, 11229 Creative Flowers and more, January 2027",
                "url": "https://stonewars.com/news/lego-11518-lovely-plants-11229-creative-flowers-botanicals-jan-27/"
              },
              {
                "label": "Stonewars: LEGO 11046 Creative Flower Garden with Animals and 40977 Hearts of Love",
                "url": "https://stonewars.com/news/lego-11046-flower-garden-40977-hearts-love/"
              },
              {
                "label": "Brick Fanatics: LEGO Botanicals 2027 rumours, 13 new sets reported",
                "url": "https://www.brickfanatics.com/lego-botanicals-2027-rumours-13-new-sets-reported"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "new-lego-botanicals-january-2027",
        "title": "New LEGO Botanicals for January 2027: Peony Bouquet, Cherry Blossom Branches and Lovely Plants",
        "summary": "New flower sets for January 2027 according to Stonewars, and three Botanicals already at bol with a price (prices from 16 December).",
        "body": [
          {
            "p": "In January 2027 LEGO brings a new run of flower and plant sets. Stonewars shows them with European recommended prices and gives 1 January 2027 for some of them. Brick Fanatics earlier described the same run as rumours from a leaker on Instagram. So dates and piece counts may still change. Three of the sets are already in our price list, the rest are not. For those we give no bol price or availability."
          },
          {
            "h2": "On 1 January 2027"
          },
          {
            "ul": [
              "Lovely Plants (11518): 274 pieces, ages 9 and up, €19.99.",
              "Creative Flowers (11229): 117 pieces, ages 4 and up, €14.99.",
              "Creative Flower Garden with Animals (11046, LEGO Classic): 333 pieces, €24.99.",
              "Hearts of Love (40977, Valentine's decoration): 158 pieces, €12.99."
            ]
          },
          {
            "h2": "Later in January and in spring"
          },
          {
            "p": "For January, Stonewars also lists six small flowers at €4.99 each: Buttercup (11532), Malva (11533), Bluebell (11534), Sweet Pea (11535), Nasturtium (11536) and Chicory Flowers (11537), with 56 to 78 pieces. Wild Orchid (11519, 606 pieces, €59.99) is in January at Stonewars, while Brick Fanatics says March. Perfectly Pastel Flower Bouquet (11522) follows in February. In March come, according to Stonewars, Wisteria Bonsai Tree (11521, 774 pieces, €59.99) and Modern Ikebana Flower Arrangement (11529, 644 pieces, €49.99). For those two, a shop link and a real image are still missing."
          },
          {
            "h2": "Three Botanicals are already at bol"
          },
          {
            "p": "Three sets from this run are already in our list. bol sells them itself and they are meant for adults (ages 18 and up). Stonewars gives the amount you see below as the recommended price for all three."
          },
          {
            "ul": [
              "Peony Bouquet (11515): 633 pieces, €52.99 at bol. Recommended price according to Stonewars: €59.99. Free shipping.",
              "Perfectly Pastel Flower Bouquet (11522): 650 pieces, €52.99 at bol, against a recommended price of €59.99. Free shipping.",
              "Cherry Blossom Branches (11516): 405 pieces, €24.99 at bol, recommended price according to Stonewars €29.99. With €2.99 shipping you come to €27.98, because bol only delivers free from €25."
            ]
          },
          {
            "p": "These are the prices from the check of 16 December 2026. Whether a set is ready to ship or a pre-order, you see at bol itself."
          },
          {
            "h2": "What this means for you"
          },
          {
            "p": "If you want a flower set for Valentine's Day or for spring, you can already see what bol asks. The other sets in this run are not in our list yet. Once they are, you see the bol price on the set page with the date of the check. Always check the current price at the shop before you order."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Botanicals 11518 Lovely Plants, 11229 Creative Flowers and more, January 2027",
                "url": "https://stonewars.com/news/lego-11518-lovely-plants-11229-creative-flowers-botanicals-jan-27/"
              },
              {
                "label": "Stonewars: LEGO 11046 Creative Flower Garden with Animals and 40977 Hearts of Love",
                "url": "https://stonewars.com/news/lego-11046-flower-garden-40977-hearts-love/"
              },
              {
                "label": "Brick Fanatics: LEGO Botanicals 2027 rumours, 13 new sets reported",
                "url": "https://www.brickfanatics.com/lego-botanicals-2027-rumours-13-new-sets-reported"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "speed-champions-2026-12-18",
    "published": "2026-12-18T08:02:55.000Z",
    "updated": "2026-12-18T08:02:55.000Z",
    "text": {
      "nl": {
        "slug": "lego-speed-champions-bij-bol-prijs-per-steen-18-december",
        "title": "LEGO Speed Champions bij bol: vijf sets van € 20,00 tot € 38,99 met prijs per steen",
        "summary": "Vijf LEGO Speed Champions-sets bij bol.com/be van € 20,00 tot € 38,99, met stenen, leeftijd en prijs per steen. Prijzen van 18 december 2026.",
        "body": [
          {
            "p": "Een autootje om zelf te bouwen past in bijna elke kerstkous of onder elke boom. Daarom zetten we vijf LEGO Speed Champions-sets op een rij, van de laagste naar de hoogste prijs, met de leeftijd die LEGO erbij vermeldt. Bol.com/be verkoopt ze alle vijf zelf en ze staan op voorraad. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending."
          },
          {
            "h2": "BMW M3 (77263): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 358 stenen, vanaf 9 jaar. Hij kost € 20,00 bij bol, adviesprijs € 27,99. Dat is € 7,99 lager, ongeveer 29 procent."
          },
          {
            "h2": "Porsche 911 GT3 RS (77239): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 348 stenen, vanaf 9 jaar. Hij kost € 20,24 bij bol, adviesprijs € 26,99. Dat is € 6,75 lager, ongeveer 25 procent."
          },
          {
            "h2": "Ken Blocks 1965 Ford Mustang Hoonicorn (77262): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 345 stenen, vanaf 9 jaar. Hij kost € 20,99 bij bol, adviesprijs € 27,99. Dat is € 7,00 lager, ongeveer 25 procent."
          },
          {
            "h2": "Lamborghini Revuelto en Huracán STO (77238): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 607 stenen, vanaf 10 jaar. Hij kost € 36,95 bij bol, adviesprijs € 49,99. Dat is € 13,04 lager, ongeveer 26 procent."
          },
          {
            "h2": "Jaguar Project 7 en Land Rover Defender (77264): ongeveer € 0,05 per steen"
          },
          {
            "p": "Een set van 740 stenen, vanaf 10 jaar. Hij kost € 38,99 bij bol, adviesprijs € 54,99. Dat is € 16,00 lager, ongeveer 29 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "De eerste drie sets staan onder € 25. Daar komt bij bol € 2,99 verzending bij. Vanaf € 25 is de verzending gratis. We vergelijken met de adviesprijs die bol bij de set toont. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 18 december 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-speed-champions-chez-bol-prix-par-brique-18-decembre",
        "title": "LEGO Speed Champions chez bol : cinq sets de 20,00 € à 38,99 € avec prix par brique",
        "summary": "Cinq sets LEGO Speed Champions chez bol.com/be de 20,00 € à 38,99 €, avec briques, âge et prix par brique. Prix du contrôle du 18 décembre 2026.",
        "body": [
          {
            "p": "Une petite voiture à construire soi-même trouve sa place dans presque toutes les chaussettes de Noël et sous chaque sapin. Nous avons donc mis cinq sets LEGO Speed Champions côte à côte, du prix le plus bas au plus élevé, avec l’âge indiqué par LEGO. Bol.com/be les vend tous les cinq lui-même et ils sont en stock. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison."
          },
          {
            "h2": "BMW M3 (77263) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 358 briques, dès 9 ans. Il coûte 20,00 € chez bol, prix conseillé 27,99 €. Soit 7,99 € de moins, environ 29 %."
          },
          {
            "h2": "Porsche 911 GT3 RS (77239) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 348 briques, dès 9 ans. Il coûte 20,24 € chez bol, prix conseillé 26,99 €. Soit 6,75 € de moins, environ 25 %."
          },
          {
            "h2": "Ford Mustang Hoonicorn 1965 de Ken Block (77262) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 345 briques, dès 9 ans. Il coûte 20,99 € chez bol, prix conseillé 27,99 €. Soit 7,00 € de moins, environ 25 %."
          },
          {
            "h2": "Lamborghini Revuelto et Huracán STO (77238) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 607 briques, dès 10 ans. Il coûte 36,95 € chez bol, prix conseillé 49,99 €. Soit 13,04 € de moins, environ 26 %."
          },
          {
            "h2": "Jaguar Project 7 et Land Rover Defender (77264) : environ 0,05 € par brique"
          },
          {
            "p": "Un set de 740 briques, dès 10 ans. Il coûte 38,99 € chez bol, prix conseillé 54,99 €. Soit 16,00 € de moins, environ 29 %."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Les trois premiers sets coûtent moins de 25 €. Chez bol, 2,99 € de livraison s’y ajoutent. Dès 25 €, la livraison est gratuite. Nous comparons avec le prix conseillé que bol affiche pour le set. Les prix changent souvent, parfois en une journée. Tous les montants proviennent de notre contrôle du 18 décembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel en magasin avant de commander."
          }
        ]
      },
      de: {
        "slug": "lego-speed-champions-bei-bol-preis-pro-teil-18-dezember",
        "title": "LEGO Speed Champions bei bol: fünf Sets von 20,00 € bis 38,99 € mit Preis pro Teil",
        "summary": "Fünf LEGO-Speed-Champions-Sets bei bol.com/be von 20,00 € bis 38,99 €, mit Teilezahl, Alter und Preis pro Teil. Preise aus der Prüfung vom 18. Dezember 2026.",
        "body": [
          {
            "p": "Ein Auto zum Selberbauen passt in fast jeden Strumpf und unter jeden Baum. Deshalb hier fünf LEGO-Speed-Champions-Sets nebeneinander, vom niedrigsten zum höchsten Preis, jeweils mit dem Alter, das LEGO angibt. bol.com/be verkauft alle fünf selbst und sie sind vorrätig. Der Preis pro Teil ist der Setpreis geteilt durch die Teilezahl, ohne Versand."
          },
          {
            "h2": "BMW M3 (77263): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Set mit 358 Teilen, ab 9 Jahren. Es kostet 20,00 € bei bol, Preisempfehlung 27,99 €. Das sind 7,99 € weniger, etwa 29 Prozent."
          },
          {
            "h2": "Porsche 911 GT3 RS (77239): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Set mit 348 Teilen, ab 9 Jahren. Es kostet 20,24 € bei bol, Preisempfehlung 26,99 €. Das sind 6,75 € weniger, etwa 25 Prozent."
          },
          {
            "h2": "Ken Blocks Ford Mustang Hoonicorn von 1965 (77262): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Set mit 345 Teilen, ab 9 Jahren. Es kostet 20,99 € bei bol, Preisempfehlung 27,99 €. Das sind 7,00 € weniger, etwa 25 Prozent."
          },
          {
            "h2": "Lamborghini Revuelto und Huracán STO (77238): etwa 0,06 € pro Teil"
          },
          {
            "p": "Ein Set mit 607 Teilen, ab 10 Jahren. Es kostet 36,95 € bei bol, Preisempfehlung 49,99 €. Das sind 13,04 € weniger, etwa 26 Prozent."
          },
          {
            "h2": "Jaguar Project 7 und Land Rover Defender (77264): etwa 0,05 € pro Teil"
          },
          {
            "p": "Ein Set mit 740 Teilen, ab 10 Jahren. Es kostet 38,99 € bei bol, Preisempfehlung 54,99 €. Das sind 16,00 € weniger, etwa 29 Prozent."
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Die ersten drei Sets kosten weniger als 25 €. Dafür rechnet bol 2,99 € Versand. Ab 25 € ist der Versand kostenlos. Wir vergleichen mit der Preisempfehlung, die bol für das Set zeigt. Preise ändern sich oft, manchmal innerhalb eines Tages. Alle Beträge stammen aus unserer Preisprüfung vom 18. Dezember 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst."
          }
        ]
      },
      "en": {
        "slug": "lego-speed-champions-at-bol-price-per-piece-18-december",
        "title": "LEGO Speed Champions at bol: five sets from €20.00 to €38.99 with price per piece",
        "summary": "Five LEGO Speed Champions sets at bol.com/be from €20.00 to €38.99, with pieces, age and price per piece. Prices from the check of 18 December 2026.",
        "body": [
          {
            "p": "A car you build yourself fits in almost any stocking and under any tree. So here are five LEGO Speed Champions sets side by side, from the lowest to the highest price, with the age LEGO lists. Bol.com/be sells all five itself and they are in stock. The price per piece is the set price divided by the number of pieces, without shipping."
          },
          {
            "h2": "BMW M3 (77263): about €0.06 per piece"
          },
          {
            "p": "A set of 358 pieces, ages 9 and up. It costs €20.00 at bol, recommended price €27.99. That is €7.99 lower, about 29 percent."
          },
          {
            "h2": "Porsche 911 GT3 RS (77239): about €0.06 per piece"
          },
          {
            "p": "A set of 348 pieces, ages 9 and up. It costs €20.24 at bol, recommended price €26.99. That is €6.75 lower, about 25 percent."
          },
          {
            "h2": "Ken Block’s 1965 Ford Mustang Hoonicorn (77262): about €0.06 per piece"
          },
          {
            "p": "A set of 345 pieces, ages 9 and up. It costs €20.99 at bol, recommended price €27.99. That is €7.00 lower, about 25 percent."
          },
          {
            "h2": "Lamborghini Revuelto and Huracán STO (77238): about €0.06 per piece"
          },
          {
            "p": "A set of 607 pieces, ages 10 and up. It costs €36.95 at bol, recommended price €49.99. That is €13.04 lower, about 26 percent."
          },
          {
            "h2": "Jaguar Project 7 and Land Rover Defender (77264): about €0.05 per piece"
          },
          {
            "p": "A set of 740 pieces, ages 10 and up. It costs €38.99 at bol, recommended price €54.99. That is €16.00 lower, about 29 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "The first three sets cost under €25. Bol adds €2.99 shipping to those. From €25, shipping is free. We compare with the recommended price that bol shows for the set. Prices change often, sometimes within a day. All amounts come from our price check of 18 December 2026 at bol.com/be. Always check the current price in the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-12-21",
    "published": "2026-12-21T08:10:00.000Z",
    "updated": "2026-12-21T08:10:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-21-december",
        "title": "Vijf LEGO-sets die bij bol minstens 43 procent onder de adviesprijs staan",
        "summary": "Vijf LEGO-sets staan op 21 december bij bol.com/be minstens 43 procent onder de adviesprijs, van de helm van Lando Norris tot de Empire State Building.",
        "body": [
          {
            "p": "Op 21 december 2026 staan er opnieuw LEGO-sets ruim onder de adviesprijs bij bol.com/be. Hieronder staan vijf sets die bol zelf verkoopt en die minstens 43 procent onder de adviesprijs staan. Sets uit eerdere overzichten laten we weg. De verzending is bij alle vijf inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De vijf sets, van groot naar klein verschil in procent"
          },
          {
            "ul": [
              "McLaren Mastercard F1® Team helm van Lando Norris (43023): € 43,99 bij bol, adviesprijs € 89,99. Dat is € 46,00 lager, ongeveer 51 procent.",
              "Empire State Building (21046): € 183,50 bij bol, adviesprijs € 357,54. Dat is € 174,04 lager, ongeveer 49 procent.",
              "Stitch (43249): € 34,99 bij bol, adviesprijs € 64,99. Dat is € 30,00 lager, ongeveer 46 procent.",
              "Bloemenwand (11503): € 49,99 bij bol, adviesprijs € 89,99. Dat is € 40,00 lager, ongeveer 44 procent.",
              "15-jarig jubileum: X-1 Ninja Charger (71867): € 44,99 bij bol, adviesprijs € 79,99. Dat is € 35,00 lager, ongeveer 44 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "De Empire State Building (21046) heeft met € 174,04 het grootste verschil in euro. De adviesprijs is hier die van de bol-pagina.",
              "De Bloemenwand (11503) is met 18 jaar en ouder een set voor volwassen bouwers.",
              "De helm van Lando Norris (43023) en de X-1 Ninja Charger (71867) zijn sets vanaf 14 jaar, Stitch (43249) is een set vanaf 9 jaar."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "De adviesprijs is de prijs die bol bij de set toont. Een winkel mag zelf kiezen wat hij vraagt en past prijzen vaak van dag tot dag aan. Alle bedragen komen uit onze prijscontrole van 21 december 2026 bij bol.com/be. Kijk de actuele prijs dus altijd na bij de winkel voor je bestelt. Op buildthatset zie je per set de prijzen van de shops naast elkaar."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-21-decembre",
        "title": "Cinq sets LEGO au moins 43 % sous le prix conseillé chez bol",
        "summary": "Le 21 décembre, cinq sets LEGO sont au moins 43 % sous le prix conseillé chez bol.com/be, du casque de Lando Norris à l’Empire State Building.",
        "body": [
          {
            "p": "Le 21 décembre 2026, plusieurs sets LEGO sont de nouveau nettement sous le prix conseillé chez bol.com/be. Voici cinq sets que bol vend lui-même et qui sont au moins 43 % sous le prix conseillé. Nous avons écarté les sets d’aperçus précédents. La livraison est comprise pour les cinq, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les cinq sets, de l’écart le plus fort au plus faible en pourcentage"
          },
          {
            "ul": [
              "McLaren Mastercard F1® Team Casque de Lando Norris (43023) : 43,99 € chez bol, prix conseillé 89,99 €. Soit 46,00 € de moins, environ 51 %.",
              "L’Empire State Building (21046) : 183,50 € chez bol, prix conseillé 357,54 €. Soit 174,04 € de moins, environ 49 %.",
              "Stitch (43249) : 34,99 € chez bol, prix conseillé 64,99 €. Soit 30,00 € de moins, environ 46 %.",
              "Le mur de fleurs (11503) : 49,99 € chez bol, prix conseillé 89,99 €. Soit 40,00 € de moins, environ 44 %.",
              "Le chargeur Ninja X-1 : 15e anniversaire (71867) : 44,99 € chez bol, prix conseillé 79,99 €. Soit 35,00 € de moins, environ 44 %."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "L’Empire State Building (21046) affiche le plus grand écart en euros (174,04 €). Le prix conseillé est ici celui de la page bol.",
              "Le mur de fleurs (11503) est un set pour constructeurs adultes, à partir de 18 ans.",
              "Le casque de Lando Norris (43023) et le chargeur Ninja X-1 (71867) s’adressent aux jeunes à partir de 14 ans, Stitch (43249) aux enfants à partir de 9 ans."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Le prix conseillé est celui que bol affiche sur la fiche du set. Un magasin fixe lui-même son prix et le modifie souvent d’un jour à l’autre. Tous les montants viennent de notre contrôle des prix du 21 décembre 2026 chez bol.com/be. Vérifiez donc toujours le prix actuel dans la boutique avant de commander. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte."
          }
        ]
      },
      de: {
        "slug": "lego-sets-bei-bol-unter-der-preisempfehlung-21-dezember",
        "title": "Fünf LEGO-Sets bei bol mindestens 43 Prozent unter der Preisempfehlung",
        "summary": "Am 21. Dezember liegen fünf LEGO-Sets bei bol.com/be mindestens 43 Prozent unter der Preisempfehlung, darunter das Empire State Building.",
        "body": [
          {
            "p": "Am 21. Dezember 2026 liegen weitere LEGO-Sets bei bol.com/be deutlich unter der Preisempfehlung. Unten stehen fünf Sets, die bol selbst verkauft und die mindestens 43 Prozent unter der Preisempfehlung liegen. Sets aus früheren Übersichten haben wir weggelassen. Bei allen fünf ist der Versand inbegriffen, weil jedes Set mehr als 25 € kostet."
          },
          {
            "h2": "Die fünf Sets, vom größten zum kleinsten Unterschied in Prozent"
          },
          {
            "ul": [
              "McLaren Mastercard F1® Team Helm von Lando Norris (43023): 43,99 € bei bol, Preisempfehlung 89,99 €. Das sind 46,00 € weniger, etwa 51 Prozent.",
              "Empire State Building (21046): 183,50 € bei bol, Preisempfehlung 357,54 €. Das sind 174,04 € weniger, etwa 49 Prozent.",
              "Stitch (43249): 34,99 € bei bol, Preisempfehlung 64,99 €. Das sind 30,00 € weniger, etwa 46 Prozent.",
              "Blumenwand (11503): 49,99 € bei bol, Preisempfehlung 89,99 €. Das sind 40,00 € weniger, etwa 44 Prozent.",
              "X-1 Ninja Charger zum 15. Jubiläum (71867): 44,99 € bei bol, Preisempfehlung 79,99 €. Das sind 35,00 € weniger, etwa 44 Prozent."
            ]
          },
          {
            "h2": "Was auffällt"
          },
          {
            "ul": [
              "Das Empire State Building (21046) hat den größten Unterschied in Euro (174,04 €). Die Preisempfehlung ist hier die von der bol-Seite.",
              "Die Blumenwand (11503) ist ein Set für erwachsene Bauer ab 18 Jahren.",
              "Der Helm von Lando Norris (43023) und der X-1 Ninja Charger (71867) sind Sets ab 14 Jahren, Stitch (43249) ist ein Set ab 9 Jahren."
            ]
          },
          {
            "h2": "So liest du diese Preise"
          },
          {
            "p": "Die Preisempfehlung ist der Preis, den bol auf der Setseite zeigt. Ein Shop darf frei wählen, was er verlangt, und ändert Preise oft von einem Tag auf den anderen. Alle Beträge stammen aus unserer Preisprüfung vom 21. Dezember 2026 bei bol.com/be. Prüf immer den aktuellen Preis im Shop, bevor du bestellst. Auf buildthatset siehst du bei jedem Set die Preise der Shops nebeneinander."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-21-december",
        "title": "Five LEGO sets at least 43 percent below the recommended price at bol",
        "summary": "On 21 December, five LEGO sets at bol.com/be sit at least 43 percent below the recommended price, including the Empire State Building.",
        "body": [
          {
            "p": "On 21 December 2026, more LEGO sets at bol.com/be sit well below the recommended price. Below are five sets that bol sells itself and that sit at least 43 percent below the recommended price. We left out sets from earlier overviews. Shipping is included for all five, because every set costs more than €25."
          },
          {
            "h2": "The five sets, from biggest to smallest difference in percent"
          },
          {
            "ul": [
              "McLaren Mastercard F1® Team Lando Norris Helmet (43023): €43.99 at bol, recommended price €89.99. That is €46.00 lower, about 51 percent.",
              "Empire State Building (21046): €183.50 at bol, recommended price €357.54. That is €174.04 lower, about 49 percent.",
              "Stitch (43249): €34.99 at bol, recommended price €64.99. That is €30.00 lower, about 46 percent.",
              "Flower Wall (11503): €49.99 at bol, recommended price €89.99. That is €40.00 lower, about 44 percent.",
              "X-1 Ninja Charger 15th Anniversary (71867): €44.99 at bol, recommended price €79.99. That is €35.00 lower, about 44 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The Empire State Building (21046) has the biggest difference in euros (€174.04). The recommended price here is the one on the bol page.",
              "The Flower Wall (11503) is a set for adult builders, aged 18 and up.",
              "The Lando Norris helmet (43023) and the X-1 Ninja Charger (71867) are sets for ages 14 and up, Stitch (43249) is a set for ages 9 and up."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "The recommended price is the one bol shows on the set page. A shop is free to choose what it charges and often changes prices from one day to the next. All amounts come from our price check of 21 December 2026 at bol.com/be. Always check the current price at the shop before you order. On buildthatset you see the shop prices for each set side by side."
          }
        ]
      }
    }
  },
  {
    "id": "ideas-2026-12-25",
    "published": "2026-12-25T08:01:00.000Z",
    "updated": "2026-12-25T08:01:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-ideas-bij-bol-prijs-per-steen-25-december",
        "title": "LEGO Ideas bij bol: vijf sets van € 53,95 tot € 93,99 met prijs per steen",
        "summary": "Vijf LEGO Ideas-sets bij bol.com/be van € 53,95 tot € 93,99, met stenen, leeftijd en prijs per steen. Prijzen van 25 december 2026.",
        "body": [
          {
            "p": "Na kerst blijft er soms een cadeaubon of een vrije middag over, en dan is een set uit de reeks LEGO Ideas een mooie bouwklus. Daarom zetten we vijf LEGO Ideas-sets op een rij, van de laagste naar de hoogste prijs per steen, met de leeftijd die LEGO erbij vermeldt. Bol.com/be verkoopt ze alle vijf zelf en ze staan op voorraad. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending."
          },
          {
            "h2": "Peanuts: Snoopy's hondenhok (21368): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 964 stenen, vanaf 18 jaar. Hij kost € 54,99 bij bol, adviesprijs € 79,99. Dat is € 25,00 lager, ongeveer 31 procent."
          },
          {
            "h2": "Drijvende zeeotters (21366): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 1.234 stenen, vanaf 18 jaar. Hij kost € 73,99 bij bol, adviesprijs € 109,99. Dat is € 36,00 lager, ongeveer 33 procent."
          },
          {
            "h2": "La Catrina (21372): ongeveer € 0,07 per steen"
          },
          {
            "p": "Een set van 1.212 stenen, vanaf 18 jaar. Hij kost € 85,44 bij bol, adviesprijs € 119,99. Dat is € 34,55 lager, ongeveer 29 procent."
          },
          {
            "h2": "E.T. the Extra-Terrestrial (21370): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een set van 1.226 stenen, vanaf 18 jaar. Hij kost € 93,99 bij bol, adviesprijs € 129,99. Dat is € 36,00 lager, ongeveer 28 procent."
          },
          {
            "h2": "Disney Pixar Luxo Jr. (21357): ongeveer € 0,09 per steen"
          },
          {
            "p": "Een set van 613 stenen, vanaf 18 jaar. Hij kost € 53,95 bij bol, adviesprijs € 69,99. Dat is € 16,04 lager, ongeveer 23 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "Alle vijf staan boven € 25, dus de verzending bij bol is gratis. We vergelijken met de adviesprijs die bol bij de set toont. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 25 december 2026 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-ideas-chez-bol-prix-par-brique-25-decembre",
        "title": "LEGO Ideas chez bol : cinq sets de 53,95 € à 93,99 € avec prix par brique",
        "summary": "Cinq sets LEGO Ideas chez bol.com/be de 53,95 € à 93,99 €, avec briques, âge et prix par brique. Prix du contrôle du 25 décembre 2026.",
        "body": [
          {
            "p": "Après Noël, il reste parfois un bon d’achat ou un après-midi libre, et un set de la gamme LEGO Ideas est un beau chantier de construction. Nous avons donc mis cinq sets LEGO Ideas côte à côte, du prix par brique le plus bas au plus élevé, avec l’âge indiqué par LEGO. Bol.com/be les vend tous les cinq lui-même et ils sont en stock. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison."
          },
          {
            "h2": "Peanuts : la niche de Snoopy (21368) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 964 briques, dès 18 ans. Il coûte 54,99 € chez bol, prix conseillé 79,99 €. Soit 25,00 € de moins, environ 31 %."
          },
          {
            "h2": "Les loutres câlines (21366) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 1 234 briques, dès 18 ans. Il coûte 73,99 € chez bol, prix conseillé 109,99 €. Soit 36,00 € de moins, environ 33 %."
          },
          {
            "h2": "La Catrina (21372) : environ 0,07 € par brique"
          },
          {
            "p": "Un set de 1 212 briques, dès 18 ans. Il coûte 85,44 € chez bol, prix conseillé 119,99 €. Soit 34,55 € de moins, environ 29 %."
          },
          {
            "h2": "E.T. the Extra-Terrestrial (21370) : environ 0,08 € par brique"
          },
          {
            "p": "Un set de 1 226 briques, dès 18 ans. Il coûte 93,99 € chez bol, prix conseillé 129,99 €. Soit 36,00 € de moins, environ 28 %."
          },
          {
            "h2": "Disney Pixar Luxo Jr. (21357) : environ 0,09 € par brique"
          },
          {
            "p": "Un set de 613 briques, dès 18 ans. Il coûte 53,95 € chez bol, prix conseillé 69,99 €. Soit 16,04 € de moins, environ 23 %."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Les cinq dépassent 25 €, la livraison chez bol est donc gratuite. Nous comparons avec le prix conseillé que bol affiche pour le set. Les prix changent souvent, parfois en une journée. Tous les montants proviennent de notre contrôle du 25 décembre 2026 chez bol.com/be. Vérifiez toujours le prix actuel en magasin avant de commander."
          }
        ]
      },
      "en": {
        "slug": "lego-ideas-at-bol-price-per-piece-25-december",
        "title": "LEGO Ideas at bol: five sets from €53.95 to €93.99 with price per piece",
        "summary": "Five LEGO Ideas sets at bol.com/be from €53.95 to €93.99, with pieces, age and price per piece. Prices from the check of 25 December 2026.",
        "body": [
          {
            "p": "After Christmas there is sometimes a gift card or a free afternoon left over, and a set from the LEGO Ideas range makes a good building project. So we put five LEGO Ideas sets side by side, from the lowest to the highest price per piece, with the age LEGO lists. Bol.com/be sells all five itself and they are in stock. The price per piece is the set price divided by the number of pieces, without shipping."
          },
          {
            "h2": "Peanuts: Snoopy's Doghouse (21368): about €0.06 per piece"
          },
          {
            "p": "A set of 964 pieces, ages 18 and up. It costs €54.99 at bol, recommended price €79.99. That is €25.00 lower, about 31 percent."
          },
          {
            "h2": "Floating Sea Otters (21366): about €0.06 per piece"
          },
          {
            "p": "A set of 1,234 pieces, ages 18 and up. It costs €73.99 at bol, recommended price €109.99. That is €36.00 lower, about 33 percent."
          },
          {
            "h2": "La Catrina (21372): about €0.07 per piece"
          },
          {
            "p": "A set of 1,212 pieces, ages 18 and up. It costs €85.44 at bol, recommended price €119.99. That is €34.55 lower, about 29 percent."
          },
          {
            "h2": "E.T. the Extra-Terrestrial (21370): about €0.08 per piece"
          },
          {
            "p": "A set of 1,226 pieces, ages 18 and up. It costs €93.99 at bol, recommended price €129.99. That is €36.00 lower, about 28 percent."
          },
          {
            "h2": "Disney Pixar Luxo Jr. (21357): about €0.09 per piece"
          },
          {
            "p": "A set of 613 pieces, ages 18 and up. It costs €53.95 at bol, recommended price €69.99. That is €16.04 lower, about 23 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "All five are above €25, so shipping at bol is free. We compare with the recommended price bol shows on the set page. Prices change often, sometimes within a day. All amounts come from our price check of 25 December 2026 at bol.com/be. Always check the current price at the shop before you order."
          }
        ]
      }
    }
  },
  {
    "id": "bol-below-rrp-2026-12-28",
    "published": "2026-12-28T08:01:00.000Z",
    "updated": "2026-12-28T08:01:00.000Z",
    "text": {
      "nl": {
        "slug": "lego-sets-bij-bol-onder-de-adviesprijs-28-december",
        "title": "Vijf LEGO-sets die bij bol ruim een derde onder de adviesprijs staan",
        "summary": "Vijf LEGO-sets staan op 28 december bij bol.com/be ruim een derde onder de adviesprijs, van Kasteel Zweinstein Oostvleugel tot een Aston Martin F1.",
        "body": [
          {
            "p": "Op 28 december 2026 staan er opnieuw LEGO-sets ruim onder de adviesprijs bij bol.com/be. Hieronder staan vijf sets die bol zelf verkoopt, die in onze data op voorraad zijn en die ruim een derde onder de adviesprijs staan. Sets uit eerdere overzichten laten we weg. De verzending is bij alle vijf inbegrepen, want elke set kost meer dan € 25."
          },
          {
            "h2": "De vijf sets, van groot naar klein verschil in procent"
          },
          {
            "ul": [
              "Slag bij kasteel Drum (75645): € 63,99 bij bol, adviesprijs € 99,99. Dat is € 36,00 lager, ongeveer 36 procent.",
              "Kasteel Zweinstein Oostvleugel (76473): € 160,00 bij bol, adviesprijs € 249,99. Dat is € 89,99 lager, ongeveer 36 procent.",
              "Klassieke strandtram (60506): € 44,99 bij bol, adviesprijs € 69,99. Dat is € 25,00 lager, ongeveer 36 procent.",
              "Aston Martin Aramco AMR25 F1 Auto (42240): € 149,00 bij bol, adviesprijs € 229,99. Dat is € 80,99 lager, ongeveer 35 procent.",
              "15-jarig jubileum: Lloyds reusachtige mecha (71860): € 84,99 bij bol, adviesprijs € 129,99. Dat is € 45,00 lager, ongeveer 35 procent."
            ]
          },
          {
            "h2": "Wat opvalt"
          },
          {
            "ul": [
              "Het Kasteel Zweinstein Oostvleugel (76473) heeft met € 89,99 het grootste verschil in euro.",
              "De Aston Martin Aramco AMR25 F1 Auto (42240) is een set vanaf 18 jaar, de Klassieke strandtram (60506) vanaf 7 jaar.",
              "De andere drie sets zijn vanaf 9, 10 en 14 jaar: Slag bij kasteel Drum, Kasteel Zweinstein Oostvleugel en de mecha van Lloyd."
            ]
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "De adviesprijs is de prijs die bol bij de set toont. Een winkel mag zelf kiezen wat hij vraagt en past prijzen vaak van dag tot dag aan. Alle bedragen komen uit onze prijscontrole van 28 december 2026 bij bol.com/be. Kijk de actuele prijs dus altijd na bij de winkel voor je bestelt. Op buildthatset zie je per set de prijzen van de shops naast elkaar."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-chez-bol-sous-le-prix-conseille-28-decembre",
        "title": "Cinq sets LEGO plus d’un tiers sous le prix conseillé chez bol",
        "summary": "Le 28 décembre, cinq sets LEGO sont plus d’un tiers sous le prix conseillé chez bol.com/be, du château de Poudlard, aile est, à une Aston Martin F1.",
        "body": [
          {
            "p": "Le 28 décembre 2026, plusieurs sets LEGO sont de nouveau nettement sous le prix conseillé chez bol.com/be. Voici cinq sets que bol vend lui-même, qui sont en stock dans nos données et qui sont plus d’un tiers sous le prix conseillé. Nous avons écarté les sets d’aperçus précédents. La livraison est comprise pour les cinq, car chaque set coûte plus de 25 €."
          },
          {
            "h2": "Les cinq sets, de l’écart le plus fort au plus faible en pourcentage"
          },
          {
            "ul": [
              "Bataille du château de Drum (75645) : 63,99 € chez bol, prix conseillé 99,99 €. Soit 36,00 € de moins, environ 36 %.",
              "Château de Poudlard, aile est (76473) : 160,00 € chez bol, prix conseillé 249,99 €. Soit 89,99 € de moins, environ 36 %.",
              "Tramway de plage classique (60506) : 44,99 € chez bol, prix conseillé 69,99 €. Soit 25,00 € de moins, environ 36 %.",
              "Voiture de F1 Aston Martin Aramco AMR25 (42240) : 149,00 € chez bol, prix conseillé 229,99 €. Soit 80,99 € de moins, environ 35 %.",
              "15e anniversaire : le méga-robot de Lloyd (71860) : 84,99 € chez bol, prix conseillé 129,99 €. Soit 45,00 € de moins, environ 35 %."
            ]
          },
          {
            "h2": "Ce qui ressort"
          },
          {
            "ul": [
              "Le château de Poudlard, aile est (76473) affiche le plus grand écart en euros : 89,99 €.",
              "La voiture de F1 Aston Martin Aramco AMR25 (42240) est un set à partir de 18 ans, le tramway de plage classique (60506) à partir de 7 ans.",
              "Les trois autres sets s’adressent aux enfants à partir de 9, 10 et 14 ans : la bataille du château de Drum, le château de Poudlard, aile est, et le méga-robot de Lloyd."
            ]
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Le prix conseillé est celui que bol affiche pour le set. Un magasin fixe lui-même son prix et le modifie souvent d’un jour à l’autre. Tous les montants viennent de notre contrôle des prix du 28 décembre 2026 chez bol.com/be. Vérifiez donc toujours le prix actuel dans la boutique avant de commander. Sur buildthatset, vous voyez pour chaque set les prix des boutiques côte à côte."
          }
        ]
      },
      "en": {
        "slug": "lego-sets-at-bol-below-the-recommended-price-28-december",
        "title": "Five LEGO sets priced more than a third below the recommended price at bol",
        "summary": "On 28 December, five LEGO sets at bol.com/be sit more than a third below the recommended price, from Hogwarts Castle East Wing to an Aston Martin F1 car.",
        "body": [
          {
            "p": "On 28 December 2026, a number of LEGO sets at bol.com/be again sit well below the recommended price. Below are five sets that bol itself sells, that are in stock in our data and that sit more than a third below the recommended price. We leave out sets from earlier overviews. Shipping is included for all five, because every set costs more than €25."
          },
          {
            "h2": "The five sets, from biggest to smallest difference in percent"
          },
          {
            "ul": [
              "Battle at Drum Castle (75645): €63.99 at bol, recommended price €99.99. That is €36.00 lower, about 36 percent.",
              "Hogwarts Castle East Wing (76473): €160.00 at bol, recommended price €249.99. That is €89.99 lower, about 36 percent.",
              "Classic Beach Tram (60506): €44.99 at bol, recommended price €69.99. That is €25.00 lower, about 36 percent.",
              "Aston Martin Aramco AMR25 F1 Car (42240): €149.00 at bol, recommended price €229.99. That is €80.99 lower, about 35 percent.",
              "15th Anniversary: Lloyd’s Giant Mech (71860): €84.99 at bol, recommended price €129.99. That is €45.00 lower, about 35 percent."
            ]
          },
          {
            "h2": "What stands out"
          },
          {
            "ul": [
              "The Hogwarts Castle East Wing (76473) has the biggest difference in euros: €89.99.",
              "The Aston Martin Aramco AMR25 F1 Car (42240) is a set for ages 18 and up, the Classic Beach Tram (60506) for ages 7 and up.",
              "The other three sets are for ages 9, 10 and 14 and up: Battle at Drum Castle, Hogwarts Castle East Wing and Lloyd’s Giant Mech."
            ]
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "The recommended price is the one bol shows for the set. A shop is free to choose what it charges and often changes prices from one day to the next. All amounts come from our price check of 28 December 2026 at bol.com/be. Always check the current price in the shop before you order. On buildthatset you see the shop prices for each set side by side."
          }
        ]
      }
    }
  },
  {
    "id": "new-sets-star-wars-january-2027",
    "published": "2026-12-30T08:03:30.000Z",
    "updated": "2026-12-30T08:03:30.000Z",
    "text": {
      "nl": {
        "slug": "nieuwe-lego-star-wars-sets-januari-2027",
        "title": "Nieuwe LEGO Star Wars-sets van januari 2027: Rebel Y-Wing, Duel on Bespin en de A New Hope-poster",
        "summary": "Negen nieuwe Star Wars-sets van begin januari 2027 met adviesprijs en leeftijd. Ze staan nog niet in onze prijslijst, dus zonder bolprijs.",
        "body": [
          {
            "p": "Begin januari 2027 komt er een nieuwe reeks LEGO Star Wars, rond de 50e verjaardag van de films. Stonewars noemt 1 januari 2027 als datum en geeft de Europese adviesprijzen. Notebookcheck schrijft dat alleen de A New Hope-poster pas op 4 januari verschijnt. Een exacte dag kan dus nog verschuiven. Geen van deze sets staat al in onze prijslijst, dus we noemen hier geen bolprijs en geen leverstatus."
          },
          {
            "h2": "Zeven sets voor oudere bouwers"
          },
          {
            "ul": [
              "Rebel Y-Wing Starfighter (75478): 676 onderdelen, vanaf 8 jaar, € 79,99.",
              "Duel on Bespin (75480): 718 onderdelen, vanaf 9 jaar, € 79,99.",
              "Mustafar Duel (75470): 372 onderdelen, vanaf 9 jaar, € 39,99.",
              "Up-Scaled Luke Skywalker Minifigure (75482): 981 onderdelen, vanaf 10 jaar, € 99,99.",
              "Stormtrooper (Concept Art) Helmet (75495): 832 onderdelen, vanaf 18 jaar, € 79,99.",
              "Darth Vader 2 in 1 Wall Art (75466): 628 onderdelen, vanaf 18 jaar, € 69,99.",
              "A New Hope Movie Poster (75467): 3.209 onderdelen, vanaf 18 jaar, € 299,99."
            ]
          },
          {
            "p": "De namen zijn de Engelse titels van de bron. Nederlandse titels van LEGO kunnen anders luiden."
          },
          {
            "h2": "Twee kleinere sets"
          },
          {
            "ul": [
              "Luke Skywalker's X-Wing Microfighter (75463): 120 onderdelen, vanaf 6 jaar, € 14,99.",
              "Endor Battle Pack (75476): 168 onderdelen, vanaf 6 jaar, € 29,99."
            ]
          },
          {
            "p": "Stonewars noemt voor 2027 nog meer Star Wars-sets, onder meer voor april. Voor die sets zijn namen en bedragen nog gerucht, dus laten we ze hier weg."
          },
          {
            "h2": "Wat dit voor jou betekent"
          },
          {
            "p": "Wie op de Y-Wing of Duel on Bespin mikt, kan de adviesprijs van € 79,99 als vergelijkingspunt gebruiken. Zodra bol een set in de lijst zet, zie je de prijs met de datum van de controle op de setpagina. Wil je nu al zien welke Star Wars-sets bij bol staan, bekijk dan het thema op buildthatset. Prijzen van de controle van 30 december 2026; kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          },
          {
            "h2": "Bronnen"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Star Wars January 2027, anniversary sets",
                "url": "https://stonewars.com/news/lego-star-wars-january-2027-anniversary-sets/"
              },
              {
                "label": "Stonewars: LEGO Star Wars January 2027, two more sets",
                "url": "https://stonewars.com/news/lego-star-wars-january-2027-two-more-sets/"
              },
              {
                "label": "Notebookcheck: New LEGO Star Wars sets scheduled for January 2027 have been unveiled",
                "url": "https://www.notebookcheck.net/New-LEGO-Star-Wars-sets-scheduled-for-January-2027-have-been-unveiled.1448763.0.html"
              }
            ]
          }
        ]
      },
      "fr": {
        "slug": "nouveaux-sets-lego-star-wars-janvier-2027",
        "title": "Nouveaux sets LEGO Star Wars de janvier 2027 : Rebel Y-Wing, Duel on Bespin et l'affiche A New Hope",
        "summary": "Neuf nouveaux sets Star Wars du début janvier 2027 avec prix conseillé et âge. Pas encore dans notre liste, donc sans prix bol.",
        "body": [
          {
            "p": "Début janvier 2027, LEGO lance une nouvelle série Star Wars à l'occasion des 50 ans de la saga. Stonewars indique le 1er janvier 2027 et donne les prix conseillés européens. Notebookcheck écrit que seule l'affiche A New Hope sort le 4 janvier. La date exacte peut donc encore bouger. Aucun de ces sets ne figure déjà dans notre liste de prix : nous n'indiquons ni prix bol ni disponibilité."
          },
          {
            "h2": "Sept sets pour les plus grands"
          },
          {
            "ul": [
              "Rebel Y-Wing Starfighter (75478) : 676 pièces, dès 8 ans, 79,99 €.",
              "Duel on Bespin (75480) : 718 pièces, dès 9 ans, 79,99 €.",
              "Mustafar Duel (75470) : 372 pièces, dès 9 ans, 39,99 €.",
              "Up-Scaled Luke Skywalker Minifigure (75482) : 981 pièces, dès 10 ans, 99,99 €.",
              "Stormtrooper (Concept Art) Helmet (75495) : 832 pièces, dès 18 ans, 79,99 €.",
              "Darth Vader 2 in 1 Wall Art (75466) : 628 pièces, dès 18 ans, 69,99 €.",
              "A New Hope Movie Poster (75467) : 3 209 pièces, dès 18 ans, 299,99 €."
            ]
          },
          {
            "p": "Les noms sont les titres anglais de la source. Les titres français officiels de LEGO peuvent différer."
          },
          {
            "h2": "Deux petits sets en plus"
          },
          {
            "ul": [
              "Luke Skywalker's X-Wing Microfighter (75463) : 120 pièces, dès 6 ans, 14,99 €.",
              "Endor Battle Pack (75476) : 168 pièces, dès 6 ans, 29,99 €."
            ]
          },
          {
            "p": "Stonewars cite encore d'autres sets Star Wars pour 2027, notamment en avril. Leurs noms et montants relèvent pour l'instant de la rumeur, nous les laissons donc de côté."
          },
          {
            "h2": "Ce que cela change pour vous"
          },
          {
            "p": "Si vous visez le Y-Wing ou Duel on Bespin, le prix conseillé de 79,99 € sert de repère. Dès que bol ajoute un set à notre liste, vous voyez son prix avec la date du relevé sur la page du set. Prix du relevé du 30 décembre 2026 ; vérifiez toujours le prix actuel en boutique avant de commander."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Star Wars January 2027, anniversary sets",
                "url": "https://stonewars.com/news/lego-star-wars-january-2027-anniversary-sets/"
              },
              {
                "label": "Stonewars: LEGO Star Wars January 2027, two more sets",
                "url": "https://stonewars.com/news/lego-star-wars-january-2027-two-more-sets/"
              },
              {
                "label": "Notebookcheck: New LEGO Star Wars sets scheduled for January 2027 have been unveiled",
                "url": "https://www.notebookcheck.net/New-LEGO-Star-Wars-sets-scheduled-for-January-2027-have-been-unveiled.1448763.0.html"
              }
            ]
          }
        ]
      },
      "en": {
        "slug": "new-lego-star-wars-sets-january-2027",
        "title": "New LEGO Star Wars sets of January 2027: Rebel Y-Wing, Duel on Bespin and the A New Hope poster",
        "summary": "Nine new Star Wars sets from early January 2027 with retail price and age. They are not in our price list yet, so no bol price is shown.",
        "body": [
          {
            "p": "In early January 2027 LEGO brings a new Star Wars wave around the 50th anniversary of the films. Stonewars gives 1 January 2027 as the date and lists the European retail prices. Notebookcheck writes that only the A New Hope poster arrives on 4 January. The exact day can still shift. None of these sets is in our price list yet, so we show no bol price and no availability."
          },
          {
            "h2": "Seven sets for older builders"
          },
          {
            "ul": [
              "Rebel Y-Wing Starfighter (75478): 676 pieces, ages 8+, €79.99.",
              "Duel on Bespin (75480): 718 pieces, ages 9+, €79.99.",
              "Mustafar Duel (75470): 372 pieces, ages 9+, €39.99.",
              "Up-Scaled Luke Skywalker Minifigure (75482): 981 pieces, ages 10+, €99.99.",
              "Stormtrooper (Concept Art) Helmet (75495): 832 pieces, ages 18+, €79.99.",
              "Darth Vader 2 in 1 Wall Art (75466): 628 pieces, ages 18+, €69.99.",
              "A New Hope Movie Poster (75467): 3,209 pieces, ages 18+, €299.99."
            ]
          },
          {
            "p": "The names are the English titles from the source. LEGO's titles in other languages may differ."
          },
          {
            "h2": "Two smaller sets"
          },
          {
            "ul": [
              "Luke Skywalker's X-Wing Microfighter (75463): 120 pieces, ages 6+, €14.99.",
              "Endor Battle Pack (75476): 168 pieces, ages 6+, €29.99."
            ]
          },
          {
            "p": "Stonewars lists more Star Wars sets for 2027, among them April releases. Their names and amounts are still rumours, so we leave them out."
          },
          {
            "h2": "What this means for you"
          },
          {
            "p": "If you have your eye on the Y-Wing or Duel on Bespin, the retail price of €79.99 gives you a yardstick. As soon as bol lists a set in our comparison, you see its price with the date of the check on the set page. Prices of the check of 30 December 2026; always check the current price in the shop before you order."
          },
          {
            "h2": "Sources"
          },
          {
            "src": [
              {
                "label": "Stonewars: LEGO Star Wars January 2027, anniversary sets",
                "url": "https://stonewars.com/news/lego-star-wars-january-2027-anniversary-sets/"
              },
              {
                "label": "Stonewars: LEGO Star Wars January 2027, two more sets",
                "url": "https://stonewars.com/news/lego-star-wars-january-2027-two-more-sets/"
              },
              {
                "label": "Notebookcheck: New LEGO Star Wars sets scheduled for January 2027 have been unveiled",
                "url": "https://www.notebookcheck.net/New-LEGO-Star-Wars-sets-scheduled-for-January-2027-have-been-unveiled.1448763.0.html"
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "icons-2027-01-01",
    "published": "2027-01-01T08:07:24.000Z",
    "updated": "2027-01-01T08:07:24.000Z",
    "text": {
      "nl": {
        "slug": "lego-icons-bij-bol-prijs-per-steen-1-januari",
        "title": "LEGO Icons bij bol: vijf sets voor volwassenen van € 69,99 tot € 129,99 met prijs per steen",
        "summary": "Vijf LEGO Icons-sets bij bol.com/be van € 69,99 tot € 129,99, met stenen, adviesprijs en prijs per steen. Prijzen van 1 januari 2027.",
        "body": [
          {
            "p": "Een groot bouwproject is een fijn begin van het nieuwe jaar. In de LEGO Icons-reeks, gemaakt voor volwassen bouwers, zetten we vijf sets op een rij, gesorteerd op prijs per steen. Bol.com/be verkoopt ze alle vijf zelf en ze staan op voorraad. De prijs per steen is de setprijs gedeeld door het aantal stenen, zonder verzending. Alle vijf staan boven € 25, dus de verzending is gratis."
          },
          {
            "h2": "Burgemeestershuis: griezelig landhuis (11383): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 1.420 stenen, vanaf 18 jaar. Hij kost € 78,90 bij bol, adviesprijs € 109,99. Dat is € 31,09 lager, ongeveer 28 procent."
          },
          {
            "h2": "Herfsttuin met Cottage (11372): ongeveer € 0,06 per steen"
          },
          {
            "p": "Een set van 1.102 stenen, vanaf 18 jaar. Hij kost € 69,99 bij bol, adviesprijs € 109,99. Dat is € 40,00 lager, ongeveer 36 procent."
          },
          {
            "h2": "Dragon Ball: Shenron & Goku (11390): ongeveer € 0,07 per steen"
          },
          {
            "p": "Een set van 1.764 stenen, vanaf 18 jaar. Hij kost € 129,99 bij bol, adviesprijs € 139,99. Dat is € 10,00 lager, ongeveer 7 procent."
          },
          {
            "h2": "Ruimtetelescoop Hubble (11382): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een set van 1.252 stenen, vanaf 18 jaar. Hij kost € 98,00 bij bol, adviesprijs € 129,99. Dat is € 31,99 lager, ongeveer 25 procent."
          },
          {
            "h2": "Racefiets (11380): ongeveer € 0,08 per steen"
          },
          {
            "p": "Een set van 1.015 stenen, vanaf 18 jaar. Hij kost € 84,99 bij bol, adviesprijs € 119,99. Dat is € 35,00 lager, ongeveer 29 procent."
          },
          {
            "h2": "Zo lees je deze prijzen"
          },
          {
            "p": "We vergelijken met de adviesprijs die bol bij de set toont. Bij de Dragon Ball-set is het verschil het kleinst, bij de Herfsttuin het grootst. De prijs per steen helpt om sets van verschillende grootte te vergelijken. Prijzen veranderen vaak, soms binnen een dag. Alle bedragen komen uit onze prijscontrole van 1 januari 2027 bij bol.com/be. Kijk de actuele prijs altijd na bij de winkel voor je bestelt."
          }
        ]
      },
      "fr": {
        "slug": "sets-lego-icons-chez-bol-prix-par-brique-1-janvier",
        "title": "LEGO Icons chez bol : cinq sets pour adultes de 69,99 € à 129,99 € avec prix par brique",
        "summary": "Cinq sets LEGO Icons chez bol.com/be de 69,99 € à 129,99 €, avec briques, prix conseillé et prix par brique. Prix du contrôle du 1er janvier 2027.",
        "body": [
          {
            "p": "Un grand projet de construction est un bon début d’année. Dans la gamme LEGO Icons, conçue pour les constructeurs adultes, nous mettons cinq sets côte à côte, classés par prix par brique. Bol.com/be les vend tous les cinq lui-même et ils sont en stock. Le prix par brique est le prix du set divisé par le nombre de briques, sans livraison. Les cinq dépassent 25 €, la livraison est donc gratuite."
          },
          {
            "h2": "Burgemeestershuis: griezelig landhuis (11383) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 1 420 briques, dès 18 ans. Il coûte 78,90 € chez bol, prix conseillé 109,99 €. Soit 31,09 € de moins, environ 28 %."
          },
          {
            "h2": "Herfsttuin met Cottage (11372) : environ 0,06 € par brique"
          },
          {
            "p": "Un set de 1 102 briques, dès 18 ans. Il coûte 69,99 € chez bol, prix conseillé 109,99 €. Soit 40,00 € de moins, environ 36 %."
          },
          {
            "h2": "Dragon Ball: Shenron & Goku (11390) : environ 0,07 € par brique"
          },
          {
            "p": "Un set de 1 764 briques, dès 18 ans. Il coûte 129,99 € chez bol, prix conseillé 139,99 €. Soit 10,00 € de moins, environ 7 %."
          },
          {
            "h2": "Ruimtetelescoop Hubble (11382) : environ 0,08 € par brique"
          },
          {
            "p": "Un set de 1 252 briques, dès 18 ans. Il coûte 98,00 € chez bol, prix conseillé 129,99 €. Soit 31,99 € de moins, environ 25 %."
          },
          {
            "h2": "Racefiets (11380) : environ 0,08 € par brique"
          },
          {
            "p": "Un set de 1 015 briques, dès 18 ans. Il coûte 84,99 € chez bol, prix conseillé 119,99 €. Soit 35,00 € de moins, environ 29 %."
          },
          {
            "h2": "Comment lire ces prix"
          },
          {
            "p": "Nous comparons avec le prix conseillé que bol affiche pour le set. L’écart est le plus faible pour le set Dragon Ball et le plus grand pour le Herfsttuin. Le prix par brique aide à comparer des sets de tailles différentes. Les prix changent souvent, parfois en une journée. Tous les montants proviennent de notre contrôle du 1er janvier 2027 chez bol.com/be. Vérifiez toujours le prix actuel en boutique avant de commander."
          }
        ]
      },
      "en": {
        "slug": "lego-icons-at-bol-price-per-piece-1-january",
        "title": "LEGO Icons at bol: five sets for adults from €69.99 to €129.99 with price per piece",
        "summary": "Five LEGO Icons sets at bol.com/be from €69.99 to €129.99, with pieces, recommended price and price per piece. Prices of 1 January 2027.",
        "body": [
          {
            "p": "A big build is a good way to start the new year. In the LEGO Icons range, made for adult builders, we line up five sets, ordered by price per piece. Bol.com/be sells all five itself and they are in stock. The price per piece is the set price divided by the number of pieces, without shipping. All five are over €25, so shipping is free."
          },
          {
            "h2": "Burgemeestershuis: griezelig landhuis (11383): about €0.06 per piece"
          },
          {
            "p": "A set of 1,420 pieces, ages 18 and up. It costs €78.90 at bol, recommended price €109.99. That is €31.09 lower, about 28 percent."
          },
          {
            "h2": "Herfsttuin met Cottage (11372): about €0.06 per piece"
          },
          {
            "p": "A set of 1,102 pieces, ages 18 and up. It costs €69.99 at bol, recommended price €109.99. That is €40.00 lower, about 36 percent."
          },
          {
            "h2": "Dragon Ball: Shenron & Goku (11390): about €0.07 per piece"
          },
          {
            "p": "A set of 1,764 pieces, ages 18 and up. It costs €129.99 at bol, recommended price €139.99. That is €10.00 lower, about 7 percent."
          },
          {
            "h2": "Ruimtetelescoop Hubble (11382): about €0.08 per piece"
          },
          {
            "p": "A set of 1,252 pieces, ages 18 and up. It costs €98.00 at bol, recommended price €129.99. That is €31.99 lower, about 25 percent."
          },
          {
            "h2": "Racefiets (11380): about €0.08 per piece"
          },
          {
            "p": "A set of 1,015 pieces, ages 18 and up. It costs €84.99 at bol, recommended price €119.99. That is €35.00 lower, about 29 percent."
          },
          {
            "h2": "How to read these prices"
          },
          {
            "p": "We compare with the recommended price bol shows for the set. The gap is smallest for the Dragon Ball set and largest for the Autumn garden. The price per piece helps you compare sets of different sizes. Prices change often, sometimes within a day. All amounts come from our price check of 1 January 2027 at bol.com/be. Always check the current price in the shop before you order."
          }
        ]
      }
    }
  }
];
