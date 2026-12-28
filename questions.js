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
# Geografia
Jak nazywa się stolica Hiszpanii?|Madryt
Jak nazywa się stolica Belgii?|Bruksela
Jak nazywa się stolica Holandii?|Amsterdam
Jak nazywa się stolica Szwajcarii?|Berno
Jak nazywa się stolica Ukrainy?|Kijów
Jak nazywa się stolica Bośni i Hercegowiny?|Sarajewo
Jak nazywa się stolica Czarnogóry?|Podgorica
Jak nazywa się stolica Macedonii Północnej?|Skopje
Jak nazywa się stolica Cypru?|Nikozja
Jak nazywa się stolica Chin?|Pekin
Jak nazywa się stolica Korei Południowej?|Seul
Jak nazywa się stolica Korei Północnej?|Pjongjang|Phenian
Jak nazywa się stolica Indii?|Nowe Delhi|Delhi|New Delhi
Jak nazywa się stolica Arabii Saudyjskiej?|Rijad
Jak nazywa się stolica Syrii?|Damaszek
Jak nazywa się stolica Libanu?|Bejrut
Jak nazywa się stolica Jordanii?|Amman
Jak nazywa się stolica Kataru?|Doha|Ad-Dauha
Jak nazywa się stolica Afganistanu?|Kabul
Jak nazywa się stolica Uzbekistanu?|Taszkent
Jak nazywa się stolica Bangladeszu?|Dhaka|Dakka
Jak nazywa się stolica Malezji?|Kuala Lumpur
Jak nazywa się stolica Kambodży?|Phnom Penh
Jak nazywa się stolica Laosu?|Wientian|Vientiane
Jak nazywa się stolica Tunezji?|Tunis
Jak nazywa się stolica Algierii?|Algier
Jak nazywa się stolica Libii?|Trypolis
Jak nazywa się stolica Sudanu?|Chartum
Jak nazywa się stolica Ghany?|Akra
Jak nazywa się stolica Senegalu?|Dakar
Jak nazywa się stolica Nigerii?|Abudża
Jak nazywa się stolica Madagaskaru?|Antananarywa|Antananarivo
Jak nazywa się stolica Angoli?|Luanda
Jak nazywa się stolica Ugandy?|Kampala
Jak nazywa się stolica Meksyku?|Meksyk|Mexico City|Miasto Meksyk
Jak nazywa się stolica Chile?|Santiago|Santiago de Chile
Jak nazywa się stolica Ekwadoru?|Quito
Jak nazywa się stolica Paragwaju?|Asuncion
Jak nazywa się stolica Panamy?|Panama
Jak nazywa się stolica Kostaryki?|San Jose
Jak nazywa się stolica Jamajki?|Kingston
Jak nazywa się stolica Haiti?|Port-au-Prince
Jak nazywa się stolica Szkocji?|Edynburg
Jak nazywa się stolica Walii?|Cardiff
Jak nazywa się stolica Irlandii Północnej?|Belfast
Jakie miasto jest stolicą stanu Kalifornia?|Sacramento
Jakie miasto jest stolicą Hawajów?|Honolulu
Jakie miasto jest stolicą Bawarii?|Monachium
Jakie miasto jest stolicą Katalonii?|Barcelona
Jakie miasto jest stolicą Andaluzji?|Sewilla
Jakie miasto jest stolicą Sycylii?|Palermo
Jakie miasto jest stolicą województwa dolnośląskiego?|Wrocław
Jakie miasto jest stolicą województwa wielkopolskiego?|Poznań
Jakie miasto jest stolicą województwa małopolskiego?|Kraków
Jakie miasto jest stolicą województwa lubelskiego?|Lublin
Jakie miasto jest stolicą województwa pomorskiego?|Gdańsk
Jakie miasto jest stolicą województwa mazowieckiego?|Warszawa
Nad jaką rzeką leży Budapeszt?|Dunaj|nad Dunajem
Nad jaką rzeką leży Bydgoszcz?|Brda|nad Brdą
Nad jaką rzeką leży Lublin?|Bystrzyca|nad Bystrzycą
Nad jaką rzeką leży Hamburg?|Łaba|nad Łabą
Nad jaką rzeką leży Bagdad?|Tygrys|nad Tygrysem
Nad jaką rzeką leży Kolonia?|Ren|nad Renem
Nad jaką rzeką leży Kijów?|Dniepr|nad Dnieprem
Nad jaką rzeką leży Lizbona?|Tag|nad Tagiem
Nad jaką rzeką leży Florencja?|Arno
Nad jaką rzeką leży Berlin?|Sprewa|nad Sprewą
Jaka rzeka jest najdłuższa w Europie?|Wołga
Jaka rzeka jest druga pod względem długości w Polsce?|Odra
Jaka rzeka płynie przez Wielki Kanion?|Kolorado
Jaka rzeka płynie przez Amazonię?|Amazonka
Jaka rzeka jest najdłuższa we Francji?|Loara
Jaka rzeka jest uważana za świętą w hinduizmie?|Ganges
Jaka rzeka wypływa w Bieszczadach i płynie przez Solinę?|San
Jaka górska rzeka słynie ze spływu tratwami w Pieninach?|Dunajec
W jakim państwie leży jezioro Balaton?|Węgry|na Węgrzech
W jakim państwie leży Neapol?|Włochy|we Włoszech|Italia
W jakim państwie leży Marsylia?|Francja|we Francji
W jakim państwie leży Casablanca?|Maroko|w Maroku
W jakim państwie leży Odessa, port nad Morzem Czarnym?|Ukraina|na Ukrainie
W jakim państwie leży Brno?|Czechy|w Czechach
W jakim państwie leży Koszyce?|Słowacja|na Słowacji
W jakim państwie leży Antwerpia?|Belgia|w Belgii
W jakim państwie leży Göteborg?|Szwecja|w Szwecji
W jakim państwie leży Bergen?|Norwegia|w Norwegii
W jakim państwie leży Kioto?|Japonia|w Japonii
W jakim państwie leży Bombaj?|Indie|w Indiach
W jakim państwie leży Karaczi?|Pakistan|w Pakistanie
W jakim państwie leży Cancún?|Meksyk|w Meksyku
W jakim państwie leży Toronto?|Kanada|w Kanadzie
W jakim państwie leży Sydney?|Australia|w Australii
W jakim państwie leży Kapsztad?|RPA|Republika Południowej Afryki|w RPA
W jakim państwie leży Tadż Mahal?|Indie|w Indiach
W jakim państwie leży Czarnobyl?|Ukraina|na Ukrainie
W jakim państwie leży góra Fudżi?|Japonia|w Japonii
W jakim państwie leży Transylwania?|Rumunia|w Rumunii
W jakim państwie leży Kapadocja?|Turcja|w Turcji
W jakim państwie leży szczyt Triglav?|Słowenia|w Słowenii
W jakim państwie znajdują się Meteory, klasztory na skałach?|Grecja|w Grecji
Do jakiego państwa należy Madera?|Portugalia|do Portugalii
Do jakiego państwa należy Teneryfa?|Hiszpania|do Hiszpanii
Do jakiego państwa należy Bali?|Indonezja|do Indonezji
Do jakiego państwa należy Zanzibar?|Tanzania|do Tanzanii
Do jakiego państwa należy Grenlandia?|Dania|do Danii
Do jakiego państwa należy Sardynia?|Włochy|do Włoch|Italia
Do jakiego państwa należy Wyspa Wielkanocna?|Chile|do Chile
Do jakiego państwa należy Rodos?|Grecja|do Grecji
Do jakiego państwa należy Bornholm?|Dania|do Danii
Do jakiego państwa należą wyspy Galapagos?|Ekwador|do Ekwadoru
Jak nazywa się największa polska wyspa w całości należąca do Polski?|Wolin
Na jakiej wyspie leży polska część Świnoujścia z główną plażą?|Uznam|na Uznamie
Jak nazywa się półwysep z miejscowościami Jastarnia i Jurata?|Hel|Helski|Półwysep Helski|Mierzeja Helska
Jak nazywa się najniższy naturalny punkt lądu na Ziemi, słone jezioro na Bliskim Wschodzie?|Morze Martwe|Martwe
Jak nazywa się najwyższy wodospad świata?|Salto Angel|Angel|Salto del Angel
Jak nazywa się słynny wodospad na granicy USA i Kanady?|Niagara
Jak nazywa się słynny wodospad na granicy Zambii i Zimbabwe?|Wodospady Wiktorii|Wiktorii|Wiktoria|Wodospad Wiktorii
Jak nazywa się najwyższy szczyt Alp?|Mont Blanc
Jak nazywa się najwyższy szczyt Kaukazu?|Elbrus
Jak nazywa się najwyższy szczyt Niemiec?|Zugspitze
Jak nazywa się najwyższy szczyt Hiszpanii, na Teneryfie?|Teide
Jak nazywa się drugi pod względem wysokości szczyt świata?|K2
Jakie góry są najwyższe na świecie?|Himalaje
Jaki łańcuch górski jest najdłuższy na lądzie?|Andy
W jakich górach leżą Rysy?|Tatry|w Tatrach
W jakich górach leży Karpacz?|Karkonosze|w Karkonoszach|Sudety
W jakich górach leży Tarnica?|Bieszczady|w Bieszczadach
Jak nazywa się największe jezioro Afryki?|Wiktorii|Jezioro Wiktorii|Wiktoria
Jak nazywa się największe jezioro na świecie, zwane morzem?|Kaspijskie|Morze Kaspijskie
Jak nazywa się pustynia w Chile uznawana za najsuchszą?|Atakama
Jak nazywa się pustynia w Mongolii i Chinach?|Gobi
Jak nazywa się pustynia w Botswanie?|Kalahari
Jak nazywa się najmniejszy kontynent?|Australia
Jak nazywa się największy kontynent?|Azja
Jak nazywa się najzimniejszy kontynent?|Antarktyda
Jak nazywa się najmniejszy ocean?|Arktyczny|Ocean Arktyczny
Jaki równoleżnik dzieli Ziemię na półkulę północną i południową?|Równik
Przez jaką londyńską dzielnicę przechodzi południk zerowy?|Greenwich
Jaki zwrotnik leży na północ od równika?|Raka|Zwrotnik Raka
Jaki zwrotnik leży na południe od równika?|Koziorożca|Zwrotnik Koziorożca
Z którym państwem Polska ma najkrótszą granicę lądową?|Litwa|z Litwą
Z jakim krajem Portugalia ma jedyną granicę lądową?|Hiszpania|z Hiszpanią
Z jakim krajem Dania ma granicę lądową na Półwyspie Jutlandzkim?|Niemcy|z Niemcami
Jaki kraj leży między Francją a Hiszpanią w Pirenejach?|Andora
Jaki kraj leży między Szwajcarią a Austrią?|Liechtenstein
Jaki kraj jest otoczony w całości przez RPA?|Lesotho
Jaki kraj otacza San Marino?|Włochy|Italia
Jaki kraj nazywa się krajem kwitnącej wiśni?|Japonia
Jaki kraj nazywa się krajem tysiąca jezior?|Finlandia
Jaki kraj nazywa się zieloną wyspą?|Irlandia
Jaki kraj słynie z fiordów i ma stolicę Oslo?|Norwegia
Jaki kraj słynie z tulipanów i wiatraków?|Holandia|Niderlandy
Jakie miasto nazywa się Wiecznym Miastem?|Rzym
Jakie miasto nazywa się Miastem Świateł lub miastem zakochanych?|Paryż
Jakie miasto nazywa się Wielkim Jabłkiem?|Nowy Jork|New York
Jakie włoskie miasto słynie z kanałów i gondoli?|Wenecja
Jakie amerykańskie miasto słynie z kasyn na pustyni?|Las Vegas
Jakie polskie miasto słynie z ulicy Piotrkowskiej?|Łódź
Jakie polskie miasto słynie z klasztoru na Jasnej Górze?|Częstochowa
Jakie polskie miasto nazywa się zimową stolicą Polski?|Zakopane
Jakie polskie miasto słynie z najdłuższego drewnianego molo w Europie?|Sopot
Jakie polskie miasto słynie z festiwalu piosenki w amfiteatrze nad Młynówką?|Opole
W jakim mieście stoi pomnik Neptuna na Długim Targu?|Gdańsk|w Gdańsku
W jakim mieście stoi Pałac Kultury i Nauki?|Warszawa|w Warszawie
W jakim mieście stoi Hala Stulecia?|Wrocław|we Wrocławiu
W jakim mieście stoi Big Ben?|Londyn|w Londynie
W jakim mieście stoi Akropol?|Ateny|w Atenach
W jakim mieście stoi wieża Burdż Chalifa?|Dubaj|w Dubaju
W jakim mieście znajduje się plac Czerwony?|Moskwa|w Moskwie
W jakim mieście znajduje się most Karola?|Praga|w Pradze
W jakim mieście znajduje się Alhambra?|Grenada|w Grenadzie|Granada
W jakim mieście znajduje się most Golden Gate?|San Francisco
W jakim mieście znajduje się pomnik Chrystusa Odkupiciela?|Rio de Janeiro|Rio
W jakim mieście znajduje się Hagia Sophia?|Stambuł|w Stambule|Istambuł
W jakim mieście znajduje się pałac Schönbrunn?|Wiedeń|w Wiedniu
W jakim mieście znajduje się Zamek Książąt Pomorskich?|Szczecin|w Szczecinie
Jaka kopalnia soli pod Krakowem jest na liście UNESCO?|Wieliczka
Jakie renesansowe miasto na Lubelszczyźnie założył Jan Zamoyski?|Zamość
Jaki język jest urzędowym językiem Argentyny?|Hiszpański
Jaki język jest urzędowym językiem Egiptu?|Arabski
Jaki język jest urzędowym językiem Izraela?|Hebrajski
Jaki himalajski kraj ma na fladze smoka?|Bhutan
Jaki kraj ma flagę z jedną wielką gwiazdą Dawida?|Izrael
Jaki kraj ma na fladze półksiężyc i gwiazdę na czerwonym tle i leży nad Bosforem?|Turcja
Jaki kolor ma górny pas flagi Polski?|Biały|biała
Jaki kolor ma środkowy pas flagi Francji?|Biały|biała
Jaki kolor ma górny pas flagi Niemiec?|Czarny|czarna
# Historia
W którym roku wybuchło powstanie kościuszkowskie?|1794
W którym roku był drugi rozbiór Polski?|1793
W którym roku doszło do zjazdu gnieźnieńskiego?|1000
W którym roku koronowano Bolesława Chrobrego?|1025
W którym roku powstał Uniwersytet w Krakowie?|1364
W którym roku wybuchło powstanie w getcie warszawskim?|1943
W którym roku powstała „Solidarność”?|1980
W którym roku odbyły się częściowo wolne wybory do Sejmu kontraktowego?|1989
W którym roku doszło do przewrotu majowego Piłsudskiego?|1926
W którym roku zakończyła się I wojna światowa?|1918
W którym roku wybuchła rewolucja październikowa?|1917
W którym roku Stany Zjednoczone ogłosiły niepodległość?|1776
W którym roku odbyła się bitwa pod Waterloo?|1815
W którym roku odbyła się bitwa pod Hastings?|1066
W którym roku upadł Konstantynopol?|1453
W którym roku alianci wylądowali w Normandii?|1944
W którym roku Japonia zaatakowała Pearl Harbor?|1941
W którym roku zginął prezydent Kennedy?|1963
W którym roku doszło do zamachów na World Trade Center?|2001
W którym roku Gagarin poleciał w kosmos?|1961
W którym roku zmarł Jan Paweł II?|2005
W którym roku zmarł Józef Stalin?|1953
W którym roku zmarł Józef Piłsudski?|1935
W którym roku Luter ogłosił 95 tez?|1517
W którym roku doszło do katastrofy smoleńskiej?|2010
W którym roku odbyła się koronacja Napoleona na cesarza?|1804
W którym roku wybuchło powstanie wielkopolskie?|1918
Kto dowodził Legionami Polskimi we Włoszech i jest w polskim hymnie?|~Jan Henryk Dąbrowski
Kto był Naczelnikiem Państwa po odzyskaniu niepodległości w 1918 roku?|~Józef Piłsudski
Kto ogłosił w Polsce stan wojenny?|~Wojciech Jaruzelski
Który pianista był premierem Polski w 1919 roku?|~Ignacy Jan Paderewski
Kto zbudował port w Gdyni jako minister II RP?|~Eugeniusz Kwiatkowski
Kto był ostatnim z dynastii Jagiellonów na polskim tronie?|Zygmunt August|Zygmunt II August
Kto był pierwszym królem elekcyjnym Polski?|Henryk Walezy|Walezy
Który król Polski pochodził z Siedmiogrodu i wojował z Iwanem Groźnym?|~Stefan Batory
Która królowa Polski, żona Jagiełły, została ogłoszona świętą?|Jadwiga|Jadwiga Andegaweńska
Która włoska księżniczka była żoną Zygmunta Starego?|Bona|Bona Sforza
Jak nazywała się ukochana żona Jana III Sobieskiego?|Marysieńka|Maria Kazimiera
Który książę podzielił Polskę między synów w testamencie z 1138 roku?|Bolesław Krzywousty|Krzywousty|Bolesław III Krzywousty
Kto bronił Jasnej Góry przed Szwedami jako przeor?|~Augustyn Kordecki
Jak nazywano najazd Szwedów na Polskę w XVII wieku?|Potop|Potop szwedzki
Kto przewodził powstaniu kozackiemu z 1648 roku?|~Bohdan Chmielnicki
Który hetman wygrał bitwę pod Kircholmem?|~Jan Karol Chodkiewicz
Który generał dowodził polskim korpusem pod Monte Cassino?|~Władysław Anders
Jak nazywał się niedźwiedź, który służył w armii Andersa?|Wojtek
Kto był premierem polskiego rządu na uchodźstwie i zginął w Gibraltarze?|~Władysław Sikorski
Kto uratował około 2500 dzieci z warszawskiego getta jako „Jolanta”?|~Irena Sendlerowa|Irena Sendler
Kto dobrowolnie trafił do Auschwitz, by zorganizować tam ruch oporu?|~Witold Pilecki
Który święty oddał życie za współwięźnia w Auschwitz?|~Maksymilian Kolbe
Na jakim półwyspie w Gdańsku padły pierwsze strzały II wojny światowej?|Westerplatte
Jak miał na imię dowódca Westerplatte, major Sucharski?|Henryk
W jakiej miejscowości NKWD zamordowało polskich oficerów w 1940 roku?|Katyń|w Katyniu
W jakim niemieckim mieście sądzono zbrodniarzy hitlerowskich po wojnie?|Norymberga|w Norymberdze
Nad jaką rzeką leży Stalingrad, dziś Wołgograd?|Wołga|nad Wołgą
Jak nazywał się niemiecki plan ataku na ZSRR w 1941 roku?|Barbarossa|Plan Barbarossa
Jak nazywała się tajna policja III Rzeszy?|Gestapo
Kto przewodził ZSRR podczas II wojny światowej?|~Józef Stalin
Kto był przywódcą Kuby po rewolucji 1959 roku?|~Fidel Castro
Kto był pierwszym przywódcą Chińskiej Republiki Ludowej?|Mao Zedong|Mao|Mao Tse-tung
Kto wygłosił przemówienie „I have a dream”?|~Martin Luther King
Kto był pierwszym czarnoskórym prezydentem USA?|~Barack Obama
Który prezydent USA ustąpił po aferze Watergate?|~Richard Nixon
Który prezydent USA był wcześniej aktorem?|~Ronald Reagan
Który prezydent USA kazał zrzucić bomby atomowe na Japonię?|~Harry Truman
Kto był kanclerzem, który zjednoczył Niemcy w 1871 roku?|~Otto von Bismarck
Która królowa brytyjska panowała 70 lat i zmarła w 2022 roku?|Elżbieta II|Elżbieta|Elżbieta druga
Który król Anglii miał sześć żon?|Henryk VIII|Henryk|Henryk ósmy
Którego francuskiego króla nazywano Królem Słońce?|Ludwik XIV|Ludwik|Ludwik czternasty
Która królowa Francji, żona Ludwika XVI, zginęła na gilotynie?|Maria Antonina
Która caryca Rosji uczestniczyła w rozbiorach Polski?|Katarzyna II|Katarzyna|Katarzyna Wielka
Który car założył Petersburg?|Piotr I|Piotr Wielki|Piotr
Jak nazywało się więzienie zdobyte przez lud Paryża 14 lipca 1789 roku?|Bastylia
Jak nazywa się urządzenie do ścinania głów z czasów rewolucji francuskiej?|Gilotyna
Kto był pierwszym cesarzem rzymskim?|Oktawian August|Oktawian|August
Który cesarz rzymski jest kojarzony z pożarem Rzymu w 64 roku?|Neron
Kto według legendy założył Rzym?|Romulus|Romulus i Remus
Jakie zwierzę wykarmiło Romulusa i Remusa?|Wilczyca|Wilk
Jak nazywała się stolica starożytnego imperium nad Eufratem, słynna z wiszących ogrodów?|Babilon
Jak nazywał się król Babilonu, który spisał słynny kodeks praw?|Hammurabi
Jak nazywali się władcy starożytnego Egiptu?|Faraonowie|Faraon
Jak nazywa się egipskie pismo obrazkowe?|Hieroglify|Hieroglificzne
Jak nazywa się najwyższa piramida w Gizie?|Cheopsa|Piramida Cheopsa|Cheops
Jak nazywa się lew z ludzką głową strzegący piramid?|Sfinks
Pod jakim greckim miastem Persowie przegrali w 490 roku p.n.e.?|Maraton|Marathon|pod Maratonem
Które greckie miasto-państwo słynęło z surowego wychowania żołnierzy?|Sparta
W którym mieście starożytnej Grecji narodziła się demokracja?|Ateny|w Atenach
Kto dowodził Spartanami pod Termopilami?|Leonidas
Jaki wenecki podróżnik opisał Chiny Kubilaj-chana?|~Marco Polo
Kto był wodzem i założycielem imperium mongolskiego?|Czyngis-chan|Dżyngis-chan|Temudżyn
Który konkwistador podbił Azteków?|~Hernan Cortez|Cortes
Który konkwistador podbił Inków?|~Francisco Pizarro
Od czyjego imienia pochodzi nazwa Ameryki?|~Amerigo Vespucci|Ameriga Vespucciego|Vespucciego
Jak nazywał się flagowy statek Kolumba?|Santa Maria
Kto wystąpił z 95 tezami w Wittenberdze?|~Marcin Luter|Martin Luther
Kto jako pierwszy dotarł na biegun południowy?|~Roald Amundsen
Kto jako pierwszy samotnie przeleciał Atlantyk bez lądowania?|~Charles Lindbergh
Kto był drugim człowiekiem na Księżycu?|~Buzz Aldrin
Kto był pierwszą kobietą w kosmosie?|~Walentina Tierieszkowa|Tereszkowa
Jak nazywała się misja, która zabrała ludzi na Księżyc w 1969 roku?|Apollo 11
Jaki amerykański prom kosmiczny wybuchł tuż po starcie w 1986 roku?|Challenger
# Biologia i człowiek
Ile zmysłów wymienia się tradycyjnie u człowieka?|5
Ile palców ma człowiek łącznie u rąk i nóg?|20
Ile kręgów szyjnych ma człowiek?|7
Ile kręgów szyjnych ma żyrafa?|7
Ile płuc ma człowiek?|2
Ile nerek ma zwykle człowiek?|2
Ile miesięcy trwa zwykle ciąża u człowieka, licząc w pełnych miesiącach?|9
Ile skrzydeł ma pszczoła?|4
Ile odnóży ma krab, licząc szczypce?|10
Jak nazywa się staw łączący udo z podudziem?|Kolano|Kolanowy
Jak nazywa się płaska kość na plecach, przy barku?|Łopatka
Jak nazywa się kość chroniąca mózg?|Czaszka
Jak nazywa się mięsień oddzielający klatkę piersiową od brzucha?|Przepona
Jak nazywa się największy mięsień pośladka?|Pośladkowy wielki|Mięsień pośladkowy wielki
Jak nazywa się najsilniejsze ścięgno człowieka, nad piętą?|Achillesa|Ścięgno Achillesa|Achilles
Jak nazywa się naczynie, które prowadzi krew z serca?|Tętnica
Jak nazywa się naczynie, które prowadzi krew do serca?|Żyła
Jak nazywa się największa tętnica człowieka?|Aorta
Jak nazywa się białko, które przenosi tlen we krwi?|Hemoglobina
Jak nazywają się płytki krwi?|Trombocyty|Trombocyt
Jak nazywa się przezroczysta przednia część oka?|Rogówka
Jak nazywa się wewnętrzna warstwa oka odbierająca światło?|Siatkówka
Jak nazywa się twarda, zewnętrzna warstwa zęba?|Szkliwo
Jak nazywa się najdłuższy odcinek jelita?|Cienkie|Jelito cienkie
Jak nazywa się mała kieszonka jelita, której zapalenie wymaga operacji?|Wyrostek robaczkowy|Wyrostek|Ślepa kiszka
Jaki narząd odpowiada za myślenie?|Mózg
W którym narządzie zachodzi wymiana tlenu z krwią?|Płuca|w płucach|Płuco
Jaki hormon obniża poziom cukru we krwi?|Insulina
Jaki hormon nazywa się hormonem walki i ucieczki?|Adrenalina
Jaki hormon reguluje sen?|Melatonina
Brak jakiego pierwiastka często powoduje anemię?|Żelazo|żelaza
Jaki pierwiastek buduje kości i jest obficie w mleku?|Wapń
Jaki narząd choruje przy zapaleniu typu A, B lub C?|Wątroba
Jak nazywa się choroba, w której organizm źle reguluje poziom cukru?|Cukrzyca
Jak nazywa się lęk przed pająkami?|Arachnofobia
Jak nazywa się lęk przed zamkniętymi pomieszczeniami?|Klaustrofobia
Jak nazywa się lęk wysokości?|Akrofobia
Jak nazywa się nauka o zwierzętach?|Zoologia
Jak nazywa się nauka o roślinach?|Botanika
Jak nazywa się nauka o budowie ciała?|Anatomia
Jak nazywa się nauka o dziedziczeniu?|Genetyka
Jak nazywa się nauka o rybach?|Ichtiologia
Jak nazywa się lekarz zajmujący się nerwami i mózgiem?|Neurolog
Jak nazywa się lekarz zajmujący się kośćmi i stawami?|Ortopeda
Jak nazywa się lekarz leczący nowotwory?|Onkolog
Jak nazywa się lekarz leczący zwierzęta?|Weterynarz
Jak nazywa się lekarz usypiający do operacji?|Anestezjolog
Jakie chromosomy płci ma zwykle mężczyzna?|XY
Jak miała na imię pierwsza sklonowana owca?|Dolly
Jakie zwierzę jest największym kotem na świecie?|Tygrys|Tygrys syberyjski
Jakie zwierzę nazywa się królem zwierząt?|Lew
Jakie zwierzę ma trąbę?|Słoń|Tapir
Jakie zwierzę słynie z czarno-białych pasów?|Zebra
Jakie zwierzę słynie z wolnego ruchu i wisi na drzewach w Ameryce Południowej?|Leniwiec
Jakie zwierzę zwija się w kolczastą kulę?|Jeż
Jakie zwierzę buduje tamy na rzekach?|Bóbr
Jakie zwierzę kopie kopce na trawniku?|Kret
Jakie zwierzę udaje martwe i pochodzi z Ameryki?|Opos
Jakie zwierzę rozpyla cuchnącą ciecz?|Skunks
Jaki gad nosi pancerz i żyje bardzo długo?|Żółw
Jaki jest jedyny jadowity wąż żyjący dziko w Polsce?|Żmija|Żmija zygzakowata
Jaka jest największa żyjąca jaszczurka?|Waran z Komodo|Waran|Smok z Komodo
Jaka ryba jest największa na świecie?|Rekin wielorybi
Jaka ryba potrafi nadymać się jak kula i zawiera truciznę?|Rozdymka|Fugu
Jaka ryba jest tradycyjnie jedzona w polską Wigilię?|Karp
Z ikry jakiej ryby robi się czarny kawior?|Jesiotr|z jesiotra|Bieługa
U jakiej ryby morskiej o końskiej głowie młode nosi samiec?|Konik morski|Pławikonik|u konika morskiego
Jaki ptak może obracać głowę o około 270 stopni?|Sowa
Jaki ptak jest symbolem pokoju?|Gołąb|Gołębica
Jaki ptak ma ogon z barwnymi „oczkami”?|Paw
Jaki ptak naśladuje ludzką mowę?|Papuga
Jaki różowy ptak stoi na jednej nodze?|Flaming
Jaki ptak nielot żyje w Nowej Zelandii i ma nazwę jak owoc?|Kiwi
Jaki wymarły ptak nielot żył na Mauritiusie?|Dodo|Dront dodo|Dront
Który ptak według przysłowia jeden wiosny nie czyni?|Jaskółka
Jaki owad ma czerwone skrzydła w czarne kropki?|Biedronka
Jaki owad zaczyna życie jako gąsienica?|Motyl|Ćma
Jaki owad świeci w ciemności?|Świetlik|Robaczek świętojański
Jaki pajęczak przenosi boreliozę?|Kleszcz
Jak nazywa się samica lisa?|Lisica|Liszka
Jak nazywa się samica wilka?|Wilczyca|Wadera
Jak nazywa się samica zająca?|Zajęczyca|Kocica
Jak nazywa się samiec świni?|Knur
Jak nazywa się samiec krowy?|Byk|Buhaj
Jak nazywa się samiec pszczoły?|Truteń
Jak nazywa się wykastrowany samiec konia?|Wałach
Jak nazywa się młode psa?|Szczenię|Szczeniak
Jak nazywa się młode świni?|Prosię|Prosiak
Jak nazywa się młode dzika?|Warchlak
Jak nazywa się młode kury?|Kurczę|Kurczak|Pisklę
Jak nazywa się młode kozy?|Koźlę
Jak nazywa się krzyżówka osła i klaczy?|Muł
Jak nazywa się stado wilków?|Wataha
Jak nazywa się stado pszczół opuszczające ul?|Rój
Jaka roślina łapie owady w liście jak w paszczę?|Muchołówka|Muchołówka amerykańska
Jakie drzewo jest najwyższe na świecie?|Sekwoja|Sekwoja wieczniezielona
Jaka roślina rośnie najszybciej i jest trawą?|Bambus
Z jakiej rośliny powstaje denim, czyli tkanina na dżinsy?|Bawełna|z bawełny
Z jakiego drzewa pozyskuje się korek?|Dąb korkowy|Dąb|z dębu
Z jakiego drzewa robi się syrop z liścia na fladze Kanady?|Klon|z klonu
Jaki żółty kwiat obraca się za słońcem i daje pestki?|Słonecznik
Jaki górski kwiat jest symbolem Tatr i Alp, biały i włochaty?|Szarotka
Jaka roślina na polach zakwita w maju na żółto i daje olej?|Rzepak
Jaki owad wytwarza jedwab?|Jedwabnik|Jedwabnik morwowy
# Nauka i technika
Jaki pierwiastek ma symbol H?|Wodór
Jaki pierwiastek ma symbol S?|Siarka
Jaki pierwiastek ma symbol P?|Fosfor
Jaki pierwiastek ma symbol Mg?|Magnez
Jaki pierwiastek ma symbol Al?|Glin|Aluminium
Jaki pierwiastek ma symbol Si?|Krzem
Jaki pierwiastek ma symbol Ni?|Nikiel
Jaki pierwiastek ma symbol Pt?|Platyna
Jaki pierwiastek ma symbol U?|Uran
Jaki pierwiastek ma symbol I?|Jod
Jaki pierwiastek ma symbol Cl?|Chlor
Jaki pierwiastek ma symbol F?|Fluor
Jaki pierwiastek ma symbol Ne?|Neon
Jaki pierwiastek ma symbol Ra?|Rad
Jaki pierwiastek ma symbol Mn?|Mangan
Jaki pierwiastek ma symbol Cr?|Chrom
Ile protonów ma atom wodoru?|1
Ile protonów ma atom węgla?|6
Jaka cząstka w atomie ma ładunek ujemny?|Elektron
Jaka cząstka w jądrze atomu nie ma ładunku?|Neutron
Jaka cząstka w jądrze atomu ma ładunek dodatni?|Proton
Jaki metal dodaje się do miedzi, żeby powstał brąz?|Cyna
Jaki metal dodaje się do miedzi, żeby powstał mosiądz?|Cynk
Jak nazywa się stop żelaza z węglem?|Stal|Żeliwo
Jaki gaz ma zapach po burzy i tworzy ochronną warstwę atmosfery?|Ozon
Jaki gaz nadaje napojom bąbelki?|Dwutlenek węgla|CO2
Jaki lekki gaz zmienia głos na piskliwy?|Hel
Jakie pH ma czysta woda?|7
Na jaki kolor papierek lakmusowy barwi się w kwasie?|Czerwony
Jak nazywa się przejście ze stanu ciekłego w gazowy?|Parowanie
Jak nazywa się przejście ze stanu stałego prosto w gazowy?|Sublimacja
Jak nazywa się przejście ze stanu stałego w ciekły?|Topnienie
Jak nazywa się przejście z gazu w ciecz?|Skraplanie|Kondensacja
Ile kolorów wymienia się tradycyjnie w tęczy?|7
Co jest szybsze: światło czy dźwięk?|Światło
Ile w przybliżeniu tysięcy kilometrów na sekundę leci światło?|300|300 tysięcy|300000
Ile minut w przybliżeniu leci światło ze Słońca na Ziemię?|8
Ile księżyców ma Mars?|2
Ile naturalnych księżyców ma Ziemia?|1
Jak nazywa się największy księżyc Saturna?|Tytan
Jak nazywa się jeden z księżyców Marsa, którego imię znaczy „strach”?|Fobos
Jaka planeta jest trzecia od Słońca?|Ziemia
Jaka planeta ma Wielką Czerwoną Plamę?|Jowisz
Jaka planeta krąży „na boku”, mocno przechylona?|Uran
Jaka kometa wraca co około 76 lat?|Halleya|Kometa Halleya|Halley
Jaki gwiazdozbiór zawiera Wielki Wóz?|Wielka Niedźwiedzica
Jaka gwiazda wskazuje północ?|Polarna|Gwiazda Polarna
Jak nazywa się zaćmienie, gdy Księżyc zasłania Słońce?|Zaćmienie Słońca|Słońca|Słoneczne
Jak nazywa się obiekt, z którego nie ucieka nawet światło?|Czarna dziura
Jak nazywa się teoria początku Wszechświata?|Wielki Wybuch|Big Bang|Teoria Wielkiego Wybuchu
Jak nazywa się sąsiednia duża galaktyka spiralna?|Andromeda|Galaktyka Andromedy
Jak nazywa się słynny teleskop kosmiczny wystrzelony w 1990 roku?|Hubble|Teleskop Hubble'a|Kosmiczny Teleskop Hubble'a
Jak nazywa się amerykańska agencja kosmiczna?|NASA
Jak nazywa się skrót europejskiej agencji kosmicznej?|ESA
Jak nazywa się firma kosmiczna Elona Muska?|SpaceX
Jak nazywa się firma Elona Muska produkująca auta elektryczne?|Tesla
W jakiej jednostce mierzy się energię w układzie SI?|Dżul|Joule|w dżulach|J
W jakiej jednostce mierzy się natężenie dźwięku na co dzień?|Decybel|Decybele|w decybelach|dB
W jakiej jednostce układu SI podaje się temperaturę?|Kelwin|w kelwinach|K
W jakiej jednostce mierzy się masę diamentów?|Karat|w karatach
Jaki przyrząd mierzy prędkość pojazdu?|Prędkościomierz|Szybkościomierz
Jaki przyrząd mierzy napięcie elektryczne?|Woltomierz
Jaki przyrząd mierzy natężenie prądu?|Amperomierz
Jaki przyrząd służy do oglądania bardzo małych obiektów?|Mikroskop
Jaki przyrząd służy do oglądania planet?|Teleskop|Luneta
Jaki przyrząd mierzy wilgotność powietrza?|Higrometr
Jaki przyrząd mierzy siłę wiatru?|Anemometr|Wiatromierz
Jaki przyrząd lekarz przykłada do klatki piersiowej?|Stetoskop|Słuchawki
Jaka skala opisuje siłę wiatru?|Beauforta|Skala Beauforta|Beaufort
Jaka skala opisuje siłę trzęsień ziemi, nazwana od Amerykanina?|Richtera|Skala Richtera|Richter
Kto wynalazł żarówkę nadającą się do masowego użytku?|~Thomas Edison
Kto był pionierem prądu przemiennego i dał nazwę marce aut?|~Nikola Tesla
Kto udoskonalił maszynę parową w XVIII wieku?|~James Watt
Kto wynalazł pierwszą baterię, zwaną stosem?|~Alessandro Volta
Kto stworzył układ okresowy pierwiastków?|~Dmitrij Mendelejew
Kto opracował szczepionkę przeciw wściekliźnie?|~Ludwik Pasteur|Louis Pasteur
Kto wprowadził szczepienie przeciw ospie?|~Edward Jenner
Kto odkrył cztery największe księżyce Jowisza?|Galileusz|Galileo Galilei|Galileo
Kto napisał „Krótką historię czasu”?|~Stephen Hawking
Kto założył firmę Amazon?|~Jeff Bezos
Kto złamał kody Enigmy w Bletchley Park i dał nazwę słynnemu testowi maszyn?|~Alan Turing
Jaka firma stworzyła system Windows?|Microsoft
Jaka firma jest właścicielem YouTube'a?|Google|Alphabet
Jaka firma stworzyła ChatGPT?|OpenAI
Jaki portal ma w logo białą literę „f” na niebieskim tle?|Facebook
Jakie angielskie słowo kryje się pod literą „U” w skrócie USB?|Universal
Jak nazywa się główny układ obliczeniowy komputera, w skrócie CPU?|Procesor
Jak nazywa się pamięć, która znika po wyłączeniu komputera?|RAM|Operacyjna|Pamięć operacyjna
Jaki język formatuje wygląd stron internetowych, w skrócie?|CSS
Jaki język programowania ma nazwę jak wąż?|Python
Jak nazywa się paliwo do silników wysokoprężnych?|Olej napędowy|Diesel|Ropa|ON
# Matematyka
Ile to jest 6 razy 7?|42
Ile to jest 8 razy 9?|72
Ile to jest 11 razy 11?|121
Ile to jest 14 razy 14?|196
Ile to jest 16 razy 16?|256
Ile to jest 18 razy 5?|90
Ile to jest 19 razy 3?|57
Ile to jest 24 razy 5?|120
Ile to jest 125 razy 8?|1000
Ile to jest 99 razy 3?|297
Ile to jest 45 plus 78?|123
Ile to jest 256 plus 144?|400
Ile to jest 500 minus 175?|325
Ile to jest 91 podzielone przez 7?|13
Ile to jest 225 podzielone przez 15?|15
Ile to jest 1000 podzielone przez 8?|125
Ile to jest 3 do potęgi 4?|81
Ile to jest 2 do potęgi 8?|256
Ile to jest 5 do potęgi 3?|125
Ile to jest 10 do potęgi 0?|1
Ile wynosi pierwiastek kwadratowy z 144?|12
Ile wynosi pierwiastek kwadratowy z 400?|20
Ile wynosi pierwiastek sześcienny z 27?|3
Ile wynosi 15% z 200?|30
Ile wynosi 25% z 80?|20
Ile wynosi 4 silnia?|24
Ile wynosi połowa z 250?|125
Ile wynosi jedna trzecia z 81?|27
Ile wynosi suma liczb od 1 do 10?|55
Ile wynosi suma liczb od 1 do 100?|5050
Ile wynosi 2 plus 2 razy 2?|6
Ile stopni ma kąt półpełny?|180
Ile stopni ma każdy kąt trójkąta równobocznego?|60
Ile wynosi suma kątów w czworokącie?|360
Ile przekątnych ma kwadrat?|2
Ile przekątnych ma pięciokąt foremny?|5
Ile boków ma ośmiokąt?|8
Ile boków ma dwunastokąt?|12
Ile osi symetrii ma kwadrat?|4
Ile ścian ma ostrosłup o podstawie kwadratu, licząc podstawę?|5
Ile minut ma kwadrans?|15
Ile sekund ma doba?|86400
Ile tygodni to 91 dni?|13
Ile lat ma dekada?|10
Ile lat ma tysiąclecie?|1000
Ile milimetrów ma metr?|1000
Ile centymetrów ma metr?|100
Ile metrów ma kilometr?|1000
Ile mililitrów ma litr?|1000
Ile kilogramów ma kwintal?|100
Ile arów ma hektar?|100
Jaką liczbę oznacza rzymskie C?|100
Jaką liczbę oznacza rzymskie IX?|9
Jaką liczbę oznacza rzymskie XC?|90
Jaką liczbę oznacza rzymskie XIV?|14
Jaka jest jedyna parzysta liczba pierwsza?|2
Jaka jest największa dwucyfrowa liczba pierwsza?|97
Jaka liczba następuje w ciągu 1, 1, 2, 3, 5, 8?|13
Jaka liczba następuje w ciągu 1, 4, 9, 16, 25?|36
Jaka liczba następuje w ciągu 3, 6, 12, 24?|48
Jak nazywa się czworokąt o czterech równych bokach i kątach prostych?|Kwadrat
Jak nazywa się czworokąt z jedną parą boków równoległych?|Trapez
Jak nazywa się kąt mniejszy niż 90 stopni?|Ostry|Kąt ostry
Jak nazywa się kąt między 90 a 180 stopni?|Rozwarty|Kąt rozwarty
Jak nazywa się najdłuższa cięciwa okręgu?|Średnica
Jak nazywa się trójkąt o dwóch bokach równych?|Równoramienny|Trójkąt równoramienny
Jak nazywa się liczba nad kreską ułamkową?|Licznik
Jak nazywa się liczba pod kreską ułamkową?|Mianownik
Czyje twierdzenie mówi, że a² + b² = c²?|Pitagorasa|Pitagoras|Twierdzenie Pitagorasa
# Literatura
Kto napisał „Potop” i „Ogniem i mieczem”?|~Henryk Sienkiewicz
Kto napisał „Konrada Wallenroda”?|~Adam Mickiewicz
Kto napisał „Nie-Boską komedię”?|~Zygmunt Krasiński
Kto napisał „Faraona”?|~Bolesław Prus|Głowacki
Kto napisał „Ludzi bezdomnych”?|~Stefan Żeromski
Kto napisał „Granicę”?|~Zofia Nałkowska
Kto napisał „Sklepy cynamonowe”?|~Bruno Schulz
Kto napisał „Tango”?|~Sławomir Mrożek
Kto napisał „Szewców”?|~Stanisław Ignacy Witkiewicz|Witkacy
Kto napisał „Moralność pani Dulskiej”?|~Gabriela Zapolska
Kto napisał „Świętoszka”?|Molier
Kto napisał „Skąpca”?|Molier
Kto napisał „Antygonę”?|Sofokles
Kto napisał „Makbeta”?|~William Shakespeare|Szekspir|William Szekspir
Kto napisał „Otella”?|~William Shakespeare|Szekspir|William Szekspir
Kto napisał „Cierpienia młodego Wertera”?|~Johann Wolfgang von Goethe
Kto napisał „Fausta”?|~Johann Wolfgang von Goethe
Kto napisał „Folwark zwierzęcy”?|~George Orwell
Kto napisał „Dżumę”?|~Albert Camus
Kto napisał „Nędzników”?|~Victor Hugo|Wiktor Hugo
Kto napisał „Trzech muszkieterów”?|~Aleksander Dumas|Alexandre Dumas
Kto napisał „Annę Kareninę”?|~Lew Tołstoj
Kto napisał „Hobbita”?|~John Tolkien|J.R.R. Tolkien
Kto napisał „Draculę”?|~Bram Stoker
Kto napisał „Frankensteina”?|~Mary Shelley
Kto napisał „Dumę i uprzedzenie”?|~Jane Austen
Kto napisał „Imię róży”?|~Umberto Eco
Kto napisał „Sto lat samotności”?|~Gabriel García Márquez
Kto napisał „Kod Leonarda da Vinci”?|~Dan Brown
Kto napisał „Igrzyska śmierci”?|~Suzanne Collins
Kto napisał „Grę o tron”?|~George Martin|George R.R. Martin
Kto napisał „Pippi Pończoszankę”?|~Astrid Lindgren
Kto napisał „Pinokia”?|~Carlo Collodi
Kto napisał „Przygody Tomka Sawyera”?|~Mark Twain
Kto napisał „Tajemniczy ogród”?|~Frances Hodgson Burnett
Kto napisał „Piotrusia Pana”?|~James Barrie|J.M. Barrie
Kto napisał „Księgę dżungli”?|~Rudyard Kipling
Kto napisał „20 000 mil podmorskiej żeglugi”?|~Juliusz Verne|Jules Verne
Kto napisał „Mikołajka” z rysunkami Sempégo?|~René Goscinny
Kto napisał wiersze „Kaczka-dziwaczka” i „Na straganie”?|~Jan Brzechwa
Kto napisał wiersz „Paweł i Gaweł”?|~Aleksander Fredro
Kto napisał „Ptasie radio” i „Rzepkę”?|~Julian Tuwim
Który biskup napisał bajki i satyrę „Żona modna”?|~Ignacy Krasicki
Kto napisał „Treny”?|~Jan Kochanowski
Kto jest nazywany ojcem literatury polskiej i pochodził z Nagłowic?|~Mikołaj Rej
Jak miała na imię córka, której Kochanowski poświęcił „Treny”?|Urszula|Urszulka
Pod jakim drzewem Kochanowski siadał w Czarnolesie?|Lipa|pod lipą
Jaki utwór zaczyna się od słów „Litwo! Ojczyzno moja!”?|Pan Tadeusz
Jak nazywa się dworek i wieś Sopliców w „Panu Tadeuszu”?|Soplicowo
Jak ma na imię ukochana Tadeusza w „Panu Tadeuszu”?|Zosia|Zofia
Jakiego instrumentu używał Jankiel?|Cymbały|cymbałów|na cymbałach
Jak nazywał się ksiądz, za którego podawał się Jacek Soplica?|Robak|Ksiądz Robak
Jak miała na imię ukochana Skrzetuskiego z „Ogniem i mieczem”?|Helena|Helena Kurcewiczówna|Kurcewiczówna
Jak miał na nazwisko Andrzej, bohater „Potopu”?|Kmicic
Jak miała na imię ukochana Kmicica?|Oleńka|Aleksandra
Jak nazywał się olbrzym ratujący Ligię na arenie w „Quo vadis”?|Ursus
Jak ma na nazwisko Cezary, bohater „Przedwiośnia”?|Baryka
Jak ma na imię młoda żona starego Boryny w „Chłopach”?|Jagna
Jak nazywa się wieś, w której toczy się akcja „Chłopów”?|Lipce
Na jakim instrumencie miał zagrać Jasiek w „Weselu”?|Róg|Złoty róg|na złotym rogu
Jaki owoc zbierały Alina i Balladyna?|Maliny|Malina
Jak nazywa się dyrektor Hogwartu z długą brodą?|~Albus Dumbledore
Jak nazywa się największy wróg Harry'ego Pottera?|Voldemort|Lord Voldemort|Tom Riddle
Jak ma na imię najlepszy przyjaciel Harry'ego, rudzielec?|Ron|Ron Weasley
Jak nazywa się sport uprawiany na miotłach w Harrym Potterze?|Quidditch|Kłidicz
Jak ma na imię sowa Harry'ego Pottera?|Hedwiga
Jak nazywa się czarodziej w „Hobbicie” i „Władcy Pierścieni”?|Gandalf
Jak nazywa się hobbit, bohater „Hobbita”?|Bilbo|Bilbo Baggins|Baggins
Jak nazywa się ukochana wiedźmina Geralta o fiołkowych oczach?|Yennefer
Jak nazywa się bard, przyjaciel Geralta?|Jaskier
Co najbardziej lubi jeść Kubuś Puchatek?|Miód|miodek
Jaki przyjaciel Kubusia Puchatka jest smutnym osiołkiem?|Kłapouchy
Jakiemu drewnianemu chłopcu rósł nos od kłamstwa?|Pinokio|Pinokiowi
Jak ma na imię dziewczynka, która zgubiła szklany pantofelek?|Kopciuszek
Ilu krasnoludków spotkała Królewna Śnieżka?|7
Ilu było rozbójników Ali Baby?|40
Jakim zawołaniem Ali Baba otwierał jaskinię?|Sezamie, otwórz się|Sezamie
# Muzyka i sztuka
Kto namalował „Hołd pruski”?|~Jan Matejko
Kto namalował „Stańczyka”?|~Jan Matejko
Kto namalował „Babie lato”?|~Józef Chełmoński
Kto namalował „Słoneczniki”?|~Vincent van Gogh
Kto namalował „Pocałunek” ze złotymi płatkami?|~Gustav Klimt
Kto namalował „Straż nocną”?|Rembrandt
Kto namalował „Szkołę ateńską”?|Rafael|Rafael Santi|Raffaello
Kto namalował „Ostatnią Wieczerzę” w Mediolanie?|Leonardo da Vinci|Leonardo|da Vinci
Kto namalował „Impresję, wschód słońca” i nenufary?|~Claude Monet
Kto tworzył obrazy z puszkami zupy Campbell?|~Andy Warhol
Jaka meksykańska malarka słynie z autoportretów i zrośniętych brwi?|~Frida Kahlo
Kto wyrzeźbił „Dawida” i „Pietę” watykańską?|Michał Anioł|Michelangelo
Któremu malarzowi brakowało ucha?|~Vincent van Gogh
Jak nazywa się muzeum sztuki w Madrycie na literę P?|Prado
Jak nazywa się słynna galeria sztuki we Florencji?|Uffizi
Jak nazywa się muzeum w Petersburgu w Pałacu Zimowym?|Ermitaż
Jak nazywa się malowanie na mokrym tynku?|Fresk
Jak nazywa się obraz z małych kolorowych kamyków?|Mozaika
Jak nazywa się obraz przedstawiający samego autora?|Autoportret
Jak nazywa się obraz przedstawiający przedmioty, np. owoce?|Martwa natura
Jak nazywa się japońska sztuka składania papieru?|Origami
Kto skomponował „Halkę”?|~Stanisław Moniuszko
Kto skomponował „Eine kleine Nachtmusik”?|~Wolfgang Amadeus Mozart
Kto skomponował „Dla Elizy”?|~Ludwig van Beethoven
Kto skomponował „Dziadka do orzechów”?|~Piotr Czajkowski
Kto skomponował „Nad pięknym modrym Dunajem”?|~Johann Strauss
Kto skomponował „Carmen”?|~Georges Bizet
Kto skomponował „Aidę” i „Traviatę”?|~Giuseppe Verdi
Kto skomponował „Bolero”?|~Maurice Ravel
Kto skomponował muzykę do „Gwiezdnych wojen”?|~John Williams
Który wielki kompozytor pod koniec życia był głuchy?|~Ludwig van Beethoven
W jakiej wsi urodził się Fryderyk Chopin?|Żelazowa Wola
Ile symfonii skomponował Beethoven?|9
Ile nut ma gama bez powtórzenia, od do do si?|7
Jak nazywa się klucz najczęściej stojący na początku pięciolinii?|Wiolinowy|Klucz wiolinowy
Jaki instrument ma czarne i białe klawisze i pedały?|Fortepian|Pianino
Jaki instrument dęty jest narodowym symbolem Szkocji?|Dudy|Kobza
Jaki instrument ma ruchomy suwak i należy do blaszanych?|Puzon
Jaki instrument wynalazł Belg Adolphe Sax?|Saksofon
Jaki instrument smyczkowy jest największy?|Kontrabas
Jaki instrument jest najmniejszy z rodziny smyczkowych?|Skrzypce
Ilu muzyków gra w kwartecie?|4
Ilu było Beatlesów?|4
Kto był Beatlesem zastrzelonym w Nowym Jorku w 1980 roku?|~John Lennon
Kto był perkusistą Beatlesów?|~Ringo Starr
Kto jest wokalistą The Rolling Stones?|~Mick Jagger
Kto był wokalistą Nirvany?|~Kurt Cobain
Kto jest wokalistą U2?|Bono
Kogo nazywa się królową popu, śpiewa „Like a Prayer”?|Madonna
Kto śpiewał „Imagine”?|~John Lennon
Kto śpiewał „No Woman, No Cry”?|~Bob Marley
Kto śpiewał „My Way”?|~Frank Sinatra
Kto śpiewał „I Will Always Love You” w filmie „Bodyguard”?|~Whitney Houston
Kto śpiewał „My Heart Will Go On”?|~Céline Dion
Kto śpiewał „Purple Rain”?|Prince
Kto śpiewał „Candle in the Wind”?|~Elton John
Kto śpiewał „Space Oddity”?|~David Bowie
Kto śpiewa „Poker Face”?|Lady Gaga
Kto śpiewa „Single Ladies”?|Beyoncé
Kto śpiewa „Umbrella”?|Rihanna
Kto śpiewa „Blinding Lights”?|The Weeknd|Weekend
Kto rapuje „Lose Yourself”?|Eminem
Jaki zespół nagrał „Bohemian Rhapsody”?|Queen
Jaki zespół nagrał „Stairway to Heaven”?|Led Zeppelin
Jaki zespół nagrał „Hotel California”?|Eagles|The Eagles
Jaki zespół nagrał „Highway to Hell”?|AC/DC|ACDC
Jaki zespół nagrał „Wind of Change”?|Scorpions
Jaki zespół nagrał „The Final Countdown”?|Europe
Jaki zespół nagrał „Smoke on the Water”?|Deep Purple
Jaki zespół nagrał „Yesterday”?|The Beatles|Beatles|Beatlesi
Jaki zespół nagrał „Viva la Vida”?|Coldplay
Jaki zespół nagrał „Kryzysową narzeczoną”?|Lady Pank
Jaki zespół nagrał „Czerwone korale”?|Brathanki
Jaki polski zespół nagrał „Biała flaga”?|Republika
Jaki polski zespół nagrał „Arahja”?|Kult
Jaki polski zespół nagrał „Windą do nieba”?|2 plus 1|Dwa plus jeden|2+1
Kto był liderem zespołu Republika?|~Grzegorz Ciechowski
Kto jest wokalistą zespołu Kult?|~Kazik Staszewski|Kazik|Kazimierz Staszewski
Kto zaśpiewał „Niech żyje bal”?|~Maryla Rodowicz
Kto śpiewa „Małomiasteczkowy”?|~Dawid Podsiadło
Która wokalistka zajęła drugie miejsce na Eurowizji w 1994 roku?|~Edyta Górniak
Kto śpiewa „Przez twe oczy zielone”?|~Zenek Martyniuk|Zenon Martyniuk
Kto śpiewa „Być kobietą”?|~Alicja Majewska
# Film, seriale i gry
Kto wyreżyserował „Szczęki”?|~Steven Spielberg
Kto wyreżyserował „Avatara”?|~James Cameron
Kto wyreżyserował „Ojca chrzestnego”?|~Francis Ford Coppola
Kto wyreżyserował „Lśnienie” z 1980 roku?|~Stanley Kubrick
Kto wyreżyserował trylogię „Władca Pierścieni”?|~Peter Jackson
Kto wyreżyserował „Oppenheimera”?|~Christopher Nolan
Kto wyreżyserował „Gladiatora”?|~Ridley Scott
Kto wyreżyserował „Psy”?|~Władysław Pasikowski
Kto wyreżyserował „Vabank”?|~Juliusz Machulski
Kto wyreżyserował „Katyń”?|~Andrzej Wajda
Kto wyreżyserował „Ogniem i mieczem” z 1999 roku?|~Jerzy Hoffman
Kto wyreżyserował „Dekalog”?|~Krzysztof Kieślowski
Kto wyreżyserował „Dzień świra”?|~Marek Koterski
Kto wyreżyserował „Samych swoich”?|~Sylwester Chęciński
Kto stworzył „Gwiezdne wojny”?|~George Lucas
Kto założył wytwórnię z Myszką Miki?|~Walt Disney
Kto zagrał Vito Corleone w „Ojcu chrzestnym”?|~Marlon Brando
Kto zagrał tytułowego gladiatora Maximusa?|~Russell Crowe
Kto zagrał Jokera w „Mrocznym Rycerzu”?|~Heath Ledger
Kto zagrał Hermionę Granger?|~Emma Watson
Kto zagrał Rose w „Titanicu”?|~Kate Winslet
Kto zagrał Ethana Hunta w „Mission: Impossible”?|~Tom Cruise
Kto zagrał Jasia Fasolę?|~Rowan Atkinson
Kto zagrał główną rolę w „Kevinie samym w domu”?|~Macaulay Culkin
Kto grał włóczęgę z laską i wąsikiem w niemych filmach?|~Charlie Chaplin
Kto zagrał Johna McClane'a w „Szklanej pułapce”?|~Bruce Willis
Kto zagrał Wolverine'a?|~Hugh Jackman
Kto zagrał Adasia Miauczyńskiego w „Dniu świra”?|~Marek Kondrat
Kto zagrał Ferdynanda Kiepskiego?|~Andrzej Grabowski
Kto zagrał Maksa w „Seksmisji”?|~Jerzy Stuhr
Kto zagrał główną rolę w „Misiu”?|~Stanisław Tym
Kto zagrał czterdziestolatka, inżyniera Karwowskiego?|~Andrzej Kopiczyński
Kto zagrał Geralta w polskim filmie „Wiedźmin”?|~Michał Żebrowski
Kto zagrał Geralta w pierwszych sezonach serialu Netfliksa?|~Henry Cavill
Jak nazywa się statek Hana Solo?|Sokół Millennium|Sokół|Millennium Falcon
Jak nazywa się mały beczkowaty robot z „Gwiezdnych wojen”?|R2-D2|R2D2
Jak nazywa się włochaty przyjaciel Hana Solo?|Chewbacca|Chewie
Jakie gadatliwe zwierzę towarzyszy Shrekowi?|Osioł
Jak ma na imię leniwiec z „Epoki lodowcowej”?|Sid
Jak ma na imię wiewiórka goniąca żołądź w „Epoce lodowcowej”?|Scrat
Jak ma na imię mamut z „Epoki lodowcowej”?|Maniek|Manny|Manfred
Jak ma na imię Mała Syrenka z filmu Disneya?|Ariel|Arielka
Jak ma na imię królowa lodu, siostra Anny z „Krainy lodu”?|Elsa
Jak ma na imię zabawkowy kosmonauta z „Toy Story”?|Buzz Astral|Buzz
Jak ma na imię szczur-kucharz z „Ratatuj”?|Remy
Jak nazywa się czerwony samochód z filmu „Auta”?|Zygzak McQueen|Zygzak|McQueen
Jak ma na imię pies Kudłatego?|Scooby-Doo|Scooby
Jak ma na imię pies Myszki Miki?|Pluto
Jak nazywa się kaczor w marynarskim ubranku?|Kaczor Donald|Donald
Jaki marynarz nabiera siły po szpinaku?|Popeye
Jak nazywa się szef Minionków z filmu „Jak ukraść Księżyc”?|Gru
Jak nazywa się czarny smok Czkawki?|Szczerbatek
Jaki miś z dobranocki ma klapnięte uszko?|Uszatek|Miś Uszatek
Jak nazywa się łaciaty pies z polskiej kreskówki z Bielska-Białej?|Reksio
Jak nazywał się chłopiec z zaczarowanym ołówkiem?|Piotr|Piotrek
Jaki kot był wrogiem smerfów?|Klakier
Jak nazywa się czarodziej ścigający smerfy?|Gargamel
Jakiego koloru są smerfy?|Niebieski|niebieskie|niebieskiego
Jak nazywa się najsilniejszy Gal, przyjaciel Asteriksa?|Obeliks|Obelix
Jak nazywa się druid warzący napój w „Asteriksie”?|Panoramiks|Panoramix
Jak nazywa się prawdziwe imię i nazwisko Spider-Mana?|Peter Parker|Parker
Jak nazywa się Batman bez maski?|Bruce Wayne|Wayne
Jak nazywa się Superman w cywilu?|Clark Kent|Kent
Jaka jest broń Thora?|Młot|Mjolnir
Jaki superbohater Marvela zielenieje ze złości?|Hulk
Jaki superbohater nosi okrągłą tarczę z gwiazdą?|Kapitan Ameryka
Jaki złoczyńca Marvela zebrał Kamienie Nieskończoności?|Thanos
W jakim mieście dzieje się serial „Peaky Blinders”?|Birmingham
Jak nazywa się miasteczko z serialu „Stranger Things”?|Hawkins
Jak nazywa się lekarz z serialu grany przez Hugh Laurie?|House|Doktor House|Gregory House|Dr House
Jaki serial opowiada o rodzinie Mostowiaków?|M jak miłość
Jak nazywa się ksiądz-detektyw z Sandomierza?|Ojciec Mateusz|Mateusz
W jakim mieście dzieje się serial „Ojciec Mateusz”?|Sandomierz|w Sandomierzu
Jaki koreański serial opowiada o śmiertelnych grach dla dzieci?|Squid Game
Jaki hiszpański serial opowiada o napadzie na mennicę?|Dom z papieru|La casa de papel
Co sprzedaje firma z serialu „The Office”?|Papier
Jaki teleturniej prowadził Tadeusz Sznuk?|Jeden z dziesięciu|1 z 10
Jaki teleturniej miał nagrodę w postaci kota w worku i postać Zonka?|Idź na całość
Jaki teleturniej prowadził Hubert Urbański z pytaniem za milion?|Milionerzy
Jak nazywa się główny bohater serii „The Legend of Zelda”?|Link
Jak nazywa się księżniczka ratowana przez Mario?|Peach
Jak nazywa się miasto z „GTA: San Andreas”, wzorowane na Los Angeles?|Los Santos
Jak nazywa się tryb i gra z autobusem latającym nad wyspą, firmy Epic Games?|Fortnite
Jaką grę karcianą rozgrywa się w „Wiedźminie 3”?|Gwint
W jakiej grze szuka się oszusta na statku kosmicznym?|Among Us
W jakiej grze steruje się samochodami grającymi w piłkę?|Rocket League
W jakiej grze powstają rodziny mówiące po simlisku?|The Sims|Simsy|Sims
Jaka polska gra opowiada o cywilach w oblężonym mieście?|This War of Mine
Jaka polska gra z 2020 roku dzieje się w Night City?|Cyberpunk 2077|Cyberpunk
# Sport
Ilu zawodników jednej drużyny jest na lodzie w hokeju, licząc bramkarza?|6
Ilu zawodników jednej drużyny gra w rugby union?|15
Ilu zawodników liczy drużyna w siatkówce plażowej?|2
Ile setów trzeba wygrać, żeby wygrać mecz siatkówki?|3
Do ilu punktów gra się zwykłego seta w siatkówce?|25
Do ilu punktów gra się tie-breaka w siatkówce?|15
Do ilu punktów gra się seta w tenisie stołowym?|11
Ile minut trwa mecz piłki ręcznej?|60
Ile tercji ma mecz hokeja?|3
Ile kwart ma mecz koszykówki?|4
Ile punktów daje w koszykówce rzut z daleka, zza łuku?|3
Ile punktów dostaje w lidze piłkarskiej drużyna za wygraną?|3
Ile metrów od bramki jest punkt karny w piłce nożnej?|11
Ile dyscyplin ma triathlon?|3
Ile konkurencji ma dziesięciobój?|10
Ile konkurencji ma siedmiobój?|7
Ile metrów ma jedno okrążenie stadionu lekkoatletycznego?|400
Ile metrów ma basen olimpijski?|50
Ile punktów warta jest czarna bila w snookerze?|7
Ile kręgli ustawia się w bowlingu?|10
Jaka figura szachowa porusza się w kształcie litery L?|Skoczek|Koń|Konik
Jaka figura szachowa porusza się tylko po przekątnych?|Goniec|Laufer
Jaka figura szachowa jest najsilniejsza?|Hetman|Królowa|Królówka|Dama
Jak nazywa się końcowy atak na króla w szachach?|Mat|Szach-mat|Szach mat
Jaki kraj wygrał piłkarskie mistrzostwa świata w 1998 roku?|Francja
Jaki kraj wygrał piłkarskie mistrzostwa świata w 2002 roku?|Brazylia
Jaki kraj wygrał piłkarskie mistrzostwa świata w 1966 roku?|Anglia
Jaki kraj wygrał Euro 2004?|Grecja
Jaki kraj wygrał Euro 2020, rozegrane w 2021 roku?|Włochy|Italia
Jaki kraj wygrał Euro 2024?|Hiszpania
Jaki kraj wygrał najwięcej piłkarskich mundiali?|Brazylia
W jakim kraju odbył się mundial w 2022 roku?|Katar|w Katarze
W jakim kraju odbył się mundial w 2018 roku?|Rosja|w Rosji
W jakim kraju odbył się mundial w 2010 roku?|RPA|Republika Południowej Afryki|w RPA
W jakim mieście odbyły się letnie igrzyska w 2008 roku?|Pekin|w Pekinie
W jakim mieście odbyły się letnie igrzyska w 2004 roku?|Ateny|w Atenach
W jakim mieście odbyły się letnie igrzyska w 2000 roku?|Sydney
W jakim mieście odbyły się letnie igrzyska w 1980 roku?|Moskwa|w Moskwie
W jakim mieście odbyły się letnie igrzyska w 1936 roku?|Berlin|w Berlinie
W jakim mieście odbyły się zimowe igrzyska w 2014 roku?|Soczi
W jakim mieście odbyły się zimowe igrzyska w 2010 roku?|Vancouver
W jakim mieście gra klub FC Porto?|Porto
W jakim mieście gra Bayern?|Monachium|w Monachium
W jakim mieście gra Wisła z gwiazdą na herbie?|Kraków|w Krakowie
W jakim mieście gra Widzew?|Łódź|w Łodzi
W jakim mieście gra Raków?|Częstochowa|w Częstochowie
W jakim mieście gra Górnik, czternastokrotny mistrz Polski?|Zabrze|w Zabrzu
W jakim mieście gra Ruch, klub Niebieskich?|Chorzów|w Chorzowie
W jakim mieście gra Pogoń, zwana Portowcami?|Szczecin|w Szczecinie
W jakim mieście gra klub Napoli?|Neapol|w Neapolu
W jakim mieście grają kluby AC Milan i Inter?|Mediolan|w Mediolanie
W jakim mieście gra Everton?|Liverpool
Na jakim stadionie gra FC Barcelona?|Camp Nou
Na jakim stadionie gra Manchester United?|Old Trafford
Na jakim stadionie gra Real Madryt?|~Santiago Bernabéu
Który Polak strzelił pięć goli w dziewięć minut dla Bayernu?|~Robert Lewandowski
Który polski bramkarz obronił karne w finale Ligi Mistrzów 2005?|~Jerzy Dudek
Który polski bramkarz zatrzymał Anglię na Wembley w 1973 roku?|~Jan Tomaszewski
Który polski piłkarz grał w Juventusie i miał przydomek „Zibi”?|~Zbigniew Boniek
Który argentyński piłkarz zdobył mistrzostwo świata w 2022 roku jako kapitan?|~Lionel Messi|Leo Messi
Który francuski piłkarz uderzył Materazziego głową w finale 2006 roku?|~Zinedine Zidane
Która polska pływaczka zdobyła złoto w Atenach w 2004 roku?|~Otylia Jędrzejczak
Która polska sprinterka zdobyła siedem medali olimpijskich?|~Irena Szewińska
Który Polak pokazał słynny gest w Moskwie w 1980 roku?|~Władysław Kozakiewicz
Który polski kulomiot zdobył złoto w Pekinie i Londynie?|~Tomasz Majewski
Który polski skoczek narciarski zdobył złoto w Sapporo w 1972 roku?|~Wojciech Fortuna
Który polski skoczek wygrał wszystkie cztery konkursy Turnieju Czterech Skoczni w sezonie 2017/2018?|~Kamil Stoch
Który polski kolarz został mistrzem świata w 2014 roku?|~Michał Kwiatkowski
Który polski żużlowiec zdobył wiele tytułów mistrza świata i pochodzi z Gorzowa?|~Bartosz Zmarzlik
Który polski bokser miał przydomek „Tiger”?|~Dariusz Michalczewski
Która polska zawodniczka UFC była mistrzynią wagi słomkowej?|~Joanna Jędrzejczyk
Która polska tenisistka grała w finale Wimbledonu 2012?|~Agnieszka Radwańska
Która polska tenisistka wygrała Wimbledon w 2025 roku?|~Iga Świątek
Jaki szwajcarski tenisista wygrał 20 turniejów Wielkiego Szlema?|~Roger Federer
Jaki hiszpański tenisista jest nazywany królem mączki i wygrał 14 razy Roland Garros?|~Rafael Nadal
Jaki amerykański pływak zdobył 23 złote medale olimpijskie?|~Michael Phelps
Jaki niemiecki kierowca zdobył siedem tytułów Formuły 1?|~Michael Schumacher
Jaki brytyjski kierowca wyrównał rekord siedmiu tytułów Formuły 1?|~Lewis Hamilton
Jaki bokser odgryzł kawałek ucha Holyfieldowi?|~Mike Tyson
Jaki rosyjski szachista grał z komputerem Deep Blue?|~Garri Kasparow|Kasparov
Na jakiej nawierzchni gra się Roland Garros?|Mączka|Ziemna|na mączce|Cegła|Ceglana
Na jakiej nawierzchni gra się Wimbledon?|Trawa|na trawie|Trawiasta
Jak po angielsku nazywa się zero punktów w tenisie?|Love
Jak nazywa się serw w tenisie, którego rywal nie dotknął?|As|Ace
Jak nazywa się trzy gole jednego piłkarza w meczu?|Hat-trick|Hattrick|Hat trick
W jakim sporcie rzuca się kamieniami po lodzie i szczotkuje?|Curling
W jakim sporcie używa się floretu, szpady i szabli?|Szermierka|w szermierce
W jakim sporcie łączy się bieg na nartach ze strzelaniem?|Biathlon|w biathlonie
W jakim sporcie walczą bardzo ciężcy zawodnicy z Japonii?|Sumo
W jakim sporcie rozgrywa się Ryder Cup?|Golf|w golfie
W jakim sporcie rozgrywa się Super Bowl?|Futbol amerykański|Football amerykański
Jaki przedmiot podają sobie biegacze w sztafecie?|Pałeczka|pałeczkę
Jaki kolor ma medal za trzecie miejsce?|Brązowy|Brąz
Jaki kolor ma trykot lidera Giro d'Italia?|Różowy
Jaka góra jako ostatnia z ośmiotysięczników została zdobyta zimą, w 2021 roku?|K2
Która polska himalaistka jako pierwsza Europejka zdobyła Mount Everest?|~Wanda Rutkiewicz
# Kuchnia i codzienność
Z jakiego kraju pochodzi taco?|Meksyk|z Meksyku
Z jakiego kraju pochodzi pad thai?|Tajlandia|z Tajlandii
Z jakiego kraju pochodzi zupa pho?|Wietnam|z Wietnamu
Z jakiego kraju pochodzi parmezan?|Włochy|z Włoch|Italia
Z jakiego kraju pochodzi ementaler?|Szwajcaria|ze Szwajcarii
Z jakiego kraju pochodzi sznycel wiedeński?|Austria|z Austrii
Z jakiego kraju pochodzi haggis?|Szkocja|ze Szkocji
Z jakiego kraju pochodzi chaczapuri?|Gruzja|z Gruzji
Z jakiego kraju pochodzi piwo Guinness?|Irlandia|z Irlandii
Z jakiego kraju pochodzi wino porto?|Portugalia|z Portugalii
Z jakiego kraju pochodzi mozzarella?|Włochy|z Włoch|Italia
Z jakiego warzywa robi się ketchup?|Pomidor|Pomidory|z pomidorów
Z jakich owoców robi się wino?|Winogrona|z winogron|Winogrono
Z jakich owoców robi się cydr?|Jabłka|z jabłek|Jabłko
Z jakich ziaren robi się czekoladę?|Kakao|Kakaowca|Kakaowe|Kakaowiec
Z jakiego sera robi się sernik?|Twaróg|Biały ser|z twarogu|Biały
Z jakiego mięsa robi się tradycyjny kotlet schabowy?|Wieprzowina|Wieprzowe|z wieprzowiny|Schab
Z jakiego mięsa robi się tradycyjnego tatara?|Wołowina|Wołowe|z wołowiny
Jaki składnik sprawia, że ciasto drożdżowe rośnie?|Drożdże
Jaka przyprawa nadaje curry żółty kolor?|Kurkuma
Jaka zielona, ostra pasta podawana jest do sushi?|Wasabi
Jaki sos robi się z żółtek, oleju i cytryny?|Majonez
Jaki sos z bazylii i orzeszków pochodzi z Genui?|Pesto
Jak po polsku nazywa się makaron farfalle?|Kokardki|Kokardka|Motylki
Jaki długi makaron podaje się z sosem bolońskim?|Spaghetti
Jaka zupa na zakwasie z mąki żytniej jest podawana na Wielkanoc?|Żurek|Żur
Jaka polska zupa robiona jest z krwi kaczki?|Czernina|Czarnina
Jak nazywa się zupa na zimno z botwinki i kefiru?|Chłodnik
Jak nazywa się potrawa z kapusty i mięsa duszona wiele godzin?|Bigos
Jak nazywają się pierogi z serem i ziemniakami?|Ruskie|Pierogi ruskie
Jak nazywa się krakowski wypiek z dziurką, podobny do bajgla?|Obwarzanek
Co je się tradycyjnie w tłusty czwartek?|Pączki|Pączek|Faworki
Jaki alkohol jest podstawą drinka martini obok wermutu?|Gin|Dżin
Jaki alkohol robi się ze sfermentowanego miodu?|Miód pitny|Miód
Jaki alkohol jest składnikiem Irish coffee?|Whiskey|Whisky
Jaki napój rozsławił w Japonii ceremonię parzenia?|Herbata
Jaka kawa składa się z espresso i dużej ilości spienionego mleka?|Latte|Caffe latte|Cappuccino
Jaka jest waluta Stanów Zjednoczonych?|Dolar|Dolar amerykański
Jaka jest waluta Turcji?|Lira|Lira turecka
Jaka jest waluta Szwecji?|Korona|Korona szwedzka
Jaka jest waluta Chin?|Juan|Renminbi
Jaka jest waluta Korei Południowej?|Won
Jaka jest waluta Meksyku?|Peso
Jaka jest waluta Izraela?|Szekel
Jaka jest waluta Rumunii?|Lej
Jaka jest waluta Tajlandii?|Bat|Baht
Jaka jest waluta Brazylii?|Real
Jaka była waluta Niemiec przed euro?|Marka|Marka niemiecka
Jaka była waluta Włoch przed euro?|Lir|Liry
Jaka była waluta Hiszpanii przed euro?|Peseta
Jaka była waluta Francji przed euro?|Frank|Frank francuski
Z jakiego kraju pochodzi marka Adidas?|Niemcy|z Niemiec
Z jakiego kraju pochodzi marka Nike?|Stany Zjednoczone|USA|z USA
Z jakiego kraju pochodzi marka Nokia?|Finlandia|z Finlandii
Z jakiego kraju pochodzi marka Zara?|Hiszpania|z Hiszpanii
Z jakiego kraju pochodzi marka H&M?|Szwecja|ze Szwecji
Z jakiego kraju pochodzi marka Peugeot?|Francja|z Francji
Z jakiego kraju pochodzi marka Dacia?|Rumunia|z Rumunii
Z jakiego kraju pochodzi marka Hyundai?|Korea Południowa|Korea|z Korei
Z jakiego kraju pochodzi marka Xiaomi?|Chiny|z Chin
Z jakiego kraju pochodzi marka Rolex, dziś z siedzibą w Genewie?|Szwajcaria|ze Szwajcarii
Z jakiego kraju pochodzi marka Seat?|Hiszpania|z Hiszpanii
Jaka marka aut ma w logo cztery pierścienie?|Audi
Jaka marka aut ma w logo trójramienną gwiazdę?|Mercedes|Mercedes-Benz
Jaka marka aut ma w logo czarnego wierzgającego konia?|Ferrari
Jaka marka aut ma w logo byka?|Lamborghini
Jaka marka aut ma w logo dwa szewrony?|Citroen
Jaki znak zodiaku ma osoba urodzona 1 stycznia?|Koziorożec
Jaki znak zodiaku ma osoba urodzona 1 sierpnia?|Lew
Jaki znak zodiaku ma osoba urodzona 1 kwietnia?|Baran
Ile jest znaków zodiaku?|12
Ile kolorów, takich jak pik i kier, jest w talii kart?|4
Ile kart ma talia do remika z dwóch talii bez jokerów?|104
Ile kart dostaje gracz w brydżu?|13
Ile oczek ma najwyższa ściana kostki do gry?|6
Ile dni ma wrzesień?|30
Ile dni ma sierpień?|31
Ile dni ma luty w roku przestępnym?|29
W jakim miesiącu zaczyna się astronomiczna jesień w Polsce?|Wrzesień|we wrześniu
W jakim miesiącu są walentynki?|Luty|w lutym
W jakim miesiącu jest Dzień Kobiet?|Marzec|w marcu
W jakim miesiącu jest Dzień Matki w Polsce?|Maj|w maju
W jakim miesiącu jest Dzień Dziecka w Polsce?|Czerwiec|w czerwcu
W jakim miesiącu jest Dzień Ojca w Polsce?|Czerwiec|w czerwcu
Którego dnia grudnia jest sylwester?|31|31 grudnia
Którego dnia stycznia jest święto Trzech Króli?|6|6 stycznia
Którego dnia listopada wieczorem obchodzi się andrzejki?|29|29 listopada
Ile dni przed Wielkanocą, nie licząc niedziel, trwa post?|40
Od ilu lat można w Polsce głosować?|18
Ilu posłów liczy Sejm?|460
Ilu senatorów liczy Senat?|100
Ile lat trwa kadencja prezydenta Polski?|5
Ile lat trwa kadencja prezydenta USA?|4
Ile lat trwa zwykła kadencja Sejmu?|4
Ile trzeba mieć lat, żeby kandydować na prezydenta Polski?|35
Jaki kolor światła oznacza w sygnalizacji „stój”?|Czerwony|czerwone
Jaki kształt ma w Polsce znak ustąp pierwszeństwa?|Trójkąt|Trójkątny
Jaka jest domyślna dozwolona prędkość w terenie zabudowanym w Polsce, w km/h?|50
Jaka jest maksymalna prędkość na autostradzie w Polsce dla auta osobowego, w km/h?|140
Jaką literą zaczynają się tablice rejestracyjne z Małopolski?|K
Jaką literą zaczynają się tablice rejestracyjne z Dolnego Śląska?|D
Jaki numer kierunkowy ma Polska, bez plusa?|48
Jaki numer kierunkowy ma Wielka Brytania, bez plusa?|44
Jaki numer kierunkowy mają Niemcy, bez plusa?|49
Jaka gazowana marka napoju ma czerwono-białą etykietę i powstała w Atlancie?|Coca-Cola|Cola
Jaka marka fast foodów ma w logo złote łuki?|McDonald's|McDonalds|Mc Donald
Jaki polski skarb Bałtyku powstał z żywicy?|Bursztyn|Jantar
# Język i mitologia
Kto był greckim bogiem słońca i sztuki, z lirą?|Apollo|Apollon
Kto był greckim bogiem ognia i kowalem?|Hefajstos
Kto był grecką boginią łowów?|Artemida
Kto był rzymską boginią łowów?|Diana
Kto był rzymską boginią mądrości?|Minerwa
Kto był rzymskim bogiem mórz?|Neptun
Kto był rzymskim bogiem handlu i posłańcem?|Merkury
Kto był rzymskim bogiem wina?|Bachus
Kto był rzymskim bogiem miłości ze strzałami?|Amor|Kupidyn
Kto był greckim bogiem miłości, synem Afrodyty?|Eros
Kto był ojcem Zeusa i pożerał swoje dzieci?|Kronos
Kto był grecką boginią zwycięstwa?|Nike
Kto był grecką boginią urodzaju, matką Persefony?|Demeter
Kto przewoził zmarłych przez Styks?|Charon
Kto był egipskim bogiem słońca?|Ra|Re
Kto był egipskim bogiem z głową szakala?|Anubis
Kto był egipską boginią, żoną Ozyrysa?|Izyda
Kto był nordyckim bogiem psot i oszustwa?|Loki
Jak nazywa się nordycka kraina poległych wojowników?|Walhalla|Valhalla
Jak nazywa się nordycki koniec świata?|Ragnarok|Ragnarök
Kto był żoną Odyseusza i czekała na niego 20 lat?|Penelopa
Z jakiej wyspy pochodził Odyseusz?|Itaka|z Itaki
Jak nazywał się cyklop oślepiony przez Odyseusza?|Polifem
Kto w mitologii zszedł do Hadesu po Eurydykę?|Orfeusz
Kto w mitologii zakochał się we własnym odbiciu?|Narcyz
Kto w mitologii zamieniał w złoto wszystko, czego dotknął?|Midas
Kto w mitologii rozwiązał zagadkę Sfinksa?|Edyp
Kto dał Tezeuszowi nić w labiryncie?|Ariadna
Kto w mitologii zabił Meduzę?|Perseusz
Kto był wodzem Argonautów?|Jazon
Czego szukali Argonauci?|Złote runo|Runo|złotego runa
Jak nazywał się skrzydlaty koń w mitologii?|Pegaz
Jak nazywa się pół człowiek, pół koń?|Centaur
Jak nazywa się pół człowiek, pół byk z Krety?|Minotaur
Jak nazywa się napój greckich bogów?|Nektar
Jak nazywa się pokarm greckich bogów?|Ambrozja
Jakie drewniane zwierzę wprowadzono do Troi?|Koń|konia
Jaki baśniowy ptak odradza się z popiołów?|Feniks
Jakie baśniowe zwierzę ma jeden róg na czole?|Jednorożec
Kto według legendy zabił smoka wawelskiego sprytem?|Skuba|Szewczyk Dratewka|Dratewka|Krak
Który legendarny władca został zjedzony przez myszy?|Popiel
Która legendarna księżniczka nie chciała Niemca i skoczyła do Wisły?|Wanda
Jak miał na imię trzeci z legendarnych braci, obok Lecha i Czecha?|Rus
Kto w legendzie sprzedał duszę diabłu i siedzi na Księżycu?|~Jan Twardowski|Pan Twardowski
Która część mowy odpowiada na pytanie „co robi?”|Czasownik
Która część mowy odpowiada na pytania „kto? co?”|Rzeczownik
Która część mowy odpowiada na pytania „jaki? jaka? jakie?”|Przymiotnik
Która część mowy odpowiada na pytanie „jak?”|Przysłówek
Który przypadek odpowiada na pytania „z kim? z czym?”|Narzędnik
Który przypadek odpowiada na pytania „o kim? o czym?”|Miejscownik
Który przypadek odpowiada na pytania „kogo? co?”|Biernik
Jak nazywa się poetyckie „jak”, np. „silny jak tur”?|Porównanie
Jak nazywa się nadawanie cech ludzkich przedmiotom?|Personifikacja|Uosobienie|Antropomorfizacja
Jak nazywa się wyraz naśladujący dźwięk, np. „bum”?|Onomatopeja|Dźwiękonaśladowczy
Jak nazywa się celowa przesada w literaturze?|Hiperbola
Jak nazywa się wiersz mający 14 wersów?|Sonet
Jak nazywa się japoński wiersz liczący 17 sylab?|Haiku
Jak nazywa się alfabet dla niewidomych?|Braille'a|Alfabet Braille'a|Braille|Brajl
Jak nazywa się alfabet z kropek i kresek?|Morse'a|Alfabet Morse'a|Morse|Morsa
Jak nazywa się alfabet używany w Rosji?|Cyrylica
Jaki sztuczny język stworzył Ludwik Zamenhof?|Esperanto
Ile liter „i” jest w słowie „Mississippi”?|4
Jak po angielsku jest „krawat”?|Tie|Necktie
Jak po angielsku jest „parasol od deszczu”?|Umbrella
Jak po angielsku jest „truskawka”?|Strawberry
Jak po angielsku jest „czwartek”?|Thursday
Jak po angielsku jest „żółw” lądowy lub morski?|Turtle|Tortoise
Jak po angielsku jest „nożyczki”?|Scissors
Jak po niemiecku jest „dziękuję”?|Danke
Jak po niemiecku jest „pies”?|Hund|der Hund
Jak po niemiecku jest „ziemniak”?|Kartoffel|die Kartoffel
Jak po niemiecku jest liczba siedem?|Sieben
Jak po hiszpańsku jest „dom”?|Casa|la casa
Jak po hiszpańsku jest „przyjaciel”?|Amigo|el amigo
Jak po hiszpańsku jest „piwo”?|Cerveza|la cerveza
Jak po francusku jest „dzień dobry”?|Bonjour
Jak po francusku jest „chleb”?|Pain|le pain
Jak po włosku jest „lody”?|Gelato
Jak po japońsku jest „dziękuję”?|Arigato|Arigatou
Jakim słowem Hawajczycy witają się i żegnają?|Aloha
Co po łacinie znaczy „tempus fugit”? Dokończ: „czas…”|ucieka|czas ucieka
Dokończ łacińską sentencję: „Cogito ergo…”|sum
Dokończ łacińską sentencję: „Errare humanum…”|est
Dokończ przysłowie: „Kto pyta, nie…”|błądzi
Dokończ przysłowie: „Co kraj, to…”|obyczaj
Dokończ przysłowie: „Nie od razu Kraków…”|zbudowano
Dokończ przysłowie: „Nie wszystko złoto, co się…”|świeci
Dokończ przysłowie: „Prawdziwych przyjaciół poznaje się w…”|biedzie
Dokończ przysłowie: „W marcu jak w…”|garncu
Dokończ przysłowie: „Kwiecień plecień, bo przeplata trochę zimy, trochę…”|lata
Dokończ przysłowie: „Kto mieczem wojuje, od miecza…”|ginie
Dokończ przysłowie: „Mowa jest srebrem, a milczenie…”|złotem
Dokończ przysłowie: „Uderz w stół, a nożyce się…”|odezwą
Dokończ przysłowie: „Gdzie drwa rąbią, tam wióry…”|lecą
Dokończ przysłowie: „Jak sobie pościelesz, tak się…”|wyśpisz
Dokończ przysłowie: „Nie dziel skóry na…”|niedźwiedziu
Dokończ przysłowie: „Co ma wisieć, nie…”|utonie
Dokończ przysłowie: „Cicha woda brzegi…”|rwie
Dokończ przysłowie: „Kłamstwo ma krótkie…”|nogi
Dokończ przysłowie: „Oko za oko, ząb za…”|ząb
Dokończ przysłowie: „Wszędzie dobrze, ale w domu…”|najlepiej
Dokończ przysłowie: „Raz na wozie, raz…”|pod wozem
Dokończ przysłowie: „Łyżka dziegciu w beczce…”|miodu
Dokończ przysłowie: „Wyszło szydło z…”|worka
Dokończ przysłowie: „Tonący brzytwy się…”|chwyta
Dokończ przysłowie: „Jak cię widzą, tak cię…”|piszą
Dokończ przysłowie: „Na złodzieju czapka…”|gore
Kto według Biblii był pierwszą kobietą?|Ewa
Kto według Biblii zabił Abla?|Kain
Kto według Biblii tracił siłę po obcięciu włosów?|Samson
Kto według Biblii zdradził Samsona i doprowadził do obcięcia mu włosów?|Dalila
Kto według Biblii trafił do brzucha wielkiej ryby?|Jonasz
Kto według Biblii słynął z mądrości jako król Izraela?|Salomon
Kto według Biblii kazał ukrzyżować Jezusa jako namiestnik?|Piłat|Poncjusz Piłat
Kto według Biblii trzy razy zaparł się Jezusa?|Piotr
Ilu było apostołów?|12
Jaki owoc tradycyjnie kojarzy się z grzechem Adama i Ewy?|Jabłko
Jak nazywa się święta księga islamu?|Koran
Jak nazywa się święte miasto islamu, cel pielgrzymki?|Mekka
Jak nazywa się miesiąc postu muzułmanów?|Ramadan
Jak nazywa się żydowski dom modlitwy?|Synagoga|Bożnica
Jak nazywa się muzułmański dom modlitwy?|Meczet
Jak nazywa się założyciel buddyzmu?|Budda|Siddhartha Gautama|Gautama
Jaką religię wyznaje większość mieszkańców Indii?|Hinduizm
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
