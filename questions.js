// Baza pytań. Jeden wiersz: pytanie|odpowiedź|inna uznawana odpowiedź|...
// "# Nazwa" zaczyna kategorię. "~Imię Nazwisko" to osoba: wystarczy samo nazwisko.
const RAW = `
# Geografia
Jak nazywa się stolica Australii?|Canberra
Jak nazywa się stolica Kanady?|Ottawa
Jak nazywa się stolica Turcji?|Ankara
Jak nazywa się stolica Portugalii?|Lizbona
Jak nazywa się stolica Norwegii?|Oslo
Jak nazywa się stolica Szwecji?|Sztokholm
Jak nazywa się stolica Finlandii?|Helsinki
Jak nazywa się stolica Danii?|Kopenhaga
Jak nazywa się stolica Islandii?|Reykjavik|Rejkiawik
Jak nazywa się stolica Irlandii?|Dublin
Jak nazywa się stolica Grecji?|Ateny
Jak nazywa się stolica Bułgarii?|Sofia
Jak nazywa się stolica Rumunii?|Bukareszt
Jak nazywa się stolica Węgier?|Budapeszt
Jak nazywa się stolica Słowacji?|Bratysława
Jak nazywa się stolica Słowenii?|Lublana
Jak nazywa się stolica Chorwacji?|Zagrzeb
Jak nazywa się stolica Serbii?|Belgrad
Jak nazywa się stolica Albanii?|Tirana
Jak nazywa się stolica Estonii?|Tallinn
Jak nazywa się stolica Łotwy?|Ryga
Jak nazywa się stolica Litwy?|Wilno
Jak nazywa się stolica Białorusi?|Mińsk
Jak nazywa się stolica Mołdawii?|Kiszyniów
Jak nazywa się stolica Gruzji?|Tbilisi
Jak nazywa się stolica Armenii?|Erywań
Jak nazywa się stolica Azerbejdżanu?|Baku
Jak nazywa się stolica Egiptu?|Kair
Jak nazywa się stolica Maroka?|Rabat
Jak nazywa się stolica Kenii?|Nairobi
Jak nazywa się stolica Etiopii?|Addis Abeba
Jak nazywa się stolica Iraku?|Bagdad
Jak nazywa się stolica Iranu?|Teheran
Jak nazywa się stolica Tajlandii?|Bangkok
Jak nazywa się stolica Wietnamu?|Hanoi
Jak nazywa się stolica Filipin?|Manila
Jak nazywa się stolica Mongolii?|Ułan Bator
Jak nazywa się stolica Nepalu?|Katmandu
Jak nazywa się stolica Pakistanu?|Islamabad
Jak nazywa się stolica Kuby?|Hawana
Jak nazywa się stolica Peru?|Lima
Jak nazywa się stolica Argentyny?|Buenos Aires
Jak nazywa się stolica Kolumbii?|Bogota
Jak nazywa się stolica Wenezueli?|Caracas
Jak nazywa się stolica Urugwaju?|Montevideo
Jak nazywa się stolica Brazylii?|Brasilia
Jak nazywa się stolica Nowej Zelandii?|Wellington
Jak nazywa się stolica Malty?|Valletta
Jak nazywa się najdłuższa rzeka w Polsce?|Wisła
Jak nazywa się najwyższy szczyt Polski?|Rysy
Jak nazywa się największe pod względem powierzchni jezioro w Polsce?|Śniardwy
Jak nazywa się najgłębsze jezioro w Polsce?|Hańcza
Jak nazywa się najwyższy szczyt Sudetów?|Śnieżka
Jak nazywa się najwyższy szczyt Bieszczadów po polskiej stronie?|Tarnica
Jak nazywa się najwyższy szczyt Gór Świętokrzyskich?|Łysica
Jak nazywa się najwyższy szczyt Beskidu Żywieckiego?|Babia Góra|Diablak
Jak nazywa się najwyższy szczyt Tatr?|Gerlach
Jak nazywa się najwyższy szczyt Afryki?|Kilimandżaro|Kibo|Uhuru
Jak nazywa się najwyższy szczyt Ameryki Południowej?|Aconcagua
Jak nazywa się najwyższy szczyt Ameryki Północnej?|Denali|McKinley
Jak nazywa się najwyższa góra świata?|Mount Everest|Everest|Czomolungma
Jak nazywa się największa pustynia gorąca na świecie?|Sahara
Jak nazywa się największa wyspa świata?|Grenlandia
Jak nazywa się największy ocean?|Spokojny|Ocean Spokojny|Pacyfik
Jak nazywa się najgłębsze jezioro świata?|Bajkał
Jak nazywa się najgłębszy rów oceaniczny?|Rów Mariański|Mariański
Nad jaką rzeką leży Paryż?|Sekwana|nad Sekwaną
Nad jaką rzeką leży Londyn?|Tamiza|nad Tamizą
Nad jaką rzeką leży Wrocław?|Odra|nad Odrą
Nad jaką rzeką leży Poznań?|Warta|nad Wartą
Nad jaką rzeką leży Rzym?|Tyber|nad Tybrem
Nad jaką rzeką leży Praga?|Wełtawa|nad Wełtawą
Nad jaką rzeką leży Wiedeń?|Dunaj|nad Dunajem
Nad jaką rzeką leży Kair?|Nil|nad Nilem
Nad jaką rzeką leży Rzeszów?|Wisłok|nad Wisłokiem
Nad jaką rzeką leży Drezno?|Łaba|nad Łabą
Do jakiego morza uchodzi Wisła?|Bałtyckie|Morze Bałtyckie|Bałtyk|do Bałtyku
Do jakiego morza uchodzi Dunaj?|Czarne|Morze Czarne|do Morza Czarnego|do Czarnego
Do jakiego morza uchodzi Wołga?|Kaspijskie|Morze Kaspijskie|do Kaspijskiego
Ile województw ma Polska?|16
Z iloma państwami graniczy Polska?|7
Jakie miasto jest stolicą województwa podlaskiego?|Białystok
Jakie miasto jest stolicą województwa warmińsko-mazurskiego?|Olsztyn
Jakie miasto jest stolicą województwa opolskiego?|Opole
Jakie miasto jest stolicą województwa świętokrzyskiego?|Kielce
Jakie miasto jest stolicą województwa zachodniopomorskiego?|Szczecin
Jakie miasto jest stolicą województwa śląskiego?|Katowice
Jakie miasto jest stolicą województwa podkarpackiego?|Rzeszów
W jakim państwie leży Mediolan?|Włochy|we Włoszech|Italia
W jakim państwie leży Machu Picchu?|Peru
W jakim państwie leży Petra, miasto wykute w skale?|Jordania|w Jordanii
W jakim państwie leży Angkor Wat?|Kambodża|w Kambodży
W jakim państwie leży Marrakesz?|Maroko|w Maroku
W jakim państwie leży Dubrownik?|Chorwacja|w Chorwacji
W jakim państwie leży Salzburg?|Austria|w Austrii
W jakim państwie leży Porto?|Portugalia|w Portugalii
W jakim państwie leży Dubaj?|Zjednoczone Emiraty Arabskie|Emiraty Arabskie|Emiraty|ZEA
Do jakiego państwa należy Sycylia?|Włochy|do Włoch|Italia
Do jakiego państwa należy Kreta?|Grecja|do Grecji
Do jakiego państwa należy Majorka?|Hiszpania|do Hiszpanii
Do jakiego państwa należy Korsyka?|Francja|do Francji
Do jakiego państwa należą Hawaje?|Stany Zjednoczone|USA|Ameryka|do USA
Jaka cieśnina oddziela Europę od Afryki?|Gibraltarska|Cieśnina Gibraltarska|Gibraltar
Jaka cieśnina oddziela Azję od Ameryki Północnej?|Beringa|Cieśnina Beringa
Jaki kanał łączy Morze Śródziemne z Morzem Czerwonym?|Sueski|Kanał Sueski
Jaki kanał łączy Atlantyk z Pacyfikiem w Ameryce Środkowej?|Panamski|Kanał Panamski
Jakie góry oddzielają Hiszpanię od Francji?|Pireneje
Jakie góry są umowną granicą Europy i Azji?|Ural
Na jakiej wyspie leży Tokio?|Honsiu|Honshu|Honszu
Jaki język jest urzędowym językiem Brazylii?|Portugalski
Jaki język jest urzędowym językiem Austrii?|Niemiecki
W jakim państwie leży wulkan Etna?|Włochy|we Włoszech|Italia
Jaki wulkan zniszczył Pompeje?|Wezuwiusz
Jaki europejski kraj ma kształt buta?|Włochy|Italia
Jak nazywa się najmniejsze państwo świata?|Watykan
Na którym kontynencie leży Egipt?|Afryka|w Afryce
Ile stanów mają Stany Zjednoczone?|50
Jak nazywa się największy pod względem powierzchni stan USA?|Alaska
Jak nazywa się największe pod względem powierzchni państwo świata?|Rosja
Jak nazywa się największy pod względem powierzchni kraj Ameryki Południowej?|Brazylia
W jakim mieście stoi Koloseum?|Rzym|w Rzymie
W jakim mieście znajduje się Statua Wolności?|Nowy Jork|w Nowym Jorku|New York
W jakim mieście znajduje się Mała Syrenka?|Kopenhaga|w Kopenhadze
W jakim mieście znajduje się Sagrada Familia?|Barcelona|w Barcelonie
W jakim mieście stoi Brama Brandenburska?|Berlin|w Berlinie
W jakim mieście znajduje się Wawel?|Kraków|w Krakowie
W jakim mieście stoi Spodek?|Katowice|w Katowicach
W jakim mieście można zobaczyć trykające się koziołki na ratuszu?|Poznań|w Poznaniu
W jakim mieście urodził się Mikołaj Kopernik?|Toruń|w Toruniu
Jakie miasto słynie z krzywej wieży we Włoszech?|Piza
Jakie miasto leży na dwóch kontynentach, nad Bosforem?|Stambuł|Istambuł
Z jakiego miasta słyną polskie krasnale stojące na ulicach?|Wrocław
Jak nazywa się pustynia w Małopolsce?|Błędowska|Pustynia Błędowska
W którym parku narodowym w Polsce żyją najsłynniejsze żubry?|Białowieski|Białowieża|Białowieski Park Narodowy
Jaki kraj ma na fladze czerwony liść klonu?|Kanada
Jaki kraj ma na fladze cedr?|Liban
Jaki kraj ma niebiesko-żółtą flagę w dwa poziome pasy?|Ukraina
Jaki kraj ma na fladze czerwone koło na białym tle?|Japonia
Jaki kolor ma krzyż na fladze Szwajcarii?|Biały
Jaki kolor ma krzyż na fladze Danii?|Biały
Ile gwiazd jest na fladze Unii Europejskiej?|12
# Historia
W którym roku był chrzest Polski?|966
W którym roku odbyła się bitwa pod Grunwaldem?|1410
W którym roku uchwalono Konstytucję 3 maja?|1791
W którym roku Polska odzyskała niepodległość po zaborach?|1918
W którym roku wybuchła II wojna światowa?|1939
W którym roku zakończyła się II wojna światowa?|1945
W którym roku wybuchła I wojna światowa?|1914
W którym roku wybuchło powstanie warszawskie?|1944
W którym roku wybuchło powstanie listopadowe?|1830
W którym roku wybuchło powstanie styczniowe?|1863
W którym roku wprowadzono w Polsce stan wojenny?|1981
W którym roku Polska wstąpiła do Unii Europejskiej?|2004
W którym roku Polska wstąpiła do NATO?|1999
W którym roku był pierwszy rozbiór Polski?|1772
W którym roku był trzeci rozbiór Polski?|1795
W którym roku zawarto unię lubelską?|1569
W którym roku Kolumb dotarł do Ameryki?|1492
W którym roku wybuchła rewolucja francuska?|1789
W którym roku człowiek pierwszy raz stanął na Księżycu?|1969
W którym roku upadł mur berliński?|1989
W którym roku doszło do katastrofy w Czarnobylu?|1986
W którym roku zatonął Titanic?|1912
W którym roku Karol Wojtyła został papieżem?|1978
W którym roku odbyła się odsiecz wiedeńska?|1683
W którym roku rozegrała się Bitwa Warszawska, zwana cudem nad Wisłą?|1920
Kto był pierwszym koronowanym królem Polski?|~Bolesław Chrobry|Bolesław I Chrobry
Kto był ostatnim królem Polski?|~Stanisław August Poniatowski|Stanisław August
Który władca Polski przyjął chrzest?|Mieszko I|Mieszko|Mieszko pierwszy
Jak miała na imię żona Mieszka I, czeska księżniczka?|Dobrawa|Dąbrówka
Który król „zastał Polskę drewnianą, a zostawił murowaną”?|Kazimierz Wielki|Kazimierz III Wielki|Kazimierz
Który król dowodził wojskami polskimi pod Grunwaldem?|Władysław Jagiełło|Jagiełło
Który król dowodził odsieczą wiedeńską?|~Jan III Sobieski|Jan Sobieski
Który król przeniósł dwór z Krakowa do Warszawy?|Zygmunt III Waza|Zygmunt III|Zygmunt Waza
Jak nazywała się dynastia, z której pochodził Mieszko I?|Piastowie|Piast|Piastów
Kto był naczelnikiem insurekcji z 1794 roku?|~Tadeusz Kościuszko
Kto był pierwszym prezydentem Polski?|~Gabriel Narutowicz
Kto był pierwszym prezydentem USA?|~George Washington|Jerzy Waszyngton|Waszyngton
Który prezydent USA zginął w zamachu w Dallas?|~John Kennedy|John F Kennedy|JFK
Który prezydent USA wydał w czasie wojny secesyjnej proklamację emancypacji niewolników?|~Abraham Lincoln
Kto był przywódcą „Solidarności” i prezydentem Polski?|~Lech Wałęsa
Kto był pierwszym niekomunistycznym premierem Polski po 1989 roku?|~Tadeusz Mazowiecki
Kto był przywódcą III Rzeszy?|~Adolf Hitler
Który francuski cesarz przegrał bitwę pod Waterloo?|~Napoleon Bonaparte|Napoleon
Na jakiej wyspie zmarł Napoleon?|Święta Helena|Wyspa Świętej Heleny|Helena
Kto jako pierwszy stanął na Księżycu?|~Neil Armstrong
Kto był pierwszym człowiekiem w kosmosie?|~Jurij Gagarin
Kto był pierwszym Polakiem w kosmosie?|~Mirosław Hermaszewski
Jak nazywała się ostatnia królowa Egiptu z dynastii Ptolemeuszy?|Kleopatra
Który wódz rzymski powiedział „Veni, vidi, vici”?|~Juliusz Cezar
Na kogo Cezar miał zawołać „I ty przeciwko mnie”?|Brutus|Brutusa
Jak nazywał się młody faraon, którego grobowiec odkrył Howard Carter?|Tutanchamon
Jak nazywał się wódz Hunów zwany „biczem bożym”?|Attyla
Kto był wodzem Kartaginy i przeszedł z armią przez Alpy?|Hannibal
Który macedoński król podbił Persję?|Aleksander Wielki|Aleksander Macedoński|Aleksander
Jak nazywał się gladiator, wódz powstania niewolników w Rzymie?|Spartakus
Jaka choroba, zwana czarną śmiercią, spustoszyła Europę w XIV wieku?|Dżuma
Która francuska bohaterka narodowa została spalona na stosie w Rouen?|Joanna d'Arc|Joanna|Dziewica Orleańska
Którego dnia listopada Polska obchodzi Święto Niepodległości?|11|11 listopada|jedenastego
W jakim mieście zamordowano arcyksięcia Franciszka Ferdynanda?|Sarajewo|w Sarajewie
Na które japońskie miasto zrzucono pierwszą bombę atomową?|Hiroszima|Hiroshima
Na które japońskie miasto zrzucono drugą bombę atomową?|Nagasaki
W którym mieście w 1980 roku podpisano porozumienia sierpniowe ze strajkującymi stoczniowcami Wałęsy?|Gdańsk|w Gdańsku
Jak nazywała się operacja lądowania aliantów w Normandii?|Overlord
Jak nazywała się niemiecka maszyna szyfrująca złamana przez Polaków?|Enigma
Kto z Różyckim i Zygalskim złamał szyfr Enigmy?|~Marian Rejewski
Jak nazywał się pies, który jako pierwszy okrążył Ziemię?|Łajka
Jak nazywał się pierwszy sztuczny satelita Ziemi?|Sputnik|Sputnik 1
Jak nazywało się drugie miasto obok Pompejów zniszczone przez Wezuwiusza?|Herkulanum
Jak nazywali się wojownicy ze Skandynawii, którzy pływali drakkarami?|Wikingowie|Wiking
Jak nazywali się wojownicy feudalnej Japonii?|Samuraje|Samuraj|Samurajowie
Jaki lud zbudował Machu Picchu?|Inkowie|Inka|Inków
Jaki lud założył Tenochtitlan?|Aztekowie|Aztek|Azteków
Jaki zakon sprowadził do Polski Konrad Mazowiecki?|Krzyżacy|Krzyżaków|Zakon krzyżacki
Gdzie znajdowała się główna siedziba wielkiego mistrza zakonu krzyżackiego od XIV wieku?|Malbork|w Malborku
Kto odkrył morską drogę do Indii?|~Vasco da Gama
Czyja wyprawa jako pierwsza opłynęła świat?|~Ferdynand Magellan|Magellana
Jakie miasto było pierwszą stolicą Polski?|Gniezno
Kto był twórcą teorii heliocentrycznej i mieszkał we Fromborku?|~Mikołaj Kopernik
Jak nazywała się ideologia Mussoliniego?|Faszyzm|Faszyzmu
Który radziecki przywódca prowadził politykę pierestrojki?|~Michaił Gorbaczow
Kto przywodził rewolucji październikowej 1917 roku?|~Włodzimierz Lenin
Kto stał na czele Wielkiej Brytanii przez większość II wojny światowej?|~Winston Churchill
Jak nazywano premier Margaret Thatcher?|Żelazna Dama
Jak nazywał się przywódca ruchu niepodległościowego Indii, zwany Mahatmą?|~Mahatma Gandhi
Kto był pierwszym czarnoskórym prezydentem RPA?|~Nelson Mandela
# Biologia i człowiek
Ile zębów stałych ma dorosły człowiek z kompletem uzębienia?|32
Ile zębów mlecznych ma dziecko?|20
Ile par żeber ma zwykle człowiek?|12
Ile komór ma serce człowieka, nie licząc przedsionków?|2
Ile chromosomów ma zdrowa komórka ciała człowieka?|46
Ile kości ma dorosły człowiek?|206
Jaki jest największy narząd człowieka?|Skóra
Jak nazywa się najdłuższa kość człowieka?|Udowa|Kość udowa|Udo
Jak nazywa się najmniejsza kość człowieka?|Strzemiączko
Jaki narząd wytwarza insulinę?|Trzustka
Jaki narząd wytwarza żółć?|Wątroba
Jaki narząd filtruje krew i wytwarza mocz?|Nerka|Nerki
Który narząd pompuje krew?|Serce
Jak nazywa się kolorowa część oka?|Tęczówka
Jak nazywają się czerwone krwinki?|Erytrocyty|Erytrocyt
Jak nazywają się białe krwinki?|Leukocyty|Leukocyt
Jakiego związku chemicznego jest najwięcej w ciele człowieka?|Woda|Wody
Brak której witaminy powoduje szkorbut?|C|Witamina C|witaminy C
Która witamina powstaje w skórze pod wpływem słońca?|D|Witamina D|D3|Witamina D3
Jak nazywa się barwnik nadający kolor skórze?|Melanina
Jak nazywa się barwnik nadający roślinom zielony kolor?|Chlorofil
Jak nazywa się proces, w którym rośliny wytwarzają cukier dzięki światłu?|Fotosynteza
Jaki gaz pochłaniają rośliny w fotosyntezie?|Dwutlenek węgla|CO2
Jakie zwierzę jest największe na Ziemi?|Płetwal błękitny|Wieloryb|Płetwal
Jakie zwierzę lądowe jest największe?|Słoń|Słoń afrykański
Jakie zwierzę lądowe jest najszybsze?|Gepard
Jakie zwierzę jest najwyższe?|Żyrafa
Jaki ptak jest największy na świecie?|Struś
Jaki ptak jest najmniejszy na świecie?|Koliber|Koliberek hawański
Jaki ssak potrafi aktywnie latać?|Nietoperz
Ile nóg ma pająk?|8
Ile nóg ma owad?|6
Ile ramion ma ośmiornica?|8
Ile serc ma ośmiornica?|3
Ile garbów ma dromader?|1
Ile garbów ma baktrian?|2
Czym żywi się koala?|Eukaliptus|Liście eukaliptusa|Eukaliptusem|liśćmi eukaliptusa
Czym żywi się panda wielka?|Bambus|Bambusem|Pędy bambusa
Jak nazywa się samica psa?|Suka|Suczka
Jak nazywa się samiec kozy?|Kozioł|Cap
Jak nazywa się samiec owcy?|Baran|Tryk
Jak nazywa się samiec kaczki?|Kaczor
Jak nazywa się samiec gęsi?|Gąsior
Jak nazywa się samica konia?|Klacz|Kobyła
Jak nazywa się samica dzika?|Locha
Jak nazywa się samica jelenia?|Łania
Jak nazywa się młode konia?|Źrebię|Źrebak
Jak nazywa się młode krowy?|Cielę|Cielak
Jak nazywa się młode owcy?|Jagnię
Jak nazywa się młode żaby?|Kijanka
Jak nazywa się dom bobra?|Żeremie|Żeremia
Jak nazywa się dom niedźwiedzia, w którym zimuje?|Gawra
Jak nazywa się nora lisa?|Jama|Nora|Lisia jama
Jakie zwierzę zmienia barwę skóry i ma długi, lepki język?|Kameleon
Jaki ptak podrzuca jaja do cudzych gniazd?|Kukułka
Jaki ptak jest symbolem mądrości?|Sowa
Jaki ptak jest w godle Polski?|Orzeł|Bielik|Orzeł biały
Jaki ptak wykuwa dziuple dziobem?|Dzięcioł
Jaki ptak przynosi dzieci według wierzeń?|Bocian
Jaki czarno-biały ptak nielot żyje na Antarktydzie?|Pingwin
Jaki australijski ssak składa jaja i ma dziób podobny do kaczego?|Dziobak
Jaki torbacz jest symbolem Australii i skacze?|Kangur
Jakie zwierzę ma na głowie rosochate poroże i jest największym jeleniowatym?|Łoś
Jaki owad wytwarza miód?|Pszczoła
Jaki owad przenosi malarię?|Komar
Z jakiego drzewa pochodzą żołędzie?|Dąb|z dębu
Na jakim drzewie rosną kolczaste owoce z brązowymi nasionami, z których dzieci robią ludziki?|Kasztanowiec|Kasztan|na kasztanowcu
Jakie drzewo iglaste zrzuca igły na zimę w Polsce?|Modrzew
Jakie drzewo ma białą korę?|Brzoza
Jaki trujący grzyb bywa mylony z gąską i ma zielonkawy kapelusz?|Muchomor sromotnikowy|Muchomor zielonawy|Sromotnik
Z jakich owoców robi się rodzynki?|Winogrona|z winogron|Winogrono
Jaki owoc jest nadzieniem tradycyjnych knedli?|Śliwka|Śliwki|Śliwa
Jak nazywa się nauka o ptakach?|Ornitologia
Jak nazywa się nauka o owadach?|Entomologia
Jak nazywa się nauka o grzybach?|Mykologia|Mikologia
Jak nazywa się nauka o komórkach?|Cytologia
Kto stworzył teorię ewolucji drogą doboru naturalnego?|~Karol Darwin|Charles Darwin
Kto odkrył penicylinę?|~Alexander Fleming|Aleksander Fleming
Kto odkrył podstawowe prawa dziedziczenia, badając groszek?|~Gregor Mendel|Grzegorz Mendel
Jak nazywa się lekarz zajmujący się sercem?|Kardiolog
Jak nazywa się lekarz zajmujący się skórą?|Dermatolog
Jak nazywa się lekarz zajmujący się oczami?|Okulista|Oftalmolog
Jak nazywa się lekarz leczący dzieci?|Pediatra
Jak nazywa się lekarz zajmujący się uszami, nosem i gardłem?|Laryngolog|Otolaryngolog
Jaka grupa krwi jest nazywana uniwersalnym dawcą?|0|O|0 Rh-|0 minus
# Nauka i technika
Jaki pierwiastek ma symbol Fe?|Żelazo
Jaki pierwiastek ma symbol Au?|Złoto
Jaki pierwiastek ma symbol Ag?|Srebro
Jaki pierwiastek ma symbol Cu?|Miedź
Jaki pierwiastek ma symbol Pb?|Ołów
Jaki pierwiastek ma symbol Hg?|Rtęć
Jaki pierwiastek ma symbol Na?|Sód
Jaki pierwiastek ma symbol K?|Potas
Jaki pierwiastek ma symbol Sn?|Cyna
Jaki pierwiastek ma symbol W?|Wolfram
Jaki pierwiastek ma symbol Ca?|Wapń
Jaki pierwiastek ma symbol O?|Tlen
Jaki pierwiastek ma symbol N?|Azot
Jaki pierwiastek ma symbol C?|Węgiel
Jaki pierwiastek ma symbol He?|Hel
Jaki pierwiastek ma symbol Zn?|Cynk
Jaki pierwiastek jest najlżejszy?|Wodór
Jaki gaz stanowi większość powietrza?|Azot
Jaki metal jest ciekły w temperaturze pokojowej?|Rtęć
Jaki pierwiastek nazwano na cześć Polski?|Polon
Z jakiego pierwiastka zbudowany jest diament?|Węgiel|z węgla
Jaki jest wzór chemiczny wody?|H2O
Jak nazywa się potocznie chlorek sodu?|Sól|Sól kuchenna
Jaki minerał jest najtwardszy w skali Mohsa?|Diament
Jaki minerał jest najmiększy w skali Mohsa?|Talk
W jakiej temperaturze Celsjusza zamarza woda przy normalnym ciśnieniu?|0
W ilu stopniach Celsjusza wrze woda przy normalnym ciśnieniu?|100|sto stopni
Ile planet krąży wokół Słońca?|8
Która planeta leży najbliżej Słońca?|Merkury
Która planeta jest największa w Układzie Słonecznym?|Jowisz
Którą planetę nazywa się Czerwoną Planetą?|Mars
Która planeta słynie z najbardziej widocznych pierścieni?|Saturn
Która planeta leży najdalej od Słońca?|Neptun
Która planeta jest najgorętsza w Układzie Słonecznym?|Wenus
Jaki obiekt w 2006 roku przestał być uznawany za planetę?|Pluton
Jak nazywa się nasza galaktyka?|Droga Mleczna
Jaka gwiazda leży najbliżej Ziemi?|Słońce
W jakiej jednostce mierzy się siłę?|Niuton|Newton|w niutonach|N
W jakiej jednostce mierzy się moc?|Wat|w watach|W
W jakiej jednostce mierzy się napięcie elektryczne?|Wolt|w woltach|V
W jakiej jednostce mierzy się natężenie prądu?|Amper|w amperach|A
W jakiej jednostce mierzy się opór elektryczny?|Om|w omach
W jakiej jednostce mierzy się częstotliwość?|Herc|w hercach|Hz
W jakiej jednostce układu SI mierzy się ciśnienie?|Paskal|w paskalach|Pa
Jaki przyrząd mierzy ciśnienie atmosferyczne?|Barometr
Jaki przyrząd mierzy temperaturę?|Termometr
Jaki przyrząd wskazuje kierunki świata dzięki magnesowi?|Kompas|Busola
Jaki przyrząd rejestruje trzęsienia ziemi?|Sejsmograf|Sejsmometr
Kto sformułował prawo powszechnego ciążenia?|~Isaac Newton|Izaak Newton|Niuton
Kto stworzył teorię względności?|~Albert Einstein
Kto wynalazł dynamit i ufundował słynną nagrodę?|~Alfred Nobel
Kto odkrył rad i polon razem z mężem Piotrem?|~Maria Skłodowska-Curie|Skłodowska|Maria Skłodowska|Curie-Skłodowska
Ile Nagród Nobla dostała Maria Skłodowska-Curie?|2
Kto odkrył promienie X?|~Wilhelm Röntgen|Roentgen|Rentgen
Kto opatentował telefon w 1876 roku?|~Alexander Graham Bell
Kto w Europie wynalazł druk ruchomą czcionką?|~Johannes Gutenberg|Jan Gutenberg
Kto zawołał „Eureka!”?|Archimedes
Jak nazywali się bracia, którzy skonstruowali pierwszy udany samolot?|Wright|bracia Wright
Jak nazywał się polski wynalazca lampy naftowej?|~Ignacy Łukasiewicz
Kto założył firmę Microsoft razem z Paulem Allenem?|~Bill Gates
Kto założył firmę Apple razem ze Steve'em Wozniakiem?|~Steve Jobs
Kto stworzył Facebooka?|~Mark Zuckerberg
Jak nazywa się twórca jądra systemu Linux?|~Linus Torvalds
Jaka firma rozwija system Android?|Google
Jaka firma produkuje iPhone'y?|Apple
Jaka firma produkuje konsolę PlayStation?|Sony
Jaka firma produkuje konsolę Xbox?|Microsoft
Jaka firma stworzyła postać Mario?|Nintendo
Ile bitów ma bajt?|8
Jak rozwija się skrót WWW?|World Wide Web
Co oznacza litera „P” w skrócie PDF? Podaj angielskie słowo.|Portable
Jaki system liczbowy używa tylko cyfr 0 i 1?|Dwójkowy|Binarny
# Matematyka
Ile stopni ma kąt prosty?|90
Ile stopni ma kąt pełny?|360
Ile wynosi suma kątów w trójkącie?|180
Ile boków ma sześciokąt?|6
Ile boków ma dziesięciokąt?|10
Ile ścian ma sześcian?|6
Ile krawędzi ma sześcian?|12
Ile wierzchołków ma sześcian?|8
Ile to jest 7 razy 8?|56
Ile to jest 9 razy 6?|54
Ile to jest 12 razy 12?|144
Ile to jest 13 razy 13?|169
Ile to jest 15 razy 15?|225
Ile to jest 17 razy 3?|51
Ile to jest 25 razy 4?|100
Ile to jest 144 podzielone przez 12?|12
Ile to jest 1000 minus 333?|667
Ile to jest 2 do potęgi 10?|1024
Ile to jest 2 do potęgi 5?|32
Ile wynosi pierwiastek kwadratowy z 81?|9
Ile wynosi pierwiastek kwadratowy z 196?|14
Ile wynosi 20% z 150?|30
Ile wynosi 5 silnia?|120
Jaka jest najmniejsza liczba pierwsza?|2
Jaka jest następna liczba pierwsza po 7?|11
Ile sekund ma godzina?|3600
Ile minut ma doba?|1440
Ile godzin ma tydzień?|168
Ile dni ma rok przestępny?|366
Ile lat ma wiek?|100
Ile sztuk to tuzin?|12
Ile sztuk to kopa?|60
Ile sztuk to mendel?|15
Ile gramów ma dekagram?|10
Ile kilogramów ma tona?|1000
Ile metrów kwadratowych ma ar?|100
Ile zer ma milion zapisany cyframi?|6
Ile zer ma miliard zapisany cyframi?|9
Jaką liczbę oznacza rzymskie L?|50
Jaką liczbę oznacza rzymskie D?|500
Jaką liczbę oznacza rzymskie M?|1000
Jaką liczbę oznacza rzymskie XL?|40
Jak nazywa się wynik dodawania?|Suma
Jak nazywa się wynik odejmowania?|Różnica
Jak nazywa się wynik mnożenia?|Iloczyn
Jak nazywa się wynik dzielenia?|Iloraz
Jak nazywa się najdłuższy bok trójkąta prostokątnego?|Przeciwprostokątna
Jak nazywa się odcinek od środka okręgu do jego brzegu?|Promień
Jak nazywa się trójkąt o wszystkich bokach równych?|Równoboczny|Trójkąt równoboczny
Jakim greckim słowem nazywamy liczbę równą około 3,14?|Pi
# Literatura
Kto napisał „Pana Tadeusza”?|~Adam Mickiewicz
Kto napisał „Dziady”?|~Adam Mickiewicz
Kto napisał „Balladynę”?|~Juliusz Słowacki
Kto napisał „Kordiana”?|~Juliusz Słowacki
Kto napisał „Lalkę”?|~Bolesław Prus|Aleksander Głowacki
Kto napisał „Quo vadis”?|~Henryk Sienkiewicz
Kto napisał „Krzyżaków”?|~Henryk Sienkiewicz
Kto napisał „W pustyni i w puszczy”?|~Henryk Sienkiewicz
Kto napisał „Chłopów”?|~Władysław Reymont
Kto napisał „Wesele”?|~Stanisław Wyspiański
Kto napisał „Zemstę”?|~Aleksander Fredro
Kto napisał „Ferdydurke”?|~Witold Gombrowicz
Kto napisał „Solaris”?|~Stanisław Lem
Kto napisał „Przedwiośnie”?|~Stefan Żeromski
Kto napisał „Syzyfowe prace”?|~Stefan Żeromski
Kto napisał „Nad Niemnem”?|~Eliza Orzeszkowa
Kto napisał „Medaliony”?|~Zofia Nałkowska
Kto napisał „Inny świat”?|~Gustaw Herling-Grudziński|Herling|Grudziński
Kto napisał „Zdążyć przed Panem Bogiem”?|~Hanna Krall
Kto napisał „Kamienie na szaniec”?|~Aleksander Kamiński
Kto napisał „Akademię Pana Kleksa”?|~Jan Brzechwa
Kto napisał wiersz „Lokomotywa”?|~Julian Tuwim
Kto napisał „Króla Maciusia Pierwszego”?|~Janusz Korczak
Kto napisał cykl o wiedźminie Geralcie?|~Andrzej Sapkowski
Kto napisał „Księgi Jakubowe”?|~Olga Tokarczuk
Która polska poetka dostała Nobla w 1996 roku?|~Wisława Szymborska
Który polski poeta dostał Nobla w 1980 roku?|~Czesław Miłosz
Kto napisał „Romea i Julię”?|~William Shakespeare|Szekspir|William Szekspir
Kto napisał „Hamleta”?|~William Shakespeare|Szekspir|William Szekspir
Kto napisał „Don Kichota”?|~Miguel de Cervantes
Kto napisał „Boską komedię”?|Dante|Dante Alighieri|Alighieri
Kto napisał „Zbrodnię i karę”?|~Fiodor Dostojewski
Kto napisał „Wojnę i pokój”?|~Lew Tołstoj
Kto napisał „Mistrza i Małgorzatę”?|~Michaił Bułhakow
Kto napisał „Proces”?|~Franz Kafka
Kto napisał „Małego Księcia”?|~Antoine de Saint-Exupéry|Exupery|Saint-Exupery
Kto napisał „Rok 1984”?|~George Orwell
Kto napisał „Władcę Pierścieni”?|~John Tolkien|J.R.R. Tolkien
Kto napisał serię o Harrym Potterze?|~Joanne Rowling|J.K. Rowling
Kto napisał „Opowieści z Narnii”?|~Clive Lewis|C.S. Lewis
Kto napisał „Lśnienie”?|~Stephen King
Kto napisał „Robinsona Crusoe”?|~Daniel Defoe
Kto napisał „Opowieść wigilijną”?|~Charles Dickens|Karol Dickens
Kto napisał „Kubusia Puchatka”?|~Alan Milne|A.A. Milne
Kto napisał „Alicję w Krainie Czarów”?|~Lewis Carroll
Kto napisał „Anię z Zielonego Wzgórza”?|~Lucy Maud Montgomery
Kto napisał „Dzieci z Bullerbyn”?|~Astrid Lindgren
Kto napisał „Stary człowiek i morze”?|~Ernest Hemingway
Kto napisał „W 80 dni dookoła świata”?|~Juliusz Verne|Jules Verne
Kto napisał baśń „Królowa Śniegu”?|~Hans Christian Andersen
Kto napisał „Iliadę” i „Odyseję”?|Homer
Kto stworzył postać detektywa Herkulesa Poirota?|~Agatha Christie
Kto stworzył postać Sherlocka Holmesa?|~Arthur Conan Doyle|Conan Doyle|Artur Conan Doyle
Jak nazywał się pomocnik Sherlocka Holmesa?|~John Watson|doktor Watson
Jak miał na imię koń Don Kichota?|Rosynant
Jak nazywa się giermek Don Kichota?|~Sancho Pansa|Sancho
Jak nazywa się koń wiedźmina Geralta?|Płotka
Jak ma na imię najlepszy przyjaciel Kubusia Puchatka, mały i różowy?|Prosiaczek
Jak ma na nazwisko Stanisław, bohater „Lalki”?|Wokulski
Jak miała na nazwisko Izabela z „Lalki”?|Łęcka
Do jakiego domu w Hogwarcie należał Harry Potter?|Gryffindor
Jak miała na imię siostra Balladyny?|Alina
Jak nazywa się pies Stasia i Nel z „W pustyni i w puszczy”?|Saba
Jak nazywał się słoń z „W pustyni i w puszczy”?|King
W jakim mieście rozgrywa się akcja „Romea i Julii”?|Werona|w Weronie
Jakie zwierzę oswoił Mały Książę?|Lis|Lisa
Jaki kwiat rósł na planecie Małego Księcia?|Róża
# Muzyka i sztuka
Kto namalował „Mona Lisę”?|Leonardo da Vinci|Leonardo|da Vinci
Kto namalował „Bitwę pod Grunwaldem”?|~Jan Matejko
Kto namalował „Gwiaździstą noc”?|~Vincent van Gogh
Kto namalował „Krzyk”?|~Edvard Munch
Kto namalował „Guernicę”?|~Pablo Picasso
Kto namalował „Szał uniesień”?|~Władysław Podkowiński
Kto namalował „Dziewczynę z perłą”?|~Jan Vermeer|Johannes Vermeer
Kto namalował „Narodziny Wenus”?|~Sandro Botticelli
Kto namalował miękkie zegary w „Trwałości pamięci”?|~Salvador Dalí
Kto namalował „Damę z gronostajem”?|Leonardo da Vinci|Leonardo|da Vinci
Kto namalował sklepienie Kaplicy Sykstyńskiej?|Michał Anioł|Michelangelo
Kto wyrzeźbił „Myśliciela”?|~Auguste Rodin
Kto zaprojektował Sagradę Familię?|~Antoni Gaudi
Kto wykonał ołtarz w kościele Mariackim w Krakowie?|~Wit Stwosz
W jakim muzeum wisi „Mona Lisa”?|Luwr|w Luwrze|Louvre
Jaki kolor powstaje ze zmieszania farby żółtej i niebieskiej?|Zielony
Jaki kolor powstaje ze zmieszania farby czerwonej i żółtej?|Pomarańczowy
Jaki kolor powstaje ze zmieszania farby czerwonej i niebieskiej?|Fioletowy|Fiolet|Purpurowy
Który polski kompozytor tworzył mazurki i polonezy i zmarł w Paryżu?|~Fryderyk Chopin|Szopen
Kto skomponował „Straszny dwór”?|~Stanisław Moniuszko
Kto skomponował „Odę do radości”?|~Ludwig van Beethoven
Kto skomponował „Cztery pory roku”?|~Antonio Vivaldi
Kto skomponował „Czarodziejski flet”?|~Wolfgang Amadeus Mozart
Kto skomponował „Jezioro łabędzie”?|~Piotr Czajkowski
Kto skomponował „Toccatę i fugę d-moll”?|~Jan Sebastian Bach|Johann Sebastian Bach
Kto napisał słowa polskiego hymnu?|~Józef Wybicki
Ile strun ma klasyczna gitara?|6
Ile strun mają skrzypce?|4
Ile klawiszy ma standardowy fortepian?|88
Ile linii ma pięciolinia?|5
Jak nazywa się najwyższy głos kobiecy?|Sopran
Jak nazywa się najniższy głos męski?|Bas
Z jakiego miasta pochodził zespół The Beatles?|Liverpool|z Liverpoolu
Kto był wokalistą zespołu Queen?|~Freddie Mercury|Merkury
Kogo nazywano królem popu?|~Michael Jackson
Kogo nazywano królem rock and rolla?|~Elvis Presley
Jaki zespół nagrał „Dancing Queen” i „Waterloo”?|ABBA
Jaki zespół nagrał „Another Brick in the Wall”?|Pink Floyd
Jaki zespół nagrał „Smells Like Teen Spirit”?|Nirvana
Jaki zespół nagrał „Nothing Else Matters”?|Metallica
Kto zaśpiewał „Dziwny jest ten świat”?|~Czesław Niemen
Kto zaśpiewał „Małgośkę”?|~Maryla Rodowicz
Kto był wokalistą zespołu Dżem?|~Ryszard Riedel|Rysiek Riedel
Kto był wieloletnim wokalistą Perfectu?|~Grzegorz Markowski
Jaki zespół nagrał „Autobiografię”?|Perfect
Jaki zespół nagrał „Whisky”?|Dżem
Jaki zespół nagrał „Jolkę, Jolkę”?|Budka Suflera
Kto śpiewa „Shape of You”?|~Ed Sheeran
Kto śpiewa „Rolling in the Deep”?|Adele
Kto śpiewa „Bad Guy” z 2019 roku?|~Billie Eilish
Kto śpiewa „Shake It Off”?|~Taylor Swift
Jaki kraj wygrał Eurowizję w 1974 roku dzięki ABBIE?|Szwecja
Na jakim instrumencie grał Louis Armstrong?|Trąbka|na trąbce
Na jakim instrumencie grał Ignacy Jan Paderewski?|Fortepian|na fortepianie|Pianino
Na jakim instrumencie grał Jimi Hendrix?|Gitara|na gitarze
# Film, seriale i gry
Kto wyreżyserował „Listę Schindlera”?|~Steven Spielberg
Kto wyreżyserował „Pianistę”?|~Roman Polański
Kto wyreżyserował „Titanica”?|~James Cameron
Kto wyreżyserował „Pulp Fiction”?|~Quentin Tarantino
Kto wyreżyserował „Incepcję”?|~Christopher Nolan
Kto wyreżyserował „Psychozę” z 1960 roku?|~Alfred Hitchcock
Kto wyreżyserował „Człowieka z marmuru”?|~Andrzej Wajda
Kto wyreżyserował „Seksmisję”?|~Juliusz Machulski
Kto wyreżyserował „Misia”?|~Stanisław Bareja
Kto wyreżyserował „Idę”, nagrodzoną Oscarem?|~Paweł Pawlikowski
Kto zagrał Jacka w „Titanicu”?|~Leonardo DiCaprio|di Caprio
Kto zagrał Forresta Gumpa?|~Tom Hanks
Kto zagrał Neo w „Matriksie”?|~Keanu Reeves
Kto zagrał Terminatora?|~Arnold Schwarzenegger
Kto zagrał Jacka Sparrowa?|~Johnny Depp
Kto zagrał Harry'ego Pottera?|~Daniel Radcliffe
Kto grał Rocky'ego Balboę?|~Sylvester Stallone
Kto zagrał Indianę Jonesa?|~Harrison Ford
Kto zagrał Iron Mana w filmach Marvela?|~Robert Downey Jr|Robert Downey|Downey
Kto zagrał Franza Maurera w „Psach”?|~Bogusław Linda
Kto zagrał Janosika w polskim serialu?|~Marek Perepeczko
Kto zagrał kapitana Klossa?|~Stanisław Mikulski
Jak nazywa się ojciec Luke'a Skywalkera?|~Darth Vader|Anakin Skywalker|Anakin|Lord Vader
Jak nazywa się zielony mistrz Jedi mówiący dziwnym szykiem?|Yoda
Jak ma na imię lwiątko, bohater „Króla Lwa”?|Simba
Jak nazywa się guziec z „Króla Lwa”?|Pumba
Jak ma na imię błazenek, którego szuka tata w filmie Pixara?|Nemo
Jak nazywa się zielony ogr z bagna?|Shrek
Jak ma na imię żona Shreka?|Fiona
Jak ma na imię kowboj z „Toy Story”?|Chudy|Woody
Jak ma na imię śnieżny bałwan z „Krainy lodu”?|Olaf
Jak nazywa się kot, który goni myszkę Jerry?|Tom
Jak nazywa się pies z „Czterech pancernych”?|Szarik
Jak nazywał się czołg czterech pancernych?|Rudy|Rudy 102
Jak ma na imię mąż Marge Simpson?|Homer
W jakim kolorze jest SpongeBob?|Żółty
W jakim podwodnym mieście mieszka SpongeBob?|Bikini Dolne
Jak nazywa się tajny agent o numerze 007?|~James Bond
Jak nazywa się miasto, którego broni Batman?|Gotham|Gotham City
Jak nazywa się planeta, z której pochodzi Superman?|Krypton
W jakim mieście stoi Żelazny Tron w „Grze o tron”?|Królewska Przystań
Jaki przedmiot musi zniszczyć Frodo?|Pierścień|Jedyny Pierścień
Jak nazywa się nauczyciel chemii z „Breaking Bad”?|~Walter White|Heisenberg
W jakim mieście mieszkają bohaterowie „Przyjaciół”?|Nowy Jork|w Nowym Jorku|New York
Jak ma na imię Kiepski, głowa rodziny ze „Świata według Kiepskich”?|Ferdynand|Ferdek
W jakiej wsi dzieje się serial „Ranczo”?|Wilkowyje|w Wilkowyjach
Jak nazywa się nagroda amerykańskiej Akademii Filmowej?|Oscar
W jakim francuskim mieście przyznaje się Złotą Palmę?|Cannes
Jakie studio stworzyło „Wiedźmina 3”?|CD Projekt Red|CD Projekt|CDPR
W jakiej grze buduje się świat z sześciennych bloków i walczy z creeperami?|Minecraft
Jak nazywa się żółty Pokémon Asha?|Pikachu
Jak nazywa się niebieski jeż z gier Segi?|Sonic
Jak nazywa się brat Mario?|Luigi
Jak nazywa się gra z opadającymi klockami stworzona przez Pażytnowa?|Tetris
Jakiego koloru jest duszek Blinky w grze Pac-Man?|Czerwony
W jakiej grze występuje archeolożka Lara Croft?|Tomb Raider
# Sport
Ilu zawodników jednej drużyny jest na boisku w piłce nożnej?|11
Ilu zawodników jednej drużyny jest na boisku w siatkówce halowej?|6
Ilu zawodników jednej drużyny jest na parkiecie w koszykówce?|5
Ilu zawodników jednej drużyny jest na boisku w piłce ręcznej, licząc bramkarza?|7
Ile minut trwa mecz piłki nożnej bez doliczonego czasu i dogrywki?|90
Ile kilometrów ma maraton, zaokrąglając do pełnych?|42
Ile kółek jest na fladze olimpijskiej?|5
Ile punktów daje rzut wolny w koszykówce?|1
Ile pól ma szachownica?|64
Ile pionków ma na początku jeden szachista?|8
Ile dołków ma pełne pole golfowe?|18
Co ile lat odbywają się letnie igrzyska olimpijskie?|4
W jakim państwie odbywały się starożytne igrzyska olimpijskie?|Grecja|w Grecji
W jakim mieście odbyły się pierwsze nowożytne igrzyska w 1896 roku?|Ateny|w Atenach
W jakim mieście odbyły się letnie igrzyska w 2012 roku?|Londyn|w Londynie
W jakim mieście odbyły się letnie igrzyska w 2016 roku?|Rio de Janeiro|Rio
W jakim mieście odbyły się letnie igrzyska w 2024 roku?|Paryż|w Paryżu
Jaki kraj wygrał piłkarskie mistrzostwa świata w 2018 roku?|Francja
Jaki kraj wygrał piłkarskie mistrzostwa świata w 2022 roku?|Argentyna
Jaki kraj wygrał piłkarskie mistrzostwa świata w 2014 roku?|Niemcy
Jaki kraj wygrał piłkarskie mistrzostwa świata w 2010 roku?|Hiszpania
Jaki kraj wygrał piłkarskie mistrzostwa świata w 2006 roku?|Włochy|Italia
Jaki kraj wygrał Euro 2016?|Portugalia
Z kim Polska organizowała Euro 2012?|Ukraina|z Ukrainą
Ile razy polscy piłkarze zajęli trzecie miejsce na mistrzostwach świata?|2
Kto był królem strzelców mundialu w 1974 roku?|~Grzegorz Lato
Kto był trenerem polskiej reprezentacji na igrzyskach 1972 i mundialu 1974?|~Kazimierz Górski
Który piłkarz strzelił Anglikom gola „ręką Boga” w 1986 roku?|~Diego Maradona
Z jakiego kraju pochodził Pelé?|Brazylia|z Brazylii
Z jakiego kraju pochodzi Cristiano Ronaldo?|Portugalia|z Portugalii
W jakim mieście gra klub Juventus?|Turyn|w Turynie
W jakim mieście gra klub Ajax?|Amsterdam|w Amsterdamie
W jakim mieście gra Legia?|Warszawa|w Warszawie
W jakim mieście gra Lech?|Poznań|w Poznaniu
W jakim mieście gra Jagiellonia?|Białystok|w Białymstoku
W jakim mieście gra Cracovia?|Kraków|w Krakowie
Który polski skoczek cztery razy zdobył Kryształową Kulę?|~Adam Małysz
Który polski skoczek zdobył dwa złote medale w Soczi w 2014 roku?|~Kamil Stoch
Która polska biegaczka narciarska wygrała bieg na 30 km w Vancouver?|~Justyna Kowalczyk|Justyna Kowalczyk-Tekieli
Który Polak jako pierwszy wygrał wyścig Formuły 1?|~Robert Kubica
Która polska tenisistka wygrała Roland Garros w 2020 roku?|~Iga Świątek
Która Polka trzy razy zdobyła olimpijskie złoto w rzucie młotem?|~Anita Włodarczyk
Który polski chodziarz zdobył cztery złote medale olimpijskie?|~Robert Korzeniowski
W jakim sporcie walczył Andrzej Gołota?|Boks|Boksie|Pięściarstwo
Kogo nazywano „The Greatest” i dawniej Cassius Clay?|~Muhammad Ali
Jaki koszykarz grał w Chicago Bulls z numerem 23?|~Michael Jordan
Jaki sprinter ustanowił rekord świata 9,58 s na 100 metrów?|~Usain Bolt
W jakim sporcie rywalizuje się o Puchar Stanleya?|Hokej|Hokej na lodzie|w hokeju
W jakiej dyscyplinie używa się lotki?|Badminton|Kometka|w badmintonie
W jakim sporcie wykonuje się home run?|Baseball|Bejsbol|w baseballu
W jakim sporcie istnieje pozycja libero z innym kolorem koszulki?|Siatkówka|w siatkówce
W jakim mieście rozgrywany jest Wimbledon?|Londyn|w Londynie
Jaki kolor ma koszulka lidera Tour de France?|Żółty|żółta
Jaki kolor kartki oznacza wykluczenie w piłce nożnej?|Czerwony|czerwona
Kto jako pierwszy zdobył Mount Everest razem z Tenzingiem Norgayem?|~Edmund Hillary
Który Polak jako drugi człowiek zdobył wszystkie ośmiotysięczniki?|~Jerzy Kukuczka
Ile jest na świecie ośmiotysięczników?|14
# Kuchnia i codzienność
Z jakiego kraju pochodzi pizza?|Włochy|z Włoch|Italia
Z jakiego kraju pochodzi sushi?|Japonia|z Japonii
Z jakiego kraju pochodzi feta?|Grecja|z Grecji
Z jakiego kraju pochodzi paella?|Hiszpania|z Hiszpanii
Z jakiego kraju pochodzi gulasz?|Węgry|z Węgier
Z jakiego kraju pochodzi ser gouda?|Holandia|z Holandii|Niderlandy
Z jakiego kraju pochodzi camembert?|Francja|z Francji
Z jakiego kraju pochodzi kimchi?|Korea|z Korei|Korea Południowa
Z jakiego warzywa robi się frytki?|Ziemniak|Ziemniaki|z ziemniaków|Kartofle
Z jakiego warzywa robi się kapuśniak?|Kapusta|z kapusty
Z jakiego warzywa robi się barszcz czerwony?|Burak|Buraki|z buraków
Z jakiego warzywa robi się mizerię?|Ogórek|Ogórki|z ogórków
Z jakiego owocu robi się guacamole?|Awokado|z awokado
Z jakich nasion strączkowych robi się hummus?|Ciecierzyca|z ciecierzycy|Cieciorka
Z jakiego zboża robi się popcorn?|Kukurydza|z kukurydzy
Z jakiego mleka robi się tradycyjny oscypek?|Owcze|z owczego|Owca
Z czego robi się tofu?|Soja|z soi|Mleko sojowe
Jaka przyprawa jest najdroższa na świecie?|Szafran
Co jest podstawą marcepanu?|Migdał|Migdały
Co jest głównym składnikiem piany na bezy oprócz cukru?|Białko|Białka|Białko jajka|Jajka
Jaki napój powstaje z palonych ziaren arabiki?|Kawa
Jaki alkohol jest składnikiem mojito?|Rum
Jaki alkohol robi się z agawy?|Tequila|Mezcal
Z jakiego miasta pochodzą rogale świętomarcińskie?|Poznań|z Poznania
Jak nazywają się kluski z dołkiem jedzone na Śląsku?|Śląskie|Kluski śląskie
Jaka jest waluta Japonii?|Jen
Jaka jest waluta Wielkiej Brytanii?|Funt|Funt szterling|Funt brytyjski
Jaka jest waluta Szwajcarii?|Frank|Frank szwajcarski
Jaka jest waluta Czech?|Korona|Korona czeska
Jaka jest waluta Węgier?|Forint
Jaka jest waluta Ukrainy?|Hrywna
Jaka jest waluta Rosji?|Rubel
Jaka jest waluta Indii?|Rupia
Jaki król jest na banknocie 10 zł?|Mieszko I|Mieszko
Jaki król jest na banknocie 20 zł?|Bolesław Chrobry|Chrobry|Bolesław I Chrobry
Jaki król jest na banknocie 50 zł?|Kazimierz Wielki|Kazimierz III Wielki
Jaki król jest na banknocie 100 zł?|Władysław Jagiełło|Władysław II Jagiełło|Jagiełło
Jaki król jest na banknocie 200 zł?|Zygmunt Stary|Zygmunt I Stary
Jaki król jest na banknocie 500 zł?|~Jan III Sobieski|Jan Sobieski
Ile kart ma pełna talia bez jokerów?|52
Ile oczek ma łącznie zwykła kostka do gry?|21
Jaki miesiąc ma najmniej dni?|Luty
Którego dnia miesiąca grudnia jest Wigilia?|24|24 grudnia
Którego dnia miesiąca grudnia są mikołajki?|6|6 grudnia
Jaki dzień tygodnia wypada przed Popielcem, zwany ostatkami lub śledzikiem?|Wtorek
Jaki numer alarmowy obowiązuje w całej Unii Europejskiej?|112
Jaki numer alarmowy ma w Polsce straż pożarna?|998
Jaki numer alarmowy ma w Polsce pogotowie?|999
Jaki numer alarmowy ma w Polsce policja?|997
Jaki kształt ma w Polsce znak STOP?|Ośmiokąt|Ośmiokątny
Jaki kolor ma kamień szlachetny szmaragd?|Zielony
Jaki kolor ma kamień szlachetny rubin?|Czerwony
Z jakiego kraju pochodzi marka IKEA?|Szwecja|ze Szwecji
Z jakiego kraju pochodzi marka Toyota?|Japonia|z Japonii
Z jakiego kraju pochodzi marka Volvo?|Szwecja|ze Szwecji
Z jakiego kraju pochodzi marka Škoda?|Czechy|z Czech
Z jakiego kraju pochodzi marka Samsung?|Korea Południowa|Korea|z Korei
Z jakiego kraju pochodzi marka LEGO?|Dania|z Danii
Z jakiego kraju pochodzi marka Ferrari?|Włochy|z Włoch|Italia
# Język i mitologia
Kto był najważniejszym bogiem greckim?|Zeus
Kto był greckim bogiem mórz?|Posejdon
Kto był greckim bogiem podziemi?|Hades
Kto był rzymskim bogiem wojny?|Mars
Kto był greckim bogiem wojny?|Ares
Kto był grecką boginią miłości?|Afrodyta
Kto był grecką boginią mądrości?|Atena
Kto był rzymską boginią miłości?|Wenus|Wenera
Kto był rzymskim odpowiednikiem Zeusa?|Jowisz|Jupiter
Kto był greckim bogiem wina?|Dionizos
Kto był posłańcem bogów greckich?|Hermes
Kto był żoną Zeusa?|Hera
Kto był nordyckim bogiem z młotem?|Thor|Tor
Kto był najważniejszym bogiem nordyckim i ojcem Thora?|Odyn|Odin
Kto był słowiańskim bogiem piorunów?|Perun
Kto w mitologii wykradł bogom ogień?|Prometeusz
Kto w mitologii bez końca wtaczał głaz pod górę?|Syzyf
Kto w mitologii wykonał dwanaście prac?|Herakles|Herkules
Kto w mitologii spadł, bo zbliżył się do Słońca na skrzydłach?|Ikar
Kto w mitologii zbudował labirynt na Krecie?|Dedal
Kto w mitologii zabił Minotaura?|Tezeusz
Kto w mitologii otworzył puszkę z nieszczęściami?|Pandora
Kto w mitologii dźwigał na barkach sklepienie nieba?|Atlas
Kto miał słabe miejsce w pięcie?|Achilles
Kto miał węże zamiast włosów i spojrzeniem zamieniał w kamień?|Meduza
Kto porwał Helenę i wywołał wojnę trojańską?|Parys
Ile głów miał Cerber?|3
Na jakiej górze mieszkali greccy bogowie?|Olimp|na Olimpie
Ile liter ma polski alfabet?|32
Ile przypadków ma język polski?|7
Który przypadek odpowiada na pytania „kto? co?”|Mianownik
Który przypadek odpowiada na pytania „kogo? czego?”|Dopełniacz
Który przypadek odpowiada na pytania „komu? czemu?”|Celownik
Który przypadek służy do zwracania się do kogoś?|Wołacz
Jak nazywa się wyraz o przeciwnym znaczeniu?|Antonim
Jak nazywa się wyraz o podobnym znaczeniu?|Synonim
Jak nazywa się wyraz czytany tak samo wspak, np. „kajak”?|Palindrom
Jak brzmi ostatnia litera greckiego alfabetu?|Omega
Jak brzmi pierwsza litera greckiego alfabetu?|Alfa
Co po angielsku znaczy „butterfly”?|Motyl
Co po niemiecku znaczy „Schmetterling”?|Motyl
Co po łacinie znaczy „carpe diem”? Dokończ: „chwytaj…”|Dzień|Chwytaj dzień
Jak po angielsku jest „wiewiórka”?|Squirrel
Jak po angielsku jest „jeż”?|Hedgehog
Jak po hiszpańsku jest „dziękuję”?|Gracias
Jak po francusku jest „dziękuję”?|Merci
Jak po włosku jest „dziękuję”?|Grazie
Dokończ przysłowie: „Gdzie kucharek sześć, tam nie ma co…”|jeść|tam nie ma co jeść
Dokończ przysłowie: „Bez pracy nie ma…”|kołaczy
Dokończ przysłowie: „Nie chwal dnia przed…”|zachodem|zachodem słońca
Dokończ przysłowie: „Kto pod kim dołki kopie, ten sam w nie…”|wpada
Dokończ przysłowie: „Niedaleko pada jabłko od…”|jabłoni
Dokończ przysłowie: „Darowanemu koniowi nie zagląda się w…”|zęby
Dokończ przysłowie: „Gdy kota nie ma, myszy…”|harcują|tańcują
Dokończ przysłowie: „Kto rano wstaje, temu Pan Bóg…”|daje
Dokończ przysłowie: „Mądry Polak po…”|szkodzie
Dokończ przysłowie: „Lepszy wróbel w garści niż gołąb na…”|dachu
Dokończ przysłowie: „Apetyt rośnie w miarę…”|jedzenia
Dokończ przysłowie: „Jaka praca, taka…”|płaca
Kto według Biblii zbudował arkę?|Noe
Kto według Biblii był pierwszym mężczyzną?|Adam
Kto według Biblii pokonał Goliata?|Dawid
Kto według Biblii zdradził Jezusa za 30 srebrników?|Judasz|Judasz Iskariota
Kto według Biblii wyprowadził Żydów z Egiptu?|Mojżesz
W jakim mieście według Biblii urodził się Jezus?|Betlejem|w Betlejem
Ile jest przykazań w Dekalogu?|10
Ile było plag egipskich?|10
`;
export const BANK = [];
let k = '';
for (const line of RAW.trim().split('\n')) {
  if (line.startsWith('# ')) { k = line.slice(2); continue; }
  const [t, ...a] = line.split('|');
  BANK.push({ t, a, k });
}
// Nazwy łatwe do pomylenia, których nie wolno potraktować jako literówki.
export const CONFUSABLE = 'Austria|Australia|Łotwa|Litwa|Słowacja|Słowenia|Iran|Irak|Mali|Malta|Niger|Nigeria|Gwinea|Gujana|Jordan|Jordania|Mołdawia|Mongolia|Indie|Indonezja|Korea|Kenia|Wisłok|Wisłoka|Wisła|Warta|Hannibal|Merkury|Mercury|Synonim|Antonim|Leukocyty|Erytrocyty|Homonim|Tulon|Turyn|Tuluza|Chlor|Chrom|Azot|Ozon|Kobalt|Bizmut|Selen|Stefan|Paragwaj|Urugwaj|Zambia|Gambia|Dominika|Szwecja|Szwajcaria|Kreta|Troja|Poznań|Rabat'.split('|');
