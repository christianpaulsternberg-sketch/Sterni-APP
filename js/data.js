window.STERNI_DATA = (() => {
  // Dauerhafte Reihenfolge: 365 aufeinanderfolgende Berliner Kalendertage ohne Wiederholung.
  // Bei späteren Änderungen bestehende Einträge nicht verschieben.
  const ANGLERWITZE = Object.freeze([
    "Der Vereinschef sagt: „Wir brauchen eine neue Kasse.“ Ein Mitglied schlägt vor: „Wir könnten jeden mit einem Euro belasten, der beim Erzählen seinen Fisch größer macht.“ – „Super. Den neuen Steg kriegen wir bis Freitag finanziert.“",
    "Der Angelgerätehändler fragt: „Was darf's sein?“ – „Etwas gegen die schlechten Fänge.“ Er legt dem Kunden ein Preisschild mit 799 Euro hin. „Damit können Sie sich zu Hause wenigstens richtig über die Fische ärgern.“",
    "„Ich hab beim Echolot alles auf Deutsch gestellt.“ – „Und?“ – „Jetzt verstehe ich endlich, was da steht: Kein Fisch gefunden. Auf Englisch klang das irgendwie wissenschaftlicher.“",
    "Ein Mann kommt vom Karpfenangeln zurück. „War's schön?“ – „Himmlisch. Der einzige, der mich drei Tage lang geweckt hat, war ein Frosch. Und selbst der hat irgendwann aufgegeben.“",
    "„Dein Boot heißt also Schuldenfrei?“ – „Ja.“ – „Bist du denn schuldenfrei?“ – „Nein, aber wenn ich im Hafen rufe: Schuldenfrei ablegen!, hört sich mein Leben gleich viel besser an.“",
    "Der See ist spiegelglatt. Die Frau fragt: „Warum sitzt ihr eigentlich dreißig Meter auseinander?“ – „Das ist die perfekte Entfernung.“ – „Zum Fisch?“ – „Zum Kumpel, der ständig fragt, ob schon was beißt.“",
    "Beim Welsangeln fragt der Anfänger: „Muss ich die ganze Nacht wach bleiben?“ Sagt der Alte: „Nein, nur bis zum Biss.“ Am Morgen: „Und wann kam der?“ – „Bei mir um drei. Bei dir beim Frühstück, in die Schrippe.“",
    "Ein Angler bestellt eine wasserdichte Jacke in Größe XXXL. Verkäufer: „Für den Winter?“ – „Nein, für den Heimweg. Da muss der Fisch drunterpassen, den ich meiner Frau versprochen habe.“",
    "„Du hast den Hecht doch gemessen!“ – „Ja.“ – „Warum erzählst du jetzt 90 Zentimeter?“ – „Das Maßband war kalt. Metall zieht sich zusammen, weiß doch jeder.“",
    "Zwei Angler streiten über den besseren Köder. Schließlich landet der Hund mit beiden Köderdosen im Maul am Wasser. „Unentschieden“, sagt einer. „Einer hat heute jedenfalls Hunger.“",
    "Am Vereinsstand wird eine neue Rute verlost. Der Gewinner strahlt. Die Frau: „Wozu brauchst du die 17. Rute?“ – „Dein neues Fahrrad ist doch auch nicht das erste Gefährt, das du besitzt.“",
    "„Ich habe meinen Kumpel beim Angeln genau beobachtet.“ – „Was hast du gelernt?“ – „Wenn der Kaffee alle ist, beginnt er plötzlich mit aktiver Fischsuche. In Richtung Bäckerei.“",
    "Ein Opa erklärt dem Enkel: „Beim Angeln brauchst du vor allem Geduld.“ – „Deshalb lässt du Oma jetzt seit zwanzig Minuten auf dem Parkplatz warten?“",
    "Am Steg fragt ein Urlauber: „Ist der See tief?“ – „An manchen Stellen.“ – „Woran erkenne ich die?“ – „Da, wo mein Kumpel seine Sonnenbrille verloren hat, hat er aufgehört zu suchen.“",
    "„Mein neuer Angelstuhl hat jetzt Getränkehalter, Tisch und Fußstütze.“ – „Was fehlt noch?“ – „Ein Fisch, der von selbst kommt. Ich will das Konzept nicht kaputtmachen.“",
    "Der Angler zeigt im Büro ein Foto vom Sonnenaufgang. „Toll, und wo sind die Fische?“ – „Auf dem Foto sieht man sehr schön, wie sie sich aus Diskretionsgründen unter der Oberfläche halten.“",
    "„Ich gehe heute auf Aal.“ – „Mit Wurm?“ – „Mit meiner Frau.“ – „Angelst du dann überhaupt?“ – „Natürlich. Sie sucht noch raus, welche Uferseite die bessere Eisdiele hat.“",
    "Ein erfahrener Angler zeigt seinem Lehrling einen neuen Knoten. Der Lehrling: „Wie heißt der?“ – „Verzweiflungsknoten. Der entsteht, wenn du den Palomar im Dunkeln machen willst.“",
    "Das Navi sagt: „Sie haben Ihr Ziel erreicht.“ Der Angler schaut auf die Baustelle am Kanal. „Wunderbar. Jetzt muss ich nur noch den Bagger fragen, wo er die Zander hingetan hat.“",
    "„Ich hab den Fischen heute ein Buffet aus Mais, Pellets und Boilies angeboten.“ – „Ergebnis?“ – „Die Enten haben mir bei der Abfahrt hinterhergewunken.“",
    "Ein Angler meldet sich im Fitnessstudio an: „Ich will mehr Ausdauer.“ – „Für welche Sportart?“ – „Für die Diskussion mit meiner Frau, wenn ich am Wochenende wieder zwei Nächte am See schlafe.“",
    "Der Hafenmeister fragt: „Was hast du mit dem Anker gemacht?“ – „Den Grund überprüft.“ – „Und?“ – „Der Grund hat gewonnen. Ich hab jetzt einen sehr stabilen Festmacher unter Wasser.“",
    "„Dieser Blinker ist handbemalt!“ – „Merken das die Fische?“ – „Nein, aber ich merke jeden Pinselstrich, wenn ich ihn beim dritten Wurf im Baum versenke.“",
    "Ein Kind ruft am Ufer: „Mama, der Mann sitzt da seit Stunden und starrt auf einen Stock!“ – „Das nennt man Angeln.“ – „Dann ist Papa beim Fernsehgucken auch Sportler?“",
    "Am Angelteich fragt der Betreiber: „Tageskarte oder Wochenkarte?“ – „Haben Sie auch eine Karte bis zum ersten Fisch?“ – „Bei Ihnen wäre das vermutlich ein Pachtvertrag.“",
    "„Was machst du mit dem ganzen Trockenfutter?“ – „Anfüttern.“ – „Und wo ist deine Angel?“ – „Zu Hause. Heute mache ich nur Kundenbindung.“",
    "Der neue Bissanzeiger spricht sogar. Nach neun Stunden meldet er: „Bitte überprüfen Sie, ob diese Tätigkeit Ihren Interessen entspricht.“",
    "„Ich komme um sechs vom Angeln.“ – „Morgens oder abends?“ – „Endlich fragst du die richtigen Fragen.“",
    "Eine Forelle fragt am Stammtisch der Fische: „Wer hat den Wurm bestellt?“ Der Barsch: „Lass ihn liegen. Der kommt immer mit einem Haken und einer unglaublich nervösen Bedienung.“",
    "„Dein Kescher ist ja schon wieder trocken!“ – „Das ist Qualitätsarbeit. Ich habe ihn drei Jahre vor Abnutzung bewahrt.“",
    "Beim Bootsangeln schimpft einer: „Der Fisch steht direkt unter uns!“ – „Dann angel doch nach unten.“ – „Mach ich. Ich glaube, mein Köder ist noch überzeugter vom Feierabend als der Fisch.“",
    "Der Verkäufer verspricht: „Mit diesem Wobbler fangen Sie garantiert mehr.“ – „Mehr Fische?“ – „Mehr Aufmerksamkeit im Angelladen, mit Fischen müssen Sie selbst verhandeln.“",
    "„Mein Hund hat heute meine beste Stelle gefunden.“ – „Wie?“ – „Er hat sich da hingelegt, wo ich seit einer Stunde Futter hinschmeiße. Der hat wenigstens eine Strategie.“",
    "Der Kumpel fragt: „Hast du eine neue Schnur drauf?“ – „Ja, 300 Meter.“ – „Wozu so viel?“ – „Damit ich nach dem ersten Hänger noch mit 290 Metern nach Hause fahren kann.“",
    "Am Frühstückstisch sagt der Angler: „Ich habe gestern acht Stunden auf einen Biss gewartet.“ – „Hast du was gefangen?“ – „Ja. Einen Sonnenbrand, zwei Mückenstiche und das Recht, heute auszuschlafen.“",
    "„Haben Sie einen Köder für schwierige Fische?“ – „Sicher. Welche Art?“ – „Die, die in meiner Gegend wohnen und mir offenbar persönlich etwas nachtragen.“",
    "Der Angler fährt nach Norwegen und schickt ein Foto vom leeren Deck. „Wo sind die Heilbutte?“ – „Ich wollte euch erstmal zeigen, wie viel Platz ich für sie freigehalten habe.“",
    "„Warum liegt bei dir auf dem Angelstuhl ein Zollstock und kein Maßband?“ – „Weil der Zollstock einrastet. Dann kann niemand behaupten, ich hätte nachträglich dran gezogen.“",
    "Am See kontrolliert der Aufseher den Fischereischein. „Und, irgendwas gefangen?“ – „Nein.“ – „Dann viel Erfolg!“ Der Angler: „Warten Sie, Sie sind der Erste heute, der einen Fang kontrollieren möchte. Lassen Sie mich kurz ein Foto machen!“",
    "„Was ist der Unterschied zwischen einem Top-Angler und mir?“ – „Der Top-Angler kennt zehn Methoden, um einen Fisch zu fangen. Ich kenne elf Methoden, warum es heute nicht ging.“",
    "In der Angelgruppe fragt einer: „Habt ihr eine Empfehlung für einen guten Fischfinder?“ – „Ja. Frag deinen Nachbarn. Der weiß immer genau, wo dein Platz gewesen ist.“",
    "„Mein Mann redet im Schlaf immer von Ködern.“ – „Ist das schlimm?“ – „Solange er nicht anfängt, die Kreditkartennummer aufzusagen, kann ich damit leben.“",
    "Der Rentner sitzt mit Rute im Liegestuhl. Ein Jogger ruft: „Na, Sport gemacht heute?“ – „Seit sechs Uhr. Ihre Disziplin heißt Ausdauer, meine heißt Nichtaufgeben.“",
    "„Warum schreibst du auf jeden Boilie deinen Namen?“ – „Damit der Fisch weiß, wer ihn eingeladen hat.“ – „Er kann nicht lesen.“ – „Dass du ihn nicht kennst, heißt nicht, dass er ungebildet ist.“",
    "Am Kanal fragt jemand: „Darf ich Ihnen beim Angeln zusehen?“ – „Natürlich. Aber bitte nicht enttäuscht gucken. Ich habe schon genug Zuschauer in Form von Krähen.“",
    "„Ich habe meiner Frau versprochen, nur bei gutem Wetter zu angeln.“ – „Und der Regen?“ – „Gutes Wetter für den Rasen. Wir hatten den Begriff nicht genauer definiert.“",
    "Der Angler bekommt zu Weihnachten eine Kühlbox. „Ist die nicht ein bisschen groß?“ – „Die Verkäuferin meinte, du solltest auch mal wieder optimistisch denken.“",
    "„Mein Nachbar hat mir einen Geheimtipp verraten: Fisch beißt am besten bei Neumond.“ – „Und?“ – „Jetzt warte ich darauf, dass er mir auch noch verrät, in welchem Monat.“",
    "Am Grill fragt einer: „Selbst gefangener Fisch?“ – „Den Fisch nicht.“ – „Was denn?“ – „Den Sonderpreis in der Kühltheke.“",
    "Ein Angler betritt sichtlich müde den Laden. „Ich brauche etwas, das sofort wirkt.“ – „Köder für Hecht?“ – „Nein, einen Kaffee. Der Hecht darf sich heute selbst einen Kaffee kaufen.“",
    "Im Hafen will ein Angler ein Selfie machen. Der Kumpel: „Soll ich den Fisch halten?“ – „Nein, den Steg. Der schwankt auf dem Foto immer so, als hätte ich nichts im Griff.“",
    "„Wie erkennt man einen guten Angelplatz?“ – „Wenn zehn Leute behaupten, es sei ihr geheimer Platz, und alle zehn ihre Autos dort parken.“",
    "Der Enkel fragt: „Opa, was ist ein Schneider?“ – „Jemand, der ohne Fisch nach Hause kommt.“ – „Dann bist du ja doch Handwerker geworden!“",
    "Der Karpfenangler liest die Wettervorhersage vor: „Wechselhaft mit zeitweise starken Schauern.“ Sein Kumpel nickt: „Gut. Endlich wieder Bedingungen, unter denen wir glaubwürdig nichts fangen können.“",
    "Der Nachbar bewundert die neue Rute. „Ist Carbon wirklich so viel besser?“ – „Unbedingt. Meine alte Rute hat den Fisch auch nicht gefangen, aber die neue wiegt dabei deutlich weniger.“",
    "„Wie lief dein Angelurlaub?“ – „Erholsam.“ – „Und die Fänge?“ – „Auch die Fische hatten richtig Urlaub. Ich hab ihnen nicht einmal eine E-Mail geschrieben.“",
    "Ein Angler beichtet: „Ich habe beim Ruderboot das Rudern vergessen.“ – „Wie bist du zurückgekommen?“ – „Mein Kumpel hat vom Ufer gerufen, es gäbe Mittagessen. So schnell bin ich seit Jahren nicht gepaddelt.“",
    "„Papa, warum hast du so viele verschiedene Senker?“ – „Jeder hat seine Aufgabe.“ – „Und welche?“ – „Dieser hier sinkt. Der da sinkt teurer.“",
    "Beim Anködern sagt eine Frau zum Mann: „Guck mal, der Wurm bewegt sich!“ – „Das soll er.“ – „Dann nimm doch deine Versprechen fürs Angelwochenende als Köder. Die bewegen sich auch ständig.“",
    "Ein Angler kauft eine Stirnlampe mit 1.000 Lumen. Der Verkäufer fragt: „Fürs Nachtangeln?“ – „Ja.“ Der Kumpel: „Nimm zwei. Dann können die Fische wenigstens den Ausgang finden.“",
    "Der Verein macht eine Fangstatistik. „Wie viele Stunden hast du dieses Jahr geangelt?“ – „Zweihundert.“ – „Fänge?“ – „Kann man die Statistik auf die Stunden beschränken? Da sehe ich deutlich sportlicher aus.“",
    "„Bei mir werden die Fische immer größer.“ – „Tatsächlich?“ – „Ja, besonders wenn ich vom Parkplatz zum Vereinsheim laufe. Das ist jedes Mal eine erstaunliche Entwicklung.“",
    "„Weshalb hast du gelbe Gummistiefel gekauft?“ – „Sichtbarkeit.“ – „Für die Fische?“ – „Nein, damit ich beim Ausziehen am Auto nicht wieder den schwarzen Kotbeutel für einen Stiefel halte.“",
    "Der Anfänger fragt beim Spinnfischen: „Wie führe ich diesen Köder richtig?“ – „Zügig und abwechslungsreich.“ Nach zehn Würfen: „Mein Hänger war zügig, die Flüche waren abwechslungsreich.“",
    "Die Frau bittet ihren Mann, die Gartenpumpe zu reparieren. Er kommt mit einer Rute zurück. „Was soll denn das?“ – „Ich dachte, wir testen erst einmal die Wasserführung.“",
    "Zwei Angler sitzen im Regen. „Willst du unter meinen Schirm kommen?“ – „Nein, ich bleibe hier.“ – „Warum?“ – „Wenn ich nach Hause komme, soll wenigstens die Jacke nach Abenteuer aussehen.“",
    "„Dein Bissanzeiger leuchtet rot.“ – „Ja, das ist die neue Einstellung.“ – „Was bedeutet Rot?“ – „Mein Akku ist leer. An Aktivität ist er nicht gestorben.“",
    "Nach dem ersten Fang des Kindes fragt der Vater: „Na, was sagst du dazu?“ – „Kann ich jetzt heim?“ – „Aber wir haben den ganzen Tag!“ – „Ach so. Du wolltest gar nicht, dass ich gewinne.“",
    "„Ich hab im Angelurlaub fünf Kilo abgenommen.“ – „Durchs Fischen?“ – „Durch das Schleppen neuer Köder vom Auto zum Boot.“",
    "Eine Möwe klaut dem Angler das Brötchen. Er blickt zu seiner Rute: „Siehst du, so macht man das. Entschlossen zupacken und sofort weg. Kannst du das bitte den Zandern erzählen?“",
    "„Mein Wobbler fängt auch in trübem Wasser.“ – „Wie weißt du das?“ – „Steht auf der Packung.“ – „Dann ist die Packung bisher erfolgreicher als du.“",
    "Beim Vereinsabend erzählt der Kassierer: „Wir investieren in die Nachwuchsförderung.“ Ein alter Angler flüstert: „Gut. Vielleicht gibt es endlich jemanden, der unsere Köderboxen trägt.“",
    "Ein Eimer mit Würmern kippt um. „Mist!“ ruft der Angler. Sein Kumpel sieht zu: „Immer positiv denken. Heute habt ihr beide mehr Bewegung als sonst.“",
    "„Weshalb steht auf deiner Rute ein Zettel mit deinem Namen und deiner Adresse?“ – „Wenn sie doch mal einen Fisch fängt, wissen die Leute, wo sie den Pokal hinschicken müssen.“",
    "Ein Mann sagt im Restaurant: „Der Fisch ist heute aber klein.“ Kellner: „Er war größer, als unser Angler ihn beschrieben hat. Unser Koch hat ihn dann gemessen.“",
    "„Deinen Angelrucksack muss doch ein Ingenieur entworfen haben.“ – „Wieso?“ – „Er hat dreißig Fächer, und das eine mit der Zange liegt grundsätzlich ganz unten.“",
    "Beim Schleppangeln erklärt der Skipper: „Wir müssen exakt zwei Knoten fahren.“ – „Ich kann schon drei Knoten!“ – „Auf dem Boot interessiert mich dein Palomar gerade überhaupt nicht.“",
    "„Ich habe heute mit Kunstmais geangelt.“ – „Was gefangen?“ – „Nein.“ – „Dann war der Mais wenigstens konsequent künstlich. So sah der Fang auch aus.“",
    "„Wie viele Fische hast du heute zurückgesetzt?“ – „Null.“ – „Alle behalten?“ – „Nein, wir haben uns auf Freiheit ohne vorherige Festnahme geeinigt.“",
    "Beim Camping am See klingelt um sechs der Wecker. Kumpel: „Wozu? Wir sind schon am Wasser!“ – „Für den Fisch. Vielleicht kommt er pünktlich, wenn wir klare Arbeitszeiten einführen.“",
    "„Ich habe eine Rute gekauft, die bis 100 Gramm Wurfgewicht kann.“ – „Prima, dann kannst du mit deinem Schlüsselbund üben.“ – „Nein, damit wirfst du nachher aus Versehen meinen Wagen mit.“",
    "Der Angelkollege zeigt seine neue Schwimmweste. „Die hat vier Taschen!“ – „Praktisch.“ – „Ja, falls ich über Bord gehe, sind wenigstens meine vier alten Angelkarten in Sicherheit.“",
    "„Warum trägst du beim Angeln so eine schicke Sonnenbrille?“ – „Polarisiert.“ – „Sehen dich die Fische dadurch schlechter?“ – „Nein, aber meine Frau sieht nicht, dass ich beim Angelladen nervös werde.“",
    "Der Fischereibiologe erklärt: „Karpfen erkennen wiederkehrende Futterplätze.“ Der Angler nickt: „Das glaube ich. An meinem kommen sie offenbar nur vorbei, wenn ich nicht da bin.“",
    "Im Verein wird ein Foto des Monats gesucht. Einer reicht den leeren See ein. Titel: „Fisch im natürlichen Lebensraum.“ Die Jury: „Sehr authentisch. Besonders der fehlende Fangbeleg.“",
    "„Lässt du mich heute mal ans Echolot?“ – „Klar.“ – „Was sind das für große Bögen?“ – „Wahrscheinlich Fische.“ – „Und warum halten wir an?“ – „Weil wir endlich wieder Hoffnung auf dem Bildschirm haben.“",
    "Ein Angler sagt am Steg: „Mein Auto ist jetzt elektrisch.“ – „Super, dann wird's leiser am Wasser.“ – „Ja, bis mein Kumpel erkennt, dass der Anhänger noch an seiner Steckdose hängt.“",
    "Beim Forellenangeln fragt einer: „Kannst du mir mal einen Teig geben?“ – „Welche Farbe?“ – „Egal, hauptsache mit Geschmack. Mein Brötchen hab ich vergessen.“",
    "„Dein Boot ist bei null Wind abgetrieben.“ – „Unmöglich!“ – „Dann entschuldige dich bitte bei dem Angler, an dessen Steg du gefrühstückt hast.“",
    "Die Frau sieht ihren Mann die Ruten putzen. „So gründlich hast du noch nie die Fenster gereinigt.“ – „Die Fenster haben mich auch noch nie an einem freien Samstag enttäuscht.“",
    "„Diese Rolle hat ein besonders weiches Getriebe.“ – „Klingt gut.“ – „Perfekt für meine Art des Angelns: sehr viel Einholen, sehr wenig Drill.“",
    "Ein Angler setzt sich vors Vereinsheim und erzählt: „Mein Hecht war so groß, dass er beim Fotomachen nicht aufs Bild passte.“ Ein Kumpel: „Dann zeig halt die zwei Bilder.“ Stille.",
    "„Hast du eigentlich noch Platz in deinem Angelkeller?“ – „Ja, einen ganzen Quadratmeter.“ – „Wofür?“ – „Da stehe ich beim Suchen.“",
    "Ein Junge sieht den Schwimmer untergehen. „Papa, jetzt!“ Papa schläft. Der Junge holt einen Fisch ein. Papa erwacht: „Na, was hab ich dir gesagt? Man muss auch loslassen können.“",
    "Im Angelladen steht ein Schild: „Wissen Sie, was Sie suchen?“ Der Verkäufer: „Natürlich nicht. Darum können wir Anglern ja so viel verkaufen.“",
    "„Meine neue Thermobox hält 48 Stunden kalt.“ – „Was ist drin?“ – „Mein Proviant.“ – „Und der Fang?“ – „Der kann gerne kommen. Es wurden Kapazitäten eingeplant.“",
    "„Der See hat heute 18 Grad.“ – „Woher weißt du das?“ – „Ich hab's im Echolot nachgeguckt.“ – „Und warum bist du trotzdem nass?“ – „Für Vergleichsmessungen.“",
    "Ein Angler hält sein verheddertes Vorfach hoch. „Das ist ein dreifacher Spezialknoten!“ – „Wofür?“ – „Damit heute garantiert nichts mehr diesen Köder verlässt.“",
    "„Du gehst jetzt schon wieder ans Wasser?“ – „Ich hab gestern die Fische vermisst.“ – „Aber du hast doch gar keine gesehen.“ – „Eben deswegen.“",
    "Am Schleusenkanal ruft der Schiffer: „Angelschnur raus!“ Der Angler winkt: „Keine Sorge. Meine Schnur ist inzwischen acht Meter vom Köder entfernt. Der Köder hängt an Ihrem Poller.“",
    "Im Hafen hängt ein Schild: „Boot nicht am Anker liegen lassen.“ Einer schaut zu seinem Boot und sagt: „Keine Sorge, der Anker bleibt für immer hier. Das Boot geht allein nach Hause.“",
    "Ein Angler nimmt seinen Schwiegervater mit. Nach einer Stunde sagt der: „Du hast mir nie erzählt, dass du so gut zuhören kannst.“ – „Das ist die Rute. Wenn ich eine in der Hand habe, muss ich nichts antworten.“",
    "„Wie läuft das mit deiner neuen Angel-App?“ – „Sie zeigt mir sogar den besten Zeitpunkt.“ – „Und?“ – „Bis jetzt ist der beste Zeitpunkt immer fünf Minuten vor dem, an dem ich da bin.“",
    "Beim Uferangeln fragt ein Passant: „Brauchen Sie eine Genehmigung?“ – „Ja.“ – „Vom Amt?“ – „Die vom Amt war einfach. Für den Samstag muss ich noch mit meiner Frau verhandeln.“",
    "„Schon mal einen Wels von über zwei Metern gesehen?“ – „Ja.“ – „Wo?“ – „Im Prospekt für das Vorfach, das ich morgen kaufen soll.“",
    "Der Kumpel bringt einen Grill mit ans Wasser. „Wofür die riesige Grillfläche?“ – „Für unseren Fang!“ Am Abend liegen zwei Würstchen darauf. „Siehst du“, sagt er, „man muss dem Rost auch mal Platz lassen.“",
    "„Der Händler hat mir gesagt, diese Rute verzeiht Fehler.“ – „Und?“ – „Sie ist wirklich sehr nachsichtig. Nur die Weide hinter mir hat andere Ansichten.“",
    "Eine Schildkröte läuft am Angelplatz vorbei. Der Angler: „Na, du hast es gut. Bei dir behauptet niemand, dass du in Bewegung bleiben musst.“",
    "Der Vater fragt den Sohn: „Hast du deine Hausaufgaben gemacht?“ – „Ich musste bei der Oma helfen.“ – „Wobei?“ – „Deine angeblich selbst gefangenen Forellen aus den Supermarktpackungen nehmen.“",
    "„Ich hab an der Oder einen ganzen Sack Boilies versenkt.“ – „Mit Erfolg?“ – „Unbedingt. Die örtliche Fischpopulation dürfte mich inzwischen für einen Lieferdienst halten.“",
    "„Ich hatte gestern einen so heftigen Biss, dass meine Rute fast weg war.“ – „Was war dran?“ – „Der Kumpel musste mit seinem Anhänger wenden. Er hat die Szene nicht so spektakulär in Erinnerung.“",
    "„So eine teure Polbrille brauchst du?“ – „Mit der erkenne ich jeden Fisch im flachen Wasser.“ – „Und?“ – „Die Fische erkennen mit der alten Brille offenbar ebenfalls jeden Angler.“",
    "Beim Aufbauen fallen dem Angler drei Rutenhalter um. „Was ist denn los?“ – „Ich habe das Angelgerät inzwischen international aufgestellt. Eine Rute in Richtung Polen, eine nach Dänemark, eine nach Österreich.“",
    "Der Mann sitzt am Teich und summt. Kumpel: „Du verscheuchst die Fische!“ – „Das ist Mozart.“ – „Du weißt aber schon, dass die Fische nicht bei jedem Konzert Eintritt zahlen?“",
    "Ein Jugendlicher fragt: „Was kostet so eine Angelausrüstung?“ – „Zum Einstieg vielleicht 80 Euro.“ – „Und danach?“ – „Danach hast du einen Einstieg gefunden, aber kein Ende.“",
    "„Haben die Mücken dich erwischt?“ – „Nicht schlecht.“ – „Wo?“ – „Überall, wo die Angelkleidung angeblich atmungsaktiv ist.“",
    "Am See erzählt ein Angler seiner Tochter: „Da drüben habe ich vor zwanzig Jahren meinen ersten Hecht gefangen.“ – „Warum steht da ein Baum?“ – „Der ist inzwischen groß geworden.“ – „Und der Hecht in deinen Geschichten auch.“",
    "„Warum hat dein Fangbuch eine Spalte für Ausreden?“ – „Eine Spalte? Das ist die Rückseite mit den zusätzlichen Seiten.“",
    "Der Kumpel winkt vom Boot: „Ich hab heute endlich einen kapitalen Fisch gefunden!“ – „Dann mach doch mal das Video!“ – „Schlechte Idee. In Bewegung sieht man, dass er auf einer Werbetafel ist.“",
    "„Mein Angelgewässer ist besonders sauber.“ – „Woran merkst du das?“ – „Letzte Woche hab ich mit dem Kescher eine Coladose gefischt. Die war sogar leer und ausgespült.“",
    "„Worum ging es bei deinem Angelkurs?“ – „Um das Lesen des Wassers.“ – „Kannst du's jetzt?“ – „Ja. Auf dem Wasser stand heute in großen Buchstaben: Geh nach Hause.“",
    "Ein Angler reicht seinem Kumpel ein trockenes Handtuch. „Danke, bist ein Freund.“ – „Gern. Aber leg das Handtuch bitte unter meinen Sitz, du machst mir das ganze Boot nass.“",
    "„Meine neue Angelrolle ist salzwasserfest.“ – „Du angelst doch nur im Baggersee.“ – „Ich weine beim Preis. Da muss sie einiges abkönnen.“",
    "Auf dem Flohmarkt fragt ein Angler: „Ist der alte Blinker fängig?“ – „Der hat schon vielen Leuten Geld aus der Tasche gezogen.“ – „Das ist immerhin eine echte Fangstatistik.“",
    "Zu Hause erzählt einer: „Wir mussten am See kurzfristig umziehen.“ – „Weil die Fische woanders waren?“ – „Nein, weil die Sonne immer weiter nach links wanderte. Wir sind schließlich zum Entspannen da.“",
    "„Die neue Rutenständer-Konstruktion ist bombenfest.“ – „Woher weißt du das?“ – „Ich kriege sie seit dem letzten Ansitz nicht mehr aus dem Boden. Nächstes Wochenende haben wir einen reservierten Platz.“",
    "„Opa, schreibst du auch auf, wie lange du am See warst?“ – „Nein.“ – „Warum nicht?“ – „Dann hätte die Oma noch eine zweite Statistik mit wesentlich höherer Aussagekraft.“",
    "Beim Bootsangeln erklärt der Kumpel: „Der Wind dreht auf Nordost.“ – „Weißt du das vom Kompass?“ – „Nein. Dein Brötchen ist schon drüben bei den anderen.“",
    "Ein Angler hat stolz seinen ersten Aal fotografiert. „Das sieht ja aus wie ein Kabel!“ – „Ja, und ich kann jetzt bestätigen: Bei diesem Kabel hilft auch kein Neustart, wenn es sich im Kescher verheddert.“",
    "„Wie war die Nacht am Wasser?“ – „Sensationell.“ – „Ein Biss nach dem anderen?“ – „Ja. Ich hatte die Mückensalbe auf dem Küchentisch vergessen.“",
    "Am Anglerstammtisch klingelt das Handy. „Schatz, wo bleibst du?“ – „Ich bin noch bei der Nachbesprechung.“ – „Welche Ergebnisse besprecht ihr?“ – „Die hätten wir doch nicht, wenn wir sie nicht besprechen müssten.“",
    "„Warum nimmst du einen kleinen Koffer für die Köder und einen großen für die Kleidung?“ – „Der große ist leer. Für die Heimreise vom norwegischen Angelladen.“",
    "Ein Angler zeigt dem neuen Mitglied die Vereinsordnung. „Hier stehen Fangbegrenzungen.“ – „Was ist denn, wenn ich die Grenze erreiche?“ – „Dann rufst du mich an. So einen Feiertag müssen wir sofort im Kalender markieren.“",
    "„Dein Fisch ist doch gar nicht groß!“ – „Schau mal, ich halte ihn direkt neben mein Gesicht.“ – „Ja, jetzt ist dein Fisch klein und dein Gesicht sehr groß.“",
    "Der Nachbar fragt: „Du hast schon wieder eine Bestellung für Anglersachen bekommen?“ – „Nein, das ist Zubehör für die Box, die ich bestellt habe, um das letzte Zubehör zu sortieren.“",
    "„Ich will heute den ersten Fisch mit der Fliegenrute fangen.“ – „Hast du geübt?“ – „Ja, das Garagentor verzeiht mir den Sommer vermutlich nie.“",
    "Ein Barsch und ein Hecht treffen sich am Gewässergrund. Der Barsch: „Die Angler da oben werfen goldene Löffel rein.“ Der Hecht: „Die sollten mal Besteck bringen, von dem man sich losreißen kann.“",
    "„Hast du ein Fernglas dabei?“ – „Klar, für die Beobachtung der Wasservögel.“ – „Und warum guckst du immer zum Angelkollegen?“ – „Der ist der einzige Vogel, der heute einen Barsch gefangen hat.“",
    "Am Hafen erzählt ein Angler: „Ich hab einen ausgezeichneten Platz gefunden, direkt neben der Fahrrinne.“ – „Und?“ – „Elf Kapitäne gegrüßt, drei Komplimente fürs Boot bekommen. Als Fisch hatte ich leider keinen.“",
    "„Die Fische sind heute unheimlich vorsichtig.“ – „Woran erkennst du das?“ – „Sie haben entschieden, vorsichtshalber erst gar nicht in meiner Nähe zu sein.“",
    "„Mein neuer Angelautomat zeigt die Temperatur am Grund an.“ – „Und was bringt dir das?“ – „Jetzt weiß ich, dass es den Fischen hervorragend geht. Nur meine Laune erfriert.“",
    "Zwei Angler packen ein. „Ich glaube, da war noch ein Biss.“ – „Dann lass uns zurückgehen.“ – „Nein, wenn wir jetzt wieder auspacken, wird er sich bestimmt schämen und wegschwimmen.“",
    "„Darf ich deinen Fisch fürs Foto mal festhalten?“ – „Klar.“ – „Und wenn ich ihn verliere?“ – „Dann wirst du das erste Mitglied im Verein, das ohne eine eigene Rute eine Fanggeschichte hat.“",
    "Ein Angler bringt einen selbst gebauten Rutenhalter mit. Sein Kumpel fragt: „Hat der TÜV?“ – „Der hält schon.“ – „Wovon?“ – „Vom Vertrauen meines Angelkollegen. Also nicht so viel.“",
    "Beim Nachtangeln piept ein Gerät plötzlich pausenlos. „Wels!“, ruft einer. „Wecker“, sagt der andere, „du hast vor drei Stunden mein Nickerchen genehmigt.“",
    "Die Frau sieht neue Köder im Kühlschrank. „Was soll das?“ – „Frische Köder.“ – „In meiner Käsebox?“ – „Ja, aber ich habe den Camembert sicherheitshalber unter Aufsicht in meinem Angelrucksack.“",
    "„Ist das eine Schonhaken-Zange?“ – „Spezialwerkzeug zum Lösen.“ – „Für den Haken?“ – „Auch. Sie hat gestern die Batterieklappe vom Fernbedienungsgerät gerettet.“",
    "Beim Angeln fällt einem sein Hut vom Kopf. Der Kumpel keschert ihn raus. „Endlich, mein erster Fang!“ – „Schön. Aber lass ihn bitte zurück. Dein Hut ist noch untermaßig.“",
    "„Mein Angelladen hat Rabatt für Stammkunden.“ – „Wie viel?“ – „Zehn Prozent.“ – „Dann sparst du ja!“ – „Ich kaufe unbedingt noch mehr, damit es sich endlich richtig lohnt.“",
    "An der Schleuse sagt der Angler zum Wärter: „Heute ist es wirklich schön hier.“ – „Sind Sie dann zufrieden?“ – „Fast. Es wäre nett, wenn Sie den Fischen sagen, dass die Veranstaltung schon begonnen hat.“",
    "Im Hafen hängt ein neuer Rettungsring. „Warum ist der so groß?“ fragt einer. „Weil wir auch Angler retten müssen, die sechs Taschen voller Bleigewichte anhaben.“",
    "Der Arzt fragt: „Was machen Sie zum Stressabbau?“ – „Angeln.“ – „Und die Ursache vom Stress?“ – „Meine Frau und die Fische. Die einen wollen, dass ich nach Hause komme, die anderen wollen, dass ich verschwinde.“",
    "Ein Angler will am Ufer ein Panoramabild machen. „Geh mal zwei Schritte nach rechts!“ ruft sein Kumpel. „Da ist Wasser!“ – „Das Bild braucht einen dramatischen Vordergrund.“",
    "„Ich hab im Verein jetzt einen Ehrentitel.“ – „Was für einen?“ – „Fischschoner des Jahres.“ – „Für besonders schonendes Zurücksetzen?“ – „Ich schone grundsätzlich schon vor dem Fang.“",
    "Ein Angler und sein Kumpel sitzen im Boot. Der eine hat eine große Tüte Köder, der andere eine große Tüte Chips. Beide sagen: „Anfüttern ist das Wichtigste.“ Nur einer hat nachher ein Ergebnis.",
    "„Dieser Angelanzug hält Windgeschwindigkeiten bis 100 Kilometer pro Stunde aus.“ – „Und der Angler?“ – „Der Angler sitzt ab 30 im Auto und liest die Beschreibung.“",
    "Die Frau fragt beim Abendessen: „War deine neue Waage ihr Geld wert?“ – „Ja.“ – „Hast du einen Fisch gewogen?“ – „Nein, die leere Köderbox. Jetzt weiß ich, wie viel leichter mein Portemonnaie geworden ist.“",
    "Ein Angler bringt selbst geräucherten Käse mit ans Wasser. Sein Kollege: „Was ist denn mit dem Fisch?“ – „Den haben wir als optionale Erweiterung des Räucherofens vorgesehen.“",
    "„Wie hast du letztes Mal den großen Karpfen überlistet?“ – „Ich habe mit einem Wurm geangelt.“ – „Sonst noch irgendwas?“ – „Ja, der Karpfen hatte mit meiner Ausrüstung noch keine schlechten Erfahrungen gemacht.“",
    "Einer erklärt die Vorzüge seines Bootsmotors: „Der läuft so ruhig, den hören die Fische nicht.“ Sein Kumpel: „Dann gib ihnen bitte Bescheid, dass wir jetzt seit zwei Stunden da sind.“",
    "Beim Angeln will einer mit dem Handy bezahlen. „Wofür?“ fragt sein Kumpel. „Ich habe dem Hecht meine letzten drei Wobbler gegeben. Jetzt soll er mir wenigstens eine Rechnung schicken.“",
    "„Haben die Fische bei dir gebissen?“ – „Mein Fang war beeindruckend.“ – „Was denn?“ – „Die komplette Aufmerksamkeit zweier Mückenfamilien. Und das war nur mein linker Arm.“",
    "„Ist deine neue Angelrute wirklich sensibel?“ – „Extrem. Sie schlägt selbst bei leisesten Geräuschen aus.“ – „Ach wirklich?“ – „Meine Frau sagt ,Rechnung‘, und schon zittert sie.“",
    "Im Angelverein wird das älteste Mitglied geehrt. „Seit 50 Jahren angeln Sie hier!“ – „Danke.“ – „Was wünschen Sie sich noch?“ – „Dass endlich jemand anders den Schlüssel zum Vereinsheim verwaltet. Dann kann ich früher angeln.“",
    "„Mein Problem ist, dass ich mich beim Angeln schlecht konzentrieren kann.“ – „Dann mach doch Meditation.“ – „Hab ich probiert. Das war genau wie Angeln, nur ohne das schöne Zeug zum Kaufen.“",
    "Am Bootsverleih steht einer mit acht Ruten. „Für wie viele Personen das Boot?“ – „Für zwei. Für mich und meinen Glauben, dass ich irgendwann eine davon richtig aussuche.“",
    "„Der Karpfen hat meinen selbst gemachten Boilie verschmäht.“ – „Was ist da drin?“ – „Uraltes Brot, das ich in der Küche gefunden habe.“ – „Vielleicht weiß der Fisch, dass die Küche heute einen neuen Brotlaib bekommen hat.“",
    "Ein Angler vertraut seinem Kumpel an: „Ich wollte heute eigentlich romantisch mit meiner Frau essen gehen.“ – „Und?“ – „Wir essen am Wasser. Sie hat acht Kerzen angezündet. Sie sagt, wenigstens einer von uns soll vernünftig Licht machen.“",
    "„Warum trägst du beim Eisangeln zwei Paar Socken?“ – „Das zweite ist für den Rückweg.“ – „Wie meinst du?“ – „Wenn der erste Fisch ausbleibt, kann ich wenigstens von zwei kalten Füßen auf vier umziehen.“",
    "Der Hobbyangler fragt im Laden: „Haben Sie etwas für schlaue Karpfen?“ – „Ein Futterboot wäre gut.“ – „Ich meinte etwas für den Karpfen, nicht die nächste Vergrößerung meines Parkplatzproblems.“",
    "Am See schimpft jemand: „Der Nachbar hat schon wieder geangelt!“ – „Hat er dir den Fisch weggefangen?“ – „Nein, er hat mir beim Einpacken einen schönen Feierabend gewünscht. Der glaubt wirklich, ich sei hier am Arbeiten.“",
    "„Ich wollte mir nur schnell neue Haken kaufen.“ – „Warum bist du dann mit einem langen Futterrohr, einer Jacke und einem Kescher gekommen?“ – „Die Kassenschlange hat an allen drei Regalen vorbeigeführt.“",
    "„Wie gut kann dein Boot navigieren?“ – „Ziemlich gut.“ – „Es fährt gerade von selbst kreisförmig.“ – „Es hält den Fisch in Sicherheit, bis wir die Ausrüstung ausgepackt haben.“",
    "Ein Fisch flüstert dem anderen zu: „Nicht den roten Wurm!“ – „Warum?“ – „Der ist schon wieder mit dem durchsichtigen Anhang da. Neue Verpackung, altes Geschäftsmodell.“",
    "„Der Verkäufer hat gesagt, der Angelrucksack wäre ergonomisch.“ – „Und?“ – „Sehr. Ich kann ihn jetzt problemlos auf dem Boden stehen lassen, weil er zu schwer zum Tragen ist.“",
    "Beim Ansitz öffnet einer plötzlich einen Sekt. „Geburtstag?“ – „Nein. Ich hab heute das erste Mal die richtige Pose aus der Box genommen, ohne die restlichen anzufassen.“",
    "Die Frau ruft: „Kannst du beim Angeln die Kinder mitnehmen?“ – „Natürlich.“ – „Ich hab ihnen die Wasserpistolen eingepackt.“ – „Ich glaube, wenn sie im Auto bleiben, gibt es die realistischere Fangchance.“",
    "Ein alter Angler sagt: „Früher konnte man mit einer einzigen Rute alles fangen.“ – „Und heute?“ – „Heute fängt vor allem die Werbeabteilung an, sobald ich mit der einen Rute zufrieden bin.“",
    "„Ich habe drei Stunden am Grund auf Zander geangelt.“ – „Und?“ – „Endlich verstehe ich, was die Fische machen: Sie ignorieren meine Bewerbungen.“",
    "Ein Spaziergänger fragt: „Warum sitzt Ihr Kumpel im Kescher?“ – „Beim letzten Fang hat er gesagt, er wisse, wie sich der Fisch fühlt. Jetzt demonstriert er es. Der Reißverschluss vom Anzug klemmt.“",
    "„Du kommst immer so erholt nach Hause.“ – „Das ist die frische Luft.“ – „Aber du erzählst dann eine halbe Stunde, wie du dich geärgert hast.“ – „Ich lasse den Stress am Wasser. Den Bericht bringe ich mit.“",
    "Ein Angler versucht, am Boot eine Schraube zu finden. „Liegt die Schraube im Wasser?“ – „Nein, das wäre zu einfach. Ich habe sie in einem meiner 47 Zubehörfächer abgelegt.“",
    "„Dieser Hecht steht direkt in der Wasserpflanze!“ – „Kannst du ihn rauslocken?“ – „Ja, klar. Ich muss erst mal herausbekommen, worüber Hechte gerne Smalltalk machen.“",
    "Am Anglerstrand sagt einer: „Hier ist heute kaum jemand.“ – „Die Saison ist schlecht.“ – „Oder unser Vereinskollege hat wieder seine Regeln vorgelesen, bevor die anderen ihre Ruten ausgepackt haben.“",
    "„Warum nimmst du den Wecker nicht mit?“ – „Hier draußen bestimme ich die Zeit.“ – „Wie das?“ – „Das Frühstück ist um elf. Alles andere ist morgens.“",
    "Der Verkäufer erklärt: „Der moderne Wobbler reagiert schon auf kleinste Bewegungen.“ – „Dann kann ich ihn auch garantiert nicht in Ruhe in der Vitrine anschauen, ohne dass ich mich zum Kauf verleiten lasse.“",
    "Beim Karpfenangeln liegt ein Kissen auf dem Angelstuhl. „Machst du hier Urlaub?“ – „Nein, ich verhindere, dass meine Rute nachts Angst bekommt. Wir haben die Schicht gemeinsam.“",
    "„Was ist der beste Köder für diesen Angelteich?“ – „Hier ist alles möglich.“ – „Was bedeutet alles?“ – „Forelle, Karpfen, Enttäuschung und Parkplatzgebühr.“",
    "Ein Angler ist vor Gericht. „Warum haben Sie bei der Fangmeldung massiv übertrieben?“ – „Das war doch nur mein Zeugnis für den Verein!“ – „Mit 30 Kilogramm?“ – „Den Rest hatte ich doch schließlich zurückgesetzt!“",
    "„Mein bester Fang ist meine Frau“, sagt ein Angler stolz. Sie schaut ihn an: „Und trotzdem bist du jedes Wochenende auf der Suche nach Alternativen?“",
    "Die Enkelin will angeln lernen. „Opa, wie viele Fische hast du schon gefangen?“ – „Unzählige.“ – „Weil du so viele gefangen hast?“ – „Weil dein Opa mit dem Zählen danach nicht angefangen hat.“",
    "„Ich hab einen Fangkalender für den ganzen Monat.“ – „Was steht da drin?“ – „Am ersten ein Fischsymbol, am zweiten Hoffnung, am dritten Schlechtwetter, und ab dem vierten sind die Seiten alle noch frei.“",
    "Ein Angler ruft am See: „Bringst du mir mal das kleine Blei?“ – „Wie viel wiegt das?“ – „30 Gramm.“ Der Kumpel bringt seinen Schlüsselbund: „Da. Der hängt dann hoffentlich nicht auch wieder im Schilf.“",
    "„Warum hast du die Rutenspitze so hoch?“ – „Weil ich das Kraut vermeiden will.“ – „Gut. Und hinter dir?“ – „Hinter mir befindet sich die neue nationale Baumschule für Kunstköder.“",
    "„Mein Kumpel kann am Biss erkennen, welche Fischart dran ist.“ – „Wie?“ – „Wenn es lange zappelt: Aal. Wenn es stark zieht: Wels. Wenn wir selbst dran hängen: sein bester Kunstköder.“",
    "Der Fischereiaufseher schaut auf den ausgebreiteten Angelplatz. „Das sieht professionell aus.“ – „Danke.“ – „Haben Sie einen Fang?“ – „Wir sind noch in der Aufbauphase. Seit Montag.“",
    "„Warum hast du für deinen Angelurlaub eine zweite Reisetasche gekauft?“ – „Für Souvenirs.“ – „Fisch?“ – „In Norwegen gibt's auch Angelzubehör. Ich will das Land nicht wirtschaftlich im Stich lassen.“",
    "Ein Angler schaut auf die leere Pose. „Die schönsten Momente sind die kleinen.“ – „Zum Beispiel?“ – „Wenn mal die Welle vorbeikommt und ich für eine halbe Sekunde glaube, es war ein Biss.“",
    "„Wieso sagst du zu deiner Angelrolle immer ,Sie‘?“ – „Die war so teuer, die gehört zur gehobenen Gesellschaft.“",
    "Der Vereinspräsident eröffnet das Wettangeln: „Es gewinnt der größte Fisch.“ Einer ruft: „Vor oder nach der Siegerehrung gemessen?“",
    "Beim Angeln rutscht einem die Brille von der Nase ins Wasser. „Jetzt erkenne ich die Pose nicht mehr!“ Der Freund tröstet ihn: „Kein Problem. Heute kannst du trotzdem genauso erfolgreich sein wie gestern.“",
    "„Du hast einen Wasserkocher fürs Boot?“ – „Ja.“ – „Und eine Kaffeemaschine, eine Pfanne, einen Kühlschrank?“ – „Fehlt eigentlich nur noch eine Wohnung.“ – „Nenn es bloß nicht so vor meiner Frau.“",
    "Am Ufer ertönt lautes Schnarchen. Ein Angler sagt: „Hör mal, es beißt!“ Der andere schlägt im Schlaf an und erwischt einen Wasserball. „Hm. Kugelfisch.“",
    "Der Angler gibt seiner neuen Rolle fünf Sterne. Kommentar: „Lässt sich exzellent kurbeln. Ich konnte die Schnur im freien Wasser noch nicht gegen einen Fisch testen.“",
    "„Was hast du heute auf dem Wasser erlebt?“ – „Ich musste gegen den Wind kämpfen.“ – „Und gegen Fische?“ – „Die waren sehr fair. Keiner hat mich zusätzlich belastet.“",
    "Ein Angler gerät mit seinem Kumpel bei der Planung durcheinander. „Bringst du den Motor, ich den Tank?“ – „Klar!“ Am See stehen beide mit Kanistern. „Na immerhin kommen wir mit zwei Autos wieder zurück.“",
    "„Kannst du nicht mal das alte Angelzeug verkaufen?“ – „Genau das tue ich doch.“ – „An wen?“ – „Die neue Version meiner selbst. Ich hab den Kauf des neuen Zeugs mit dem geplanten Verkauf begründet.“",
    "„Ich hab gerade eine Stunde mit dem Fischfinder gesucht.“ – „Was sagt er?“ – „Dass ich mich sehr abwechslungsreich auf dem See bewegt habe.“",
    "Die Anglerin holt den ersten Karpfen des Tages raus. Ihr Mann: „Ich hab deinen Platz vorher angefüttert!“ Sie: „Und die ganze Familie vorher satt gemacht, damit du angeln kannst. Soll jetzt auch der Pokal zu Hause bleiben?“",
    "Ein Pärchen läuft am See spazieren. „Oh, schau, ein Angler. Wie romantisch.“ Der Angler hebt den Blick: „Falls Sie beide noch nach einem Hochzeitstermin suchen: Die Schonzeiten kann ich Ihnen schicken.“",
    "„Wir könnten heute mal was Neues ausprobieren.“ – „Was denn?“ – „Wir werfen die Köder an die Stellen, an denen ich nicht angle. Da muss es ja Fische geben.“",
    "Ein Mann erklärt, dass Angeln sein Hobby ist. „Ist das nicht unheimlich teuer?“ – „Überhaupt nicht. Es wird nur sehr oft ein kleines bisschen günstiger, als wenn ich noch mehr kaufe.“",
    "„Ich packe nur die notwendigsten Dinge ein.“ – „Du hast fünf Zangen!“ – „Ja, und nach deiner Theorie müsste ich jetzt die eine raussuchen, die ich morgen zu Hause vergessen werde.“",
    "Beim Nachtansitz fragt einer: „Kannst du mich um drei wecken?“ – „Wieso um drei?“ – „Da habe ich laut Beißzeitenkalender die beste Chance, wach zu sein.“",
    "Der Angler kauft eine neue Waage. Sein Kumpel stellt sich drauf: „Die ist viel zu genau.“ – „Woher weißt du das?“ – „Ich will damit ab jetzt nur noch meine Fische wiegen. Die sollen nicht meine Probleme übernehmen.“",
    "„Meine Angel kennt jeden Karpfen in diesem See.“ – „Wie das?“ – „Ich stelle sie ihnen bei jedem Wurf vor. Ein richtiges Kennenlernen kam bisher nicht zustande.“",
    "Beim Angeln an der Dahme ruft einer: „Ich hab einen Riesen!“ Sein Kumpel springt mit dem Kescher auf. „Wie groß?“ – „Keine Ahnung. Der Ausleger an der Brücke hat sich schon zweimal bewegt.“",
    "„Der Händler sagt, bei dieser Schnur gibt es keinen Memory-Effekt.“ – „Gut. Endlich etwas beim Angeln, das sich nicht an meine letzten Hänger erinnert.“",
    "„Da, schau mal, an deiner Rutenspitze bewegt sich was!“ – „Ein Biss?“ – „Nein, eine Libelle.“ – „Dann trag das ein. Ich will wenigstens etwas mit Flügeln in meiner heutigen Statistik haben.“",
    "Eine Oma fragt den Enkel nach seinem ersten Angeltag. „Ich durfte Papas teure Rute halten!“ – „Und?“ – „Jetzt darf ich nur noch den Eimer halten. Ich hab die Rute kurz an einen Fisch vermietet.“",
    "„Warum heißt dein Lieblingsplatz ,Bermudadreieck‘?“ – „Wobbler rein, Schnur raus. Der Rest bleibt für die Wissenschaft ungeklärt.“",
    "Die Frau stellt einen Korb vor dem Haus ab. „Was ist denn das?“ – „Die dreckige Angelwäsche.“ – „Das ist kein Wäschekorb, das ist ein Kescher!“ – „Dann weißt du jetzt endlich, wofür er sonst noch nützlich ist.“",
    "„Ich sitze hier, weil ich Ruhe brauche.“ – „Dann willst du also keine Fische fangen?“ – „Fische sind leise. Ich habe vor allem Angst davor, meinem Nachbarn am Wasser zu begegnen.“",
    "„Haben Sie die Angelprüfung bestanden?“ – „Mit Bravour.“ – „Und den ersten Fisch gefangen?“ – „Nein. Die Fische sind leider keine staatlich anerkannten Prüfer.“",
    "Beim Ausflug auf der Spree sieht ein Angler sein treibendes Futterboot. „Es fährt weg!“ ruft er. Sein Freund: „Sieh es positiv. Jetzt hast du einen Lieferdienst, der auch selbstständig auf Kundensuche geht.“",
    "„Mein Kumpel hat beim Auswerfen seine Mütze gehakt.“ – „Ist sie noch auf dem Kopf?“ – „Nein, aber er behauptet, das war Absicht. Er nennt es eine Präsentation an der Oberfläche.“",
    "Ein Angler bleibt im Laden vor einem Schild stehen: „Köder, die auch unter schwierigen Bedingungen fangen.“ Er fragt: „Sind schwierige Bedingungen auch schlechte Köderführung und ein ungeduldiger Besitzer?“",
    "„Der neue Steg ist fertig!“ – „Wie habt ihr das Material transportiert?“ – „Mit dem alten Boot.“ – „Und wo ist das Boot?“ – „Wenn wir ehrlich sind, bildet es jetzt einen Teil vom neuen Steg.“",
    "Ein Angler hebt den Kescher. „Guck mal, ein Ast!“ – „Der hat aber Blätter!“ – „Das ist Beifang mit eigener Sauerstoffproduktion.“",
    "„Warum stellst du um jeden Angelplatz deine Sachen so ordentlich hin?“ – „Ich will nicht schon wieder eine Zange verlieren.“ – „Wo ist sie denn jetzt?“ – „Warte, das ist ja mein Stuhl vom letzten Wochenende.“",
    "Beim Wettangeln zieht einer ein Foto vom letzten Jahr aus der Tasche. „Den habe ich damals gefangen.“ – „Was willst du damit?“ – „Der heutige Wettbewerb soll wissen, dass ich nicht immer so aussehe.“",
    "„Dein Fisch hat den Köder direkt vor dem Kescher ausgespuckt.“ – „War sehr höflich, oder?“ – „Wieso höflich?“ – „Er hat sich bedankt und ist gegangen, ohne mein Gerät mitzunehmen.“",
    "Der Sohn fragt: „Papa, was ist eine Angelpose?“ – „Na, das da.“ – „Ich dachte, die Angelpose ist das, was du immer machst, wenn du den Fisch vor die Kamera hältst.“",
    "„Seit du den Angelkeller aufgeräumt hast, findest du bestimmt alles!“ – „Ja. Ich habe fünf Köder gefunden, die ich gestern nachgekauft habe.“",
    "Am Wasser kommt ein Gänsepaar vorbei. Einer schnattert ununterbrochen. Der Angler schaut auf die Uhr: „So klingt es bei uns zu Hause auch, wenn ich ,nur noch zehn Minuten‘ sage.“",
    "„Ich hab eine Liste gemacht, was ich zum Angeln mitnehmen muss.“ – „Toll.“ – „Die Liste liegt zu Hause. Aber den Stift habe ich. Und damit bin ich immerhin fast bereit für die nächste Liste.“",
    "Der Betreiber des Angelteichs fragt: „Soll ich Ihnen einen Stammplatz reservieren?“ – „Kann ich den Platz auch mit Fisch bestellen?“ – „Ja. Das nennt sich Restaurant, ist gleich um die Ecke.“",
    "Ein alter Angler sagt: „Früher konnten wir den Luftdruck in den Knochen spüren.“ Der Junge hält das Handy hoch. „Und jetzt?“ – „Jetzt tun mir dieselben Knochen weh, wenn ich zu lange aufs Handy gucke.“",
    "„Wieso hat dein Gartenteich neuerdings ein Verbotsschild?“ – „Mein Besuch hat mich gefragt, ob der Karpfen vom letzten Stammtischfoto da drin wohnt.“",
    "Der Fischereiinspektor zählt drei Ruten. „Sie dürfen hier nur so viele benutzen, wie erlaubt.“ – „Ich weiß. Die dritte steht da, damit meine beiden anderen sich bei der Arbeit beobachtet fühlen.“",
    "„Warum bist du dieses Mal so früh zurück?“ – „Mein Kumpel hat einen riesigen Fisch gefangen.“ – „Und deshalb?“ – „Er fing beim Erzählen direkt wieder von vorne an, als wir am Parkplatz waren.“",
    "Beim Angeln stößt einer gegen einen Hand-Kaffeemahlwerk. „Was machst du da?“ – „Kaffee.“ – „Wie oft musst du drehen?“ – „So lange wie beim Einholen. Ich hatte die zusätzliche Fingerbewegung schon eingeplant.“",
    "„Musst du jetzt noch das Angelboot polieren?“ – „Nächste Woche kommt Besuch.“ – „Ah, ihr wollt raus?“ – „Nein, ich will, dass sie glaubt, es war schon immer so teuer.“",
    "„Kannst du mir erklären, wieso bei uns im Schuhregal eine Packung Tauwürmer steht?“ – „Die sind für Sonntag.“ – „Und warum steht da ,Schuhe imprägnieren‘?“ – „Ich hab vorerst eine gemeinsame Erinnerung eingerichtet.“",
    "Ein Mann erzählt einem Spaziergänger: „Ich kann den Unterschied zwischen einem Barschbiss und einem Stein sofort erkennen.“ – „Wie?“ – „Den Stein habe ich schon erfolgreich beim Warten auf den Barsch gefangen.“",
    "„Kann ich dir beim Angeln helfen?“ – „Ja. Sag meiner Rute, dass es nicht gut aussieht, zwölf Stunden nur ins Wasser zu starren.“ – „Soll ich ihr auch ein Hobby empfehlen?“",
    "Ein Angler kommt tropfnass vom Bootssteg zurück. „Was ist passiert?“ – „Probehalber mal geschaut, ob der See noch da ist. Ist er.“",
    "„Ich hab mir die neuste Rollenbremse einstellen lassen.“ – „Und die Bremse am eigenen Kaufverhalten?“ – „Die ist ausverkauft.“",
    "Sein Kumpel sagt: „Wir müssen auf diesem See unbedingt das Ufer wechseln.“ – „Gibt es dort mehr Fisch?“ – „Weiß ich nicht, aber die Bäckerei macht in zehn Minuten auf.“",
    "Auf dem Rückweg ruft der Angler an: „Ich hab zwei schöne Forellen!“ – „Endlich!“ – „Soll ich beim Einpacken die Bedienung bitten, die Preise abzumachen?“",
    "Beim Angeln verlangt einer nach einer Schere. Sein Kumpel öffnet den Koffer: „Ich hätte drei Zangen, fünf Messer, eine Feile und einen Bohrer.“ – „Du solltest mal im Friseursalon einen Termin machen. Die haben, was du brauchst.“",
    "Der Angler zeigt Fotos aus Dänemark. „Das hier war unser erster Tag.“ Foto: Regen. „Der zweite Tag.“ Foto: Regen. „Der dritte Tag.“ Foto: Fischtheke. „Da hat es endlich gebissen“, sagt sein Freund.",
    "„Man soll ja beim Angeln immer die Natur beobachten.“ – „Und?“ – „Eine Ameise hat mein Brot bis zur Box verfolgt. Ich sag dir, die hätte mit deiner Köderführung mehr Fische gefangen als du.“",
    "„Ich hab mit einem riesigen Zander gekämpft.“ – „Am See?“ – „Nein, an der Theke. Die Verkäuferin wollte ihn nicht in der angebotenen Größe in meinem kleinen Rucksack unterbringen.“",
    "Ein Angler will zum ersten Mal mit einem Kajak angeln. Der Freund fragt: „Was brauchst du alles?“ – „Die Rute, Köder, die Sicherheit, und einen Kumpel, der für den Rest ein Boot mitnimmt.“",
    "Die Frau schaut auf den Einkaufszettel: „Was ist denn Duftstoff für Karpfen?“ – „Vanille.“ – „Dann machst du ab heute auch die Weihnachtsplätzchen. Das riecht eh schon alles danach.“",
    "„Mein erster Fisch war ein Rotauge.“ – „Ein großes?“ – „Damals hatte ich gerade erst angefangen. Ich habe ihn zurückgesetzt, damit wir beide noch größer werden konnten.“",
    "Der Angler kommt am falschen See an. „Das kann gar nicht sein. Das Navi hat mich hierhin geschickt!“ Sein Kumpel: „Na, dann haben wir heute wenigstens einen Grund, niemandem unseren geheimen Platz zu verraten.“",
    "Beim Bootsbau streiten zwei Angler über die Motorgröße. Sagt der eine: „Ich möchte schneller an meinen Angelplatz.“ – „Du hast da noch nie was gefangen!“ – „Eben, dann ist wenigstens die Enttäuschung früher vorbei.“",
    "„Die Rolle hat eine Übersetzung von 6:1.“ – „Das ist gut?“ – „Ja. Auf sechs Euro für die Rolle kommt gefühlt ein Euro für alles, was ich sonst noch dazu brauche.“",
    "Die Tochter hat ein Bild mit einem dicken Fisch gemalt. „Ist das Papa beim Angeln?“ – „Ja. Ich hab den Fisch so groß gemacht, damit Papa nicht wieder eine halbe Stunde erzählen muss.“",
    "Im Angelhotel hängt die Hausordnung: „Nach 22 Uhr bitte Ruhe.“ Einer fragt an der Rezeption: „Gilt das auch für die Welse? Ich wollte die ganze Nacht ans Wasser.“",
    "„Deine Wathose ist voll Wasser.“ – „Ich teste, ob die Taschen dicht halten.“ – „Tut sie das?“ – „Sehr gut. Das Wasser kommt nicht mehr raus.“",
    "Ein Angler bringt einen winzigen Fisch zum Wiegen. „Die Waage zeigt nichts an!“ – „Dann wieg mal deine Erwartungen mit, die müssten noch ordentlich was haben.“",
    "Zwei Freunde planen den perfekten Angelausflug. „Wir fahren um vier, bauen um fünf auf, fangen bis zwölf und sind um zwei zu Hause.“ – „Prima, wer schreibt das Drehbuch für die Fische?“",
    "Das Kind fragt seinen Vater: „Kann man die Fische im Aquarium auch zählen?“ – „Natürlich.“ – „Kannst du dann heute die Zahl um zwei größer machen, damit wir endlich wieder Ergebnisse haben?“",
    "Der Welsangler liest eine neue Studie über die Fische. „Welse sind sehr lernfähig.“ – „Und du?“ – „Seit vier Jahren fahre ich mit dem Köder an denselben Platz. Ich glaube, da haben wir eine unterschiedliche Lernkurve.“",
    "„Kaum zu glauben, ich fange mit einer alten Rute mehr als mit der neuen.“ – „Warum denn?“ – „Ich hab die neue so gut weggeschlossen, dass ich sie seit vier Wochen nicht gefunden habe.“",
    "Der Angelfreund kommt mit zwei Rettungswesten. „Warum hast du eine für mich mitgenommen?“ – „Du hast gesagt, du springst ins Wasser, wenn du heute nichts fängst.“ – „Das war metaphorisch.“ – „Deine Metaphern werden nachts immer lauter.“",
    "„Mein Boot hat jetzt einen Getränkehalter, der sich mit den Wellen bewegt.“ – „Super.“ – „Die Rute schaukelt zwar wild, aber mein Bier steht sehr ruhig. Man muss Prioritäten haben.“",
    "Ein Fisch liegt im Matsch am Ufer. „Was hast du denn da gefangen?“ – „Nix. Der Hund hat seine Belohnung für das Stillsitzen erhalten.“",
    "„Was ist das für ein komischer Geruch in deinem Kofferraum?“ – „Neue Lockstoffe.“ – „Welcher Lockstoff?“ – „Steht noch nicht fest. Bis jetzt haben sich nur zwei Fliegen festgelegt.“",
    "Am Flohmarkt bietet ein junger Mann wilde Kunstköder an. „Woher weiß ich, dass die funktionieren?“ – „Mein Vater hat jeden davon einmal getestet und danach einen neuen gekauft.“",
    "„Ich habe endlich einen Fisch erwischt, den ich noch nie gefangen hatte.“ – „Welchen denn?“ – „Einen Dorsch.“ – „In der Dahme?“ – „Auf dem Rückweg in der Fischbude. Der Fisch war genauso überrascht wie meine Frau.“",
    "Ein Angler geht mit seinem Sohn in den Zoo. „Schau, da sind Karpfen!“ sagt der Papa. „Kann ich's ihnen erzählen, wie du letzte Woche nichts gefangen hast?“ fragt der Junge.",
    "„Ich wollte die Schnur wechseln, weil die alte schon zwei Jahre drauf ist.“ – „Und?“ – „Sie sah noch so neu aus, dass ich sie aus Mitleid draufgelassen habe.“",
    "Im Laden fragt der Verkäufer: „Suchen Sie eine Rutenkombination für Einsteiger oder Fortgeschrittene?“ – „Haben Sie eine für Fortgeschrittene mit Anfängerergebnissen?“",
    "Beim Frühstück fällt der Madame ein: „Du warst damals vor unserer Hochzeit so schlank.“ – „Da habe ich noch mit dem Fahrrad zum Angeln fahren müssen.“ – „Gut. Dann verkaufen wir das Boot.“ Er legt das Brötchen zurück.",
    "„Dieses Gewässer hat so viele Mücken, man kann nur mit der Rute wedeln.“ – „Und fängst du damit Fische?“ – „Nein, aber die Mücken wissen jetzt, was Spinnfischen bedeutet.“",
    "Ein Karpfenangler freut sich: „Ich kann meine Boilies selber rollen!“ – „Und die Fische?“ – „Die stehen noch bei der Oma Schlange, die meinem Rezept nicht vertraut.“",
    "„Heute habe ich ein sehr feines Vorfach ausprobiert.“ – „Wie war's?“ – „Es gibt eine eindeutige Rückmeldung vom Wasser: Der Stein hat das Vorfach gewonnen.“",
    "Der Freund sagt am Steg: „Der Beste in unserem Verein hat ein Riesenboot!“ – „Mit mehr Technik fängt man doch nicht automatisch mehr.“ – „Ich weiß. Unser Kassierer ist nur gerne auf seinem eigenen Boot unterwegs.“",
    "„Haben Sie einen Köder, den die großen Fische nicht kennen?“ – „Natürlich.“ – „Welchen?“ – „Kaufen Sie irgendwas bei uns. In Ihrem Fanggewässer ist ja offenbar noch keiner mit Ihren Ködern bekannt geworden.“",
    "Beim Fotografieren dreht der Angler sich um. „Von der Seite, bitte, da sieht der Fisch größer aus!“ Sein Kumpel antwortet: „Dann bitte ich dich, noch etwas zur Seite zu gehen. Wir wollen den Fisch auch mal sehen.“",
    "Ein Spaziergänger fragt: „Was fangen Sie hier?“ Der Angler sagt: „Momentan nur Gedanken.“ – „Und was für welche?“ – „Zum Beispiel, warum ich auf die Frage immer antworte.“",
    "„Wie läuft es mit deinem Angler-Blog?“ – „Super. Ich habe jetzt viel mehr Leser als Fänge.“ – „Wie viele?“ – „Drei.“",
    "Der Angler ruft an: „Ich hab beim Angelurlaub einen Plattfisch gefangen!“ – „Endlich!“ – „Ich musste aber ein bisschen nachhelfen. Mein Butterbrot lag im Kescher, und der Kescher stand auf meiner Brotbox.“",
    "„Meine neue Köderbox hat ein Fach fürs Handy.“ – „Genial.“ – „Nur sehe ich jetzt, wie der Händler mir Werbung für neue Köder schickt, während ich die alten suche.“",
    "Als sich die Angelschnur um den Stuhl wickelt, sagt der Angler: „Die nächste Schnur kauf ich in Signalfarbe.“ – „Was hilft das?“ – „Dann sieht man auf dem Foto endlich, dass ich wenigstens irgendwas gefangen habe.“",
    "„Ich war heute schon vor Sonnenaufgang am Wasser.“ – „Und?“ – „Um sieben hatte ich alles perfekt aufgebaut.“ – „Und der Rest?“ – „Um acht haben die Fische beschlossen, meine Mühe zu würdigen und sich nicht zu zeigen.“",
    "An der Slipstelle ruft einer: „Pass auf, das Boot schwimmt schon!“ – „Das ist doch prima!“ – „Ja, wenn du jetzt noch das Seil festhältst, können wir uns nachher auch gegenseitig zum Erfolg beglückwünschen.“",
    "„Deine Angelruten sind ja nach Länge sortiert!“ – „Ja, ich hab mir ein Regal gebaut.“ – „Und die Frau?“ – „Sie fragt gerade, ob ich ihre Besen und den Wischmopp auch als kurze Reiseruten einsortiert habe.“",
    "Der Angler liest: „Lebendige Köderführung weckt den Jagdinstinkt.“ – „Dann musst du deinen Köder mal im Angelladen zeigen. Bei dir hat der Jagdinstinkt bisher am besten vor der Kasse funktioniert.“",
    "„Was machst du am See, wenn die Fische nicht beißen?“ – „Ich koche einen Espresso.“ – „Und wenn sie dann immer noch nicht beißen?“ – „Dann komme ich irgendwann mit ausgezeichnetem Blutdruck nach Hause. Vom Sitzen kann's nicht sein.“",
    "Am Grillplatz sagt einer: „Ich habe einen Fisch mitgebracht!“ Alle freuen sich. Er öffnet die Kühltasche: eine Schachtel Fischstäbchen. „Sie wollte nicht, dass ich dieses Jahr wieder den Grill nur vorheize.“",
    "Ein Angler holt einen dicken Stein aus dem Wasser. „Was für ein Gewicht!“ – „Lässt du den frei?“ – „Natürlich. Ich bin nicht zum Steinmetz geworden.“",
    "Der Funk auf dem Boot knackt: „Bist du noch am Angeln?“ – „Ja.“ – „Kannst du einpacken?“ – „Gleich. Ich bin mit den Fischen noch nicht ins Geschäft gekommen.“ – „Dann bring Brot mit. Das Geschäft an Land ist noch offen.“",
    "„Mein Sohn will unbedingt eine Angel mit Rollenfreilauf.“ – „Wofür denn?“ – „Er sagt, wenn wir am See nichts fangen, kann er wenigstens das Gefühl haben, dass unter seiner Aufsicht etwas frei läuft.“",
    "Ein Freund will einen Werbekalender für den Angelverein drucken. „Was nehmen wir für Januar?“ – „Den verschneiten See.“ – „Februar?“ – „Den See bei Regen.“ – „Und einen Fisch?“ – „Den haben wir für Dezember vorgemerkt. Wir ziehen es durch.“",
    "„Wie viele Fische hast du heute wirklich gefangen?“ – „Ich will ehrlich sein. Wir haben uns auf einen Waffenstillstand geeinigt. Gegenseitig keine Belästigung.“",
    "Der Angler sitzt am Wasser, neben ihm ein Hund mit leerem Blick. Ein Spaziergänger fragt: „Beißt er?“ – „Der Hund? Nein. Der Fisch? Auch nicht. Irgendwie ergänzen die beiden sich.“",
    "„Mein Kollege ist ein Frühaufsteher.“ – „Und du?“ – „Ich bin ein Frühsitzer. Er fährt um vier ans Wasser und ich sitze noch im Bett und gucke die Außentemperatur an.“",
    "Ein Angler will wissen, was seine Frau zum Geburtstag möchte. „Nur einen Tag, an dem du ans Angeln denkst und nicht hingehst.“ – „Das wird schwer, aber ich könnte eine Zeit lang über mein Angelwochenende nachdenken.“",
    "Der Angelladen hat einen neuen Slogan: „Alles, was der Fisch braucht.“ Ein Angler liest es und murmelt: „Der Fisch braucht gar nichts. Alles, was ich brauche, passt hier offenbar in fünf Einkaufswagen.“",
    "Am Steg bekommt ein Angler ein nasses Handy vom Kumpel überreicht. „Es war im Wasser!“ – „Geht's noch?“ – „Ja.“ – „Dann mach schnell ein Foto, die Fische sind endlich auf Augenhöhe.“",
    "„Ich hab gerade einen tollen Fangplatz entdeckt.“ – „Wo?“ – „Da, wo der andere Angler sitzt.“ – „Wie lange?“ – „Das muss der andere Angler noch entscheiden.“",
    "Ein Angler sagt: „Heute kann nichts mehr schiefgehen.“ Sein Kumpel fragt: „Was hast du geändert?“ – „Ich hab meiner Frau gesagt, dass ich heute zum Angeln gehe und mir keine Erwartungen gemacht.“ – „Und du?“ – „Ich hatte keine falschen Erwartungen, bis du gekommen bist.“",
    "„Welches Brot nimmst du zum Anfüttern?“ – „Das, was meine Frau mir eingepackt hat.“ – „Was isst du dann?“ – „Den Anpfiff, wenn ich ihr erzähle, dass die Enten ihr Vollkornbrot bekommen haben.“",
    "„Warum fährt dein Nachbar immer mit zum Angeln, obwohl er nicht angelt?“ – „Er repariert Boote beruflich. Wir zahlen ihm in Naturalien.“ – „Mit Fisch?“ – „Mit der Aussicht auf Fisch. Viel einfacher zu transportieren.“",
    "Der Chef sieht eine Angel im Auto seines Angestellten. „Wozu brauchen Sie die beim Kundentermin?“ – „Zur Vorbereitung auf die Pause. Ich wollte für den Feierabend schon mal realistische Erwartungen setzen.“",
    "„Morgen fahren wir zum Hechtangeln.“ – „Du hast gesagt, du renovierst das Badezimmer!“ – „Richtig. Ich prüfe morgen zuerst den Wasserstand.“",
    "Beim Eisangeln fragt einer: „Sollen wir die Stelle wechseln?“ – „Hier geht's doch gut!“ – „Woran merkst du das?“ – „Die Bank ist jetzt warm. Das ist bisher mein größter Erfolg.“",
    "Ein Mann erklärt, warum er seine Lieblingsrute nicht verleiht: „Ich habe sie gehegt und gepflegt wie einen Schatz.“ – „Wie alt ist sie?“ – „Sechs Jahre. Sogar der Garantiezeitraum hat Angst vor meinem Kumpel.“",
    "Ein Angler schreibt eine Beschwerde an den Köderhersteller: „Nicht ein einziger Fisch ist mir gefolgt.“ Antwort: „Werden Sie Influencer. Da reicht manchmal auch ein einziger Follower.“",
    "Im Hafen fragt ein Kapitän: „Warum angelst du von deinem Auto aus?“ – „Ich habe den Anhänger vergessen.“ – „Und das Boot?“ – „Das habe ich nicht vergessen. Das hat eher mich vergessen.“",
    "„Deine Frau hat dir zum Hochzeitstag eine Angel geschenkt?“ – „Ja.“ – „Tolle Frau!“ – „Die Angel ist nur einen halben Meter lang. Sie meinte, ich solle mich auf den Ententeich hinterm Haus beschränken.“",
    "Ein Angler sieht einen Karpfen springen. Er ruft: „Da ist er!“ Der Kumpel schaut gelangweilt: „Das macht der immer, wenn du einpackst. Der hat inzwischen eine eigene Uhr.“",
    "„Ich hab meine Köder heute mit Knoblauch eingesprüht.“ – „Ist das erfolgreich?“ – „Die Fische noch nicht. Aber der Nachbar hat mir freiwillig die ganze Uferseite überlassen.“",
    "Der Sohn bringt aus dem Angelkurs eine Urkunde mit. „Ich darf jetzt offiziell angeln!“ – „Wie schön!“ sagt die Mutter. „Dann haben wir jetzt zwei Menschen in der Familie, die uns eine fischfreie Ernährung garantieren.“",
    "„Das neue Faltboot passt in jede Garage.“ – „Und was ist mit den Ruten, Rollen, Westen, Kanistern, Kisten, dem Motor und dem Trailer?“ – „Es gibt schöne Garagen in Hanglage zum Angelladen.“",
    "Der Freund sagt am See: „Ich gönn dir den Fisch von Herzen.“ – „Danke.“ – „Pass aber auf, dass ich ihn nicht aus Versehen fotografieren muss. Ich bin heute schlecht gelaunt und fotografiere alles maßstabsgetreu.“",
    "„Dieser Haken ist chemisch geschärft.“ – „Und?“ – „Ich hab ihn in den Ärmel gejagt. Die Werbung stimmt. Ich bin heute eindeutig am Köder interessiert.“",
    "Ein Vereinsmitglied fragt: „Wollen wir fürs Gruppenfoto alle mit Rute und Kescher antreten?“ – „Bloß nicht. Sonst sieht es aus, als würden wir die Ruten verkaufen, weil wir alle das Angeln aufgegeben haben.“",
    "Der Angler blickt traurig auf sein Boot. „Wieso ist der Motor ausgefallen?“ – „Tja, die Batterie ist leer.“ – „Wie konnte das passieren?“ – „Ich hab den Fischfinder acht Stunden betrieben, bis ich keinen Fisch mehr finden konnte.“",
    "„Kommst du morgen wieder zum Angeln?“ – „Natürlich.“ – „Aber wir hatten heute keinen einzigen Biss.“ – „Siehste, ich will verhindern, dass beim ersten Biss des Jahrhunderts keiner von uns da ist.“",
    "Ein Mann will seiner Frau die Selbstaufopferung des Angelns erklären: „Ich sitze nachts am Wasser, obwohl ich im warmen Bett liegen könnte!“ – „Welche Aufopferung! Soll ich dir sofort ein Denkmal neben die Kaffeemaschine stellen?“",
    "„Wo ist die Bedienungsanleitung für die Multirolle?“ – „Ich hab sie im Auto.“ – „Warum?“ – „Das Auto hat beheizte Sitze. Da werde ich mir die Rolle erst mal in Ruhe erklären.“",
    "„Warum nimmst du beim Angeln ein Hochzeitsfoto mit?“ – „Damit ich weiß, wie ich den Fisch halten muss, wenn ich endlich wieder verliebt gucke.“",
    "An der Angelstrecke finden sich fünf leere Futterbeutel. Der Kumpel sagt: „Hier muss es viele Fische geben.“ – „Oder viele Angelkollegen mit sehr vollen Einkaufswagen und sehr leeren Keschern.“",
    "Der Nachbar sagt: „Ich will dir ein Geheimnis verraten: Fisch schwimmt im Wasser!“ – „Gut. Endlich mal eine brauchbare Ortsangabe von dir.“",
    "Ein Angler steht im Baumarkt vor dem Angelregal. „Welche Rute ist besser für den Barsch?“ – „Keine Ahnung. Ich bin Elektriker.“ – „Sehr gut. Dann haben wir beide beruflich wenigstens nichts falsch gemacht.“",
    "„Heute habe ich Fang und Freilassen gemacht.“ – „Was hast du gefangen?“ – „Den Hund, als er über die Böschung wollte. Danach hat er mich mit sehr majestätischem Blick wieder verlassen.“",
    "Im Vereinsheim bestellt einer einen Kaffee mit Sahne. „Seit wann trinkst du den so?“ – „Seit ich die Milch für den Forellenteig drüben ins Futter gemischt habe.“",
    "Ein Angler fragt nach einer Rückfahrkamera fürs Boot. „Brauchen Sie die zum Anlegen?“ – „Nein, wenn ich vom See nach Hause fahre, muss ich doch sehen, ob mir die Fische nachtrauern.“",
    "„Der Karpfen wiegt genau sieben Kilo!“ – „Sicher?“ – „Hab ihn dreimal gewogen.“ – „Und?“ – „Die ersten beiden Messungen haben mir nicht gefallen.“",
    "Ein Kochtopfverkäufer fragt einen Angler: „Wie groß ist Ihr größter Fisch?“ – „Nach eigenen Angaben oder vor dem Ehepartner?“ – „Welche Variante soll in die Pfanne passen?“",
    "„Ich brauche besonders feine Haken.“ – „Für Schleie?“ – „Nein, ich will die Packung heimlich an die Angelwand hängen, ohne dass meine Frau das Geräusch vom Bohrer hört.“",
    "Am ruhigen See springt plötzlich ein Fisch. Einer sagt: „Endlich, ich hab einen gesehen!“ Der andere antwortet: „Gut, dann können wir bei diesem Wetter auch ohne Rute wiederkommen.“",
    "„Mein neues Angelmesser ist rostfrei.“ – „Und die alte Klinge?“ – „Die rostet gerade in der Schublade. Wir wollten die Angaben mal unter identischen Bedingungen vergleichen.“",
    "Im Angelladen deutet einer auf einen winzigen Blinker: „Fängt der Barsch?“ – „Natürlich.“ – „Was kostet er?“ – „Vier Euro.“ – „Dann fängt er auf jeden Fall mich.“",
    "Ein Fischereischein-Prüfer fragt: „Was bedeutet Petri Heil?“ Der Kandidat: „Eine sehr freundliche Art zu sagen: Hoffentlich fängst du nicht mehr als ich.“",
    "„Der Angler neben mir hat heute vier Fische gefangen.“ – „Hast du ihn nach dem Köder gefragt?“ – „Ja. Er meinte, er verrät mir das in zehn Jahren. Er glaubt wohl noch, dass ich bis dahin übe.“",
    "Zwei Freunde räuchern Fisch. „Du, der Rauch zieht in Richtung Nachbarschaft.“ – „Prima.“ – „Wieso?“ – „Dann gibt es gleich eine echte Fangmeldung im WhatsApp-Hausgruppenchat.“",
    "„Zeigst du mir mal, wie man den Köder auswirft?“ – „Klar. Warte, bis ich das Fahrrad hinter mir wegschiebe. Das habe ich letztes Mal in drei Metern Entfernung mit eingeholt.“",
    "Der Karpfenangler hat einen neuen Liegestuhl mit Kopfkissen. „Wo ist deine Rute?“ – „Neben mir.“ – „Auf welcher Seite?“ – „Das hat der Hotelservice bisher nicht abgefragt.“",
    "„Was hast du da für eine Muschel aus dem See geholt?“ – „Keine Ahnung.“ – „War da eine Perle drin?“ – „Nein, aber dafür kann ich meiner Frau erzählen, dass ich am Wochenende auf Schmucksammlung war.“",
    "Ein Angler sagt seiner Frau: „Ich war heute noch vor dem Aufseher am Wasser.“ – „Wie früh?“ – „Der Fischereiaufseher hat gefragt, ob ich die Jahreskarte kontrolliere, weil er dachte, ich gehöre zum Personal.“",
    "„Wieso hat der neue Wobbler so riesige Augen?“ – „Damit die Fische ihn besser sehen.“ – „Der sieht mindestens genauso erschrocken aus wie ich, als ich den Preis entdeckt hab.“",
    "Ein Angler fährt mit neuen LED-Leuchten an seinem Anhänger vor. „Schön! Jetzt sehen alle, wo das Boot ist.“ – „Ja, nur die Fische ignorieren meine Beleuchtung weiterhin konsequent.“",
    "Am Tresen bestellt der Angler: „Eine Portion Zander, aber bitte nicht so groß.“ – „Warum?“ – „So große hab ich heute erst erzählt. Ich möchte nicht, dass die Geschichte in der Zeitung mit einem Gegendarstellungsfoto endet.“",
    "„Wieso hast du ein Thermometer im Angelkoffer?“ – „Weil mir die Fische auf die Frage nach dem Beißwetter immer nur ausweichend antworten.“",
    "Ein Angler prahlt: „Ich kann blind einen Fisch ausnehmen.“ Sein Kumpel: „Ich auch. Ganz einfach: Man nimmt keinen Fisch aus dem Wasser mit.“",
    "Beim Stippen fragt ein Kind: „Opa, warum ist deine Rute eigentlich so lang?“ – „Damit ich nicht so weit zum Fisch laufen muss.“",
    "„Ich hab mir den perfekten Platz am Wasser ausgesucht.“ – „Wo denn?“ – „Auf der Karte.“ – „Und wo in Wirklichkeit?“ – „Da ist ein Zaun. Der Besitzer ist mit meiner Geografie nicht einverstanden.“",
    "Der Kumpel fragt: „Kannst du beim Angeln mal leise sein?“ – „Ich spreche gar nicht!“ – „Ich meine dein Handy. Der Angelladen hat dir in den letzten zehn Minuten dreimal geschrieben, dass heute angeblich dein Glückstag ist.“",
    "„Mein Nachbar sagt, er geht angeblich nur zum Angeln, weil die frische Luft gut ist.“ – „Willst du das auch?“ – „Natürlich. Ich bestelle nur noch die nötige Ausrüstung für frische Luft im Wert von 600 Euro.“",
    "Die Frau wundert sich: „Der Fisch war doch schon filetiert, als du nach Hause kamst!“ – „Ja.“ – „Und wie hast du ihn mit dem Kopf gefangen?“ – „Du solltest mal sehen, wie modern der Fischladen heutzutage ist.“",
    "Der Angler zeigt dem neuen Mitglied den Pokal. „Den bekommt der beste Nachwuchsangler.“ – „Und der daneben?“ – „Den bekommt derjenige, der am überzeugendsten erklärt, warum der Nachwuchs mehr gefangen hat.“",
    "„Ich habe neulich sogar im Traum geangelt.“ – „Und?“ – „Mein Bissanzeiger piepte, ich sprang auf – und hab am Nachttisch den Wecker mit der Thermoskanne eingeholt.“",
    "Der Kumpel fragt: „Warum nennst du den großen Bootsmotor ,die Vernunft‘?“ – „Weil meine Frau gesagt hat, ich soll jetzt unbedingt mal Vernunft annehmen.“",
    "Ein Angler kommt völlig zerknirscht ins Vereinsheim. „Mir ist heute ein richtig schöner Fisch abgegangen.“ Der Vereinsvorsitzende nickt: „Dann setz dich zu den anderen. Die Größe wird nach dem dritten Kaffee gemeinsam festgelegt.“",
    "„Ich mag keine Anglerwitze über Leute, die nichts fangen.“ – „Wieso?“ – „Wenn ich was über mich lesen will, gucke ich in mein Fangbuch.“",
    "Ein Mann sitzt am See und liest ein Buch über Geduld. „Hilft das gegen Langeweile?“ fragt sein Nachbar. „Unglaublich. Ich warte seit acht Stunden darauf, dass darin endlich irgendetwas Spannendes passiert.“",
    "„Ich habe eine wasserdichte Tasche für den Autoschlüssel gekauft.“ – „Prima.“ – „Heute hatte ich sie dabei.“ – „Und der Schlüssel?“ – „Der hat zu Hause gewartet, bis die Tasche zurückkommt.“",
    "Am letzten Angeltag des Urlaubs sagt einer: „Wir müssen morgen früh abreisen.“ – „So früh?“ – „Ja, bevor die Fische sich noch persönlich von uns verabschieden. Sonst bleiben wir wieder eine Woche.“",
  ]);

  const JOKE_DAY_MS = 86400000;
  const JOKE_START_DAY = Date.UTC(2026, 11, 28) / JOKE_DAY_MS;
  const jokeDateFormatter = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric"
  });

  function berlinCalendarDay(date) {
    // UTC wird nur als Nummer für das deutsche Kalenderdatum genutzt, nicht als Zeitzone.
    // Damit ändern Sommerzeit und Schaltjahre die Reihenfolge nicht.
    const parts = jokeDateFormatter.formatToParts(date);
    const value = type => Number(parts.find(part => part.type === type).value);
    return Date.UTC(value("year"), value("month") - 1, value("day")) / JOKE_DAY_MS;
  }

  function getDailyAnglerwitz(date = new Date()) {
    const days = berlinCalendarDay(date) - JOKE_START_DAY;
    const index = ((days % ANGLERWITZE.length) + ANGLERWITZE.length) % ANGLERWITZE.length;
    return ANGLERWITZE[index];
  }

  function getNextAnglerwitzChange(date = new Date()) {
    // Bestimme den exakten nächsten Berliner Tageswechsel durch binäre Suche.
    // Ein Kalendertag in Berlin ist auch bei Zeitumstellung höchstens 25 Stunden lang.
    const day = berlinCalendarDay(date);
    let low = date.getTime();
    let high = low + 26 * 60 * 60 * 1000;
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (berlinCalendarDay(new Date(middle)) === day) low = middle;
      else high = middle;
    }
    return high;
  }

  const QUIZ_QUESTIONS = [
    // --- Fischkunde & Schonzeiten ---
    {
      id: "fk1",
      category: "fischkunde",
      question: "Woran erkennst du einen Zander eindeutig gegenüber dem Flussbarsch?",
      options: [
        "Langgestreckter Körper, Hundszähne im Maul und keine dunklen Querstreifen wie beim Barsch",
        "Er hat immer eine rote Schwanzflosse und Barteln am Unterkiefer",
        "Er besitzt nur eine einzelne Rückenflosse ohne Stachelstrahlen",
        "Seine Schuppen sind komplett spiegelglatt wie beim Aal"
      ],
      correct: 0,
      explanation: "Der Zander hat wie der Barsch zwei getrennte Rückenflossen, trägt aber spitze Hundszähne im Maul und zeigt verwaschene dunkle Binden statt kräftiger Querstreifen."
    },
    {
      id: "fk2",
      category: "fischkunde",
      question: "Welche Eigenschaft macht die Schleie für Angler unverwechselbar?",
      options: [
        "Sehr kleine Schuppen in dicker Schleimhaut, olivgrüne Färbung und zwei kleine Barteln",
        "Ein tief gegabelter Schwanz und ein silberner Seitenstreifen",
        "Ein stark unterständiges Saugmaul ohne Barteln",
        "Kräftige rote Punkte auf dem Kiemendeckel"
      ],
      correct: 0,
      explanation: "Die Schleie besitzt winzige, tief in der schleimigen Haut sitzende Schuppen, abgerundete Flossen, rote Augen und ein Paar kleiner Barteln."
    },
    {
      id: "fk3",
      category: "fischkunde",
      question: "Wie viele Barteln besitzt ein ausgewachsener Europäischer Wels (Waller)?",
      options: [
        "6 Barteln (2 lange am Oberkiefer, 4 kürzere am Unterkiefer)",
        "4 gleich lange Barteln am Oberkiefer",
        "2 Barteln am Unterkiefer",
        "Keine Barteln – er orientiert sich rein optisch"
      ],
      correct: 0,
      explanation: "Der Wels hat zwei sehr lange Oberkieferbarteln und vier kürzere Barteln am Unterkiefer, mit denen er am Gewässergrund Beute aufspürt."
    },
    {
      id: "fk4",
      category: "fischkunde",
      question: "In welcher Jahreszeit laicht die Bachforelle in Mitteleuropa typischerweise?",
      options: [
        "Im Herbst und Winter (ca. Oktober bis Januar)",
        "Im Hochsommer (Juli bis August)",
        "Ausschließlich im Mai bei über 20 °C Wassertemperatur",
        "Im zeitigen Frühjahr nach dem Hecht"
      ],
      correct: 0,
      explanation: "Forellen sind Winterlaicher und schlagen ihre Laichgruben meist zwischen Oktober und Januar in sauerstoffreichen Kiesbänken."
    },
    {
      id: "fk5",
      category: "fischkunde",
      question: "Wodurch unterscheidet sich der Rapfen von den meisten anderen heimischen Weißfischen?",
      options: [
        "Er ist ein ausgeprägter Raubfisch ohne Zähne, der Kleinfische an der Oberfläche jagt",
        "Er frisst ausschließlich Wasserpflanzen und Algen",
        "Er besitzt eine Fettflosse zwischen Rücken- und Schwanzflosse",
        "Er wandert zum Laichen ins offene Meer"
      ],
      correct: 0,
      explanation: "Der Rapfen gehört zu den Karpfenartigen, lebt aber räuberisch und schießt oft spektakulär in Ukeleischwärme an der Oberfläche."
    },
    {
      id: "fk6",
      category: "fischkunde",
      question: "Welche Aussage zu Schonzeiten und Mindestmaßen in Deutschland ist richtig?",
      options: [
        "Sie sind Ländersache und können zusätzlich durch Gewässerordnungen verschärft sein",
        "Sie gelten bundeseinheitlich ohne Ausnahmen für alle Seen und Flüsse",
        "Mindestmaße gelten nur für Raubfische, nicht für Friedfische",
        "In der Schonzeit darf man Fische gezielt fangen, solange man sie sofort fotografiert"
      ],
      correct: 0,
      explanation: "Fischereirecht ist Landesrecht. Jedes Bundesland legt eigene Schonzeiten und Mindestmaße fest; Vereine und Pächter dürfen strengere Regeln erlassen."
    },
    {
      id: "fk7",
      category: "fischkunde",
      question: "Wie unterscheidest du ein Rotauge (Plötze) am sichersten von einer Rotfeder?",
      options: [
        "Beim Rotauge steht der Rückenflossenansatz senkrecht über dem Bauchflossenansatz",
        "Das Rotauge hat immer ein stark oberständiges Maul",
        "Die Rotfeder hat niemals rötliche Flossen",
        "Das Rotauge hat zwei Barteln am Mundwinkel"
      ],
      correct: 0,
      explanation: "Beim Rotauge sitzen Rücken- und Bauchflossenansatz nahezu auf einer Linie; bei der Rotfeder ist die Rückenflosse deutlich nach hinten versetzt und das Maul oberständig."
    },
    {
      id: "fk8",
      category: "fischkunde",
      question: "Was bedeutet das „Abhaken im Wasser“ bei einem untermaßigen Hecht?",
      options: [
        "Der Fisch bleibt im kühlen Wasser, Schleimhaut und Kiemen werden geschont",
        "Es dient nur dazu, die Hände sauber zu halten",
        "Man spart sich das Öffnen der Lösezange",
        "Der Hecht verliert dadurch seine Schuppen schneller"
      ],
      correct: 0,
      explanation: "Wenn ein untermaßiger oder geschonter Fisch direkt im Kescher im Wasser abgehakt wird, vermeidet man Austrocknung, Sturzschäden und Schleimhautverletzungen."
    },

    // --- Knoten, Schnur & Montage ---
    {
      id: "kn1",
      category: "knoten",
      question: "Warum solltest du einen Knoten vor dem Zuziehen immer anfeuchten?",
      options: [
        "Um Reibungshitze zu verringern, die besonders monofile und Fluorocarbon-Schnur schwächt",
        "Damit die Schnur schneller rostet und steifer wird",
        "Nur aus optischen Gründen, damit die Wicklungen glänzen",
        "Damit der Knoten beim ersten Zug wieder aufgleitet"
      ],
      correct: 0,
      explanation: "Trockenes Zuziehen erzeugt Reibungswärme, die Kunststofffasern verformt und die Tragkraft spürbar reduziert."
    },
    {
      id: "kn2",
      category: "knoten",
      question: "Wofür eignet sich der Palomarknoten besonders gut?",
      options: [
        "Als extrem tragfester Knoten für geflochtene und monofile Schnur an Öhrhaken, Wirbeln und Snaps",
        "Zum Verbinden zweier unterschiedlich dicker Fliegenschnüre",
        "Zum Anbinden der Schnur auf der Rollenspule",
        "Als beweglicher Schlaufenknoten für große Wobbler"
      ],
      correct: 0,
      explanation: "Der Palomarknoten läuft doppelt durch das Öhr, ist leicht zu binden und erreicht bei Geflecht und Monofil eine sehr hohe Knotenfestigkeit."
    },
    {
      id: "kn3",
      category: "knoten",
      question: "Welcher Knoten verbindet eine dicke Fluorocarbon-Schlagschnur zuverlässig mit dünner geflochtener Hauptschnur?",
      options: [
        "Albrightknoten (oder FG-Knoten)",
        "Arborknoten",
        "Springerschlaufe",
        "Einfacher Überhandknoten"
      ],
      correct: 0,
      explanation: "Der Albrightknoten wurde genau für stark unterschiedliche Schnurdurchmesser entwickelt und gleitet sauber durch die Rutenringe."
    },
    {
      id: "kn4",
      category: "knoten",
      question: "Wofür wird der Rapalaknoten direkt am Kunstköder eingesetzt?",
      options: [
        "Er bildet eine feste, offene Schlaufe, damit Wobbler und Jerkbaits frei spielen können",
        "Er klemmt den Köder starr fest, damit er sich nicht bewegt",
        "Er befestigt das Backing auf der Rollenspule",
        "Er ersetzt beim Hechtangeln das Stahlvorfach"
      ],
      correct: 0,
      explanation: "Durch die offene Schlaufe hat das Köderöhr maximales Spiel – ideal für leichte Wobbler ohne Snap."
    },
    {
      id: "kn5",
      category: "knoten",
      question: "Welches Vorfachmaterial ist beim gezielten Spinnfischen auf Hecht unverzichtbar?",
      options: [
        "Ein bissfestes Stahl- oder Titanvorfach (bzw. sehr starkes Hardmono/Titan je nach Gewässer)",
        "Ein dünnes 0,18 mm Monofilvorfach",
        "Eine reine 0,10 mm Geflochtene ohne Vorfach",
        "Normales Nähgarn für mehr Flexibilität"
      ],
      correct: 0,
      explanation: "Hechtzähne durchtrennen Geflecht und dünnes Monofil im Drill sofort. Stahl oder Titan schützt vor Fischverlust und abgerissenen Ködern."
    },
    {
      id: "kn6",
      category: "knoten",
      question: "Was berechnet die Faustformel L₁ × d₁² = L₂ × d₂² beim Bespulen einer Angelrolle?",
      options: [
        "Die Schnurkapazität und nötige Unterfütterung bei abweichendem Schnurdurchmesser",
        "Die maximale Wurfweite in Metern bei Gegenwind",
        "Die Bremskraft der Rolle in Kilogramm",
        "Den optimalen Bleikopf für tiefe Buhnen"
      ],
      correct: 0,
      explanation: "Da das Schnurvolumen näherungsweise mit dem Quadrat des Durchmessers wächst, lässt sich so exakt ermitteln, wie viel Unterschnur unter 150 m Hauptschnur passt."
    },
    {
      id: "kn7",
      category: "knoten",
      question: "Wann solltest du das erste Meterstück deiner geflochtenen Hauptschnur abschneiden und neu binden?",
      options: [
        "Sobald die Schnur ausgefranst, aufgeraut oder nach Stein- und Muschelkontakt geschwächt ist",
        "Erst nach drei Jahren Dauereinsatz",
        "Nur wenn die Farbe vollständig ausgeblichen ist",
        "Niemals – geflochtene Schnur ist unempfindlich gegen Abrieb"
      ],
      correct: 0,
      explanation: "Geflochtene Schnüre haben eine enorme lineare Tragkraft, sind aber empfindlich gegen scharfe Steine, Muscheln und Knotenabrieb."
    },
    {
      id: "kn8",
      category: "knoten",
      question: "Wozu dient der Arborknoten?",
      options: [
        "Zum sicheren Befestigen der Schnur (oder des Backings) am Spulenkern der Rolle",
        "Zum Binden einer Seitenarm-Montage beim Brandungsangeln",
        "Zum Befestigen eines Plättchenhakens",
        "Als Stopperknoten für Laufposen"
      ],
      correct: 0,
      explanation: "Der Arborknoten zieht sich um den Spulenkern fest zu, sodass die Schnur beim ersten Aufspulen nicht durchrutscht."
    },

    // --- Gewässer, Wetter & Taktik ---
    {
      id: "wt1",
      category: "wetter",
      question: "Welche Tageszeiten gelten beim Zanderangeln im klaren bis leicht trüben Wasser als besonders aussichtsreich?",
      options: [
        "Morgen- und Abenddämmerung sowie die Nachtstunden",
        "Ausschließlich die pralle Mittagssonne um 13 Uhr",
        "Nur bei völliger Windstille um 12 Uhr",
        "Ausschließlich bei starkem Frost unter -10 °C"
      ],
      correct: 0,
      explanation: "Das Tapetum lucidum im Zanderauge verschafft ihm in der Dämmerung und nachts einen klaren Jagdvorteil gegenüber Beutefischen."
    },
    {
      id: "wt2",
      category: "wetter",
      question: "Wo stehen Raubfische in einem Fluss mit Buhnenfeldern bei stärkerer Strömung besonders oft?",
      options: [
        "An der Strömungskante zwischen Hauptstrom und ruhigerem Buhnenkessel",
        "Mitten in der stärksten Fahrrinne ohne Deckung",
        "Direkt auf trockenen Sandbänken außerhalb des Wassers",
        "Immer exakt einen Zentimeter unter der Wasseroberfläche"
      ],
      correct: 0,
      explanation: "An der Strömungskante sparen Räuber Energie im ruhigeren Wasser, während Beutefische und Nahrung direkt vorbeigetrieben werden."
    },
    {
      id: "wt3",
      category: "wetter",
      question: "Wie wirkt sich ein stabiler oder leicht fallender Luftdruck bei leicht bedecktem Himmel und mäßigem Wind oft auf das Beißverhalten aus?",
      options: [
        "Meist günstig – bewegtes Wasser und gedämpftes Licht machen Räuber aktiver",
        "Fische stellen die Nahrungsaufnahme für zwei Wochen komplett ein",
        "Wasser friert ab 1010 hPa sofort zu",
        "Nur Weißfische können dann noch schwimmen"
      ],
      correct: 0,
      explanation: "Auflandiger leichter Wind bringt Sauerstoff und Trübung, gedämpftes Licht nimmt vorsichtigen Räubern die Scheu."
    },
    {
      id: "wt4",
      category: "wetter",
      question: "Was solltest du tun, wenn du beim Spinnfischen mehrere Stunden keinen Biss bekommst (Schneidertag)?",
      options: [
        "Systematisch Ködergröße, Führungstempo, Tiefe oder Platz wechseln und Beobachtungen notieren",
        "Den exakt gleichen Köder acht Stunden lang auf derselben Stelle einwerfen",
        "Die Rollenbremse komplett zudrehen",
        "Die Rute ins Wasser werfen"
      ],
      correct: 0,
      explanation: "Kleine, gezielte Anpassungen bei Tiefe, Tempo oder Köderfarbe und das Festhalten im Fangtagebuch bringen langfristig mehr Fisch."
    },
    {
      id: "wt5",
      category: "wetter",
      question: "Warum ist der Wasserstand (Pegel) für Flussangler so wichtig?",
      options: [
        "Steigendes oder fallendes Wasser verändert Strömungsdruck, Trübung und Standplätze der Fische",
        "Der Pegel beeinflusst nur den Luftdruck",
        "Bei Hochwasser schwimmen alle Fische an Land",
        "Der Pegel bestimmt das gesetzliche Mindestmaß"
      ],
      correct: 0,
      explanation: "Bei Hochwasser suchen Fische strömungsberuhigte Rückströmungen und überflutete Uferzonen; bei Niedrigwasser konzentrieren sie sich in tieferen Rinnen und Gumpen."
    },
    {
      id: "wt6",
      category: "wetter",
      question: "Welchen Vorteil bietet eine Polarisationsbrille am Wasser?",
      options: [
        "Sie filtert Oberflächenspiegelungen und macht Kanten, Kraut und Fische im Flachwasser sichtbar",
        "Sie misst die exakte Wassertemperatur",
        "Sie ersetzt die Rettungsweste auf dem Boot",
        "Sie lockt Fische durch Lichtreflexe an"
      ],
      correct: 0,
      explanation: "Polarisierte Gläser blockieren horizontal reflektiertes Licht der Wasseroberfläche und schützen zudem die Augen vor umherfliegenden Haken."
    },

    // --- Boot, Recht & Sicherheit ---
    {
      id: "bt1",
      category: "boot",
      question: "Was gehört vor dem Ablegen mit dem Angelboot zwingend zum Sicherheitscheck?",
      options: [
        "Wetterbericht prüfen, passende Rettungswesten für alle an Bord, Rumpf/Lenzung, Motor/Akku und geladenes Telefon",
        "Nur prüfen, ob genug Kaffee an Bord ist",
        "Rettungswesten im Auto lassen, um Platz zu sparen",
        "Erst auf dem offenen See nachsehen, ob der Tank voll ist"
      ],
      correct: 0,
      explanation: "Ein kurzer systematischer Sicherheitscheck vor dem Ablegen verhindert die häufigsten Pannen und Notfälle auf dem Wasser."
    },
    {
      id: "bt2",
      category: "boot",
      question: "Wie viel Treibstoff solltest du bei der Reichweitenplanung als Sicherheitsreserve einplanen?",
      options: [
        "Mindestens eine feste Reserve (z.B. 1/3 für Hinweg, 1/3 für Rückweg, 1/3 Reserve bei Wind/Strömung)",
        "Gar keine Reserve – der Tank darf auf dem Wasser leer werden",
        "Genau 100 Milliliter reichen immer",
        "Nur bei Vollmond wird Reserve benötigt"
      ],
      correct: 0,
      explanation: "Gegenwind, Wellen und Strömung erhöhen den Verbrauch deutlich. Die Drittel-Regel schützt vor dem Liegenbleiben."
    },
    {
      id: "bt3",
      category: "boot",
      question: "Der Anlasser des Außenborders dreht nicht. Was prüfst du zuerst?",
      options: [
        "Ist der Gang in Neutralstellung, der Quickstopp-Clip gesteckt und der Batterie-Hauptschalter ein?",
        "Sofort den Zylinderkopf auf dem Wasser demontieren",
        "Benzin direkt in den Luftfilter gießen",
        "Mit dem Paddel gegen das Getriebe schlagen"
      ],
      correct: 0,
      explanation: "Eingelegter Gang (Startsperre), fehlender Kill-Switch-Clip oder lose Batterieklemmen sind die häufigsten Ursachen, wenn der Anlasser gar nicht reagiert."
    },
    {
      id: "bt4",
      category: "boot",
      question: "Welche Temperatur gilt als Richtwert beim Heißräuchern von Fisch für die Lebensmittelsicherheit?",
      options: [
        "Mindestens 70 °C Kerntemperatur über ausreichende Zeit",
        "Maximal 25 °C Handwärme",
        "Genau 5 °C Kühlschranktemperatur",
        "Temperatur spielt beim Räuchern keine Rolle"
      ],
      correct: 0,
      explanation: "Laut BfR-Empfehlungen sollte beim Heißräuchern eine Kerntemperatur von mindestens 70 °C erreicht werden, um Keime und Parasiten sicher abzutöten."
    },
    {
      id: "bt5",
      category: "boot",
      question: "Warum solltest du nach dem Angeln im Brack- oder Salzwasser deine Angelrolle mit klarem Süßwasser abbrausen?",
      options: [
        "Um Salzrückstände zu entfernen, bevor sie Lager, Schnurlaufröllchen und Getriebe korrodieren",
        "Damit das gesamte Fett sofort aus dem Getriebe gespült wird",
        "Mit dem Hochdruckreiniger direkt in die Spulenachse strahlen",
        "Salzwasser schützt Aluminium dauerhaft vor Lochfraß"
      ],
      correct: 0,
      explanation: "Sanftes Abbrausen bei geschlossener Bremse (niemals Hochdruck oder Untertauchen!) entfernt Salz ohne Wasser ins Getriebe zu drücken."
    },
    {
      id: "bt6",
      category: "boot",
      question: "Welche Pflichtdokumente musst du beim Angeln in Deutschland typischerweise mitführen?",
      options: [
        "Gültigen Fischereischein (je nach Landesrecht) und die jeweilige Gewässererlaubnis (Angelkarte)",
        "Nur einen Personalausweis ohne Angelkarte",
        "Ausschließlich den Kaufbeleg der Angelrute",
        "Gar keine Dokumente, solange man vom Boot angelt"
      ],
      correct: 0,
      explanation: "Bei Kontrollen durch Fischereiaufseher oder Polizei müssen Fischereischein (bzw. Touristen-/Friedfischschein je nach Bundesland) und Erlaubnisschein im Original vorliegen."
    }
  ];

  const ODER_PROFILE = {
    fish: [
      { name: "Zander", latin: "Sander lucioperca", info: "Buhnenköpfe, Strömungskanten, Dämmerung" },
      { name: "Barsch", latin: "Perca fluviatilis", info: "Steinpackungen, Hafenbereiche, Spundwände" },
      { name: "Hecht", latin: "Esox lucius", info: "Altarme, Krautkanten, ruhige Buhnen" },
      { name: "Brasse (Blei)", latin: "Abramis brama", info: "Tiefe Buhnenkessel, Feederangeln" },
      { name: "Rotauge (Plötze)", latin: "Rutilus rutilus", info: "Ruhige Uferzonen, Stippe & Pose" },
      { name: "Rapfen", latin: "Leuciscus aspius", info: "Starke Strömung, Oberfläche, Sommer" },
      { name: "Wels", latin: "Silurus glanis", info: "Tiefe Gumpen, Nachtangeln" },
      { name: "Aal", latin: "Anguilla anguilla", info: "Steinpackung, Nacht, Wurm/Köderfisch" }
    ],
    hints: {
      Zander: {
        times: "Morgen- und Abenddämmerung sowie die ersten Nachtstunden.",
        baits: "Schlanke Gummifische (10–14 cm) am 12–21 g Jigkopf oder Wobbler flach an der Steinpackung.",
        watch: "Auf saubere Strömungskanten an Buhnenköpfen achten; Hänger in der Steinpackung einplanen."
      },
      Barsch: {
        times: "Ganzer Tag, besonders aktiv bei leichter Bewölkung und am Vormittag.",
        baits: "Kleine Gummifische (5–8 cm), Spinner, Dropshot oder Tauwurm am Grund.",
        watch: "Oft stehen mehrere Barsche im Schwarm direkt hinter Buhnenköpfen oder an Kehrströmungen."
      },
      Hecht: {
        times: "Vormittag bis früher Nachmittag sowie Abendstunden.",
        baits: "Gummifische (14–20 cm), Blinker, Wobbler oder Köderfisch an der Pose im Altarm.",
        watch: "Immer mit bissfestem Stahl- oder Titanvorfach angeln; ruhige Buhnenkessel bevorzugen."
      },
      Brasse: {
        times: "Früher Morgen, Abend und milde Nächte.",
        baits: "Futterkorb (Feeder) mit Maden, Mais, Mistwurm oder Grundmontage mit leichtem Duft.",
        watch: "Schwerere Futterkörbe (60–100 g) bereithalten, falls die Strömung in den Buhnenkessel drückt."
      }
    }
  };

  // Landesrichtwerte als Orientierung (Stand: gängige Landesfischereiverordnungen)
  const SCHONZEITEN_BY_STATE = {
    "Brandenburg": [
      { fish: "Zander", min: "45 cm", season: "01.04. – 31.05." },
      { fish: "Hecht", min: "45 cm", season: "01.02. – 31.03." },
      { fish: "Aal", min: "50 cm", season: "ganzjährig offen (Bestandsregeln beachten)" },
      { fish: "Bachforelle", min: "25 cm", season: "01.10. – 31.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" },
      { fish: "Wels", min: "—", season: "keine" }
    ],
    "Berlin": [
      { fish: "Zander", min: "45 cm", season: "01.01. – 31.05." },
      { fish: "Hecht", min: "45 cm", season: "01.01. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Karpfen", min: "35 cm", season: "keine" },
      { fish: "Wels", min: "—", season: "keine" }
    ],
    "Mecklenburg-Vorpommern": [
      { fish: "Zander", min: "45 cm", season: "23.04. – 22.05. (Küste) / teils 01.04.–31.05." },
      { fish: "Hecht", min: "50 cm", season: "01.03. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "Fangverbote Küste/EU beachten" },
      { fish: "Bachforelle", min: "30 cm", season: "15.09. – 14.12." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Bayern": [
      { fish: "Zander", min: "50 cm", season: "15.03. – 30.04." },
      { fish: "Hecht", min: "50 cm", season: "15.02. – 15.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "26 cm", season: "01.10. – 28.02." },
      { fish: "Karpfen", min: "35 cm", season: "keine" },
      { fish: "Wels", min: "—", season: "keine" }
    ],
    "Baden-Württemberg": [
      { fish: "Zander", min: "45 cm", season: "01.04. – 15.05." },
      { fish: "Hecht", min: "50 cm", season: "15.02. – 15.05." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "01.10. – 28.02." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Sachsen": [
      { fish: "Zander", min: "50 cm", season: "01.02. – 31.05." },
      { fish: "Hecht", min: "50 cm", season: "01.02. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "28 cm", season: "01.10. – 30.04." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Sachsen-Anhalt": [
      { fish: "Zander", min: "45 cm", season: "15.02. – 31.05." },
      { fish: "Hecht", min: "45 cm", season: "15.02. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "15.10. – 31.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Niedersachsen": [
      { fish: "Zander", min: "45 cm", season: "01.02. – 30.04." },
      { fish: "Hecht", min: "45 cm", season: "01.02. – 15.04." },
      { fish: "Aal", min: "45 cm (Binnen)", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "15.10. – 15.02." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Nordrhein-Westfalen": [
      { fish: "Zander", min: "40 cm", season: "01.04. – 31.05." },
      { fish: "Hecht", min: "45 cm", season: "15.02. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "20.10. – 15.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Schleswig-Holstein": [
      { fish: "Zander", min: "40 cm", season: "keine (Gewässerordnung prüfen)" },
      { fish: "Hecht", min: "45 cm", season: "15.02. – 30.04." },
      { fish: "Aal", min: "45 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "01.10. – 31.12." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Hessen": [
      { fish: "Zander", min: "45 cm", season: "15.03. – 31.05." },
      { fish: "Hecht", min: "50 cm", season: "01.02. – 15.04." },
      { fish: "Aal", min: "50 cm", season: "01.10. – 01.03." },
      { fish: "Bachforelle", min: "25 cm", season: "15.10. – 31.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Rheinland-Pfalz": [
      { fish: "Zander", min: "45 cm", season: "01.04. – 31.05." },
      { fish: "Hecht", min: "50 cm", season: "01.02. – 15.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "15.10. – 15.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Saarland": [
      { fish: "Zander", min: "45 cm", season: "01.04. – 31.05." },
      { fish: "Hecht", min: "50 cm", season: "15.02. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "15.10. – 15.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Thüringen": [
      { fish: "Zander", min: "45 cm", season: "15.02. – 31.05." },
      { fish: "Hecht", min: "50 cm", season: "15.02. – 30.04." },
      { fish: "Aal", min: "50 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "01.10. – 31.03." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Hamburg": [
      { fish: "Zander", min: "45 cm", season: "01.01. – 15.05." },
      { fish: "Hecht", min: "45 cm", season: "01.01. – 15.05." },
      { fish: "Aal", min: "45 cm", season: "keine" },
      { fish: "Bachforelle", min: "30 cm", season: "15.10. – 15.02." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ],
    "Bremen": [
      { fish: "Zander", min: "45 cm", season: "15.03. – 30.04." },
      { fish: "Hecht", min: "50 cm", season: "01.02. – 15.04." },
      { fish: "Aal", min: "45 cm", season: "keine" },
      { fish: "Bachforelle", min: "25 cm", season: "15.10. – 15.02." },
      { fish: "Karpfen", min: "35 cm", season: "keine" }
    ]
  };

  const TROUBLESHOOT_GUIDES = {
    "no-crank": [
      "Ganghebel wirklich auf Neutral (N) stellen – die Startsperre blockiert sonst den Anlasser.",
      "Quickstopp-Sicherheitsclip (Kill-Switch) prüfen und fest einrasten lassen.",
      "Batterie-Hauptschalter auf EIN drehen, Polklemmen auf festen Sitz und Korrosion prüfen.",
      "Starterbatterie-Spannung messen (unter 12,0 V reicht die Kraft oft nicht für den Magnetschalter)."
    ],
    "cranks-no-start": [
      "Kraftstoffhahn offen? Entlüftungsschraube am mobilen Tank geöffnet und Pumpball hart gepumpt?",
      "Quickstopp-Clip auf korrekten Sitz prüfen (manche Motoren drehen durch, haben aber keinen Zündfunken).",
      "Choke / Kaltstarthebel je nach Motortyp richtig betätigen; Motor nicht absaufen lassen.",
      "Kraftstoffleitung auf Knicke, Luftblasen oder Wasser im Wasserabscheider kontrollieren."
    ],
    "no-power": [
      "Batterie-Hauptschalter und fliegende Sicherung nahe dem Pluspol prüfen.",
      "Sicherungsbox / Leitungsschutzschalter am Steuerstand kontrollieren.",
      "Masseverbindung (schwarzes Kabel) zur Sammelschiene und Batterie auf Oxidation prüfen.",
      "Gerätespezifische Sicherung direkt am Echolot- oder Plotter-Stromkabel testen."
    ]
  };

  const PRAXIS_GUIDES = [
    {
      title: "Köderführung systematisch vergleichen",
      body: "Statt planlos alle zehn Würfe den Köder zu wechseln, variiere zuerst gezielt nur eine Größe: erst Tempo (langsamer/schneller), dann Lauftiefe (schwererer/leichterer Jigkopf), danach Farbe oder Aktion. So erkennst du sofort, was am Tag wirklich den Unterschied macht."
    },
    {
      title: "Vorfach und Verbindung kontrollieren",
      body: "Nach jedem Fisch, Hänger oder Stein-Kontakt die letzten 40 cm Schnur und das Vorfach zwischen den Fingern durchziehen. Fühlt sich die Oberfläche rau an: sofort abschneiden und neu binden."
    },
    {
      title: "Strömung und Tiefe lesen",
      body: "Achte auf Kehrströmungen, Wirbel hinter Brückenpfeilern, Buhnenköpfe und Krautfelder. Dort sammeln sich Nahrung und Kleinfische – genau dort warten die Räuber."
    },
    {
      title: "Aus einem Schneidertag lernen",
      body: "Auch Tage ohne Biss liefern wertvolle Daten für dein Fangtagebuch: Wasserstand, Luftdrucktrend, Windrichtung und Sichttiefe notieren. Nach einigen Touren erkennst du Muster für dein Hausgewässer."
    }
  ];

  const KNOTS_DATA = [
    {
      name: "Verbesserter Clinchknoten · für monofile Schnur",
      use: "Klassiker für Wirbel, Snaps und Öhrhaken mit monofiler Schnur.",
      steps: [
        "1. Schnurende durch das Öhr führen.",
        "2. 5–7 Mal um die stehende Hauptschnur wickeln.",
        "3. Ende durch die untere Schlaufe am Öhr und dann durch die entstandene große Schlaufe zurückstecken.",
        "4. Anfeuchten und gleichmäßig zuziehen."
      ]
    },
    {
      name: "Palomarknoten · einfache Verbindung zur Öse",
      use: "Extrem sicher für Geflecht, Fluorocarbon und Monofil an Ösen und Snaps.",
      steps: [
        "1. Schnur doppelt legen und die Schlaufe durch das Öhr stecken.",
        "2. Mit der doppelten Schnur einen lockeren Überhandknoten binden.",
        "3. Köder oder Wirbel durch die entstandene Schlaufe führen.",
        "4. Anfeuchten und fest zuziehen."
      ]
    },
    {
      name: "Grinnerknoten (Uni) · Hakenöse & Wirbel",
      use: "Universeller, sehr verlässlicher Knoten für fast alle Schnurtypen.",
      steps: [
        "1. Schnur durch das Öhr führen und parallel zurücklegen (eine Schlaufe bilden).",
        "2. Mit dem losen Ende 5–6 Wicklungen um beide Stränge innerhalb der Schlaufe legen.",
        "3. Anfeuchten und am losen Ende den Knoten zusammenziehen.",
        "4. An der Hauptschnur bis ans Öhr schieben und festziehen."
      ]
    },
    {
      name: "Doppel-Grinner · zwei Schnüre verbinden",
      use: "Verbindet Hauptschnur und Vorfach zuverlässig miteinander.",
      steps: [
        "1. Beide Schnurenden ca. 20 cm überlappend nebeneinander legen.",
        "2. Mit Schnur A einen Grinnerknoten (5 Wicklungen) um Schnur B binden.",
        "3. Mit Schnur B einen Grinnerknoten um Schnur A binden.",
        "4. Beide Knoten anfeuchten, zuziehen und an der Hauptschnur gegeneinander schieben."
      ]
    },
    {
      name: "Doppelter Überhand-Schlaufenknoten · feste Endschlaufe",
      use: "Schnelle Schlaufe zum Einschlaufen von Vorfächern.",
      steps: [
        "1. Schnurende doppelt legen.",
        "2. Mit der doppelten Schnur einen normalen Überhandknoten binden.",
        "3. Die Schlaufe ein zweites Mal durch das Auge führen.",
        "4. Anfeuchten und gleichmäßig zuziehen."
      ]
    },
    {
      name: "Albrightknoten · unterschiedliche Schnurdurchmesser verbinden",
      use: "Ideal für dünnes Geflecht auf dickes Fluorocarbon- oder Stahlvorfach.",
      steps: [
        "1. Mit der dickeren Schnur eine U-Schlaufe legen.",
        "2. Dünnere Schnur von hinten durch die Schlaufe führen und 8–10 Mal eng um beide Stränge wickeln.",
        "3. Ende wieder durch dieselbe Seite der U-Schlaufe zurückstecken.",
        "4. Anfeuchten, Windungen sauber zusammenschieben und festziehen."
      ]
    },
    {
      name: "Blutknoten · ähnlich starke monofile Schnüre verbinden",
      use: "Schlanker Verbindungsknoten für Fliegenvorfächer und Monofil.",
      steps: [
        "1. Beide Enden über Kreuz legen.",
        "2. Ende A 5 Mal um Schnur B wickeln und in die Mitte zurückstecken.",
        "3. Ende B gegengleich 5 Mal um Schnur A wickeln und entgegengesetzt durch dieselbe Mitte stecken.",
        "4. Anfeuchten und langsam gleichmäßig zuziehen."
      ]
    },
    {
      name: "Rapalaknoten · bewegliche Schlaufe am Kunstköder",
      use: "Lässt Wobbler und leichte Kunstköder ohne Snap frei spielen.",
      steps: [
        "1. Lockeren Überhandknoten ca. 10 cm vor dem Ende binden.",
        "2. Ende durch das Köderöhr und zurück durch den offenen Überhandknoten führen.",
        "3. Ende 3–4 Mal um die Hauptschnur wickeln und durch das untere Auge stecken.",
        "4. Durch die entstandene obere Schlaufe führen, anfeuchten und festziehen."
      ]
    },
    {
      name: "Arborknoten · Schnur auf der Rollenspule befestigen",
      use: "Verhindert Durchrutschen der Schnur auf der Spule.",
      steps: [
        "1. Schnur um den Spulenkern legen.",
        "2. Mit dem losen Ende einen Überhandknoten um die Hauptschnur binden.",
        "3. Am freien Ende als Stopper einen zweiten kleinen Überhandknoten setzen.",
        "4. Zuziehen, sodass der Knoten fest am Spulenkern greift."
      ]
    },
    {
      name: "Springerschlaufe · Seitenarm in der Vorfachmitte",
      use: "Für Dropshot-, Paternoster- oder Beifängermontagen.",
      steps: [
        "1. In der Schnurmitte eine große Bucht legen und 4–5 Mal verdrillen.",
        "2. Das mittlere Auge öffnen.",
        "3. Den gegenüberliegenden Bogen der Schlaufe durch das Auge ziehen.",
        "4. Anfeuchten und an beiden Hauptsträngen straff ziehen."
      ]
    },
    {
      name: "Snellknoten · Haken mit Öse am Schenkel anbinden",
      use: "Perfekte gerade Hakenspitzen-Ausrichtung für Naturköder & Plättchenhaken.",
      steps: [
        "1. Schnur von vorn durch das Öhr legen und parallel am Hakenschenkel entlangführen.",
        "2. Eine Schlaufe am Hakenbogen bilden.",
        "3. 6–8 enge Wicklungen vom Öhr Richtung Hakenbogen um Schenkel und Schnur legen.",
        "4. Anfeuchten und am oberen Strang festziehen."
      ]
    }
  ];

  const FISH_GUIDE_DATA = [
    { name: "Zander", method: "Faulenzen, Jiggen, Vertikal, Köderfisch", bait: "Schlanke Gummifische (10–14 cm), flachlaufende Wobbler in der Dämmerung", tip: "Grundkontakt sauber halten; Bisse kommen oft direkt in der Absinkphase." },
    { name: "Barsch", method: "Spinnfischen, Dropshot, Carolina-Rig, Pose", bait: "Gummifische (5–8 cm), Spinner, Twitchbaits, Tauwurm", tip: "Wo ein Barsch steht, sind meist weitere – Spot nach einem Fang weiter abfischen." },
    { name: "Hecht", method: "Spinnfischen, Schleppen, Posenmontage", bait: "Große Gummifische, Blinker, Jerkbaits, Köderfisch", tip: "Stahl- oder Titanvorfach ist Pflicht. Krautkanten und Schilfgürtel absuchen." },
    { name: "Karpfen", method: "Grundangeln, Selbsthakmontage, Pose", bait: "Boilies, Mais, Tigernüsse, Pellets", tip: "Futterplatz sparsam und gezielt anlegen; feste Rutenauflage und Freilauf nutzen." },
    { name: "Brasse", method: "Feederangeln, Stipprute, leichte Pose", bait: "Maden, Pinkies, Mais, Mistwurm + Grundfutter", tip: "An Kanten und ruhigen Bereichen mit feinem Futterplatz beginnen; sensible Feederspitzen zeigen vorsichtige Bisse." },
    { name: "Rotauge", method: "Stippen, leichte Pose, Feeder", bait: "Maden, Pinkies, Brotflocke und Mais", tip: "Mit kleiner Futtermenge beginnen und die Tiefe so wählen, dass der Köder knapp über Grund läuft." },
    { name: "Schleie", method: "Leichte Posenmontage am Grund", bait: "Mistwurm, Mais, Maden, Teig", tip: "Frühmorgens an Seerosenfeldern nach aufsteigenden Bläschenketten suchen." },
    { name: "Aal", method: "Grund- oder Posenmontage in Ufernähe", bait: "Tauwurm, kleiner Köderfisch / Fischfetzen", tip: "Nachts direkt vor Steinpackungen oder Schilfkanten ablegen; Bremse sauber einstellen." },
    { name: "Forelle", method: "Spinnfischen, Fliegenfischen, Sbirolino", bait: "Kleine Wobbler, Spinner, Spoons, Nymphen, Bienenmaden", tip: "Gegen die Strömung waten bzw. werfen, damit Fische dich nicht frühzeitig sehen." },
    { name: "Wels", method: "Ansitzangeln, Grundmontage, Bojenmontage", bait: "Tauwurmbündel, Köderfisch, Tintenfisch oder Pellets", tip: "In tiefen Rinnen, an Strömungskanten und unter überhängenden Ufern suchen; schwere Geräte und sichere Landung einplanen." },
    { name: "Rotfeder", method: "Feines Posenangeln im Mittelwasser", bait: "Maden, Brotflocke, Mais und kleine Würmer", tip: "Kraut- und Seerosenkanten befischen; die Rotfeder steht oft höher als das Rotauge." },
    { name: "Döbel", method: "Leichtes Spinnfischen oder treibende Pose", bait: "Brot, Kirsche, Käse, kleine Wobbler und Spinner", tip: "Unauffällig an Brücken, überhängenden Bäumen und Strömungskanten präsentieren." },
    { name: "Nase", method: "Feines Grund- oder Posenangeln", bait: "Brotteig, Maden, kleine Würmer und pflanzliche Köder", tip: "Kiesige Flachwasserbereiche und strömende Rinnen sind typische Standplätze; lokale Schutzregeln beachten." },
    { name: "Rapfen", method: "Schnelles Spinnfischen im Freiwasser", bait: "Schlanke Blinker, Stickbaits und schnell geführte Wobbler", tip: "Raubende Schwärme an Strömungskanten und unter Wehren gezielt anwerfen." },
    { name: "Quappe", method: "Nächtliches Grundangeln", bait: "Tau- oder Rotwurm, Fischfetzen", tip: "Kalte Monate und tiefe, steinige Flussbereiche sind typisch; nachts besonders vorsichtig landen." },
    { name: "Stör", method: "Grundangeln in Teichen und Angelanlagen", bait: "Pellets, Boilies, Tauwurm und Fischfetzen", tip: "Nur dort angeln, wo der Besatz erlaubt ist; Fische wegen der empfindlichen Haut nass und schonend behandeln." },
    { name: "Äsche", method: "Fliegenfischen und leichtes Spinnfischen", bait: "Trockenfliegen, Nymphen und kleine Insektenimitate", tip: "Klares, sauerstoffreiches Wasser und kiesige Rinnen bevorzugen; Schonzeiten und Entnahmeverbote prüfen." }
  ];

  const GRUNDLAGEN_GUIDES = [
    { title: "Pose, Grund oder Spinnangeln?", body: "Posenangeln zeigt selbst feine Bisse in Ufernähe perfekt an. Grundangeln erreicht tiefe Stellen und starke Strömung. Spinnangeln deckt aktiv viel Wasserfläche auf der Suche nach Raubfischen ab." },
    { title: "Was gehört in die Angeltasche?", body: "Papiere im wasserdichten Beutel, Lösezange, Maßband, Betäuber/Messer, Ersatzvorfächer, Wirbel, passende Köder, Kescher, Lappen, Kopflampe und Erste-Hilfe-Set." },
    { title: "Fische schonend behandeln", body: "Hände vor dem Anfassen anfeuchten, Fisch nicht trocken ablegen, Kiemen nicht verletzen und untermaßige oder geschonte Fische möglichst direkt im Wasser abhaken." },
    { title: "Regeln für meinen Angelplatz", body: "Müll und Schnurreste immer mitnehmen, Ufervegetation schonen, Abstände zu anderen Anglern und Badegästen wahren und lokale Betretungsverbote beachten." }
  ];

  const ANGELCHECK_ITEMS = [
    "Fischereischein und Gewässererlaubnis eingepackt",
    "Schonzeiten, Mindestmaße und Gewässerregeln geprüft",
    "Ruten, Rollen und Schnur kontrolliert",
    "Köder, Haken und Ersatzmaterial eingepackt",
    "Kescher und passende Versorgungsausrüstung dabei",
    "Wetter, Kleidung, Getränke und Sonnenschutz geprüft"
  ];

  const WARTUNG_GUIDES = [
    { title: "Rollenpflege nach dem Angeln", body: "Schmutz mit feuchtem Tuch abwischen. Nach Salzwasserkontakt bei geschlossener Bremse sanft mit klarem Wasser abbrausen – niemals mit Hochdruck oder untertauchen. Danach trocken lagern." },
    { title: "Stationär- und Freilaufrollen", body: "Schnurlaufröllchen regelmäßig auf leichten Lauf prüfen und mit einem Tropfen Rollenöl pflegen. Bremse nach dem Angeln zur Entlastung der Bremsscheiben leicht lösen." },
    { title: "Baitcaster und Multirollen", body: "Wurfbremse und Schnurführung sauber halten; Kugellager sparsam mit speziellem Leichtlauföl pflegen, damit die Wurfweite erhalten bleibt." },
    { title: "Abgedichtete und elektrische Rollen", body: "Dichtungsringe nicht eigenmächtig mit falschen Lösungsmitteln behandeln. Bei E-Multirollen Steckkontakte trocken und korrosionsfrei halten." },
    { title: "Monofil und Fluorocarbon", body: "Dunkel und kühl lagern. UV-Strahlung und Hitze im Auto machen Monofil spröde. Bei Drall oder rauen Stellen rechtzeitig erneuern." },
    { title: "Geflochtene Schnüre", body: "Regelmäßig die ersten 1–2 Meter auf Ausfransungen prüfen. Verblasst die Farbe, kann die Schnur bei Bedarf einmalig umgespult (gedreht) werden." },
    { title: "Vorfach, Fliegenschnur und Backing", body: "Fliegenschnüre mit lauwarmem Wasser und milder Seife reinigen und mit Line-Dressing pflegen. Stahl- und Titanvorfächer nach Knicken sofort austauschen." },
    { title: "Wann Schnur wechseln?", body: "Spätestens wenn unerklärliche Schnurbrüche auftreten, die Tragkraft spürbar nachlässt, Kringel nicht mehr verschwinden oder nur noch zu wenig Schnur auf der Spule ist." }
  ];

  const REEL_TYPES = [
    "Stationärrolle", "Freilaufrolle", "Baitcaster", "Multirolle",
    "Meeres-Multirolle", "Elektromultirolle", "Fliegenrolle", "Kapselrolle"
  ];

  const LINE_TYPES = [
    "Monofil / Nylon", "Geflecht 4-fach", "Geflecht 8-fach", "Geflecht 12-fach",
    "Fluorocarbon-Hauptschnur", "Fluorocarbon-Vorfach", "Monofiles Vorfach",
    "Fliegenschnur", "Backing", "Stahlvorfach", "Titanvorfach", "Sonstige Schnur"
  ];

  const DEFAULT_TREFF_POSTS = [];

  const FISH_SPECIES_INFO = {
    "Perca fluviatilis": {
      de: "Flussbarsch",
      wiki: "Flussbarsch",
      desc: "Gestreifter Schwarm-Raubfisch an Kanten, Stegen und Steinpackungen. Beißt stark auf kleine Gummifische, Spinner, Dropshot und Tauwurm."
    },
    "Esox lucius": {
      de: "Hecht",
      wiki: "Hecht",
      desc: "Standorttreuer Lauerjäger an Krautfeldern, Schilfkanten und Altarmen. Immer mit bissfestem Stahl- oder Titanvorfach befischen."
    },
    "Sander lucioperca": {
      de: "Zander",
      wiki: "Zander",
      desc: "Dämmerungs- und nachtaktiver Grundräuber in trüberen Seen und Buhnenfeldern. Schlanke Gummifische und flachlaufende Wobbler sind top."
    },
    "Rutilus rutilus": {
      de: "Rotauge (Plötze)",
      wiki: "Rotauge",
      desc: "Häufiger Schwarm-Friedfisch mit rötlicher Iris. Lässt sich das ganze Jahr über fein mit Pose, Stippe oder Feeder auf Maden und Mais fangen."
    },
    "Abramis brama": {
      de: "Brasse (Blei)",
      wiki: "Brachse",
      desc: "Hochrückiger Grund-Friedfisch in tieferen Seen und ruhigen Flussabschnitten. Reagiert sehr gut auf Futterkorb (Feeder) mit Maden und Wurm."
    },
    "Cyprinus carpio": {
      de: "Karpfen",
      wiki: "Karpfen",
      desc: "Kräftiger Allesfresser mit vier Barteln in warmen, strukturreichen Gewässern. Typische Köder sind Boilies, Mais, Pellets und Teig."
    },
    "Tinca tinca": {
      de: "Schleie",
      wiki: "Schleie",
      desc: "Scheuer Grundfisch mit feinen Schuppen und olivgrüner Haut an Seerosenfeldern. Frühmorgens mit Mistwurm oder Mais an leichter Pose."
    },
    "Anguilla anguilla": {
      de: "Europäischer Aal",
      wiki: "Europäischer_Aal",
      desc: "Nachtaktiver Bodenräuber vor Steinpackungen und Krautkanten. Bevorzugt Tauwurm oder kleine Köderfische am Grund."
    },
    "Silurus glanis": {
      de: "Europäischer Wels (Waller)",
      wiki: "Europäischer_Wels",
      desc: "Größter heimischer Süßwasserraubfisch in tiefen Gumpen und Flussrinnen. Aktiv in warmen Nächten auf große Köder und Spinnköder."
    },
    "Salmo trutta": {
      de: "Forelle (Bach-/Meerforelle)",
      wiki: "Forelle",
      desc: "Sauerstoffliebender Räuber in klaren Fließgewässern und Küstennähe. Ideal für leichte Spinner, Wobbler, Spoons und Fliegen."
    },
    "Oncorhynchus mykiss": {
      de: "Regenbogenforelle",
      wiki: "Regenbogenforelle",
      desc: "Lebhafter Salmonide mit rötlichem Seitenband. Lässt sich mit Spoons, kleinen Spinnern, Bienenmaden oder Fliegen überlisten."
    },
    "Leuciscus aspius": {
      de: "Rapfen",
      wiki: "Rapfen",
      desc: "Schneller Oberflächenräuber in starker Flussströmung. Jagt spektakulär auf schnell geführte Topwater-Köder und schlanke Blinker."
    },
    "Aspius aspius": {
      de: "Rapfen",
      wiki: "Rapfen",
      desc: "Schneller Oberflächenräuber in starker Flussströmung. Jagt spektakulär auf schnell geführte Topwater-Köder und schlanke Blinker."
    },
    "Scardinius erythrophthalmus": {
      de: "Rotfeder",
      wiki: "Rotfeder",
      desc: "Oberflächenorientierter Friedfisch mit goldglänzenden Flanken und leuchtend roten Flossen. Gut an der leichten Pose im Kraut."
    },
    "Blicca bjoerkna": {
      de: "Güster",
      wiki: "Güster",
      desc: "Der Brasse ähnlicher Schwarmfisch mit größeren Augen und rötlichen Brustflossen. Häufiger Beifang beim Feedern und Stippangeln."
    },
    "Squalius cephalus": {
      de: "Döbel (Aitel)",
      wiki: "Döbel",
      desc: "Vorsichtiger Allesfresser in Flüssen und Bächen. Beißt auf kleine Wobbler, Kirschen, Käse oder Oberflächeninsekten."
    },
    "Leuciscus idus": {
      de: "Aland",
      wiki: "Aland",
      desc: "Kräftiger Fried- und Kleinfischjäger in großen Flüssen und Boddengewässern. Nimmt sowohl Maden/Mais als auch kleine Spinner."
    },
    "Barbus barbus": {
      de: "Barbe",
      wiki: "Barbe",
      desc: "Strömungsliebender Grundfisch mit vier Barteln über Kiesbänken. Beißt kraftvoll auf Käse, Pellets oder Madenbündel am schweren Feeder."
    },
    "Lota lota": {
      de: "Quappe (Trüsche)",
      wiki: "Quappe",
      desc: "Einziger Süßwasserdorsch – besonders aktiv in kalten Winternächten am Gewässergrund auf Fischfetzen und Tauwurm."
    },
    "Gymnocephalus cernua": {
      de: "Kaulbarsch",
      wiki: "Kaulbarsch",
      desc: "Kleiner, stacheliger Grundfisch in Seen und langsam fließenden Flüssen; wichtiger Futterfisch für Zander und Aal."
    },
    "Alburnus alburnus": {
      de: "Ukelei (Laube)",
      wiki: "Ukelei",
      desc: "Schlanker Oberflächen-Schwarmfisch, der vor allem im Sommer ein klassischer Köderfisch für Zander und Rapfen ist."
    },
    "Carassius carassius": {
      de: "Karausche",
      wiki: "Karausche",
      desc: "Robuster, hochrückiger Friedfisch in verkrauteten Teichen und Altarmen ohne Barteln. Mag Mais, Mistwurm und Brot."
    },
    "Carassius gibelio": {
      de: "Giebel",
      wiki: "Giebel_(Fisch)",
      desc: "Silbriger Verwandter der Karausche in stehenden und langsam fließenden Gewässern. Lässt sich mit Pose und Grundblei fangen."
    },
    "Gobio gobio": {
      de: "Gründling",
      wiki: "Gründling",
      desc: "Kleiner Bodenfisch über Sand- und Kiesgrund in klaren Bächen und Flüssen mit zwei kleinen Barteln."
    },
    "Gasterosteus aculeatus": {
      de: "Dreistachliger Stichling",
      wiki: "Dreistachliger_Stichling",
      desc: "Kleiner, wehrhafter Uferfisch in Gräben, Seen und Brackwasser; wichtige Nahrungsgrundlage für Barsche und Hechte.",
      method: "Fangweise & Tipp: Mit feiner Senke oder Mikro-Posenmontage und kleinem Wurmstück als Köderfisch."
    },
    "Micropterus salmoides": {
      de: "Forellenbarsch (Black Bass)",
      wiki: "Forellenbarsch",
      desc: "Kampfstarker Raubfisch aus Südeuropa/Spanien in warmen Flüssen, Stauseen und verkrauteten Uferzonen.",
      method: "Fangweise & Tipp: Texas/Wacky Rig mit Gummiwurm, Crankbaits, Spinnerbaits oder Topwater-Frogs direkt vor Kraut und versunkenen Bäumen."
    },
    "Luciobarbus graellsii": {
      de: "Iberische Barbe (Ebro-Barbe)",
      wiki: "Luciobarbus_graellsii",
      desc: "Kräftige Barbenart in spanischen Flüssen und Stauseen (z. B. Ebro, Tajo). Bevorzugt Strömungskanten und Kiesbänke.",
      method: "Fangweise & Tipp: Grundmontage oder schweres Feedern mit Pellets, Mais, Käsewürfeln oder Boilies in der Strömung."
    },
    "Parachondrostoma miegii": {
      de: "Iberische Nase (Madrilla)",
      wiki: "Parachondrostoma_miegii",
      desc: "Schwarm-Weißfisch nordspanischer Fließgewässer mit unterständigem Maul über steinigem Grund.",
      method: "Fangweise & Tipp: Leichte Posen- oder Grundmontage mit Maden, Brotflocke oder kleinem Maiskorn."
    },
    "Squalius laietanus": {
      de: "Katalanischer Döbel",
      wiki: "Squalius_laietanus",
      desc: "Strömungsgewandter Weißfisch in Flüssen Nordostspaniens und Südfrankreichs.",
      method: "Fangweise & Tipp: Ultraleicht-Spinnfischen mit Mini-Wobblern/Spinnern oder treibende Pose mit Insekten und Brot."
    },
    "Lepomis gibbosus": {
      de: "Gemeiner Sonnenbarsch",
      wiki: "Gemeiner_Sonnenbarsch",
      desc: "Farbenfroher Uferfisch in warmen Seen und langsam fließenden Flüssen Süd- und Mitteleuropas.",
      method: "Fangweise & Tipp: Leichte Pose mit kleinem Mistwurm, Made oder Mini-Twister nahe am Schilf."
    },
    "Ameiurus melas": {
      de: "Schwarzer Zwergwels",
      wiki: "Schwarzer_Zwergwels",
      desc: "Robuster Bodenwels in warmen, teils trüben Flüssen und Teichen Südeuropas.",
      method: "Fangweise & Tipp: Einfache Grundmontage mit Tauwurm, Mais oder Leberstückchen ab der Dämmerung."
    },
    "Carassius auratus": {
      de: "Goldfisch / Wild-Giebel",
      wiki: "Goldfisch",
      desc: "Anpassungsfähiger Karpfenfisch in warmen stehenden und langsam fließenden Gewässern.",
      method: "Fangweise & Tipp: Feine Posenmontage mit Mais, Teig oder kleinen Würmern am Randbewuchs."
    },
    "Salaria fluviatilis": {
      de: "Fluss-Schleimfisch",
      wiki: "Fluss-Schleimfisch",
      desc: "Kleiner, bodenlebender Fisch unter Steinen in klaren Mittelmeer-Zuflüssen und Seen.",
      method: "Fangweise & Tipp: Geschützte Kleinfischart – am besten nur beobachten oder mit feinem Grundblei meiden."
    },
    "Dicentrarchus labrax": {
      de: "Wolfsbarsch (Lubina)",
      wiki: "Wolfsbarsch",
      desc: "Silbriger Meeres- und Brackwasserräuber an Flussmündungen, Molen und Brandungsstränden.",
      method: "Fangweise & Tipp: Schlanke Wobbler (Minnows), Topwater-Stickbaits oder Gummifische in der Strömung bei auflaufendem Wasser."
    },
    "Sparus aurata": {
      de: "Goldbrasse (Dorada)",
      wiki: "Goldbrasse",
      desc: "Kräftige Meeresbrasse über Sand-, Muschel- und Seegrasgrund an Küsten und Lagunen.",
      method: "Fangweise & Tipp: Brandungs- oder Grundmontage mit Seeringelwurm, Muschelfleisch oder kleinen Krebsen."
    },
    "Diplodus sargus": {
      de: "Geißbrasse (Sargo)",
      wiki: "Geißbrasse",
      desc: "Hochrückiger Küstenfisch an Felsküsten, Molen und in der weißen Brandung.",
      method: "Fangweise & Tipp: Posen- oder leichte Grundmontage direkt an Felskanten mit Garnele, Brotteig oder Wurm."
    },
    "Chelon labrosus": {
      de: "Dicklippige Meeräsche (Lisa)",
      wiki: "Dicklippige_Meeräsche",
      desc: "Schwarmfisch in Häfen, Flussmündungen und flachen Küstenbuchten.",
      method: "Fangweise & Tipp: Sehr feines Posenangeln mit Brotflocke, Teig oder kleinen Algenflocken."
    },
    "Gadus morhua": {
      de: "Dorsch (Kabeljau)",
      wiki: "Kabeljau",
      desc: "Bodenorientierter Meeresräuber über Steinriffen, Wracks und tiefen Rinnen.",
      method: "Fangweise & Tipp: Pilken oder Gummifisch am schweren Jigkopf direkt über Grund, alternativ Naturködermontage mit Wattwurm/Hering."
    },
    "Scomber scombrus": {
      de: "Makrele",
      wiki: "Makrele",
      desc: "Schneller, silbriger Schwarmjäger im Freiwasser der Küsten.",
      method: "Fangweise & Tipp: Makrelenpaternoster mit kleinen Federn und schlankem Pilker zügig durchs Mittelwasser führen."
    },
    "Platichthys flesus": {
      de: "Flunder",
      wiki: "Flunder",
      desc: "Plattfisch auf Sand- und Schlickgrund bis in Brackwasser-Flussmündungen.",
      method: "Fangweise & Tipp: Buttmontage mit Lockperlen und Watt- oder Seeringelwurm langsam über den Sandboden zupfen."
    }
  };

  const FISH_METHOD_BY_ORDER = {
    Cypriniformes: "Grund- oder Posenangeln (Feeder, Stippe) mit Mais, Maden, Boilies, Wurm oder Brot.",
    Perciformes: "Spinnfischen mit Gummifisch, Wobbler, Spinner oder Dropshot entlang von Kanten und Strukturen.",
    Salmoniformes: "Spinnfischen mit kleinem Spinner/Blinker oder Fliegenfischen in sauerstoffreicher Strömung.",
    Siluriformes: "Ansitz am Grund (vor allem ab Dämmerung) mit Tauwurmbündel, Pellets oder Köderfisch.",
    Esociformes: "Spinnfischen mit Wobbler/Gummifisch oder Köderfisch an Krautkanten – bissfestes Vorfach nutzen.",
    Anguilliformes: "Nachtansitz am Gewässergrund mit Tauwurm oder kleinem Fischfetzen nahe Steinpackungen.",
    Gadiformes: "Grundnahes Angeln mit Pilker, Gummifisch oder Naturköder (Wattwurm/Fischfetzen).",
    Pleuronectiformes: "Grundmontage mit Lockperlen und Wurm/Muschelfleisch langsam über Sandboden führen.",
    Clupeiformes: "Feines Paternoster oder Heringsvorfach im Freiwasser.",
    Mugiliformes: "Feine Posenmontage mit Brotflocke oder Teig in Häfen und Mündungen."
  };

  const KNOWN_WATER_SECTIONS = {
    "müritz": [
      { name: "Binnenmüritz (Waren)", type: "Seeteil / Nordteil", lat: 53.505, lon: 12.692 },
      { name: "Außenmüritz (Zentralbereich)", type: "Hauptbecken", lat: 53.428, lon: 12.675 },
      { name: "Röbeler Bucht", type: "Bucht", lat: 53.377, lon: 12.615 },
      { name: "Sietower Bucht", type: "Bucht", lat: 53.458, lon: 12.615 },
      { name: "Rechlin / Kleine Müritz", type: "Südteil", lat: 53.337, lon: 12.712 },
      { name: "Bolter Kanal", type: "Kanal / Verbindung", lat: 53.379, lon: 12.758 },
      { name: "Müritz-Elde-Wasserstraße (Ausfluss)", type: "Flussabschnitt", lat: 53.479, lon: 12.603 }
    ],
    "oder": [
      { name: "Oder bei Ratzdorf (Neißemündung)", type: "Flussabschnitt", lat: 52.067, lon: 14.756 },
      { name: "Oder bei Eisenhüttenstadt", type: "Buhnenstrecke", lat: 52.145, lon: 14.668 },
      { name: "Oder bei Eisenhüttenstadt / Fürstenberg", type: "Buhnenstrecke", lat: 52.143, lon: 14.649 },
      { name: "Oder-Spree-Kanal (Schleuse Fürstenberg)", type: "Kanal / Schleuse", lat: 52.149, lon: 14.648 },
      { name: "Oder bei Brieskow-Finkenheerd", type: "Flussabschnitt", lat: 52.264, lon: 14.702 },
      { name: "Oder bei Frankfurt (Oder)", type: "Stadtstrecke", lat: 52.347, lon: 14.558 },
      { name: "Oder bei Lebus", type: "Buhnenstrecke", lat: 52.426, lon: 14.544 }
    ],
    "spree": [
      { name: "Obere Spree bei Ebersbach", type: "Oberlauf / Flussabschnitt", lat: 51.007, lon: 14.586 },
      { name: "Spree bei Spremberg", type: "Flussabschnitt", lat: 51.569, lon: 14.374 },
      { name: "Spree bei Cottbus", type: "Stadtstrecke", lat: 51.756, lon: 14.334 },
      { name: "Spree bei Peitz", type: "Flussabschnitt", lat: 51.858, lon: 14.415 },
      { name: "Spreewald bei Lübben", type: "Flussarme / Spreewald", lat: 51.949, lon: 13.898 },
      { name: "Spree bei Beeskow (Alt-Schadow bis Fürstenwalde)", type: "Flussabschnitt", lat: 52.172, lon: 14.245 },
      { name: "Spree bei Fürstenwalde", type: "Flussabschnitt", lat: 52.361, lon: 14.062 },
      { name: "Spree bei Erkner", type: "Flussabschnitt", lat: 52.422, lon: 13.752 },
      { name: "Müggelsee / Spree", type: "Flusssee", lat: 52.439, lon: 13.655 },
      { name: "Spree bei Köpenick", type: "Stadtstrecke", lat: 52.445, lon: 13.577 },
      { name: "Spree im Berliner Zentrum", type: "Stadtstrecke", lat: 52.519, lon: 13.407 },
      { name: "Untere Spree bei Spandau", type: "Unterlauf / Mündung", lat: 52.535, lon: 13.214 }
    ],
    "bodensee": [
      { name: "Obersee (Hauptbecken)", type: "Seeteil", lat: 47.618, lon: 9.425 },
      { name: "Überlinger See", type: "Seearm", lat: 47.768, lon: 9.142 },
      { name: "Untersee", type: "Seeteil", lat: 47.688, lon: 9.012 },
      { name: "Gnadensee", type: "Bucht / Seeteil", lat: 47.707, lon: 9.055 },
      { name: "Zeller See", type: "Seeteil", lat: 47.721, lon: 8.972 },
      { name: "Konstanzer Trichter (Seerhein)", type: "Ausfluss", lat: 47.664, lon: 9.185 }
    ],
    "elbe": [
      { name: "Elbe bei Dresden", type: "Flussabschnitt", lat: 51.054, lon: 13.737 },
      { name: "Elbe bei Magdeburg", type: "Buhnenstrecke", lat: 52.128, lon: 11.646 },
      { name: "Elbe bei Wittenberge", type: "Flussabschnitt", lat: 52.991, lon: 11.745 },
      { name: "Elbe bei Bleckede / Boizenburg", type: "Buhnenstrecke", lat: 53.294, lon: 10.731 },
      { name: "Unterelbe bei Hamburg", type: "Tideelbe", lat: 53.541, lon: 9.967 }
    ],
    "rhein": [
      { name: "Alpenrhein", type: "Geografischer Hauptabschnitt", lat: 47.425, lon: 9.510 },
      { name: "Hochrhein", type: "Geografischer Hauptabschnitt", lat: 47.610, lon: 8.620 },
      { name: "Oberrhein", type: "Geografischer Hauptabschnitt", lat: 48.570, lon: 8.270 },
      { name: "Mittelrhein", type: "Geografischer Hauptabschnitt", lat: 50.380, lon: 7.600 },
      { name: "Niederrhein", type: "Geografischer Hauptabschnitt", lat: 51.700, lon: 6.650 },
      { name: "Deltarhein", type: "Geografischer Hauptabschnitt", lat: 51.900, lon: 4.450 }
    ]
  };

  const DEFAULT_FISH_BY_TYPE = {
    river: ["Sander lucioperca", "Perca fluviatilis", "Esox lucius", "Leuciscus aspius", "Abramis brama", "Rutilus rutilus", "Silurus glanis", "Anguilla anguilla", "Barbus barbus"],
    lake: ["Perca fluviatilis", "Esox lucius", "Sander lucioperca", "Rutilus rutilus", "Abramis brama", "Cyprinus carpio", "Tinca tinca", "Anguilla anguilla"],
    southRiver: ["Micropterus salmoides", "Luciobarbus graellsii", "Cyprinus carpio", "Silurus glanis", "Squalius laietanus", "Lepomis gibbosus"],
    coast: ["Dicentrarchus labrax", "Sparus aurata", "Diplodus sargus", "Chelon labrosus", "Platichthys flesus"]
  };

  // Regionaler Bestandsrahmen für häufig gewählte Flüsse. Er ergänzt lokale
  // GBIF-Meldungen, ersetzt aber weder Fangstatistik noch Gewässerordnung.
  const WATER_FISH_PROFILES = {
    oder: ["Silurus glanis", "Sander lucioperca", "Perca fluviatilis", "Esox lucius", "Leuciscus aspius", "Anguilla anguilla", "Abramis brama", "Rutilus rutilus", "Squalius cephalus", "Leuciscus idus", "Barbus barbus", "Lota lota", "Cyprinus carpio", "Tinca tinca"],
    spree: ["Silurus glanis", "Sander lucioperca", "Perca fluviatilis", "Esox lucius", "Leuciscus aspius", "Anguilla anguilla", "Abramis brama", "Rutilus rutilus", "Squalius cephalus", "Leuciscus idus", "Lota lota", "Cyprinus carpio", "Tinca tinca"]
  };

  return {
    ANGLERWITZE,
    getDailyAnglerwitz,
    getNextAnglerwitzChange,
    QUIZ_QUESTIONS,
    ODER_PROFILE,
    SCHONZEITEN_BY_STATE,
    TROUBLESHOOT_GUIDES,
    PRAXIS_GUIDES,
    KNOTS_DATA,
    FISH_GUIDE_DATA,
    GRUNDLAGEN_GUIDES,
    ANGELCHECK_ITEMS,
    WARTUNG_GUIDES,
    REEL_TYPES,
    LINE_TYPES,
    DEFAULT_TREFF_POSTS,
    FISH_SPECIES_INFO,
    FISH_METHOD_BY_ORDER,
    KNOWN_WATER_SECTIONS,
    DEFAULT_FISH_BY_TYPE,
    WATER_FISH_PROFILES
  };
})();
