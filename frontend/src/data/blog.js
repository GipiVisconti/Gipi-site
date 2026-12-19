const posts = [
  {
    id: 1,
    slug: 'valentina-tereshkova',
    date: '2026-06-30',
    type: 'character',
    content: {
      IT: {
        title: 'Valentina Tereshkova: la prima donna nello spazio',
        excerpt:
          'Nel 1963 Valentina Tereshkova salì su una navicella spaziale e orbito attorno alla Terra per tre giorni, diventando la prima donna ad andare nello spazio. La sua storia comincia però molto prima, tra i campi di una piccola città russa e una passione silenziosa per il cielo.',
        body: `<p>Valentina Tereshkova nacque nel 1937 in un piccolo villaggio della Russia, in una famiglia semplice che lavorava la terra. Suo padre morì quando lei era ancora bambina, e sua madre cresceva tre figli con quello che riusciva a guadagnare in fabbrica. Non c'era molto spazio per i sogni grandi, eppure Valentina aveva imparato a guardare in alto.</p>

<p>Da adolescente iniziò a praticare il paracadutismo, prima quasi per gioco, poi con una dedizione che sorprendeva tutti quelli che la conoscevano. Si lanciava dall'aereo e mentre cadeva guardava la terra dall'alto, quella striscia di campi e fiumi che da lassù sembrava un'altra cosa, più silenziosa e più vasta. Fece centinaia di salti, e ogni volta che atterrava aveva voglia di risalire.</p>

<p>Quando l'Unione Sovietica cercò candidati per il primo volo spaziale femminile, Valentina si presentò. Non era un'ingegnera, non era un'astronauta di professione. Era una giovane operaia tessile con una passione per il volo. E fu proprio lei ad essere scelta, tra più di quattrocento candidate.</p>

<p>Il 16 giugno 1963 partì a bordo della Vostok 6 e trascorse quasi tre giorni in orbita attorno alla Terra, completando quarantotto giri. Guardò il pianeta dall'oblò della navicella, quello stesso pianeta che aveva sempre guardato dall'alto durante i lanci col paracadute, e capì che il confine tra ciò che è possibile e ciò che non lo è dipende spesso solo da dove si è disposti ad arrivare.</p>

<p>Valentina Tereshkova rimase per decenni l'unica donna ad aver pilotato da sola una missione spaziale. La sua storia è nel libro <em>Valentina Tereshkova</em> della collana Piccoli Grandi Eroi, scritto con parole semplici per i bambini che stanno imparando a leggere.</p>`,
      },
      EN: {
        title: 'Valentina Tereshkova: the first woman in space',
        excerpt:
          'In 1963, Valentina Tereshkova boarded a spacecraft and orbited the Earth for three days, becoming the first woman to travel into space. Her story begins much earlier, though, among the fields of a small Russian town and a quiet love for the sky.',
        body: `<p>Valentina Tereshkova was born in 1937 in a small Russian village, in a simple family that worked the land. Her father died when she was still a child, and her mother raised three children on what she could earn at a factory. There was not much room for big dreams, and yet Valentina had learned to look up.</p>

<p>As a teenager she began practising parachute jumping, at first almost for fun, then with a dedication that surprised everyone who knew her. She would leap from the plane and as she fell she looked at the earth below, that strip of fields and rivers that from up there seemed like something else entirely, quieter and wider. She made hundreds of jumps, and each time she landed she wanted to go back up.</p>

<p>When the Soviet Union sought candidates for the first female spaceflight, Valentina put her name forward. She was not an engineer, not a professional astronaut. She was a young textile worker with a passion for flying. And she was the one chosen, from more than four hundred candidates.</p>

<p>On 16 June 1963 she departed aboard Vostok 6 and spent nearly three days in orbit around the Earth, completing forty-eight circuits. She looked at the planet through the porthole of the spacecraft, the same planet she had always looked down at during her parachute jumps, and understood that the boundary between what is possible and what is not often depends simply on how far you are willing to go.</p>

<p>Valentina Tereshkova remained for decades the only woman to have piloted a solo space mission. Her story is told in the book <em>Valentina Tereshkova</em> from the Little Great Heroes series, written in simple language for children who are learning to read.</p>`,
      },
      ES: {
        title: 'Valentina Tereshkova: la primera mujer en el espacio',
        excerpt:
          'En 1963, Valentina Tereshkova subió a una nave espacial y orbitó alrededor de la Tierra durante tres días, convirtiéndose en la primera mujer en ir al espacio. Su historia comienza mucho antes, entre los campos de una pequeña ciudad rusa y un amor silencioso por el cielo.',
        body: `<p>Valentina Tereshkova nació en 1937 en un pequeño pueblo de Rusia, en una familia sencilla que trabajaba la tierra. Su padre murió cuando ella aún era niña, y su madre criaba a tres hijos con lo que podía ganar en una fábrica. No había mucho espacio para los grandes sueños, y sin embargo Valentina había aprendido a mirar hacia arriba.</p>

<p>De adolescente empezó a practicar el paracaidismo, al principio casi por diversión, y después con una dedicación que sorprendía a todos los que la conocían. Se lanzaba del avión y mientras caía miraba la tierra desde lo alto, esa franja de campos y ríos que desde allí arriba parecía otra cosa, más silenciosa y más vasta. Hizo cientos de saltos, y cada vez que aterrizaba tenía ganas de volver a subir.</p>

<p>Cuando la Unión Soviética buscó candidatas para el primer vuelo espacial femenino, Valentina se presentó. No era ingeniera, no era astronauta de profesión. Era una joven obrera textil con una pasión por el vuelo. Y fue precisamente ella quien fue elegida, entre más de cuatrocientas candidatas.</p>

<p>El 16 de junio de 1963 partió a bordo de la Vostok 6 y pasó casi tres días en órbita alrededor de la Tierra, completando cuarenta y ocho vueltas. Miró el planeta a través de la ventanilla de la nave, el mismo planeta que siempre había mirado desde lo alto durante sus saltos en paracaídas, y comprendió que la frontera entre lo que es posible y lo que no lo es depende muchas veces solo de hasta dónde se está dispuesto a llegar.</p>

<p>Valentina Tereshkova fue durante décadas la única mujer que había pilotado sola una misión espacial. Su historia está en el libro <em>Valentina Tereshkova</em> de la colección Pequeños Grandes Valientes, escrito con palabras sencillas para los niños que están aprendiendo a leer.</p>`,
      },
    },
  },
  {
    id: 2,
    slug: 'come-sono-fatti-i-libri-piccoli-grandi-eroi',
    date: '2026-06-30',
    type: 'advice',
    content: {
      IT: {
        title: 'Come sono fatti i libri di Piccoli Grandi Eroi (e perché ogni scelta grafica ha un motivo)',
        excerpt:
          'Un bambino, che sta imparando a leggere, non ha bisogno di un libro più difficile degli altri per sentirsi sfidato. Ha bisogno di un libro che non lo faccia sentire in difetto fin dalla prima pagina.',
        body: `<p>Un bambino, che sta imparando a leggere, non ha bisogno di un libro più difficile degli altri per sentirsi sfidato. Ha bisogno di un libro che non lo faccia sentire in difetto fin dalla prima pagina.</p>

<p>Ogni volume della collana Piccoli Grandi Eroi nasce da questa idea, e si vede nelle scelte concrete che lo compongono: il carattere tipografico, la dimensione delle lettere, il modo in cui il testo e le illustrazioni si trovano sulla pagina.</p>

<p>Il font scelto per la collana è pensato per favorire la lettura autonoma nei primi anni di scolarizzazione. Le lettere sono grandi, nere su sfondo bianco, senza decorazioni che possano rallentare l'occhio di chi ancora impara a distinguere una "b" da una "d" o una "p" da una "q". Non è una questione estetica: è una questione di accessibilità concreta.</p>

<p>E poi ci sono le illustrazioni. In molti albi illustrati il testo e le figure si intrecciano, si sovrappongono, si inseguono sulla pagina. In Piccoli Grandi Eroi stanno separate: le illustrazioni sono sempre a lato del testo, mai dentro. Questo non significa che abbiano un ruolo minore. Al contrario, servono a sostenere l'immaginazione del lettore senza interferire con la concentrazione che la lettura richiede. Chi legge può guardare l'immagine quando sente che ne ha bisogno, non perché la pagina glielo imponga.</p>

<p>I testi sono scritti con frasi brevi e strutture sintattiche semplici, ma senza rinunciare alla complessità delle storie raccontate. Perché una storia può essere grande anche se le parole con cui è scritta sono accessibili a un bambino di sei anni.</p>

<p>Ogni libro è disponibile in tre lingue: italiano, spagnolo e inglese. Questo significa che lo stesso volume può accompagnare un bambino che legge in più di una lingua, in una famiglia bilingue, in una classe multiculturale, o semplicemente nella curiosità di sentire come suona la stessa storia in un'altra lingua.</p>

<p>Le scelte che stanno dietro a questi libri non sono ornamentali. Sono il modo in cui un libro decide a chi appartiene.</p>`,
      },
      EN: {
        title: 'How the Little Great Heroes books are designed (and why every choice matters)',
        excerpt:
          'A child who is learning to read does not need a harder book to feel challenged. They need a book that does not make them feel inadequate from the very first page.',
        body: `<p>A child who is learning to read does not need a harder book to feel challenged. They need a book that does not make them feel inadequate from the very first page.</p>

<p>Every volume in the Little Great Heroes series is built around this idea, and it shows in the specific decisions that shape each book: the typeface, the size of the letters, the way text and illustrations sit on the page.</p>

<p>The font chosen for the series is designed to support independent reading in the early years of schooling. The letters are large, black on white, without decorative elements that might slow down an eye still learning to tell a "b" from a "d" or a "p" from a "q". This is not an aesthetic choice. It is a practical one, made in the service of accessibility.</p>

<p>And then there are the illustrations. In many picture books, text and images interweave, overlap, and chase each other across the page. In Little Great Heroes they are kept apart: the illustrations always sit beside the text, never within it. This does not make them secondary. On the contrary, they are there to support the reader's imagination without competing with the concentration that reading requires. A child can look at the image when they feel the need to, not because the page forces them to.</p>

<p>The texts are written with short sentences and simple grammatical structures, but without sacrificing the depth of the stories being told. A story can be large even when the words used to tell it are accessible to a six-year-old.</p>

<p>Each book is available in three languages: Italian, Spanish, and English. This means the same volume can follow a child who reads in more than one language, whether in a bilingual family, a multicultural classroom, or simply out of curiosity about how the same story sounds in another tongue.</p>

<p>The choices behind these books are not decorative. They are the way a book decides who it belongs to.</p>`,
      },
      ES: {
        title: 'Cómo están hechos los libros de Pequeños Grandes Valientes (y por qué cada decisión tiene un motivo)',
        excerpt:
          'Un niño, que está aprendiendo a leer, no necesita un libro más difícil para sentirse desafiado. Necesita un libro que no le haga sentir en falta desde la primera página.',
        body: `<p>Un niño, que está aprendiendo a leer, no necesita un libro más difícil para sentirse desafiado. Necesita un libro que no le haga sentir en falta desde la primera página.</p>

<p>Cada volumen de la colección Pequeños Grandes Valientes nace de esta idea, y se nota en las decisiones concretas que lo componen: el tipo de letra, el tamaño de los caracteres, la forma en que el texto y las ilustraciones conviven en la página.</p>

<p>La fuente tipográfica elegida para la colección está pensada para favorecer la lectura autónoma en los primeros años de escolarización. Las letras son grandes, negras sobre fondo blanco, sin elementos decorativos que puedan frenar la mirada de quien todavía aprende a distinguir una "b" de una "d" o una "p" de una "q". No es una decisión estética: es una decisión de accesibilidad concreta.</p>

<p>Y luego están las ilustraciones. En muchos álbumes ilustrados el texto y las imágenes se entrelazan, se superponen, se persiguen por la página. En Pequeños Grandes Valientes están separados: las ilustraciones están siempre al lado del texto, nunca dentro de él. Esto no significa que tengan un papel menor. Al contrario, están ahí para sostener la imaginación del lector sin interferir con la concentración que exige la lectura. Quien lee puede mirar la imagen cuando siente que la necesita, no porque la página se lo imponga.</p>

<p>Los textos están escritos con frases cortas y estructuras sintácticas sencillas, pero sin renunciar a la complejidad de las historias que se cuentan. Porque una historia puede ser grande aunque las palabras con las que está escrita sean accesibles para un niño de seis años.</p>

<p>Cada libro está disponible en tres idiomas: italiano, español e inglés. Esto significa que el mismo volumen puede acompañar a un niño que lee en más de una lengua, en una familia bilingüe, en un aula multicultural, o simplemente en la curiosidad de escuchar cómo suena la misma historia en otra lengua.</p>

<p>Las decisiones que están detrás de estos libros no son ornamentales. Son la forma en que un libro decide a quién pertenece.</p>`,
      },
    },
  },
  {
    id: 3,
    slug: 'chi-era-madre-teresa-di-calcutta',
    date: '2026-07-01',
    type: 'character',
    content: {
      IT: {
        title: 'Chi era Madre Teresa di Calcutta e perché raccontarla ai bambini',
        excerpt:
          'Si chiamava Anjezë Gonxhe Bojaxhiu, e prima di diventare Madre Teresa era una bambina cresciuta senza padre, in una casa dove il cibo scarseggiava ma non l\'abitudine a condividerlo. La sua storia parte da lì, molto prima di Calcutta.',
        body: `<p>Si chiamava Anjezë Gonxhe Bojaxhiu, e nacque a Skopje il 26 agosto 1910, in una famiglia albanese cattolica. Il nome Gonxhe, scelto dalla madre, significa bocciolo di fiore. Il padre Nikollë era un imprenditore e uno dei consiglieri comunali della città; morì improvvisamente quando lei aveva otto anni, e da quel momento la madre crebbe lei e i suoi fratelli lavorando come ricamatrice, insegnando loro a condividere quel poco che avevano con chi ne aveva ancora meno.</p>

<p>E crebbe in una famiglia profondamente religiosa, tra i canti e le attività della parrocchia. A dodici anni sentì per la prima volta il desiderio di dedicare la vita alla religione, ascoltando i racconti dei missionari che partivano per il Bengala. Ci vollero altri sei anni prima che quel pensiero diventasse una decisione: nel 1928 lasciò casa per entrare nelle Suore di Loreto, un ordine religioso irlandese con missioni in India. Non rivide più sua madre.</p>

<p>Dopo la formazione a Dublino e a Darjeeling, arrivò in India nel gennaio del 1929. Prese i voti e il nome di Teresa, in onore di Teresa di Lisieux, e insegnò per diciassette anni al Saint Mary's High School di Calcutta, diventandone alla fine la direttrice, dietro le mura di un convento che la separava dalla povertà fuori.</p>

<p>Il 10 settembre 1946, in treno verso Darjeeling per il ritiro spirituale annuale, ebbe quella che lei stessa chiamò la chiamata dentro la chiamata: la certezza di dover lasciare il convento per vivere in mezzo ai più poveri, curandoli e stando al loro fianco. Ci vollero due anni per ottenere il permesso della Chiesa. Nel 1948 uscì per la prima volta indossando un sari bianco bordato di blu, che sarebbe diventato il suo abito per il resto della vita.</p>

<p>Nel 1950 fondò le Missionarie della Carità insieme a dodici consorelle, una congregazione dedicata a chi non aveva nessun altro. Nel 1952 aprì a Calcutta la Nirmal Hriday, che significa casa dal cuore puro, un luogo dove le persone trovate morenti per strada potevano essere curate e accompagnate con dignità. La congregazione crebbe negli anni fino a contare migliaia di suore attive in decine di paesi, e oggi le Missionarie della Carità continuano lo stesso lavoro nato quel giorno a Calcutta.</p>

<p>E nel 1979 ricevette il Premio Nobel per la Pace, devolvendo l'intera somma ai poveri di Calcutta e rifiutando il tradizionale banchetto di gala riservato ai vincitori. Morì nella stessa città il 5 settembre 1997. Papa Giovanni Paolo II la proclamò beata il 19 ottobre 2003, e Papa Francesco la canonizzò il 4 settembre 2016, in una cerimonia a cui parteciparono anche millecinquecento persone senza casa, arrivate da tutta Italia.</p>

<p>A questa figura è dedicato uno dei libri della collana Piccoli Grandi Eroi, disponibile in italiano, inglese e spagnolo. Racconta ai bambini la vita di Anjezë fin da quando era una bambina in una casa dove il cibo scarseggiava e l'amore no.</p>

<p>Cosa succederebbe se un bambino iniziasse a guardare, ogni giorno, chi nessuno guarda?</p>`,
      },
      EN: {
        title: 'Who Was Mother Teresa of Calcutta, and Why Tell Her Story to Children',
        excerpt:
          'Her name was Anjezë Gonxhe Bojaxhiu, and before becoming Mother Teresa she was a child growing up without a father, in a home where food was scarce but the habit of sharing it never was. Her story starts there, long before Calcutta.',
        body: `<p>Her name was Anjezë Gonxhe Bojaxhiu, and she was born in Skopje on 26 August 1910, into a Catholic Albanian family. Her mother chose the name Gonxhe, which means flower bud in Albanian. Her father, Nikollë, was a businessman and one of the city's councillors; he died suddenly when she was eight, and from then on her mother raised the children alone, working as an embroiderer and teaching them to share what little they had with those who had even less.</p>

<p>And she grew up in a deeply religious household, amid the hymns and activities of the local parish. At twelve, she first felt the desire to devote her life to religion, having listened to stories told by missionaries setting off for Bengal. It took another six years for that feeling to become a decision: in 1928 she left home to join the Sisters of Loreto, an Irish religious order with missions in India. She never saw her mother again.</p>

<p>After training in Dublin and Darjeeling, she arrived in India in January 1929. She took her vows and the name Teresa, in honour of Thérèse of Lisieux, and taught for seventeen years at St Mary's High School in Calcutta, eventually becoming its headmistress, behind convent walls that kept her apart from the poverty outside.</p>

<p>On 10 September 1946, travelling by train to Darjeeling for her annual retreat, she experienced what she herself called the call within the call: the certainty that she had to leave the convent to live among the poorest, caring for them and staying by their side. It took two years to obtain the Church's permission. In 1948 she stepped out for the first time wearing a plain white sari edged in blue, the habit she would wear for the rest of her life.</p>

<p>In 1950 she founded the Missionaries of Charity together with twelve fellow sisters, a congregation devoted to those who had no one else. In 1952 she opened Nirmal Hriday in Calcutta, meaning home of the pure heart, a place where people found dying in the streets could be cared for and allowed to die with dignity. The congregation grew over the decades to thousands of sisters working in dozens of countries, and the Missionaries of Charity still carry on the same work today.</p>

<p>And in 1979 she received the Nobel Peace Prize, giving the entire sum to the poor of Calcutta and turning down the traditional laureates' banquet. She died in the same city on 5 September 1997. Pope John Paul II beatified her on 19 October 2003, and Pope Francis canonised her on 4 September 2016, at a ceremony attended by fifteen hundred homeless people brought in from across Italy.</p>

<p>One of the books in the Little Great Heroes series is dedicated to her, available in Italian, English and Spanish. It tells children the story of Anjezë's life from when she was a child herself, in a home where food was scarce and love was not.</p>

<p>What might happen if a child started, every day, looking at the people no one else looks at?</p>`,
      },
      ES: {
        title: 'Quién fue la Madre Teresa de Calcuta y por qué contársela a los niños',
        excerpt:
          'Se llamaba Anjezë Gonxhe Bojaxhiu, y antes de convertirse en la Madre Teresa fue una niña que creció sin padre, en una casa donde la comida escaseaba pero no la costumbre de compartirla. Su historia empieza ahí, mucho antes de Calcuta.',
        body: `<p>Se llamaba Anjezë Gonxhe Bojaxhiu, y nació en Skopie el 26 de agosto de 1910, en una familia albanesa católica. Su madre eligió el nombre Gonxhe, que en albanés significa capullo de flor. Su padre, Nikollë, era empresario y uno de los concejales de la ciudad; murió de forma repentina cuando ella tenía ocho años, y desde entonces su madre crió a los hijos trabajando como bordadora, enseñándoles a compartir lo poco que tenían con quienes tenían aún menos.</p>

<p>Y creció en una familia profundamente religiosa, entre los cantos y las actividades de la parroquia. A los doce años sintió por primera vez el deseo de dedicar su vida a la religión, al escuchar los relatos de los misioneros que partían hacia Bengala. Pasaron otros seis años antes de que ese pensamiento se convirtiera en una decisión: en 1928 dejó su casa para entrar en las Hermanas de Loreto, una orden religiosa irlandesa con misiones en la India. No volvió a ver a su madre.</p>

<p>Tras su formación en Dublín y en Darjeeling, llegó a la India en enero de 1929. Tomó los votos y el nombre de Teresa, en honor a Teresa de Lisieux, y enseñó durante diecisiete años en el colegio Saint Mary's de Calcuta, del que llegó a ser directora, tras los muros de un convento que la separaba de la pobreza de fuera.</p>

<p>El 10 de septiembre de 1946, en tren hacia Darjeeling para el retiro espiritual anual, tuvo lo que ella misma llamó la llamada dentro de la llamada: la certeza de que debía dejar el convento para vivir entre los más pobres, cuidándolos y estando a su lado. Pasaron dos años hasta obtener el permiso de la Iglesia. En 1948 salió por primera vez vestida con un sari blanco bordado de azul, el hábito que llevaría el resto de su vida.</p>

<p>En 1950 fundó las Misioneras de la Caridad junto a doce hermanas, una congregación dedicada a quienes no tenían a nadie más. En 1952 abrió en Calcuta el Nirmal Hriday, que significa casa del corazón puro, un lugar donde las personas encontradas agonizando en la calle podían ser atendidas y acompañadas con dignidad. La congregación creció con los años hasta contar miles de hermanas activas en decenas de países, y hoy las Misioneras de la Caridad siguen con el mismo trabajo que nació aquel día en Calcuta.</p>

<p>Y en 1979 recibió el Premio Nobel de la Paz, y donó toda la cantidad a los pobres de Calcuta, rechazando el banquete tradicional reservado a los premiados. Murió en la misma ciudad el 5 de septiembre de 1997. El papa Juan Pablo II la beatificó el 19 de octubre de 2003, y el papa Francisco la canonizó el 4 de septiembre de 2016, en una ceremonia a la que asistieron también mil quinientas personas sin hogar, llegadas de toda Italia.</p>

<p>A esta figura está dedicado uno de los libros de la colección Pequeños Grandes Valientes, disponible en italiano, inglés y español. Cuenta a los niños la vida de Anjezë desde que era una niña, en una casa donde la comida escaseaba y el amor no.</p>

<p>¿Qué pasaría si un niño empezara a mirar, cada día, a quien nadie mira?</p>`,
      },
    },
  },
  {
    id: 4,
    slug: 'michael-phelps-bambino-nuotatore-piu-decorato',
    date: '2026-07-08',
    type: 'character',
    content: {
      IT: {
        title: 'Michael Phelps da bambino: come nasce il nuotatore più decorato della storia olimpica',
        excerpt:
          'Un\'insegnante lo aveva dato per spacciato: troppo irrequieto, incapace di stare fermo. Michael Phelps era un bambino con l\'ADHD, e in una piscina trovò lo spazio per trasformare quell\'energia in disciplina, fino a diventare l\'atleta più decorato della storia olimpica.',
        body: `<p>A scuola, un'insegnante disse a sua madre che quel bambino non sarebbe mai riuscito a concentrarsi su niente. Michael Phelps aveva pochi anni e in classe non stava fermo un istante, si agitava, interrompeva, sembrava incapace di seguire una lezione fino alla fine. A nove anni arrivò la diagnosi: disturbo da deficit di attenzione e iperattività, l'ADHD.</p>

<p>Nato a Baltimora, nel Maryland, il 30 giugno 1985, Michael era il più piccolo di tre figli. Sua madre Debbie era preside di una scuola media e non si arrese all'idea che quell'energia incontenibile fosse solo un problema da correggere. Cercò un modo per incanalarla, e lo trovò in una piscina.</p>

<p>A sette anni Michael iniziò a nuotare, spinto anche dall'esempio delle sorelle maggiori, già atlete. All'inizio non amava mettere la faccia sott'acqua e imparò prima il dorso. E fu in acqua che quell'energia, che a scuola sembrava un ostacolo, trovò uno spazio dove diventare qualcosa di utile: la concentrazione necessaria per contare le bracciate e rispettare i tempi, ripetendo lo stesso gesto per ore.</p>

<p>A dieci anni deteneva un record nazionale di categoria nei 100 metri farfalla. A undici iniziò ad allenarsi con Bob Bowman, il coach che lo avrebbe seguito per il resto della carriera al North Baltimore Aquatic Club. Bowman intuì presto che quel ragazzino aveva un talento raro, ma non lo trattò mai come un fenomeno da proteggere. Gli costruì intorno una disciplina fatta di orari fissi e allenamenti quotidiani, lo stesso tipo di struttura che aiuta molti bambini con ADHD a trovare un punto fermo.</p>

<p>Il resto è storia dello sport. Phelps debuttò alle Olimpiadi di Sydney nel 2000, a quindici anni, senza salire sul podio. Quattro anni dopo, ad Atene, tornò a casa con sei ori e due bronzi. Ma fu a Pechino, nel 2008, che scrisse una pagina che nessuno aveva mai scritto prima: otto medaglie d'oro in una singola edizione dei Giochi, un record che superò quello di Mark Spitz, fermo a sette dal 1972. Tra Sydney 2000 e Rio 2016, il conto finale segna 28 medaglie, 23 delle quali d'oro: nessun altro atleta nella storia dei Giochi si è mai avvicinato a questi numeri.</p>

<p>Negli anni successivi al ritiro, Phelps ha parlato apertamente delle difficoltà attraversate anche da adulto, tra ansia e depressione, raccontando quanto lo sport lo avesse aiutato a gestire un disagio che a scuola nessuno sapeva come affrontare. E ha ricordato spesso quella frase dell'insegnante che lo aveva dato per spacciato, non per rivendicarsi una rivincita, ma per raccontare a chi si sente sbagliato che a volte basta trovare il posto giusto per usare bene quello che si ha.</p>

<p>La sua storia è raccontata anche nel libro della collana Piccoli Grandi Eroi, disponibile su Amazon: un racconto pensato per i bambini che stanno imparando a leggere, e che ripercorre gli anni in cui Michael imparò a trasformare l'irrequietezza in energia, e l'energia in disciplina.</p>

<p>Quanti bambini oggi vengono etichettati come "troppo" prima ancora di scoprire dove mettere quella stessa energia?</p>`,
      },
      EN: {
        title: 'Michael Phelps as a child: how the most decorated swimmer in Olympic history was made',
        excerpt:
          'A teacher had written him off: too restless, unable to sit still. Michael Phelps was a child with ADHD, and in a swimming pool he found the space to turn that energy into discipline, going on to become the most decorated athlete in Olympic history.',
        body: `<p>At school, a teacher told his mother that boy would never manage to focus on anything. Michael Phelps was still young, and in the classroom he could not sit still for a moment: he fidgeted, he interrupted, he seemed incapable of following a lesson through to the end. At nine, the diagnosis arrived: attention deficit hyperactivity disorder, ADHD.</p>

<p>Born in Baltimore, Maryland, on 30 June 1985, Michael was the youngest of three children. His mother, Debbie, was a middle school headteacher, and she refused to accept that all that boundless energy was simply a problem to be corrected. She looked for a way to channel it, and she found it in a swimming pool.</p>

<p>At seven, Michael started swimming, encouraged also by the example of his older sisters, who were already competitive athletes. At first, he did not like putting his face under the water, and he learned backstroke first. And it was in the water that this energy, which at school had seemed such a hindrance, found a space to become something useful: the concentration needed to count strokes and keep to the pace, repeating the same movement for hours.</p>

<p>By the age of ten he held an age-group national record in the 100-metre butterfly. At eleven, he began training with Bob Bowman, the coach who would guide him for the rest of his career at the North Baltimore Aquatic Club. Bowman quickly sensed that the boy had a rare talent, but he never treated him as a prodigy to be shielded. He built a discipline around him made of fixed hours and daily training, the same kind of structure that helps many children with ADHD find something solid to hold on to.</p>

<p>The rest is sporting history. Phelps made his Olympic debut at the Sydney Games in 2000, aged fifteen, without reaching the podium. Four years later, in Athens, he came home with six golds and two bronzes. But it was in Beijing, in 2008, that he wrote a page no one had ever written before: eight gold medals at a single edition of the Games, a record that surpassed Mark Spitz's seven, held since 1972. Between Sydney 2000 and Rio 2016, his final tally stands at 28 medals, 23 of them gold: no other athlete in the history of the Games has ever come close to those numbers.</p>

<p>In the years since retiring, Phelps has spoken openly about the difficulties he faced even as an adult, including anxiety and depression, describing how much sport had helped him manage a struggle that no one at school had known how to address. And he has often recalled that teacher's remark, the one that had written him off, not to claim some kind of revenge, but to tell anyone who feels wrong that sometimes all it takes is finding the right place to put to good use what you already have.</p>

<p>His story is also told in the book from the Little Great Heroes collection, available on Amazon: a story written for children who are learning to read, tracing the years in which Michael learned to turn restlessness into energy, and energy into discipline.</p>

<p>How many children today are labelled as "too much" before they even discover where to put that same energy?</p>`,
      },
      ES: {
        title: 'Michael Phelps de niño: así nace el nadador más laureado de la historia olímpica',
        excerpt:
          'Una profesora lo había dado por perdido: demasiado inquieto, incapaz de estarse quieto. Michael Phelps era un niño con TDAH, y en una piscina encontró el espacio para transformar esa energía en disciplina, hasta convertirse en el atleta más laureado de la historia olímpica.',
        body: `<p>En el colegio, una profesora le dijo a su madre que aquel niño nunca conseguiría concentrarse en nada. Michael Phelps era muy pequeño y en clase no paraba quieto ni un instante: se agitaba, interrumpía, parecía incapaz de seguir una lección hasta el final. A los nueve años llegó el diagnóstico: trastorno por déficit de atención e hiperactividad, el TDAH.</p>

<p>Nacido en Baltimore, en Maryland, el 30 de junio de 1985, Michael era el menor de tres hermanos. Su madre, Debbie, era directora de un instituto y no se resignó a la idea de que aquella energía incontenible fuera solo un problema que corregir. Buscó una manera de encauzarla, y la encontró en una piscina.</p>

<p>A los siete años Michael empezó a nadar, animado también por el ejemplo de sus hermanas mayores, que ya eran atletas. Al principio no le gustaba meter la cara bajo el agua, y aprendió antes la espalda. Y fue en el agua donde aquella energía, que en el colegio parecía un obstáculo, encontró un espacio donde convertirse en algo útil: la concentración necesaria para contar las brazadas y respetar los tiempos, repitiendo el mismo gesto durante horas.</p>

<p>A los diez años ostentaba un récord nacional de su categoría en los 100 metros mariposa. A los once empezó a entrenar con Bob Bowman, el entrenador que lo acompañaría el resto de su carrera en el North Baltimore Aquatic Club. Bowman intuyó pronto que aquel chico tenía un talento poco común, pero nunca lo trató como un fenómeno al que había que proteger. Construyó a su alrededor una disciplina hecha de horarios fijos y entrenamientos diarios, el mismo tipo de estructura que ayuda a muchos niños con TDAH a encontrar un punto de apoyo.</p>

<p>El resto es historia del deporte. Phelps debutó en los Juegos Olímpicos de Sídney en 2000, con quince años, sin subir al podio. Cuatro años después, en Atenas, volvió a casa con seis oros y dos bronces. Pero fue en Pekín, en 2008, cuando escribió una página que nadie había escrito antes: ocho medallas de oro en una sola edición de los Juegos, un récord que superó el de Mark Spitz, que se mantenía en siete desde 1972. Entre Sídney 2000 y Río 2016, el balance final es de 28 medallas, 23 de ellas de oro: ningún otro atleta en la historia de los Juegos se ha acercado jamás a estas cifras.</p>

<p>En los años posteriores a su retirada, Phelps ha hablado abiertamente de las dificultades que atravesó también de adulto, entre ansiedad y depresión, contando cuánto le había ayudado el deporte a gestionar un malestar que en el colegio nadie sabía cómo abordar. Y ha recordado a menudo aquella frase de la profesora que lo había dado por perdido, no para reivindicar una revancha, sino para contarle a quien se siente equivocado que a veces basta con encontrar el lugar adecuado para aprovechar bien lo que se tiene.</p>

<p>Su historia se cuenta también en el libro de la colección Pequeños Grandes Valientes, disponible en Amazon: un relato pensado para los niños que están aprendiendo a leer, que recorre los años en que Michael aprendió a transformar la inquietud en energía, y la energía en disciplina.</p>

<p>¿Cuántos niños reciben hoy la etiqueta de "demasiado" antes incluso de descubrir dónde poner esa misma energía?</p>`,
      },
    },
  },
  {
    id: 5,
    slug: 'domande-bambini-disabilita',
    date: '2026-07-08',
    type: 'advice',
    content: {
      IT: {
        title: 'Le domande dei bambini sulla disabilità: perché rispondere conta più che stare zitti',
        excerpt:
          "L'imbarazzo nasce quasi sempre dal silenzio, non dalla differenza. Un bambino nota qualcosa di diverso in una persona e fa una domanda diretta, e l'adulto accanto si affretta a zittirlo, come se la curiosità fosse un errore da correggere invece che un gesto da accompagnare.",
        body: `<p>L'imbarazzo nasce quasi sempre dal silenzio, non dalla differenza. Un bambino nota qualcosa di diverso in una persona e fa una domanda diretta, e l'adulto accanto si affretta a zittirlo, come se la curiosità fosse un errore da correggere invece che un gesto da accompagnare.</p>

<p>E in quel momento si perde un'occasione di relazione. Il messaggio che il bambino riceve non sta nelle parole dell'adulto, ma nel silenzio imposto. Quella differenza diventa un argomento da evitare, qualcosa di cui vergognarsi, anche quando nessuno lo dice ad alta voce.</p>

<p>I bambini chiedono tutto senza filtri, perché non hanno ancora imparato le convenzioni che spingono un adulto ad abbassare la voce o a guardare altrove per educazione. Ed è questa mancanza di sovrastrutture a farli imparare più in fretta di noi: una domanda a cui si risponde con calma resta, mentre un imbarazzo taciuto si trasforma in distanza, e la distanza è più difficile da colmare di qualsiasi risposta scomoda.</p>

<p>Rispondere con serenità non significa avere sempre la risposta perfetta. Significa non trattare la domanda come un problema da chiudere in fretta. Se un bambino chiede perché una persona usa una sedia a rotelle, o perché non vede con gli occhi ma con le mani, basta rispondere con la stessa naturalezza con cui si spiega perché il cielo è blu. Il tono conta più del contenuto: se l'adulto resta tranquillo, il bambino impara che la differenza non è un pericolo, e questa lezione resta più a lungo di qualunque spiegazione tecnica.</p>

<p>Una buona abitudine è lasciare che il bambino finisca di parlare prima di rispondere, senza interromperlo con un cambio di discorso. Il tempo che si prende per ascoltare la domanda intera vale quanto la risposta stessa.</p>

<p>Questo non riguarda soltanto la disabilità. Riguarda ogni volta che un bambino nota qualcosa di diverso da quello che conosce e lo dice ad alta voce, senza il timore che paralizza gli adulti. Il coraggio di fare una domanda sincera resta un ponte anche fuori dall'infanzia: nel lavoro, quando non osiamo chiedere per paura di sembrare impreparati, e nelle relazioni, quando taciamo per non urtare qualcuno che invece vorrebbe solo essere ascoltato.</p>

<p>E lo stesso meccanismo si attiva quando una storia viene letta ad alta voce. Un bambino ascolta il racconto di una persona, che ha vissuto un ostacolo e lo ha trasformato in qualcosa di suo, e da lì nascono le domande più oneste: come faceva, cosa provava. Non serve inventare parole complicate, basta seguire la curiosità del bambino un passo alla volta, senza saltare alla pagina successiva per chiudere l'argomento.</p>

<p>La biografia diventa un terreno neutro: non si parla della persona che si ha davanti, ma di una storia, e da lì la domanda esce più facilmente. Le biografie illustrate nascono anche per questo, per dare ai bambini uno spazio dove le domande sulla differenza trovano una risposta prima ancora di essere fatte ad alta voce davanti a qualcuno che potrebbe sentirsi a disagio.</p>

<p>Forse l'inclusione comincia in un gesto piccolo: lasciare che la domanda venga fatta, senza fretta di chiudere il discorso.</p>`,
      },
      EN: {
        title: "Children's questions about disability: why answering matters more than staying quiet",
        excerpt:
          'Embarrassment almost always comes from silence, not from difference. A child notices something different about a person and asks a direct question, and the adult standing nearby rushes to hush them, as though curiosity were a mistake to correct rather than a gesture to guide.',
        body: `<p>Embarrassment almost always comes from silence, not from difference. A child notices something different about a person and asks a direct question, and the adult standing nearby rushes to hush them, as though curiosity were a mistake to correct rather than a gesture to guide.</p>

<p>And in that moment, a chance for connection is lost. The message the child receives lies not in the adult's words, but in the silence imposed on them. That difference becomes a subject to avoid, something to feel ashamed of, even when no one says so aloud.</p>

<p>Children ask everything without filters, because they have not yet learned the conventions that push an adult to lower their voice or look away out of politeness. And it is this lack of pretence that lets them learn faster than we do: a question answered calmly stays with them, while an embarrassment kept quiet turns into distance, and distance is harder to bridge than any awkward answer.</p>

<p>Answering calmly does not mean always having the perfect answer. It means not treating the question as a problem to be closed quickly. If a child asks why a person uses a wheelchair, or why someone sees with their hands rather than their eyes, it is enough to answer with the same ease used to explain why the sky is blue. Tone matters more than content: if the adult stays calm, the child learns that difference is not a danger, and that lesson lasts longer than any technical explanation.</p>

<p>A good habit is to let the child finish speaking before answering, without cutting them off with a change of subject. The time taken to listen to the whole question matters just as much as the answer itself.</p>

<p>This is not only about disability. It applies every time a child notices something different from what they already know and says it out loud, without the fear that paralyses adults. The courage to ask a sincere question remains a bridge well beyond childhood: at work, when we do not dare to ask for fear of seeming unprepared, and in relationships, when we stay quiet so as not to upset someone who would actually rather just be heard.</p>

<p>And the same mechanism kicks in when a story is read aloud. A child listens to the account of a person, who faced an obstacle and turned it into something of their own, and from there come the most honest questions: how did they manage, what did it feel like. There is no need to invent complicated words, just follow the child's curiosity one step at a time, without skipping to the next page to close the subject.</p>

<p>The biography becomes neutral ground: it is not about the person standing in front of them, but about a story, and from there the question comes out more easily. Illustrated biographies exist for this reason too, to give children a space where questions about difference find an answer before they are even asked aloud in front of someone who might feel uncomfortable.</p>

<p>Perhaps inclusion begins with one small gesture: letting the question be asked, without any hurry to close the conversation.</p>`,
      },
      ES: {
        title: 'Las preguntas de los niños sobre la discapacidad: por qué responder importa más que callar',
        excerpt:
          'La vergüenza casi siempre nace del silencio, no de la diferencia. Un niño se fija en algo distinto en una persona y hace una pregunta directa, y el adulto que tiene al lado se apresura a mandarlo callar, como si la curiosidad fuera un error que corregir en lugar de un gesto que acompañar.',
        body: `<p>La vergüenza casi siempre nace del silencio, no de la diferencia. Un niño se fija en algo distinto en una persona y hace una pregunta directa, y el adulto que tiene al lado se apresura a mandarlo callar, como si la curiosidad fuera un error que corregir en lugar de un gesto que acompañar.</p>

<p>Y en ese momento se pierde una ocasión de relación. El mensaje que recibe el niño no está en las palabras del adulto, sino en el silencio impuesto. Esa diferencia se convierte en un tema que evitar, algo de lo que avergonzarse, aunque nadie lo diga en voz alta.</p>

<p>Los niños preguntan todo sin filtros, porque todavía no han aprendido las convenciones que llevan a un adulto a bajar la voz o mirar hacia otro lado por educación. Y es precisamente esa falta de artificios lo que les hace aprender más rápido que nosotros: una pregunta respondida con calma permanece, mientras que una vergüenza callada se transforma en distancia, y la distancia es más difícil de salvar que cualquier respuesta incómoda.</p>

<p>Responder con serenidad no significa tener siempre la respuesta perfecta. Significa no tratar la pregunta como un problema que cerrar deprisa. Si un niño pregunta por qué una persona usa silla de ruedas, o por qué no ve con los ojos sino con las manos, basta con responder con la misma naturalidad con la que se explica por qué el cielo es azul. El tono importa más que el contenido: si el adulto permanece tranquilo, el niño aprende que la diferencia no es un peligro, y esa lección permanece más tiempo que cualquier explicación técnica.</p>

<p>Una buena costumbre es dejar que el niño termine de hablar antes de responder, sin interrumpirlo con un cambio de tema. El tiempo que se dedica a escuchar la pregunta entera vale tanto como la respuesta misma.</p>

<p>Esto no tiene que ver solo con la discapacidad. Tiene que ver con cada vez que un niño se fija en algo distinto de lo que ya conoce y lo dice en voz alta, sin el miedo que paraliza a los adultos. El valor de hacer una pregunta sincera sigue siendo un puente también fuera de la infancia: en el trabajo, cuando no nos atrevemos a preguntar por miedo a parecer poco preparados, y en las relaciones, cuando callamos para no molestar a alguien que en realidad solo querría que lo escucharan.</p>

<p>Y el mismo mecanismo se activa cuando se lee un cuento en voz alta. Un niño escucha el relato de una persona, que vivió un obstáculo y lo transformó en algo propio, y de ahí nacen las preguntas más honestas: cómo lo hacía, qué sentía. No hace falta inventar palabras complicadas, basta con seguir la curiosidad del niño paso a paso, sin saltar a la página siguiente para cerrar el tema.</p>

<p>La biografía se convierte en un terreno neutral: no se habla de la persona que se tiene delante, sino de una historia, y desde ahí la pregunta surge con más facilidad. Las biografías ilustradas nacen también para esto, para dar a los niños un espacio donde las preguntas sobre la diferencia encuentran una respuesta antes incluso de formularse en voz alta delante de alguien que podría sentirse incómodo.</p>

<p>Quizá la inclusión empiece con un gesto pequeño: dejar que la pregunta se haga, sin prisa por cerrar la conversación.</p>`,
      },
    },
  },
  {
    id: 6,
    slug: 'perche-storie-vere-non-favole-prima-lettura',
    date: '2026-07-14',
    type: 'project',
    content: {
      IT: {
        title: 'Perché ho scelto le biografie vere e non le favole per i bambini che imparano a leggere',
        excerpt:
          "Il primo giorno in cui un bambino legge una frase da solo, senza che nessuno gli tenga la mano sulla pagina, succede qualcosa che vale la pena di non sciupare. Ecco perché nei libri di Piccoli Grandi Eroi le storie sono sempre vere, mai inventate.",
        body: `<p>Il primo giorno in cui un bambino legge una frase da solo, senza che nessuno gli tenga la mano sulla pagina, succede qualcosa che vale la pena di non sciupare. È una fatica vera, fatta di lettere che si incastrano piano, di parole che si ricompongono una sillaba dopo l'altra. E quella fatica merita una ricompensa che non sia una favola.</p>

<p>Quando ho iniziato a lavorare su Piccoli Grandi Eroi, mi sono fatta una domanda che sembrava semplice e che invece ha deciso tutto il resto: cosa deve trovare un bambino alla fine di quello sforzo? Una storia vera, qualcuno che ha vissuto, che ha fatto esattamente quello che il libro racconta.</p>

<p>Non è una preferenza stilistica, è una convinzione che riguarda il valore che diamo al tempo dei bambini in quella fase precisa. La finzione ha un potere enorme, e nessuno lo discute, ma quel potere può aspettare. La prima lettura, quella in cui ogni frase è una piccola scalata, no.</p>

<p>Un bambino che legge che qualcuno ha costruito una scuola dove tutti dicevano che non si potesse fare sta facendo due cose insieme: sta decifrando dei segni sulla pagina, e sta scoprendo che quella frase racconta qualcosa che è accaduto, non qualcosa che qualcuno ha inventato per farlo sognare. Non è una metafora del coraggio: è un fatto. E credo che questa differenza, che a un adulto può sembrare sottile, per un bambino di sei anni sia enorme, perché cambia il modo in cui guarda quello che sta leggendo, e forse anche quello che pensa sia possibile per lui.</p>

<p>Per questo il linguaggio dei libri è calibrato per chi sta imparando a leggere: frasi brevi, costruzioni semplici, senza subordinate che si arrampicano una sull'altra. Ma quella semplicità non deve svuotare il contenuto. Un bambino che sta facendo il suo primo sforzo di lettura, che affronta ogni frase come una piccola scalata, merita comunque la verità intera, raccontata in un modo che possa arrivarci da solo.</p>

<p>C'è poi un secondo pezzo di questa scelta, che riguarda chi sta intorno al bambino in quel momento. Ogni libro della collana arriva con schede scaricabili gratuitamente, pensate per essere usate subito, senza che chi le propone debba prima costruirci sopra un percorso. Non è un accessorio aggiunto alla fine: è parte della stessa idea. Se un bambino scopre che quella storia è vera, il passo naturale che segue è voler saperne di più. Le schede esistono per raccogliere quella curiosità nel momento in cui è più viva, che è subito dopo l'ultima pagina.</p>

<p>Libri per la prima lettura esistono; biografie per l'infanzia esistono; materiali didattici gratuiti esistono. Questi tre elementi, presi singolarmente, non sono una novità. La novità è metterli insieme nello stesso libro, pensato per chi sta iniziando a leggere. Ed è la ragione per cui, ogni volta che qualcuno mi scrive che suo figlio ha chiuso uno di questi libri e ha chiesto "ma è vero?", so di aver fatto la scelta giusta.</p>`,
      },
      EN: {
        title: 'Why I Chose True Stories Over Fairy Tales for Children Learning to Read',
        excerpt:
          'The first time a child reads a sentence entirely alone, something happens that deserves to matter. That is why Gipi Visconti chose true stories over fairy tales for Little Great Heroes, and why the difference is anything but a stylistic detail.',
        body: `<p>The first day a child reads a sentence alone, with no one holding their hand on the page, something happens that is worth not wasting. It is real effort, made of letters slotting together slowly, of words rebuilding themselves one syllable at a time. And that effort deserves a reward that is not a fairy tale.</p>

<p>When I started working on Little Great Heroes, I asked myself a question that seemed simple and that ended up deciding everything else: what should a child find at the end of that effort? A true story, someone who actually lived, who did exactly what the book describes.</p>

<p>It is not a stylistic preference; it is a conviction about the value we give to children's time at that precise stage. Fiction has enormous power, and no one disputes that, but that power can wait. First reading, the one in which every sentence is a small climb, cannot.</p>

<p>A child reading that someone built a school where everyone said it could not be done is doing two things at once: decoding marks on a page, and discovering that the sentence describes something that actually happened, not something invented to make them dream. It is not a metaphor for courage: it is a fact. And I believe this difference, which to an adult might seem subtle, is enormous for a six-year-old, because it changes the way they look at what they are reading, and perhaps also what they think is possible for themselves.</p>

<p>This is why the language of the books is calibrated for children learning to read: short sentences, simple constructions, without subordinate clauses climbing one on top of another. But that simplicity must not empty out the content. A child making their first effort at reading, facing every sentence like a small climb, still deserves the whole truth, told in a way that can reach them on their own.</p>

<p>There is then a second part to this choice, one that concerns the people around the child at that moment. Every book in the series comes with free downloadable worksheets, designed to be used straight away, without whoever proposes them having to build a whole programme around them first. This is not an add-on tacked on at the end: it is part of the same idea. If a child discovers that the story is true, the natural next step is wanting to know more. The worksheets exist to catch that curiosity at the moment it is most alive, which is right after the last page.</p>

<p>Books for early reading exist; children's biographies exist; free teaching materials exist. Taken individually, these three elements are nothing new. What is new is putting them together in the same book, designed for children who are just starting to read. And that is why, every time someone writes to me that their child closed one of these books and asked "but is it true?", I know I made the right choice.</p>`,
      },
      ES: {
        title: 'Por qué elegí biografías reales y no cuentos de hadas para los niños que aprenden a leer',
        excerpt:
          'El primer día en que un niño lee una frase él solo es un esfuerzo real, que no merece premiarse con un cuento de hadas. Gipi Visconti explica por qué Pequeños Grandes Valientes elige historias verdaderas, y por qué esa diferencia no es un simple detalle de estilo.',
        body: `<p>El primer día en que un niño lee una frase él solo, sin que nadie le sujete la mano sobre la página, sucede algo que merece la pena no desperdiciar. Es un esfuerzo real, hecho de letras que encajan despacio, de palabras que se recomponen sílaba a sílaba. Y ese esfuerzo merece una recompensa que no sea un cuento de hadas.</p>

<p>Cuando empecé a trabajar en Pequeños Grandes Valientes, me hice una pregunta que parecía sencilla y que sin embargo lo decidió todo lo demás: ¿qué debe encontrar un niño al final de ese esfuerzo? Una historia verdadera, alguien que vivió de verdad, que hizo exactamente lo que el libro cuenta.</p>

<p>No es una preferencia estilística, es una convicción sobre el valor que damos al tiempo de los niños en esa etapa precisa. La ficción tiene un poder enorme, y nadie lo discute, pero ese poder puede esperar. La primera lectura, esa en la que cada frase es una pequeña escalada, no.</p>

<p>Un niño que lee que alguien construyó una escuela donde todos decían que no se podía hacer está haciendo dos cosas a la vez: está descifrando signos sobre la página, y está descubriendo que esa frase cuenta algo que ocurrió de verdad, no algo que alguien inventó para hacerle soñar. No es una metáfora del valor: es un hecho. Y creo que esa diferencia, que a un adulto puede parecerle sutil, para un niño de seis años es enorme, porque cambia el modo en que mira lo que está leyendo, y quizás también lo que piensa que es posible para él.</p>

<p>Por eso el lenguaje de los libros está calibrado para quien está aprendiendo a leer: frases cortas, construcciones sencillas, sin subordinadas que se trepan unas sobre otras. Pero esa sencillez no debe vaciar el contenido. Un niño que hace su primer esfuerzo de lectura, que afronta cada frase como una pequeña escalada, merece de todos modos la verdad entera, contada de un modo al que pueda llegar solo.</p>

<p>Hay luego una segunda parte de esta elección, que tiene que ver con quienes rodean al niño en ese momento. Cada libro de la colección viene con fichas descargables gratuitas, pensadas para usarse de inmediato, sin que quien las proponga tenga que construir antes todo un recorrido alrededor. No es un añadido de última hora: es parte de la misma idea. Si un niño descubre que esa historia es verdadera, el paso natural que sigue es querer saber más. Las fichas existen para recoger esa curiosidad en el momento en que está más viva, que es justo después de la última página.</p>

<p>Libros para la primera lectura existen; biografías infantiles existen; materiales didácticos gratuitos existen. Estos tres elementos, tomados por separado, no son ninguna novedad. La novedad está en juntarlos en el mismo libro, pensado para quien empieza a leer. Y por eso, cada vez que alguien me escribe que su hijo ha cerrado uno de estos libros y ha preguntado "¿pero esto es verdad?", sé que he tomado la decisión correcta.</p>`,
      },
    },
  },
  {
    id: 7,
    slug: 'chi-era-coco-chanel',
    date: '2026-07-15',
    type: 'character',
    content: {
      IT: {
        title: "Chi era Coco Chanel e come un'infanzia in orfanotrofio ha cambiato la moda",
        excerpt:
          "Prima di diventare la donna che ha rivoluzionato la moda del Novecento, Gabrielle Chanel era una bambina cresciuta in un orfanotrofio, tra le monache che le insegnarono a cucire. La sua storia inizia lì, molto prima di rue Cambon.",
        body: `<p>Gabrielle Bonheur Chanel nasce nel 1883 a Saumur, in Francia, in un ospizio per persone povere. Quando ha undici anni la madre muore di tubercolosi, e il padre, un venditore ambulante che ha sempre avuto poco tempo per i figli, affida lei e le sorelle a un orfanotrofio gestito da religiose, nell'abbazia di Aubazine. Non tornerà mai a riprenderle.</p>

<p>Aubazine è un luogo severo, fatto di regole rigide e di giornate scandite dal silenzio, ma è lì che Gabrielle impara a cucire: le monache le insegnano un mestiere che, con il tempo, diventerà la sua vita intera. A diciotto anni lascia l'orfanotrofio e si trasferisce a Moulins, dove lavora come sarta e canta nei cabaret della zona. È in uno di questi locali che riceve il soprannome che porterà per sempre: Coco.</p>

<p>E la storia della sarta di Moulins comincia a intrecciarsi con quella della donna che rivoluzionerà la moda. Nel 1910, con l'aiuto economico prima di Étienne Balsan e poi di Arthur Capel, apre un piccolo negozio di cappelli in rue Cambon, a Parigi. Tre anni dopo, a Deauville, comincia a disegnare abiti comodi usando il jersey, un tessuto fino ad allora riservato alla biancheria intima maschile: le donne dell'epoca sono abituate a corsetti stretti e gonne pesanti, e i vestiti di Gabrielle sembrano appartenere a un altro mondo.</p>

<p>Nel 1921 apre la boutique al numero 31 di rue Cambon, quella che diventerà il cuore della sua maison, e lo stesso anno lancia un profumo realizzato insieme al chimico Ernest Beaux: lo sceglie tra una serie di campioni numerati e decide di chiamarlo semplicemente Chanel N°5, dal numero del flacone che ha preferito. Qualche anno più tardi, nel 1925, presenta il tailleur, la giacca dritta e la gonna aderente che diventeranno il simbolo del suo stile, fatto di linee pulite e di tessuti morbidi, senza inutili fronzoli.</p>

<p>Con questi due gesti, uno stile e un profumo, Gabrielle Chanel cambia il modo in cui le donne si vestono e si presentano al mondo. Non disegna solo abiti: toglie i corsetti e lascia che il corpo delle donne si muova con naturalezza. La comodità diventa eleganza, e la semplicità diventa un segno di forza.</p>

<p>È una storia che vale la pena raccontare a un bambino per questo: perché mostra come da un'infanzia difficile, fatta di perdite e di regole rigide, possa nascere qualcosa di completamente nuovo. Gabrielle non aveva soldi né una famiglia alle spalle, ma aveva imparato un mestiere, e a quel mestiere ha dedicato tutta la sua ostinazione.</p>

<p>Il libro di Gipi Visconti dedicato a Coco Chanel, parte della collana Piccoli Grandi Eroi, racconta questo percorso con parole e immagini pensate per i bambini che iniziano a leggere: la storia di una donna che ha imparato a cucire in un orfanotrofio e ha finito per cambiare il modo in cui il mondo intero si veste.</p>`,
      },
      EN: {
        title: 'Who Was Coco Chanel, and How a Childhood in an Orphanage Changed Fashion',
        excerpt:
          'Before becoming the woman who revolutionised twentieth-century fashion, Gabrielle Chanel was a child growing up in an orphanage, taught to sew by the nuns who raised her. Her story begins there, long before rue Cambon.',
        body: `<p>Gabrielle Bonheur Chanel was born in 1883 in Saumur, France, in a poorhouse for the destitute. When she was eleven, her mother died of tuberculosis, and her father, a travelling salesman who had always had little time for his children, placed her and her sisters in an orphanage run by nuns, at the abbey of Aubazine. He never came back for them.</p>

<p>Aubazine is a severe place, made of rigid rules and days marked by silence, but it is there that Gabrielle learns to sew: the nuns teach her a trade that, in time, will become her entire life. At eighteen she leaves the orphanage and moves to Moulins, where she works as a seamstress and sings in the local cabarets. It is in one of these venues that she receives the nickname she will carry for the rest of her life: Coco.</p>

<p>And the story of the seamstress from Moulins begins to weave together with that of the woman who will revolutionise fashion. In 1910, with financial help first from Étienne Balsan and then from Arthur Capel, she opens a small hat shop in rue Cambon, in Paris. Three years later, in Deauville, she starts designing comfortable clothes using jersey, a fabric until then reserved for men's underwear: the women of the time are used to tight corsets and heavy skirts, and Gabrielle's clothes seem to belong to another world.</p>

<p>In 1921 she opens the boutique at number 31 rue Cambon, the one that will become the heart of her maison, and that same year she launches a perfume created together with the chemist Ernest Beaux: she chooses it from a series of numbered samples and decides to call it simply Chanel N°5, after the number of the bottle she preferred. A few years later, in 1925, she presents the tailleur, the straight jacket and fitted skirt that will become the symbol of her style, made of clean lines and soft fabrics, without unnecessary frills.</p>

<p>With these two gestures, a style and a perfume, Gabrielle Chanel changes the way women dress and present themselves to the world. She does not just design clothes: she does away with corsets and lets women's bodies move naturally. Comfort becomes elegance, and simplicity becomes a mark of strength.</p>

<p>This is a story worth telling a child for this reason: because it shows how something entirely new can be born out of a difficult childhood, made of loss and rigid rules. Gabrielle had no money and no family behind her, but she had learned a trade, and she devoted all her stubbornness to it.</p>

<p>The book by Gipi Visconti dedicated to Coco Chanel, part of the Little Great Heroes series, tells this journey with words and images designed for children who are starting to read: the story of a woman who learned to sew in an orphanage and ended up changing the way the entire world dresses.</p>`,
      },
      ES: {
        title: 'Quién fue Coco Chanel y cómo una infancia en un orfanato cambió la moda',
        excerpt:
          'Antes de convertirse en la mujer que revolucionó la moda del siglo XX, Gabrielle Chanel fue una niña criada en un orfanato, donde las monjas le enseñaron a coser. Su historia empieza ahí, mucho antes de la rue Cambon.',
        body: `<p>Gabrielle Bonheur Chanel nace en 1883 en Saumur, Francia, en un hospicio para personas pobres. Cuando tiene once años su madre muere de tuberculosis, y su padre, un vendedor ambulante que siempre tuvo poco tiempo para sus hijos, la deja a ella y a sus hermanas en un orfanato dirigido por religiosas, en la abadía de Aubazine. Nunca volverá a buscarlas.</p>

<p>Aubazine es un lugar severo, hecho de normas rígidas y de jornadas marcadas por el silencio, pero es allí donde Gabrielle aprende a coser: las monjas le enseñan un oficio que, con el tiempo, se convertirá en toda su vida. A los dieciocho años deja el orfanato y se traslada a Moulins, donde trabaja como costurera y canta en los cabarés de la zona. Es en uno de esos locales donde recibe el apodo que llevará para siempre: Coco.</p>

<p>Y la historia de la costurera de Moulins empieza a entrelazarse con la de la mujer que revolucionará la moda. En 1910, con la ayuda económica primero de Étienne Balsan y después de Arthur Capel, abre una pequeña tienda de sombreros en la rue Cambon, en París. Tres años después, en Deauville, empieza a diseñar vestidos cómodos usando el jersey, un tejido hasta entonces reservado a la ropa interior masculina: las mujeres de la época están acostumbradas a corsés estrechos y faldas pesadas, y los vestidos de Gabrielle parecen pertenecer a otro mundo.</p>

<p>En 1921 abre la boutique del número 31 de la rue Cambon, la que se convertirá en el corazón de su maison, y ese mismo año lanza un perfume creado junto al químico Ernest Beaux: lo elige entre una serie de muestras numeradas y decide llamarlo simplemente Chanel N°5, por el número del frasco que había preferido. Unos años después, en 1925, presenta el tailleur, la chaqueta recta y la falda ajustada que se convertirán en el símbolo de su estilo, hecho de líneas limpias y tejidos suaves, sin adornos innecesarios.</p>

<p>Con estos dos gestos, un estilo y un perfume, Gabrielle Chanel cambia el modo en que las mujeres se visten y se presentan al mundo. No se limita a diseñar vestidos: elimina los corsés y deja que el cuerpo de las mujeres se mueva con naturalidad. La comodidad se convierte en elegancia, y la sencillez se convierte en una señal de fuerza.</p>

<p>Es una historia que merece la pena contar a un niño por esto: porque muestra cómo de una infancia difícil, hecha de pérdidas y de normas rígidas, puede nacer algo completamente nuevo. Gabrielle no tenía dinero ni una familia detrás, pero había aprendido un oficio, y a ese oficio dedicó toda su obstinación.</p>

<p>El libro de Gipi Visconti dedicado a Coco Chanel, parte de la colección Pequeños Grandes Valientes, cuenta este recorrido con palabras e imágenes pensadas para los niños que empiezan a leer: la historia de una mujer que aprendió a coser en un orfanato y acabó cambiando la forma en que se viste el mundo entero.</p>`,
      },
    },
  },
  {
    id: 8,
    slug: 'ascoltare-i-bambini-quando-insistono',
    date: '2026-07-21',
    type: 'advice',
    content: {
      IT: {
        title: 'Perché dovremmo ascoltare i bambini quando insistono',
        excerpt:
          "Un episodio qualunque tra una madre e suo figlio durante un esercizio di letto-scrittura diventa lo spunto per una riflessione sull'ascolto vero, quello capace di riconoscere quando un bambino ha ragione.",
        body: `<p>Ero al computer, mio figlio aveva appena aperto un nuovo quaderno di letto-scrittura, fatto con cura, con poche parole per pagina, immagini chiare e puntini da seguire. Si era messo lì da solo, concentrato, con l'aria di chi vuole fare bene le cose.</p>

<p>Io ero nella stanza, ma con la testa altrove: rispondevo a una mail e controllavo qualcos'altro, senza entrare in quello che stava facendo. Ogni tanto alzavo lo sguardo e dicevo "bravo", tanto per dire qualcosa.</p>

<p>Poi è arrivata la seconda pagina, divisa in due parti: sopra immagini con puntini, sotto parole con puntini. Lui si è fermato, ha sfogliato il libro avanti e indietro ed è arrivato a una pagina più avanti. "Mamma, dobbiamo usare quelli qui per fare questo," mi ha detto.</p>

<p>Io, senza guardare bene, gli ho risposto: "No amore, stai sbagliando, vai avanti." Lui ha insistito: "No mamma, guarda, c'è scritto." E io mi sono irrigidita, con lo sguardo a metà tra lui e lo schermo: "Fai come ti ho detto."</p>

<p>Non ha mollato. È tornato indietro, ha indicato, ha provato a spiegarmi; e più insisteva, più mi innervosivo, finché ho alzato la voce: "Ti ho detto che è così, basta." Silenzio. Poi gli occhi pieni di lacrime, ma non si è fermato: ha continuato, piano, "Mamma, ma è giusto così."</p>

<p>E lì è successo qualcosa. Mi sono fermata, ho chiuso il computer, l'ho guardato per la prima volta in quei minuti con attenzione vera. "Fammi vedere."</p>

<p>Ha ripreso il libro, è tornato a quella pagina, ha letto le istruzioni, lentamente, ma le ha lette. E aveva ragione, del tutto: quella seconda parte dell'esercizio si faceva usando gli elementi di qualche pagina più avanti. Lui aveva letto e aveva collegato quello che serviva; io invece avevo dato per scontato di avere ragione, e avevo corretto senza nemmeno guardare.</p>

<p>Mi si è stretto qualcosa dentro, e mi sono sentita piccola davanti a lui. "Amore, scusa," gli ho detto, semplice, senza giustificarmi. "Ho sbagliato io, non ti ho ascoltato." L'ho abbracciato forte: "Tu avevi ragione. Hai letto e hai insistito finché non ti ho ascoltato: hai fatto una cosa bellissima."</p>

<p>Lui si è appoggiato a me e, tra le lacrime, mi ha detto una frase che mi è rimasta addosso: "Mi sono sentito sbagliato."</p>

<p>E lì ho capito tutto. Non era solo un esercizio: era fiducia, era il suo modo di dirmi che stava crescendo e che aveva bisogno di essere creduto, prima ancora di essere corretto.</p>

<p>Abbiamo ripreso insieme, questa volta con attenzione vera. Lui faceva gli esercizi con calma, li collegava, leggeva; era concentrato e sereno. Io dicevo poco, guardavo: imparavo.</p>

<p>Un bambino che insiste, raramente lo fa per capriccio: ha visto qualcosa, ha collegato dei pezzi, e chiede solo che qualcuno si fermi un attimo a guardare con lui.</p>

<p>La prossima volta che un bambino insiste per dirci qualcosa, forse la domanda giusta non è chi ha ragione, ma cosa succederebbe se ci fermassimo a guardare prima di rispondere.</p>`,
      },
      EN: {
        title: 'Why We Should Listen When Children Insist',
        excerpt:
          'An ordinary moment between a mother and her son during a reading exercise becomes the starting point for a reflection on real listening: the kind that recognises when a child is right.',
        body: `<p>I was at the computer, and my son had just opened a new reading and writing workbook, put together with care, with few words per page, clear pictures and dots to follow. He had sat down on his own, focused, with the look of someone who wants to get things right.</p>

<p>I was in the room, but my mind was elsewhere: I was replying to an email and checking something else, without engaging with what he was doing. Every so often I looked up and said "well done", just to say something.</p>

<p>Then came the second page, split into two parts: pictures with dots on top, words with dots below. He stopped, flicked back and forth through the book and reached a page further on. "Mum, we need to use these here to do this," he told me.</p>

<p>Without looking properly, I answered: "No love, you're getting it wrong, move on." He insisted: "No mum, look, it says so." And I stiffened, my eyes half on him and half on the screen: "Do as I told you."</p>

<p>He didn't give up. He went back, pointed, tried to explain it to me; and the more he insisted, the more worked up I got, until I raised my voice: "I told you it's like this, that's enough." Silence. Then his eyes filled with tears, but he didn't stop: he carried on, quietly, "Mum, but this is right."</p>

<p>And that's when something happened. I stopped, closed the computer, and looked at him for the first time in those minutes with real attention. "Show me."</p>

<p>He picked the book back up, went back to that page, and read the instructions slowly, but he read them. And he was right, completely right: that second part of the exercise had to be done using the elements from a page further on. He had read and connected what was needed; I, on the other hand, had assumed I was right, and had corrected him without even looking.</p>

<p>Something tightened inside me, and I felt small in front of him. "I'm sorry, love," I told him, simply, without justifying myself. "I was wrong, I didn't listen to you." I hugged him tight: "You were right. You read it and kept insisting until I listened to you: you did something wonderful."</p>

<p>He leaned against me and, through his tears, said something that has stayed with me: "I felt like I was wrong."</p>

<p>And that's when I understood everything. It wasn't just an exercise: it was trust, it was his way of telling me he was growing up and that he needed to be believed, before being corrected.</p>

<p>We started again together, this time with real attention. He did the exercises calmly, connected them, read them; he was focused and at ease. I said little, I watched: I was learning.</p>

<p>A child who insists rarely does it out of stubbornness: he has noticed something, connected some pieces, and is simply asking for someone to stop for a moment and look with him.</p>

<p>Next time a child insists on telling us something, perhaps the right question isn't who is right, but what would happen if we stopped to look before answering.</p>`,
      },
      ES: {
        title: 'Por qué deberíamos escuchar a los niños cuando insisten',
        excerpt:
          'Un episodio cualquiera entre una madre y su hijo durante un ejercicio de lectoescritura se convierte en el punto de partida de una reflexión sobre la escucha verdadera, esa capaz de reconocer cuándo un niño tiene razón.',
        body: `<p>Estaba en el ordenador, y mi hijo acababa de abrir un cuaderno nuevo de lectoescritura, hecho con cuidado, con pocas palabras por página, imágenes claras y puntitos que seguir. Se había sentado solo, concentrado, con la actitud de quien quiere hacer bien las cosas.</p>

<p>Yo estaba en la habitación, pero con la cabeza en otra parte: contestaba un correo y miraba otra cosa, sin entrar en lo que él estaba haciendo. De vez en cuando levantaba la vista y decía "muy bien", por decir algo.</p>

<p>Luego llegó la segunda página, dividida en dos partes: arriba imágenes con puntitos, abajo palabras con puntitos. Él se detuvo, hojeó el libro adelante y atrás y llegó a una página más avanzada. "Mamá, tenemos que usar esto de aquí para hacer esto", me dijo.</p>

<p>Yo, sin mirar bien, le contesté: "No, cariño, te equivocas, sigue adelante." Él insistió: "No, mamá, mira, lo pone aquí." Y yo me puse rígida, con la mirada a medio camino entre él y la pantalla: "Haz lo que te he dicho."</p>

<p>No se rindió. Volvió atrás, señaló, intentó explicármelo; y cuanto más insistía, más me irritaba yo, hasta que levanté la voz: "Te he dicho que es así, basta." Silencio. Luego los ojos se le llenaron de lágrimas, pero no se detuvo: siguió, bajito, "Mamá, pero es así, está bien."</p>

<p>Y ahí pasó algo. Me detuve, cerré el ordenador, y lo miré por primera vez en esos minutos con atención de verdad. "Enséñame."</p>

<p>Volvió a coger el libro, regresó a esa página, y leyó las instrucciones despacio, pero las leyó. Y tenía razón, del todo: esa segunda parte del ejercicio se hacía usando los elementos de una página más adelante. Él había leído y había relacionado lo que hacía falta; yo, en cambio, había dado por hecho que tenía razón, y lo había corregido sin siquiera mirar.</p>

<p>Se me encogió algo por dentro, y me sentí pequeña delante de él. "Cariño, perdóname", le dije, sencillamente, sin justificarme. "Me he equivocado yo, no te he escuchado." Lo abracé fuerte: "Tenías razón. Has leído y has insistido hasta que te he escuchado: has hecho algo precioso."</p>

<p>Él se apoyó en mí y, entre lágrimas, me dijo una frase que se me ha quedado grabada: "Me he sentido equivocado."</p>

<p>Y ahí lo entendí todo. No era solo un ejercicio: era confianza, era su manera de decirme que estaba creciendo y que necesitaba que le creyeran, antes incluso de ser corregido.</p>

<p>Retomamos juntos, esta vez con atención de verdad. Él hacía los ejercicios con calma, los relacionaba, leía; estaba concentrado y tranquilo. Yo decía poco, miraba: aprendía.</p>

<p>Un niño que insiste, raras veces lo hace por capricho: ha visto algo, ha relacionado piezas, y solo pide que alguien se pare un momento a mirar con él.</p>

<p>La próxima vez que un niño insista en decirnos algo, quizá la pregunta correcta no sea quién tiene razón, sino qué pasaría si nos parásemos a mirar antes de responder.</p>`,
      },
    },
  },
  {
    id: 9,
    slug: 'chi-era-leonardo-da-vinci',
    date: '2026-07-27',
    type: 'character',
    content: {
      IT: {
        title: 'Chi era Leonardo da Vinci e perché la sua curiosità può ispirare un bambino',
        excerpt:
          'Leonardo da Vinci riempiva i suoi quaderni di domande, osservazioni e progetti, perché ogni dettaglio del mondo gli sembrava degno di essere capito. La sua storia mostra quanto lontano possa arrivare la curiosità di un bambino.',
        body: `<p>Leonardo nacque il 15 aprile 1452 ad Anchiano, una piccola frazione vicino al borgo di Vinci, figlio di un notaio e di una giovane contadina che non si sposarono mai. Essere un figlio illegittimo, in quell'epoca, significava restare escluso da molte strade tradizionali, come l'università o la professione notarile che il padre avrebbe voluto tramandargli; e fu forse questa esclusione a lasciargli una libertà che pochi altri bambini del suo tempo potevano permettersi.</p>

<p>Ancora ragazzo, si trasferì con il padre a Firenze, dove entrò nella bottega di Andrea del Verrocchio, uno degli artisti più stimati della città. Lì imparò a dipingere, a scolpire, a lavorare i metalli e a costruire macchine, restando in bottega per anni prima di cominciare a lavorare per conto proprio.</p>

<p>Era mancino, e scriveva da destra verso sinistra, tanto che le sue pagine si leggono bene solo allo specchio. Per secoli si è pensato che lo facesse per nascondere i suoi segreti, ma la spiegazione più semplice è che, essendo mancino, scrivere in quel modo gli permetteva di non sporcare l'inchiostro con la mano che si muoveva sul foglio. Quella scrittura rovesciata, ancora oggi, è uno dei dettagli che incuriosisce di più i bambini quando scoprono chi era Leonardo.</p>

<p>E fu nei suoi quaderni, migliaia di pagine oggi conosciute come i Codici, che Leonardo mise tutto se stesso. Non era un artista che dipingeva soltanto: osservava il volo degli uccelli e disegnava macchine capaci di planare, studiava il corpo umano per capire come funzionassero i muscoli e il cuore, immaginava argini per deviare i fiumi, ponti girevoli, ingranaggi, persino un cavaliere meccanico che si muoveva da solo. In quegli stessi anni disegnò anche l'Uomo Vitruviano, la figura umana inscritta in un cerchio e in un quadrato, che ancora oggi riconosciamo ovunque, dai libri di scuola alle monete. Molte delle sue idee restarono solo sulla carta, perché mancavano i materiali o le tecniche per costruirle, ma bastano a mostrare come vedesse il mondo: un enorme meccanismo da capire pezzo per pezzo.</p>

<p>Delle sue opere, l'Ultima Cena e la Gioconda restano le più conosciute in tutto il mondo. Dipinse l'Ultima Cena tra il 1495 e il 1499 su un muro del refettorio di Santa Maria delle Grazie, a Milano, mentre lavorava per il duca Ludovico il Moro; e qualche anno dopo, tornato a Firenze, iniziò il ritratto, che oggi chiamiamo la Gioconda, portandolo con sé per il resto della vita e continuando a ritoccarlo. Oggi quel piccolo dipinto si trova al Louvre, a Parigi, dietro un vetro che lo protegge dai milioni di visitatori che ogni anno vanno a cercarlo.</p>

<p>Morì il 2 maggio 1519 ad Amboise, in Francia, dove si era trasferito su invito del re Francesco I. Accanto a lui, fino all'ultimo, c'era Francesco Melzi, l'allievo a cui lasciò in eredità tutti i suoi disegni e i suoi appunti; senza quella scelta, probabilmente, oggi conosceremmo molto meno della sua mente.</p>

<p>Raccontare Leonardo a un bambino non significa elencare le sue invenzioni, ma mostrargli qualcuno che faceva domande continue, che guardava una foglia caduta o un vortice d'acqua nel fiume e voleva capire perché si muovesse in quel modo. Cosa succede se lasciamo che anche un bambino faccia la stessa domanda, senza dargli subito la risposta?</p>

<p>Il libro "Leonardo Da Vinci", sottotitolato "Il bambino che immaginava il futuro", racconta questa storia ai lettori più piccoli della collana Piccoli Grandi Eroi.</p>`,
      },
      EN: {
        title: 'Who Was Leonardo da Vinci, and How Can His Curiosity Inspire a Child?',
        excerpt:
          'Leonardo da Vinci filled his notebooks with questions, observations and designs because every detail of the world seemed worth understanding. His story shows how far a child’s curiosity can reach.',
        body: `<p>Leonardo was born on 15 April 1452 in Anchiano, a small hamlet near the town of Vinci, the son of a notary and a young peasant woman who never married. Being born outside marriage at that time meant being excluded from many traditional paths, including university and the notarial profession his father might otherwise have passed on to him; perhaps that exclusion gave him a freedom few other children of his time could enjoy.</p>

<p>While still young, he moved with his father to Florence, where he entered the workshop of Andrea del Verrocchio, one of the city's most highly regarded artists. There he learnt to paint, sculpt, work with metal and build machines, remaining in the workshop for years before beginning to work independently.</p>

<p>He was left-handed and wrote from right to left, so his pages are easiest to read in a mirror. For centuries people believed he did this to conceal his secrets, but the simplest explanation is that writing in this direction allowed him to avoid smudging the ink with his hand as it moved across the page. That mirror writing is still one of the details that most intrigues children when they discover Leonardo's story.</p>

<p>And it was in his notebooks, thousands of pages now known as the Codices, that Leonardo recorded the workings of his mind. He was not simply an artist who painted: he observed the flight of birds and designed machines capable of gliding, studied the human body to understand how muscles and the heart worked, and imagined river defences, revolving bridges, mechanisms and even a mechanical knight that could move by itself. During those years he also drew the Vitruvian Man, the human figure enclosed within a circle and a square, which is still recognised everywhere, from schoolbooks to coins. Many of his ideas remained on paper because the materials or techniques needed to build them did not yet exist, but they reveal how he saw the world: as an immense mechanism to be understood piece by piece.</p>

<p>Of all his works, The Last Supper and the Mona Lisa remain the best known around the world. He painted The Last Supper between 1495 and 1499 on a wall in the refectory of Santa Maria delle Grazie in Milan, while working for Duke Ludovico Sforza; a few years later, after returning to Florence, he began the portrait we now call the Mona Lisa, carrying it with him for the rest of his life and continuing to refine it. Today that small painting hangs in the Louvre in Paris, behind glass that protects it from the millions of visitors who come to see it each year.</p>

<p>He died on 2 May 1519 in Amboise, France, where he had moved at the invitation of King Francis I. Francesco Melzi remained beside him until the end, and Leonardo left all his drawings and notes to this devoted pupil; without that decision, we would probably know far less about his mind today.</p>

<p>Introducing Leonardo to a child does not mean listing his inventions, but showing them someone who never stopped asking questions, who could watch a falling leaf or a whirlpool in a river and want to understand why it moved that way. What happens when we let a child ask the same question without giving them the answer immediately?</p>

<p>The book "Leonardo Da Vinci", subtitled "The Boy Who Imagined the Future", tells this story to the youngest readers in the Little Great Heroes series.</p>`,
      },
      ES: {
        title: 'Quién fue Leonardo da Vinci y por qué su curiosidad puede inspirar a un niño',
        excerpt:
          'Leonardo da Vinci llenaba sus cuadernos de preguntas, observaciones y proyectos, porque cada detalle del mundo le parecía digno de ser comprendido. Su historia muestra hasta dónde puede llegar la curiosidad de un niño.',
        body: `<p>Leonardo nació el 15 de abril de 1452 en Anchiano, una pequeña aldea cercana al pueblo de Vinci, hijo de un notario y de una joven campesina que nunca se casaron. Ser un hijo ilegítimo, en aquella época, significaba quedar excluido de muchos caminos tradicionales, como la universidad o la profesión notarial que su padre habría querido transmitirle; quizá esa exclusión le dio una libertad de la que pocos niños de su tiempo podían disfrutar.</p>

<p>Siendo todavía joven, se trasladó con su padre a Florencia, donde entró en el taller de Andrea del Verrocchio, uno de los artistas más apreciados de la ciudad. Allí aprendió a pintar, esculpir, trabajar los metales y construir máquinas, y permaneció durante años antes de comenzar a trabajar por su cuenta.</p>

<p>Era zurdo y escribía de derecha a izquierda, por lo que sus páginas se leen bien únicamente con un espejo. Durante siglos se creyó que lo hacía para ocultar sus secretos, pero la explicación más sencilla es que, al ser zurdo, escribir de ese modo le permitía no emborronar la tinta con la mano al desplazarse por la hoja. Esa escritura invertida sigue siendo uno de los detalles que más despierta la curiosidad de los niños cuando descubren quién fue Leonardo.</p>

<p>Y fue en sus cuadernos, miles de páginas que hoy conocemos como los Códices, donde Leonardo dejó todo lo que pasaba por su mente. No era un artista que se limitara a pintar: observaba el vuelo de los pájaros y diseñaba máquinas capaces de planear, estudiaba el cuerpo humano para comprender cómo funcionaban los músculos y el corazón, e imaginaba diques para desviar los ríos, puentes giratorios, mecanismos e incluso un caballero mecánico que podía moverse solo. En aquellos años también dibujó el Hombre de Vitruvio, la figura humana inscrita en un círculo y un cuadrado, que aún reconocemos en todas partes, desde los libros escolares hasta las monedas. Muchas de sus ideas permanecieron sobre el papel porque faltaban los materiales o las técnicas para construirlas, pero muestran cómo veía el mundo: un enorme mecanismo que debía comprender pieza por pieza.</p>

<p>Entre sus obras, La última cena y La Gioconda siguen siendo las más conocidas en todo el mundo. Pintó La última cena entre 1495 y 1499 en una pared del refectorio de Santa Maria delle Grazie, en Milán, mientras trabajaba para el duque Ludovico Sforza; unos años después, al regresar a Florencia, comenzó el retrato que hoy llamamos La Gioconda, lo llevó consigo durante el resto de su vida y continuó retocándolo. Actualmente, ese pequeño cuadro se encuentra en el Louvre de París, detrás de un cristal que lo protege de los millones de visitantes que acuden a verlo cada año.</p>

<p>Murió el 2 de mayo de 1519 en Amboise, Francia, donde se había instalado por invitación del rey Francisco I. A su lado, hasta el final, estuvo Francesco Melzi, el discípulo al que dejó en herencia todos sus dibujos y apuntes; sin aquella decisión, probablemente hoy conoceríamos mucho menos de su mente.</p>

<p>Contarle la vida de Leonardo a un niño no significa enumerar sus inventos, sino mostrarle a alguien que hacía preguntas sin descanso, que miraba una hoja al caer o un remolino de agua en el río y quería comprender por qué se movía de esa manera. ¿Qué ocurre si dejamos que un niño haga la misma pregunta, sin darle enseguida la respuesta?</p>

<p>El libro "Leonardo Da Vinci", subtitulado "El niño que imaginaba el futuro", cuenta esta historia a los lectores más pequeños de la colección Pequeños Grandes Valientes.</p>`,
      },
    },
  },
  {
    id: 10,
    slug: 'guardare-prima-di-giudicare',
    date: '2026-08-05',
    type: 'project',
    content: {
      IT: {
        title: 'Guardare prima di giudicare: la lezione che i bambini non hanno mai smesso di darci',
        excerpt:
          'Osservo spesso i bambini mentre ascoltano una storia o sfogliano un libro, e noto una cosa che a noi adulti sfugge quasi sempre: prima fanno esperienza, poi danno un significato a ciò che hanno visto o sentito.',
        body: `<p>Osservo spesso i bambini mentre ascoltano una storia o sfogliano un libro, e noto una cosa che a noi adulti sfugge quasi sempre: non giudicano subito quello che hanno davanti. Prima fanno esperienza, poi, se serve, danno un significato a ciò che hanno visto o sentito. Non anticipano un'etichetta, aspettano che il significato emerga da solo.</p>

<p>A farmi riflettere su questo è stata una conversazione recente, in cui qualcuno mi ha fatto notare quanto sia scomodo, ma necessario, essere meno giudicanti. E sono tornata a pensare a come funzioniamo invece noi adulti: mettiamo etichette prima ancora di aver capito se qualcosa ci riguarda davvero, se ci interessa, se ha un valore per noi. Il giudizio arriva prima dell'esperienza, non dopo.</p>

<p>Da lì è nata una domanda che mi sono portata dietro per giorni: se togliessimo il giudizio, resterebbe comunque una valutazione, più pulita e più funzionale? E questo ci renderebbe cinici?</p>

<p>La parola cinismo porta con sé un'idea di distacco freddo, quasi egoista, come se scegliere senza giudicare significasse smettere di curarsi delle cose. Ma forse non è questo il punto: forse si tratta invece di responsabilità, di scegliere senza caricare ogni decisione di morale o del bisogno di essere approvati da qualcuno.</p>

<p>Mi è tornato in mente, a questo proposito, un episodio che da sempre mi colpisce: quello in cui Gesù scaccia i mercanti dal tempio. Non media, non cerca di farsi capire, non spiega: agisce. Ed è in quella immediatezza che vedo qualcosa che non è cinismo, ma chiarezza; una chiarezza che nasce dall'aver già attraversato l'esperienza, e non dall'averla giudicata da lontano.</p>

<p>Forse il punto non è diventare freddi, ma diventare essenziali. Tornare a guardare le cose per quello che sono, prima di decidere cosa significano: esattamente come fanno i bambini, ogni volta che si trovano davanti a qualcosa di nuovo.</p>

<p>È un pensiero che ritrovo nel modo in cui racconto le biografie della collana Piccoli Grandi Eroi. Quando presento ai bambini una vita vera, come quella di un'esploratrice o di uno scienziato, non parto da un giudizio già dato: racconto i fatti e le scelte, senza nascondere le difficoltà, e lascio che sia il bambino a costruirsi la propria idea. Nessuna etichetta anticipata, nessuna morale scritta in copertina. Solo l'esperienza della storia, prima di ogni significato.</p>

<p>Quanto delle nostre scelte è davvero nostro, e quanto invece è filtrato dal bisogno di giudicare prima ancora di aver guardato?</p>`,
      },
      EN: {
        title: 'Looking Before Judging: The Lesson Children Have Never Stopped Teaching Us',
        excerpt:
          'I often watch children as they listen to a story or leaf through a book, and notice something that nearly always escapes us adults: first they experience what is before them, then they give meaning to what they have seen or heard.',
        body: `<p>I often watch children as they listen to a story or leaf through a book, and notice something that nearly always escapes us adults: they do not immediately judge what is in front of them. First they experience it; then, if needed, they give meaning to what they have seen or heard. They do not attach a label in advance; they wait for meaning to emerge on its own.</p>

<p>A recent conversation prompted this reflection. Someone made me realise how uncomfortable, yet necessary, it can be to be less judgemental. It led me back to the way we adults often behave: we attach labels before we have even understood whether something concerns us, interests us or has value for us. Judgement comes before experience, not after it.</p>

<p>From there came a question that stayed with me for days: if we set judgement aside, would we still be left with an assessment, one that was cleaner and more useful? And would that make us cynical?</p>

<p>The word cynicism carries an idea of cold, almost selfish detachment, as though choosing without judging meant ceasing to care. But perhaps that is not the point. Perhaps it is instead a matter of responsibility: choosing without loading every decision with morality or the need for someone else's approval.</p>

<p>An episode that has always struck me came back to mind: Jesus driving the merchants from the temple. He does not mediate, try to make himself understood or explain: he acts. In that immediacy I see something that is not cynicism but clarity; a clarity born of having already lived through the experience, rather than judging it from afar.</p>

<p>Perhaps the point is not to become cold, but to become essential. To return to seeing things for what they are before deciding what they mean, just as children do whenever they encounter something new.</p>

<p>It is a thought I recognise in the way I tell the biographies in the Little Great Heroes series. When I introduce children to a real life, such as that of an explorer or a scientist, I do not begin with a judgement already made: I tell the facts and the choices, without hiding the difficulties, and let each child form their own view. No label in advance, no moral written on the cover. Only the experience of the story, before any meaning is assigned.</p>

<p>How many of our choices are truly our own, and how many are filtered through the need to judge before we have even looked?</p>`,
      },
      ES: {
        title: 'Mirar antes de juzgar: la lección que los niños nunca han dejado de darnos',
        excerpt:
          'Observo a menudo a los niños mientras escuchan una historia u hojean un libro, y reparo en algo que a los adultos casi siempre se nos escapa: primero viven la experiencia y después dan significado a lo que han visto u oído.',
        body: `<p>Observo a menudo a los niños mientras escuchan una historia u hojean un libro, y reparo en algo que a los adultos casi siempre se nos escapa: no juzgan de inmediato lo que tienen delante. Primero viven la experiencia; después, si hace falta, dan significado a lo que han visto u oído. No se adelantan a poner una etiqueta, sino que esperan a que el significado surja por sí solo.</p>

<p>Una conversación reciente me llevó a reflexionar sobre ello. Alguien me hizo ver lo incómodo, pero necesario, que puede ser juzgar menos. Y volví a pensar en cómo funcionamos los adultos: ponemos etiquetas antes incluso de haber entendido si algo nos concierne, nos interesa o tiene valor para nosotros. El juicio llega antes que la experiencia, no después.</p>

<p>A partir de ahí nació una pregunta que me acompañó durante días: si elimináramos el juicio, ¿quedaría una valoración más limpia y funcional? ¿Eso nos volvería cínicos?</p>

<p>La palabra cinismo lleva asociada una idea de distanciamiento frío, casi egoísta, como si elegir sin juzgar significara dejar de interesarse por las cosas. Pero quizá no se trate de eso, sino de responsabilidad: de elegir sin cargar cada decisión de moral o de la necesidad de recibir la aprobación de alguien.</p>

<p>A este respecto, me vino a la cabeza un episodio que siempre me ha impresionado: aquel en el que Jesús expulsa a los mercaderes del templo. No negocia, no intenta hacerse entender, no da explicaciones: actúa. Y en esa inmediatez veo algo que no es cinismo, sino claridad; una claridad que nace de haber atravesado la experiencia, no de haberla juzgado desde lejos.</p>

<p>Quizá la cuestión no sea volvernos fríos, sino ir a lo esencial. Volver a mirar las cosas por lo que son antes de decidir qué significan, igual que hacen los niños cada vez que se encuentran ante algo nuevo.</p>

<p>Es un pensamiento que reconozco en mi forma de contar las biografías de la colección Pequeños Grandes Valientes. Cuando presento a los niños una vida real, como la de una exploradora o un científico, no parto de un juicio previo: cuento los hechos y las decisiones, sin ocultar las dificultades, y dejo que cada niño forme su propia opinión. Ninguna etiqueta anticipada, ninguna moraleja escrita en la portada. Solo la experiencia de la historia, antes de cualquier significado.</p>

<p>¿Qué parte de nuestras decisiones es realmente nuestra y qué parte está filtrada por la necesidad de juzgar antes incluso de haber mirado?</p>`,
      },
    },
  },
  {
    id: 11,
    slug: 'valentino-rossi-perche-raccontarlo-ai-bambini',
    date: '2026-08-11',
    type: 'character',
    content: {
      IT: {
        title: 'Chi è Valentino Rossi e perché raccontarlo ai bambini',
        excerpt:
          'Quel bambino che guidava un go-kart nel cortile di Tavullia non sapeva dove lo avrebbe portato la sua voglia di andare veloce. Curva dopo curva, Valentino Rossi è diventato uno dei nomi che il motociclismo non dimenticherà.',
        body: `<p>Quando aveva sei anni, Valentino Rossi guidava già un go-kart nel cortile di casa a Tavullia, la cittadina delle Marche dove la sua famiglia si era trasferita da Urbino. Non correva per vincere, correva perché non riusciva a stare fermo: ogni curva del cortile era una promessa, e lui la rincorreva ogni giorno.</p>

<p>Suo padre Graziano aveva corso in moto prima di lui, e quella passione era rimasta nell'aria di casa, come un profumo di benzina che nessuno aveva mai davvero spento. Ma fu Valentino a sceglierla per sé, prima sui kart e poi sulle due ruote, e in quella scelta c'era già tutto quello che sarebbe diventato: la voglia di andare oltre, di provare ancora, di non fermarsi alla prima curva riuscita.</p>

<p>E il talento, quando è vero, si vede presto. Rossi arrivò in moto ancora ragazzino, e vinse. Vinse nella classe più piccola, poi in quella intermedia, poi nella classe regina, la 500, che sarebbe diventata MotoGP proprio mentre lui continuava a correre. Nove titoli mondiali, in categorie diverse, in anni diversi, ma sempre con lo stesso gesto: quello di un ragazzo che si piega sulla moto come se stesse abbracciando la pista.</p>

<p>Il soprannome "il Dottore" gli è rimasto addosso per tutta la carriera, quasi per gioco, perché Rossi è un cognome comune tra i medici in Italia. Ma è diventato vero quando tutti hanno capito che quel ragazzo non correva solo veloce: capiva la pista, la sentiva, la leggeva come pochi altri sapevano fare.</p>

<p>Ha corso per tantissimi anni, cambiando moto e squadra più volte, senza mai perdere quello sguardo di chi si diverte davvero. Quando si è ritirato, il suo numero, il 46, è stato ritirato con lui: nessun altro pilota lo porterà più.</p>

<p>Quel bambino nel cortile di Tavullia non sapeva dove lo avrebbe portato quella voglia di andare veloce. Sapeva solo che gli piaceva, e ha continuato a inseguirla, curva dopo curva, fino a diventare uno dei nomi che il motociclismo non dimenticherà.</p>

<p>La storia di Valentino Rossi è raccontata nel libro a lui dedicato della collana Piccoli Grandi Eroi, <em>Il bambino che correva con il vento</em>, per chi, magari guidando un piccolo kart in un cortile, sta già rincorrendo la propria curva.</p>`,
      },
      EN: {
        title: 'Who is Valentino Rossi and why his story is worth telling children',
        excerpt:
          'The boy who drove a go-kart around a yard in Tavullia had no idea where his love of speed would take him. Corner after corner, Valentino Rossi became one of the names motorcycling will not forget.',
        body: `<p>When he was six years old, Valentino Rossi was already driving a go-kart in the yard of his family home in Tavullia, the small town in the Marche region where his family had moved from Urbino. He wasn't racing to win, he was racing because he couldn't sit still: every corner of that yard was a promise, and he chased it every day.</p>

<p>His father Graziano had raced motorcycles before him, and that passion had stayed in the air at home, like a smell of petrol nobody had ever quite switched off. But it was Valentino who chose it for himself, first on karts and then on two wheels, and in that choice lay everything he would become: the urge to go further, to try again, never to settle for the first corner taken well.</p>

<p>And real talent shows itself early. Rossi reached motorcycle racing while still a boy, and he won. He won in the smallest class, then in the middle one, then in the premier class, the 500cc, which would become MotoGP while he kept on racing. Nine world titles, across different categories and different years, but always with the same gesture: a young man leaning into his bike as if he were embracing the track.</p>

<p>The nickname "the Doctor" stuck with him throughout his career, almost as a joke, since Rossi is a common surname among doctors in Italy. But it became true once everyone understood that this young man wasn't just fast: he understood the track, he felt it, he read it in a way few others could.</p>

<p>He raced for many years, changing bikes and teams more than once, never losing that look of someone who was truly enjoying himself. When he retired, his number, 46, retired with him: no other rider will ever carry it again.</p>

<p>That boy in the yard at Tavullia had no idea where his love of speed would take him. He simply knew he loved it, and he kept chasing it, corner after corner, until he became one of the names motorcycling will not forget.</p>

<p>Valentino Rossi's story is told in the book dedicated to him in The Great Heroes collection, <em>The boy who rode with the wind</em>, for anyone who, perhaps steering a small kart around a yard, is already chasing their own corner.</p>`,
      },
      ES: {
        title: 'Quién es Valentino Rossi y por qué contarles su historia a los niños',
        excerpt:
          'Aquel niño que conducía un kart en el patio de Tavullia no sabía adónde lo llevarían sus ganas de ir rápido. Curva tras curva, Valentino Rossi se convirtió en uno de los nombres que el motociclismo no olvidará.',
        body: `<p>Cuando tenía seis años, Valentino Rossi ya conducía un kart en el patio de su casa en Tavullia, la pequeña localidad de las Marcas a la que su familia se había trasladado desde Urbino. No corría para ganar, corría porque no podía estarse quieto: cada curva de aquel patio era una promesa, y él la perseguía cada día.</p>

<p>Su padre Graziano había corrido en moto antes que él, y aquella pasión se había quedado en el aire de la casa, como un olor a gasolina que nadie había apagado del todo. Pero fue Valentino quien la eligió para sí mismo, primero con karts y después sobre dos ruedas, y en aquella elección ya estaba todo lo que llegaría a ser: las ganas de ir más allá, de intentarlo de nuevo, de no conformarse con la primera curva bien tomada.</p>

<p>Y el talento verdadero se muestra pronto. Rossi llegó a las motos siendo casi un niño, y ganó. Ganó en la categoría más pequeña, luego en la intermedia, luego en la categoría reina, la 500, que se convertiría en MotoGP mientras él seguía corriendo. Nueve títulos mundiales, en categorías distintas y en años distintos, pero siempre con el mismo gesto: el de un joven que se inclina sobre la moto como si abrazara la pista.</p>

<p>El apodo "el Doctor" se le quedó para siempre, casi en broma, porque Rossi es un apellido común entre los médicos en Italia. Pero se volvió verdadero cuando todos entendieron que aquel joven no solo era rápido: entendía la pista, la sentía, la leía como pocos sabían hacerlo.</p>

<p>Corrió durante muchísimos años, cambiando de moto y de equipo varias veces, sin perder nunca esa mirada de quien disfruta de verdad. Cuando se retiró, su número, el 46, se retiró con él: ningún otro piloto volverá a llevarlo.</p>

<p>Aquel niño en el patio de Tavullia no sabía adónde lo llevarían esas ganas de ir rápido. Solo sabía que le gustaba, y siguió persiguiéndolo, curva tras curva, hasta convertirse en uno de los nombres que el motociclismo no olvidará.</p>

<p>La historia de Valentino Rossi se cuenta en el libro que le dedica la colección Pequeños Grandes Valientes, <em>El niño que corría con el viento</em>, para quien, quizá conduciendo un pequeño kart en un patio, ya esté persiguiendo su propia curva.</p>`,
      },
    },
  },
  {
    id: 12,
    slug: 'chi-era-nelson-mandela-bambini',
    date: '2026-08-18',
    type: 'character',
    content: {
      IT: {
        title: 'Chi era Nelson Mandela e perché la sua storia parla ancora ai bambini',
        excerpt:
          'Nelson Mandela ha passato ventisette anni in prigione, e quando ne è uscito non ha cercato vendetta: ha scelto di guidare il paese che lo aveva rinchiuso, provando a tenerlo unito invece di dividerlo ancora.',
        body: `<p>Nelson Mandela ha passato ventisette anni in prigione, e quando ne è uscito non ha cercato vendetta: ha scelto di guidare il paese che lo aveva rinchiuso, provando a tenerlo unito invece di dividerlo ancora.</p>

<p>Nacque il 18 luglio 1918 a Mvezo, un villaggio dell'Eastern Cape, in Sudafrica, e il padre gli diede il nome Rolihlahla, che significa "tirare il ramo di un albero", nel senso di chi combina guai. Il nome Nelson arrivò più tardi, il primo giorno di scuola, quando la maestra Mdingane assegnò a ogni bambino un nome inglese, come si usava allora nelle scuole missionarie.</p>

<p>E da giovane si avvicinò all'African National Congress, il movimento che si opponeva all'apartheid: il sistema che dal 1948 divideva i sudafricani per colore della pelle, negando alla popolazione nera il diritto di voto, di movimento, di scelta del lavoro e persino del quartiere in cui vivere. Per anni Mandela lottò con metodi pacifici, tra boicottaggi e campagne di disobbedienza civile. Poi, quando il governo rispose alle proteste con la violenza e mise fuori legge l'ANC, si convinse che servisse anche la lotta armata, e guidò un'ala del movimento dedicata al sabotaggio di obiettivi strategici, evitando di colpire le persone.</p>

<p>Fu arrestato nel 1962 e, nel 1964, al termine del processo di Rivonia, condannato all'ergastolo. Passò diciotto anni nel carcere di Robben Island, un'isola al largo di Città del Capo dove i prigionieri politici neri venivano trattati con particolare durezza, tra lavori forzati in una cava di calce e celle piccole e umide. Con gli altri detenuti organizzò lezioni di storia, diritto e politica, tanto che quel luogo divenne noto, tra i compagni di prigionia, come l'università di Robben Island: qualcuno vi entrò analfabeta e ne uscì con una laurea. Mandela stesso continuò a studiare legge per corrispondenza, negli anni in cui gli era concesso.</p>

<p>Fu poi trasferito in altre prigioni sulla terraferma, dove le condizioni migliorarono e dove iniziarono i primi contatti segreti con il governo. Uscì l'11 febbraio 1990, dopo ventisette anni di carcere complessivi. E invece di alimentare la rabbia che avrebbe avuto ogni diritto di provare, lavorò al fianco del presidente Frederik de Klerk per smantellare l'apartheid attraverso il negoziato. Nel 1993 i due ricevettero insieme il premio Nobel per la pace.</p>

<p>Nel 1994 si tennero le prime elezioni sudafricane aperte a tutte le razze, e Mandela ne uscì primo presidente nero del paese, in carica fino al 1999. Governò cercando di tenere insieme una nazione divisa per legge da decenni, e promosse la Commissione per la verità e la riconciliazione, che invitava vittime e responsabili dei crimini dell'apartheid a raccontare pubblicamente ciò che era accaduto. Un anno dopo l'elezione, indossò la maglia verde e oro degli Springbok, la squadra di rugby fino ad allora simbolo del vecchio Sudafrica bianco, per consegnare la coppa del mondo al capitano della nazionale: un gesto che il paese intero ricorda ancora come uno dei momenti più alti della riconciliazione.</p>

<p>Morì il 5 dicembre 2013 a Johannesburg, a novantacinque anni.</p>

<p>E chi era il bambino che tirava rami e combinava guai a Mvezo, prima di diventare Madiba, il nome con cui il Sudafrica lo chiama ancora con affetto? È una domanda che il libro <em>Nelson Mandela</em>, della collana Piccoli Grandi Eroi, prova a raccontare ai lettori più piccoli, un capitolo alla volta.</p>`,
      },
      EN: {
        title: 'Who was Nelson Mandela and why his story still speaks to children',
        excerpt:
          'Nelson Mandela spent twenty-seven years in prison, and when he was released he did not seek revenge: he chose to lead the country that had imprisoned him, trying to hold it together instead of dividing it further.',
        body: `<p>Nelson Mandela spent twenty-seven years in prison, and when he was released he did not seek revenge: he chose to lead the country that had imprisoned him, trying to hold it together instead of dividing it further.</p>

<p>He was born on 18 July 1918 in Mvezo, a village in South Africa's Eastern Cape, and his father gave him the name Rolihlahla, which means "pulling the branch of a tree", in the sense of someone who causes trouble. The name Nelson came later, on his first day at school, when his teacher, Miss Mdingane, gave every child an English name, as was customary at mission schools at the time.</p>

<p>As a young man, he joined the African National Congress, the movement that opposed apartheid: the system that, from 1948, separated South Africans according to the colour of their skin, denying Black people the right to vote, freedom of movement, a choice of work and even a choice of where to live. For years Mandela fought through peaceful means, including boycotts and civil disobedience campaigns. Then, when the government answered protests with violence and outlawed the ANC, he became convinced that armed resistance was also necessary and led a branch of the movement devoted to sabotaging strategic targets while seeking to avoid harming people.</p>

<p>He was arrested in 1962 and, in 1964, at the end of the Rivonia Trial, sentenced to life imprisonment. He spent eighteen years in Robben Island prison, on an island off Cape Town where Black political prisoners were treated with particular harshness, enduring forced labour in a limestone quarry and small, damp cells. With his fellow prisoners he organised lessons in history, law and politics, and the place became known among them as the University of Robben Island: some entered unable to read or write and left with a degree. Mandela himself continued studying law by correspondence whenever he was allowed to do so.</p>

<p>He was later transferred to other prisons on the mainland, where conditions improved and the first secret contacts with the government began. He was released on 11 February 1990, after twenty-seven years in prison altogether. Instead of feeding the anger he would have had every right to feel, he worked alongside President Frederik de Klerk to dismantle apartheid through negotiation. In 1993, the two men were jointly awarded the Nobel Peace Prize.</p>

<p>In 1994, South Africa held its first elections open to people of every race, and Mandela became the country's first Black president, serving until 1999. He governed by trying to hold together a nation that had been divided by law for decades, and he promoted the Truth and Reconciliation Commission, which invited victims and perpetrators of apartheid-era crimes to speak publicly about what had happened. A year after his election, he wore the green-and-gold Springboks jersey, until then a symbol of the old white South Africa, to present the Rugby World Cup to the national team's captain: a gesture the whole country still remembers as one of the defining moments of reconciliation.</p>

<p>He died in Johannesburg on 5 December 2013, aged ninety-five.</p>

<p>And who was the boy who pulled branches and caused trouble in Mvezo before becoming Madiba, the name by which South Africa still affectionately calls him? That is the question the book <em>Nelson Mandela</em>, from The Great Heroes collection, explores for young readers, one chapter at a time.</p>`,
      },
      ES: {
        title: 'Quién fue Nelson Mandela y por qué su historia sigue hablando a los niños',
        excerpt:
          'Nelson Mandela pasó veintisiete años en prisión y, cuando salió, no buscó venganza: eligió dirigir el país que lo había encarcelado, intentando mantenerlo unido en lugar de dividirlo aún más.',
        body: `<p>Nelson Mandela pasó veintisiete años en prisión y, cuando salió, no buscó venganza: eligió dirigir el país que lo había encarcelado, intentando mantenerlo unido en lugar de dividirlo aún más.</p>

<p>Nació el 18 de julio de 1918 en Mvezo, un pueblo de la provincia del Cabo Oriental, en Sudáfrica, y su padre le puso el nombre de Rolihlahla, que significa "tirar de la rama de un árbol", en el sentido de alguien que causa problemas. El nombre Nelson llegó más tarde, el primer día de escuela, cuando su maestra, la señorita Mdingane, asignó a cada niño un nombre inglés, como era costumbre entonces en las escuelas misioneras.</p>

<p>De joven se unió al Congreso Nacional Africano, el movimiento que se oponía al apartheid: el sistema que, desde 1948, separaba a los sudafricanos según el color de su piel y negaba a la población negra el derecho al voto, la libertad de movimiento, la posibilidad de elegir trabajo e incluso el barrio en el que vivir. Durante años Mandela luchó con métodos pacíficos, mediante boicots y campañas de desobediencia civil. Después, cuando el gobierno respondió a las protestas con violencia e ilegalizó el ANC, se convenció de que la lucha armada también era necesaria y dirigió una rama del movimiento dedicada a sabotear objetivos estratégicos, procurando no herir a las personas.</p>

<p>Fue detenido en 1962 y, en 1964, al término del proceso de Rivonia, condenado a cadena perpetua. Pasó dieciocho años en la prisión de Robben Island, una isla frente a Ciudad del Cabo donde los presos políticos negros eran tratados con especial dureza, entre trabajos forzados en una cantera de piedra caliza y celdas pequeñas y húmedas. Junto con otros reclusos organizó clases de historia, derecho y política, hasta el punto de que el lugar llegó a conocerse entre ellos como la Universidad de Robben Island: algunos entraron sin saber leer ni escribir y salieron con un título. El propio Mandela siguió estudiando Derecho por correspondencia durante los años en que se le permitió hacerlo.</p>

<p>Más tarde fue trasladado a otras prisiones en tierra firme, donde las condiciones mejoraron y comenzaron los primeros contactos secretos con el gobierno. Salió en libertad el 11 de febrero de 1990, después de un total de veintisiete años en prisión. En lugar de alimentar la rabia que habría tenido todo el derecho a sentir, trabajó junto al presidente Frederik de Klerk para desmantelar el apartheid mediante la negociación. En 1993, ambos recibieron conjuntamente el Premio Nobel de la Paz.</p>

<p>En 1994 se celebraron las primeras elecciones sudafricanas abiertas a personas de todas las razas, y Mandela se convirtió en el primer presidente negro del país, cargo que ocupó hasta 1999. Gobernó intentando mantener unida una nación que había estado dividida por ley durante décadas, e impulsó la Comisión de la Verdad y la Reconciliación, que invitaba a las víctimas y a los responsables de los crímenes del apartheid a contar públicamente lo que había ocurrido. Un año después de las elecciones, vistió la camiseta verde y dorada de los Springboks, la selección de rugby que hasta entonces había sido un símbolo de la antigua Sudáfrica blanca, para entregar la Copa del Mundo al capitán del equipo nacional: un gesto que todo el país sigue recordando como uno de los momentos más importantes de la reconciliación.</p>

<p>Murió el 5 de diciembre de 2013 en Johannesburgo, a los noventa y cinco años.</p>

<p>¿Y quién era el niño que tiraba de las ramas y causaba problemas en Mvezo antes de convertirse en Madiba, el nombre con el que Sudáfrica aún lo llama con cariño? Esa es la pregunta que el libro <em>Nelson Mandela</em>, de la colección Pequeños Grandes Valientes, explora para los lectores más jóvenes, capítulo a capítulo.</p>`,
      },
    },
  },
  {
    id: 13,
    slug: 'diritto-di-sbagliare-dsa',
    date: '2026-08-25',
    type: 'advice',
    content: {
      IT: {
        title: 'Il diritto di sbagliare: come stare vicino a un bambino con DSA',
        excerpt:
          'I bambini con DSA incontrano l’errore più spesso degli altri e troppo spesso lo pagano con un giudizio. Ma è proprio attraverso quei tentativi che costruiscono strategie, fiducia e autonomia.',
        body: `<p>Un bambino con dislessia legge una parola e la sbaglia. La rilegge, la sbaglia ancora, la riprova una terza volta prima che qualcuno gli dica di andare avanti. Chi guarda da fuori vede una lentezza che sembra distrazione, un errore che sembra svogliatezza. Non vede le ore passate sui libri la sera prima, senza che nessuno se ne accorgesse.</p>

<p>I bambini con dislessia, discalculia, disortografia o disgrafia vivono l'errore in un modo che il resto della classe non conosce: lo incontrano più spesso, ci restano più a lungo, e spesso lo pagano con un giudizio che non tiene conto della fatica reale. Eppure sono proprio questi bambini a costruire, tentativo dopo tentativo, un metodo che gli altri non hanno mai dovuto inventare.</p>

<p>Le neuroscienze studiano da anni cosa succede nel cervello subito dopo un errore. Nella corteccia cingolata si attiva un segnale che aumenta l'attenzione verso ciò che segue, e l'informazione corretta che arriva subito dopo lo sbaglio viene elaborata con più intensità rispetto a quando non c'è stato nessun errore prima. È un meccanismo che i ricercatori chiamano apprendimento guidato dall'errore, ed è uno dei modi in cui il cervello umano costruisce competenze nuove. Nei bambini con DSA questo passaggio è ancora più centrale, perché il loro percorso richiede spesso un numero più alto di tentativi prima di arrivare al risultato.</p>

<p>Il punto è cosa succede in quel momento, subito dopo l'errore. Se viene accolto come una colpa, il bambino impara a nasconderlo invece che a osservarlo; se viene corretto in fretta senza fermarsi a capire da dove nasce, il bambino resta passivo davanti a una soluzione calata dall'alto invece di costruirsela da solo. La ricerca sulla didattica per i DSA insiste proprio su questo: la semplice correzione non basta, serve entrare nel ragionamento del bambino e capire quale strategia lo ha portato a sbagliare, per aiutarlo a sostituirla con una che funzioni meglio.</p>

<p>Questo richiede tempo, non buone intenzioni generiche. Vuol dire fermarsi accanto al bambino e chiedergli come ha ragionato, dove ha perso il filo, cosa lo ha portato a scrivere o leggere in quel modo; vuol dire lasciargli lo spazio per rispondere invece di anticipare la correzione. È un lavoro paziente, che va ripetuto ogni volta, perché nessun bambino con DSA impara una strategia una volta sola e la porta con sé per sempre.</p>

<p>Vuol dire anche smettere di misurare la sua fatica con lo stesso metro di chi non ha bisogno di fare quello sforzo. Un bambino che finisce un compito in più tempo non sta rallentando la classe: sta trovando la strada che gli permette di arrivare allo stesso punto degli altri. E quando qualcuno riconosce quella strada invece di trattarla come un difetto da correggere, il bambino inizia a fidarsi del proprio modo di procedere.</p>

<p>C'è un aspetto che riguarda da vicino chi lavora con le storie e le biografie per bambini. Molti bambini con DSA crescono pensando di essere gli unici a dover fare tanta fatica per arrivare dove gli altri sembrano arrivare senza sforzo. Raccontare loro vite reali di persone che hanno fallito più volte, che sono state fraintese prima di trovare la propria strada, e che comunque ce l'hanno fatta, cambia qualcosa dentro. Non perché l'errore smetta di far male, ma perché smette di sembrare definitivo. Diventa un passaggio della storia, non la fine.</p>

<p>La domanda giusta, allora, non è come evitare che un bambino con DSA sbagli. È quanto tempo siamo disposti a restargli accanto subito dopo, in quel momento preciso in cui l'errore può diventare un ostacolo o un punto da cui ripartire.</p>`,
      },
      EN: {
        title: 'The right to make mistakes: how to stand by a child with specific learning difficulties',
        excerpt:
          'Children with specific learning difficulties encounter mistakes more often than others and are too often judged for them. Yet it is through those attempts that they build strategies, confidence and independence.',
        body: `<p>A child with dyslexia reads a word and gets it wrong. They read it again, get it wrong a second time, try a third time before someone tells them to move on. Anyone watching from the outside sees a slowness that looks like distraction, a mistake that looks like carelessness. They do not see the hours spent over books the night before, with nobody there to notice.</p>

<p>Children with dyslexia, dyscalculia, dysorthographia or dysgraphia experience mistakes in a way the rest of the class does not: they meet them more often, stay with them longer, and often pay for it with a judgement that takes no account of the real effort involved. And yet these are exactly the children who build, attempt after attempt, a method the others have never had to invent.</p>

<p>Neuroscience has studied for years what happens in the brain immediately after a mistake. A signal fires in the cingulate cortex that heightens attention to whatever comes next, and the correct information arriving right after the error is processed more intensely than it would be without a prior mistake. Researchers call this mechanism error-driven learning, and it is one of the ways the human brain builds new skills. In children with specific learning difficulties this passage matters even more, because their path often requires a higher number of attempts before reaching the result.</p>

<p>The point is what happens in that moment, right after the mistake. If it is treated as a fault, the child learns to hide it rather than observe it; if it is corrected quickly without stopping to understand where it comes from, the child stays passive in front of a solution handed down from above instead of building one of their own. Research on teaching children with specific learning difficulties insists on exactly this: a simple correction is not enough, someone needs to enter the child's reasoning and understand which strategy led to the mistake, so as to help replace it with one that works better.</p>

<p>This takes time, not generic good intentions. It means sitting beside the child and asking how they reasoned, where they lost the thread, what led them to write or read in that way; it means leaving them room to answer instead of jumping in with the correction. It is patient work, one that has to be repeated every time, because no child with a specific learning difficulty learns a strategy once and keeps it forever.</p>

<p>It also means no longer measuring their effort against the same yardstick used for those who do not need to make that effort. A child who finishes a task in more time is not slowing the class down: they are finding the route that lets them reach the same point as everyone else. And when someone recognises that route instead of treating it as a flaw to fix, the child begins to trust their own way of working.</p>

<p>There is something in this that speaks directly to the work of telling stories and biographies for children. Many children with specific learning difficulties grow up thinking they are the only ones who have to work so hard to reach a place others seem to reach without effort. Telling them about real people who failed more than once, who were misunderstood before finding their own way, and who made it anyway, changes something inside. Not because the mistake stops hurting, but because it stops feeling final. It becomes a passage in the story, not the ending.</p>

<p>The right question, then, is not how to stop a child with a specific learning difficulty from making mistakes. It is how much time we are willing to give, staying right beside them afterwards, in that precise moment when a mistake can become either an obstacle or a place to start again.</p>`,
      },
      ES: {
        title: 'El derecho a equivocarse: cómo acompañar a un niño con dificultades de aprendizaje',
        excerpt:
          'Los niños con dificultades de aprendizaje se encuentran con el error más a menudo que los demás y con demasiada frecuencia son juzgados por ello. Sin embargo, es a través de esos intentos como construyen estrategias, confianza y autonomía.',
        body: `<p>Un niño con dislexia lee una palabra y se equivoca. La vuelve a leer, se equivoca de nuevo, lo intenta una tercera vez antes de que alguien le diga que siga adelante. Quien lo observa desde fuera ve una lentitud que parece distracción, un error que parece desgana. No ve las horas pasadas sobre los libros la noche anterior, sin que nadie se diera cuenta.</p>

<p>Los niños con dislexia, discalculia, disortografía o disgrafía viven el error de una manera que el resto de la clase no conoce: lo encuentran más a menudo, se quedan más tiempo atrapados en él, y a menudo lo pagan con un juicio que no tiene en cuenta el esfuerzo real. Y sin embargo son precisamente estos niños quienes construyen, intento tras intento, un método que los demás nunca han tenido que inventar.</p>

<p>Las neurociencias llevan años estudiando qué sucede en el cerebro justo después de un error. En la corteza cingulada se activa una señal que aumenta la atención hacia lo que viene a continuación, y la información correcta que llega inmediatamente después del fallo se procesa con más intensidad que cuando no ha habido ningún error previo. Es un mecanismo que los investigadores llaman aprendizaje guiado por el error, y es una de las formas en que el cerebro humano construye nuevas competencias. En los niños con dificultades específicas de aprendizaje este paso es todavía más central, porque su camino requiere a menudo un número más alto de intentos antes de llegar al resultado.</p>

<p>La cuestión es qué sucede en ese momento, justo después del error. Si se recibe como una culpa, el niño aprende a esconderlo en lugar de observarlo; si se corrige deprisa sin detenerse a entender de dónde nace, el niño permanece pasivo ante una solución impuesta desde fuera en lugar de construirla por sí mismo. La investigación sobre la didáctica para las dificultades específicas de aprendizaje insiste precisamente en esto: la simple corrección no basta, hace falta entrar en el razonamiento del niño y comprender qué estrategia lo llevó a equivocarse, para ayudarlo a sustituirla por otra que funcione mejor.</p>

<p>Esto requiere tiempo, no buenas intenciones genéricas. Significa detenerse junto al niño y preguntarle cómo ha razonado, dónde ha perdido el hilo, qué lo ha llevado a escribir o leer de esa manera; significa dejarle el espacio para responder en lugar de anticipar la corrección. Es un trabajo paciente, que hay que repetir cada vez, porque ningún niño con dificultades específicas de aprendizaje aprende una estrategia una sola vez y la lleva consigo para siempre.</p>

<p>Significa también dejar de medir su esfuerzo con el mismo rasero que se usa con quien no necesita hacer ese esfuerzo. Un niño que termina una tarea en más tiempo no está ralentizando a la clase: está encontrando el camino que le permite llegar al mismo punto que los demás. Y cuando alguien reconoce ese camino en lugar de tratarlo como un defecto que corregir, el niño empieza a confiar en su propia manera de proceder.</p>

<p>Hay un aspecto que atañe de cerca a quien trabaja con historias y biografías para niños. Muchos niños con dificultades específicas de aprendizaje crecen pensando que son los únicos que tienen que esforzarse tanto para llegar adonde los demás parecen llegar sin esfuerzo. Contarles vidas reales de personas que fracasaron varias veces, que fueron incomprendidas antes de encontrar su propio camino, y que aun así lo consiguieron, cambia algo por dentro. No porque el error deje de doler, sino porque deja de parecer definitivo. Se convierte en un pasaje de la historia, no en el final.</p>

<p>La pregunta correcta, entonces, no es cómo evitar que un niño con dificultades específicas de aprendizaje se equivoque. Es cuánto tiempo estamos dispuestos a quedarnos a su lado justo después, en ese momento preciso en que el error puede convertirse en un obstáculo o en un punto desde el cual volver a empezar.</p>`,
      },
    },
  },
  {
    id: 14,
    slug: 'senso-di-colpa-genitori-che-lavorano',
    date: '2026-09-01',
    type: 'project',
    content: {
      IT: {
        title: 'Il senso di colpa dei genitori che lavorano: una riflessione sincera',
        excerpt:
          'Tra lavoro e figli, basta un compromesso inatteso per sentirsi lontani dal genitore che si pensava di diventare. Una riflessione sul senso di colpa e sulla qualità del tempo condiviso.',
        body: `<p>C'è una call che ancora oggi mi torna in mente in momenti improbabili: sotto la doccia, mentre aspetto che l'acqua bolla. Non era una call che avrei potuto rimandare, o almeno così mi sembrava allora, e mio figlio aveva meno di tre anni. Quel pomeriggio ho acceso la televisione e l'ho lasciato lì, da solo, per quaranta minuti che mi sono sembrati infiniti.</p>

<p>Prima di avere figli ero convinta di sapere esattamente come sarebbe andata. Avevo osservato altre madri, letto, ascoltato, e mi ero fatta un'idea molto precisa di quello che avrei fatto e di quello che non avrei mai fatto. La televisione prima dei tre anni era uno dei punti fermi: non se ne parlava nemmeno. Poi sono arrivati i giorni veri, quelli con le scadenze e le chiamate che non si possono spostare, e quella certezza si è sgretolata in un pomeriggio qualunque.</p>

<p>Non racconto questo per descrivere un episodio isolato. Lo scrivo perché credo che quasi ogni genitore che lavora abbia una scena simile custodita da qualche parte, e che la tenga nascosta perché non se ne va fieri. Il punto non è la televisione in sé, che probabilmente non ha fatto nessun danno reale: il punto è quella sensazione precisa di aver tradito un'idea di sé stessi, di essere scesi a un compromesso che si era giurato di non fare mai.</p>

<p>E qui sta forse la cosa più difficile da accettare: le convinzioni costruite prima, quando i figli erano ancora un'ipotesi, non reggono quasi mai il contatto con la realtà. Non perché fossero sbagliate in partenza, ma perché nascevano in un contesto che non aveva ancora dovuto fare i conti con il lavoro che non aspetta e con le notti che si accorciano senza permesso. Chi non ha ancora figli immagina la genitorialità come una serie di scelte da fare bene; chi i figli li ha già sa che è soprattutto una serie di compromessi da gestire, giorno dopo giorno, senza manuale.</p>

<p>Il senso di colpa, in questo, è una compagnia costante e un po' ingiusta, perché nasce sempre dal confronto con un'idea perfetta di genitore che non esiste, e non da quello che si è effettivamente fatto per quel bambino nelle migliaia di altre ore, di altri giorni. Un pomeriggio davanti alla tv pesa più, nella memoria, di mesi passati a costruire torri di cuscini o a leggere la stessa storia per la decima volta di fila. Non è una questione di logica: i sensi di colpa scelgono sempre gli episodi più scomodi da ricordare, e lasciano scivolare via tutto il resto.</p>

<p>Quello che ho imparato, se qualcosa ho imparato, è che il tempo con i figli non si misura per sottrazione di errori, ma per la qualità di quello che resta quando si è presenti per intero. Un libro letto insieme la sera, con tutta l'attenzione che quel momento merita, vale più di dieci pomeriggi passati distratti anche senza televisione di mezzo. Raccontare una storia a un bambino, con la voce giusta e il tempo giusto, è uno dei pochi momenti in cui nessuna call riesce a intromettersi: per quei dieci minuti si è lì, e basta.</p>

<p>Non so se un giorno racconterò a mio figlio di quel pomeriggio davanti alla televisione. Forse sì, quando sarà abbastanza grande da capire che i genitori, anche quelli che scrivono libri per bambini, restano persone che sbagliano e che tornano, la sera dopo, a leggere una storia con tutta l'attenzione che avevano promesso.</p>`,
      },
      EN: {
        title: 'The guilt of working parents: an honest reflection',
        excerpt:
          'When work and children compete for our attention, one unexpected compromise can make us feel far removed from the parent we thought we would become. A reflection on guilt and the quality of the time we share.',
        body: `<p>There is a work call that still comes back to me at unlikely moments: in the shower, while I wait for the water to boil. It was not a call I could have postponed, or at least that is how it seemed to me then, and my son was not yet three. That afternoon I switched on the television and left him there, on his own, for forty minutes that felt endless.</p>

<p>Before I had children, I was convinced I knew exactly how things would go. I had watched other mothers, read and listened, and formed a very precise idea of what I would do and what I would never do. Television before the age of three was one of my fixed rules: it was simply out of the question. Then real life arrived, with deadlines and calls that could not be moved, and that certainty crumbled during an otherwise ordinary afternoon.</p>

<p>I am not telling this story to describe an isolated incident. I am writing it because I believe almost every working parent has a similar scene stored away somewhere, hidden because it is not something they are proud of. The point is not the television itself, which probably did no real harm. The point is that precise feeling of having betrayed an idea of yourself, of having accepted a compromise you once swore you would never make.</p>

<p>And perhaps this is the hardest thing to accept: the convictions we form beforehand, when children are still only a possibility, rarely survive contact with reality. Not because they were wrong to begin with, but because they arose in a life that had not yet reckoned with work that will not wait or nights that grow shorter without permission. People without children imagine parenthood as a series of choices to get right; those who have children know that it is, above all, a series of compromises to manage, day after day, without a manual.</p>

<p>Guilt is a constant and rather unfair companion in all this, because it always springs from a comparison with an idea of the perfect parent who does not exist, rather than from everything we have actually done for that child across thousands of other hours and days. One afternoon in front of the television weighs more heavily in the memory than months spent building towers out of cushions or reading the same story for the tenth time in a row. It is not a matter of logic: guilt always chooses the most uncomfortable episodes to remember and lets everything else slip away.</p>

<p>What I have learnt, if I have learnt anything, is that time with our children is not measured by subtracting mistakes, but by the quality of what remains when we are fully present. A book read together in the evening, with all the attention that moment deserves, is worth more than ten distracted afternoons, even without a television involved. Telling a child a story, with the right voice and at the right pace, is one of the few moments no work call can interrupt: for those ten minutes, you are there, and nowhere else.</p>

<p>I do not know whether I will one day tell my son about that afternoon in front of the television. Perhaps I will, when he is old enough to understand that parents, even those who write children's books, are still people who make mistakes and who come back the next evening to read a story with all the attention they had promised.</p>`,
      },
      ES: {
        title: 'El sentimiento de culpa de los padres que trabajan: una reflexión sincera',
        excerpt:
          'Cuando el trabajo y los hijos compiten por nuestra atención, basta un compromiso inesperado para sentirnos lejos del progenitor que pensábamos ser. Una reflexión sobre la culpa y la calidad del tiempo compartido.',
        body: `<p>Hay una llamada de trabajo que todavía hoy vuelve a mi cabeza en los momentos más inesperados: bajo la ducha, mientras espero a que hierva el agua. No era una llamada que pudiera aplazar, o al menos eso me parecía entonces, y mi hijo aún no tenía tres años. Aquella tarde encendí la televisión y lo dejé allí, solo, durante cuarenta minutos que me parecieron interminables.</p>

<p>Antes de tener hijos estaba convencida de saber exactamente cómo irían las cosas. Había observado a otras madres, había leído y escuchado, y me había formado una idea muy precisa de lo que haría y de lo que nunca haría. La televisión antes de los tres años era una de mis reglas inamovibles: ni hablar. Después llegaron los días de verdad, los de los plazos y las llamadas que no se pueden cambiar, y aquella certeza se desmoronó en una tarde cualquiera.</p>

<p>No cuento esto para describir un episodio aislado. Lo escribo porque creo que casi todos los padres que trabajan guardan en algún lugar una escena parecida y la mantienen oculta porque no se sienten orgullosos de ella. La cuestión no es la televisión en sí, que probablemente no causó ningún daño real. La cuestión es esa sensación precisa de haber traicionado una idea de uno mismo, de haber aceptado un compromiso que uno había jurado no hacer jamás.</p>

<p>Y quizá esta sea la parte más difícil de aceptar: las convicciones que construimos antes, cuando los hijos todavía eran solo una posibilidad, casi nunca resisten el contacto con la realidad. No porque fueran equivocadas desde el principio, sino porque nacieron en un contexto que aún no había tenido que vérselas con un trabajo que no espera y con noches que se acortan sin pedir permiso. Quien todavía no tiene hijos imagina la crianza como una serie de decisiones que hay que tomar bien; quien ya los tiene sabe que consiste, sobre todo, en una serie de compromisos que hay que gestionar, día tras día, sin manual.</p>

<p>En todo esto, el sentimiento de culpa es una compañía constante y un poco injusta, porque siempre nace de compararnos con una idea de progenitor perfecto que no existe, y no de lo que realmente hemos hecho por ese niño durante miles de horas y de días. Una tarde delante de la televisión pesa más en la memoria que meses construyendo torres de cojines o leyendo el mismo cuento por décima vez. No es una cuestión de lógica: la culpa siempre elige los episodios más incómodos para recordarlos y deja que todo lo demás se desvanezca.</p>

<p>Lo que he aprendido, si es que he aprendido algo, es que el tiempo con los hijos no se mide restando errores, sino por la calidad de lo que queda cuando estamos presentes por completo. Un libro leído juntos por la noche, con toda la atención que ese momento merece, vale más que diez tardes distraídas, incluso sin una televisión de por medio. Contarle un cuento a un niño, con la voz adecuada y el ritmo adecuado, es uno de los pocos momentos en los que ninguna llamada consigue entrometerse: durante esos diez minutos estamos allí, y nada más.</p>

<p>No sé si algún día le contaré a mi hijo lo de aquella tarde delante de la televisión. Tal vez sí, cuando sea lo bastante mayor para entender que los padres, incluso quienes escriben libros infantiles, siguen siendo personas que se equivocan y que vuelven, la noche siguiente, a leer un cuento con toda la atención que habían prometido.</p>`,
      },
    },
  },
  {
    id: 15,
    slug: 'kathrine-switzer-chi-era',
    date: '2026-09-08',
    type: 'character',
    content: {
      IT: {
        title: 'Chi era Kathrine Switzer e perché la sua corsa può ispirare i bambini',
        excerpt:
          'Il 19 aprile 1967, al secondo miglio della maratona di Boston, un uomo in giacca scura si lanciò tra la folla dei corridori per strappare un numero dal petto di una ragazza. Il numero era il 261, la ragazza si chiamava Kathrine Switzer e aveva vent\'anni.',
        body: `<p>Il 19 aprile 1967, al secondo miglio della maratona di Boston, un uomo in giacca scura si lanciò tra la folla dei corridori per strappare un numero dal petto di una ragazza. Il numero era il 261, la ragazza si chiamava Kathrine Switzer e aveva vent'anni.</p>

<p>Kathrine Virginia Switzer era nata il 5 gennaio 1947 ad Amberg, in Germania, dove suo padre prestava servizio come maggiore dell'esercito americano. Tornata negli Stati Uniti da bambina, crebbe in Virginia convinta, come le ripeteva spesso il padre, che fosse meglio essere protagonisti della propria vita che semplici spettatori. Da questo consiglio nacque la sua passione per lo sport, prima l'hockey su prato, poi la corsa, che allenava ogni giorno insieme ad Arnie Briggs, un postino maratoneta diventato il suo allenatore all'università di Syracuse.</p>

<p>All'epoca le donne non potevano iscriversi ufficialmente alle maratone: si credeva, senza alcuna base scientifica, che il loro corpo non fosse fatto per correre distanze così lunghe. Switzer si iscrisse comunque, firmando con le iniziali K.V. Switzer, e nessuno degli organizzatori si accorse che dietro quella sigla c'era una donna. Il giorno della gara corse insieme a Briggs e al suo fidanzato Tom Miller, lanciatore del peso nella squadra di atletica.</p>

<p>Fu allora che il co-direttore della gara, Jock Semple, la vide correre e le si scagliò contro urlando di lasciare il suo numero e di andarsene dalla sua corsa. Briggs cercò di proteggerla e finì a terra, ma Miller riuscì a spingere via Semple, e Switzer continuò a correre fino al traguardo, completando la maratona in circa quattro ore e venti minuti. La fotografia di quel momento, scattata da un giornalista sul percorso, fece il giro del mondo e mostrò a milioni di persone quanto fosse difficile, per una donna, anche solo il diritto di correre.</p>

<p>Cinque anni dopo, nel 1972, la maratona di Boston aprì finalmente l'iscrizione ufficiale alle donne. Switzer non smise di correre: nel 1974 vinse la maratona di New York e nel 1975 tagliò il traguardo di Boston in seconda posizione, con il suo record personale di 2 ore, 51 minuti e 37 secondi, tra le prime dieci maratonete al mondo di quell'anno.</p>

<p>E il suo lavoro non si fermò alla pista. Switzer fondò l'Avon Running Global Women's Circuit, una serie di gare femminili organizzate in ventisette paesi, che contribuì a convincere il Comitato Olimpico a inserire la maratona femminile nel programma dei Giochi di Los Angeles del 1984. Diventò anche giornalista sportiva e commentatrice televisiva, raccontando lo sport che l'aveva resa famosa da un punto di vista nuovo.</p>

<p>Nel 2015 fondò 261 Fearless, un'organizzazione internazionale che usa la corsa per aiutare donne di ogni età e provenienza a superare paure e limiti che spesso vengono loro imposti dagli altri. Il nome viene proprio da quel numero che Jock Semple aveva tentato di strapparle. Due anni dopo, nel 2017, a cinquant'anni esatti da quella corsa, Switzer tornò a Boston e corse di nuovo con il pettorale 261: la maratona decise di ritirarlo per sempre, e da allora nessun altro atleta lo indosserà più. Con Semple, tra l'altro, sarebbe diventata amica negli anni successivi: un dettaglio che racconta quanto anche le storie più dure possano cambiare.</p>

<p>A un bambino, la storia di Kathrine Switzer si può raccontare partendo da una domanda semplice: cosa faresti se qualcuno cercasse di impedirti di fare la cosa che ami di più? Gipi Visconti le ha dedicato uno dei volumi della collana Piccoli Grandi Eroi, per raccontare proprio quella corsa e il numero che oggi porta ancora il suo nome.</p>`,
      },
      EN: {
        title: 'Who Was Kathrine Switzer and Why Her Run Can Inspire Children',
        excerpt:
          'On 19 April 1967, at the two-mile mark of the Boston Marathon, a man in a dark jacket lunged through the crowd of runners to tear a number off a young woman\'s chest. The number was 261. The woman was Kathrine Switzer, and she was twenty years old.',
        body: `<p>On 19 April 1967, at the two-mile mark of the Boston Marathon, a man in a dark jacket lunged through the crowd of runners to tear a number off a young woman's chest. The number was 261. The woman was Kathrine Switzer, and she was twenty years old.</p>

<p>Kathrine Virginia Switzer was born on 5 January 1947 in Amberg, Germany, where her father was serving as a major in the American army. The family returned to the United States when she was small, and she grew up in Virginia, raised on her father's belief that it was better to be the doer of things than a spectator watching from the sidelines. That advice shaped her love of sport, first field hockey, then running, which she trained every day alongside Arnie Briggs, a postman and marathon runner who became her coach at Syracuse University.</p>

<p>At the time, women were not officially permitted to enter marathons: it was widely believed, without any scientific basis, that a woman's body simply wasn't built for such long distances. Switzer entered anyway, signing her name as K.V. Switzer, and none of the race organisers noticed a woman behind those initials. On race day she ran alongside Briggs and her boyfriend Tom Miller, a hammer thrower on the athletics team.</p>

<p>That was when the marathon's co-director, Jock Semple, spotted her running and lunged at her, shouting for her to hand over her number and get out of his race. Briggs tried to shield her and was knocked to the ground, but Miller managed to shove Semple aside, and Switzer kept running all the way to the finish line, completing the marathon in roughly four hours and twenty minutes. A photograph of that moment, taken by a journalist along the route, travelled around the world and showed millions of people just how hard a woman had to fight for the simple right to run.</p>

<p>Five years later, in 1972, the Boston Marathon finally opened official entry to women. Switzer didn't stop running: in 1974 she won the New York City Marathon, and in 1975 she crossed the Boston finish line in second place, setting a personal best of 2 hours, 51 minutes and 37 seconds, among the world's fastest women that year.</p>

<p>And her work went well beyond the racetrack. Switzer created the Avon Running Global Women's Circuit, a series of women's races held in twenty-seven countries, which helped persuade the Olympic committee to include the women's marathon in the 1984 Los Angeles Games. She also became a sports journalist and television commentator, telling the story of the sport that had made her famous from a new vantage point.</p>

<p>In 2015 she founded 261 Fearless, an international non-profit that uses running to help women of every age and background overcome fears and limits too often placed on them by others. The name comes straight from the number Jock Semple once tried to tear from her chest. Two years later, in 2017, exactly fifty years after that run, Switzer returned to Boston and ran again wearing bib 261: the marathon retired the number for good, and no athlete will ever wear it again. As for Semple, the two of them became friends in later years, a small detail that shows how even the harshest stories can change.</p>

<p>A child can be told Kathrine Switzer's story starting from a simple question: what would you do if someone tried to stop you doing the thing you love most? Gipi Visconti dedicated one of the books in The Great Heroes collection to her, telling the story of that run and the number that still carries her name today.</p>`,
      },
      ES: {
        title: 'Quién era Kathrine Switzer y por qué su carrera puede inspirar a los niños',
        excerpt:
          'El 19 de abril de 1967, en el kilómetro tres de la maratón de Boston, un hombre con chaqueta oscura se abalanzó entre la multitud de corredores para arrancar un dorsal del pecho de una joven. El dorsal era el 261, y la joven se llamaba Kathrine Switzer, con veinte años recién cumplidos.',
        body: `<p>El 19 de abril de 1967, en el kilómetro tres de la maratón de Boston, un hombre con chaqueta oscura se abalanzó entre la multitud de corredores para arrancar un dorsal del pecho de una joven. El dorsal era el 261, y la joven se llamaba Kathrine Switzer, con veinte años recién cumplidos.</p>

<p>Kathrine Virginia Switzer había nacido el 5 de enero de 1947 en Amberg, Alemania, donde su padre servía como comandante del ejército estadounidense. La familia regresó a Estados Unidos cuando ella era pequeña, y creció en Virginia con una idea que su padre repetía a menudo: era mejor ser protagonista de la propia vida que simple espectador. De ahí nació su pasión por el deporte, primero el hockey sobre hierba y después la carrera a pie, que entrenaba cada día junto a Arnie Briggs, un cartero y maratoniano que se convirtió en su entrenador en la Universidad de Syracuse.</p>

<p>En aquella época las mujeres no podían inscribirse oficialmente en las maratones: se creía, sin ninguna base científica, que su cuerpo no estaba hecho para recorrer distancias tan largas. Switzer se inscribió de todos modos, firmando como K.V. Switzer, y ninguno de los organizadores se dio cuenta de que detrás de esas iniciales había una mujer. El día de la carrera corrió junto a Briggs y su novio Tom Miller, lanzador de martillo en el equipo de atletismo.</p>

<p>Fue entonces cuando el codirector de la prueba, Jock Semple, la vio correr y se abalanzó sobre ella gritándole que entregara su dorsal y abandonara su carrera. Briggs intentó protegerla y acabó en el suelo, pero Miller consiguió apartar a Semple de un empujón, y Switzer siguió corriendo hasta la meta, completando la maratón en poco más de cuatro horas y veinte minutos. La fotografía de aquel instante, tomada por un periodista presente en el recorrido, dio la vuelta al mundo y mostró a millones de personas lo difícil que resultaba, para una mujer, algo tan sencillo como el derecho a correr.</p>

<p>Cinco años después, en 1972, la maratón de Boston abrió por fin la inscripción oficial a las mujeres. Switzer no dejó de correr: en 1974 ganó la maratón de Nueva York, y en 1975 cruzó la meta de Boston en segunda posición, con su mejor marca personal, 2 horas, 51 minutos y 37 segundos, entre las diez maratonianas más rápidas del mundo aquel año.</p>

<p>Y su trabajo no se quedó en la pista. Switzer creó el Avon Running Global Women's Circuit, una serie de carreras femeninas organizadas en veintisiete países, que ayudó a convencer al Comité Olímpico de incluir la maratón femenina en los Juegos de Los Ángeles de 1984. También se convirtió en periodista deportiva y comentarista de televisión, contando desde una nueva perspectiva el deporte que la había hecho famosa.</p>

<p>En 2015 fundó 261 Fearless, una organización internacional que utiliza la carrera a pie para ayudar a mujeres de cualquier edad y origen a superar miedos y límites que otros les imponen con demasiada frecuencia. El nombre viene precisamente de aquel número que Jock Semple intentó arrancarle del pecho. Dos años después, en 2017, exactamente cincuenta años tras aquella carrera, Switzer volvió a Boston y corrió de nuevo con el dorsal 261: la maratón decidió retirarlo para siempre, y ningún otro atleta volverá a llevarlo. Con Semple, además, acabaría siendo amiga con los años, un detalle que muestra cómo incluso las historias más duras pueden cambiar.</p>

<p>A un niño se le puede contar la historia de Kathrine Switzer partiendo de una pregunta sencilla: ¿qué harías si alguien intentara impedirte hacer lo que más te gusta? Gipi Visconti le ha dedicado uno de los libros de la colección Pequeños Grandes Valientes, para contar precisamente aquella carrera y el número que todavía hoy lleva su nombre.</p>`,
      },
    },
  },
  {
    id: 16,
    slug: 'rafael-nadal-forza-non-smette-di-provarci',
    date: '2026-09-22',
    type: 'character',
    content: {
      IT: {
        title: 'Rafael Nadal: la forza di chi non smette di provarci',
        excerpt:
          'Ci sono campioni che ricordiamo per le vittorie, e altri che ci restano dentro per il modo in cui hanno affrontato ogni sfida. Rafael Nadal appartiene a entrambi.',
        body: `<p>Quando entrava in campo, il suo sguardo raccontava quanto quella partita fosse importante. Non importava se si trovasse davanti a una finale o a un incontro meno prestigioso: correva su ogni palla con la stessa intensità, come se nessun punto fosse già perduto.</p>

<p>Nadal è cresciuto a Manacor, sull’isola di Maiorca, dove ha iniziato a giocare a tennis da bambino sotto la guida dello zio Toni. Il suo talento era evidente, ma a renderlo speciale è stato il lavoro quotidiano, portato avanti anche quando migliorare richiedeva fatica e pazienza.</p>

<p>E la terra rossa è diventata il luogo in cui questa forza si è mostrata più chiaramente. Al Roland Garros ha conquistato quattordici titoli, senza mai perdere una finale, stabilendo un primato che racconta soltanto una parte della sua grandezza.</p>

<p>Dietro quei trofei ci sono anche momenti difficili. Gli infortuni lo hanno costretto più volte a fermarsi, mentre il suo corpo gli chiedeva di rinunciare; lui ha imparato ad aspettare e poi a ricominciare, accettando che il coraggio non consiste nel non avere paura, ma nel tornare in campo sapendo quanto potrebbe essere dura.</p>

<p>Nadal ha concluso la carriera nel 2024, dopo aver vinto ventidue titoli del Grande Slam. Eppure, ciò che rimane non si conta soltanto nelle coppe: rimane il rispetto mostrato agli avversari, rimane quel pugno chiuso dopo un punto combattuto, rimane la sensazione che valga sempre la pena tentare ancora.</p>

<p>È questa la storia che ho voluto raccontare nel libro <em>Rafael Nadal, il re della terra rossa</em>, della collana <em>Piccoli Grandi Eroi</em>: la storia vera di un campione che ha saputo vincere, perdere e ricominciare, senza dimenticare l’umiltà con cui aveva impugnato la sua prima racchetta.</p>`,
      },
      EN: {
        title: 'Rafael Nadal: The Strength of Someone Who Never Stops Trying',
        excerpt:
          'Some champions are remembered for their victories, while others stay with us because of the way they faced every challenge. Rafael Nadal belongs to both.',
        body: `<p>Whenever he stepped onto the court, his eyes showed how much the match mattered to him. It made no difference whether he was playing a final or a less prestigious match: he chased every ball with the same intensity, as if no point were already lost.</p>

<p>Nadal grew up in Manacor, on the island of Mallorca, where he began playing tennis as a child under the guidance of his uncle Toni. His talent was clear, but what made him special was his daily commitment, which continued even when improving required hard work and patience.</p>

<p>And clay became the surface where that strength could be seen most clearly. At Roland-Garros, he won fourteen titles without ever losing a final, setting a record that tells only part of his greatness.</p>

<p>Behind those trophies, there were difficult moments too. Injuries forced him to stop several times, when his body seemed to be asking him to give up; he learned to wait and then begin again, accepting that courage does not mean feeling no fear, but returning to the court while knowing how hard it might be.</p>

<p>Nadal ended his career in 2024, after winning twenty-two Grand Slam titles. Yet what remains cannot be measured only in trophies: we remember the respect he showed his opponents, his clenched fist after a hard-fought point and the feeling that trying one more time is always worthwhile.</p>

<p>This is the story I wanted to tell in <em>Rafael Nadal, the King of Clay</em>, part of <em>The Great Heroes</em> series: the true story of a champion who learned how to win, lose and begin again, without forgetting the humility with which he held his first racket.</p>`,
      },
      ES: {
        title: 'Rafael Nadal: la fuerza de quien nunca deja de intentarlo',
        excerpt:
          'Hay campeones a los que recordamos por sus victorias, mientras que otros permanecen dentro de nosotros por la manera en que afrontaron cada desafío. Rafael Nadal pertenece a ambos.',
        body: `<p>Cuando entraba en la pista, su mirada mostraba cuánto significaba para él aquel partido. No importaba si se encontraba ante una final o un encuentro menos prestigioso: corría detrás de cada pelota con la misma intensidad, como si ningún punto estuviera perdido.</p>

<p>Nadal creció en Manacor, en la isla de Mallorca, donde comenzó a jugar al tenis de niño bajo la guía de su tío Toni. Su talento era evidente, pero lo que lo hizo especial fue el trabajo diario, que continuó incluso cuando mejorar exigía esfuerzo y paciencia.</p>

<p>Y la tierra batida se convirtió en el lugar donde esa fuerza se mostró con mayor claridad. En Roland Garros conquistó catorce títulos sin perder jamás una final, estableciendo un récord que solo cuenta una parte de su grandeza.</p>

<p>Detrás de esos trofeos también hubo momentos difíciles. Las lesiones lo obligaron a detenerse en varias ocasiones, cuando su cuerpo parecía pedirle que renunciara; él aprendió a esperar y después a comenzar de nuevo, aceptando que el valor no consiste en no sentir miedo, sino en regresar a la pista sabiendo lo difícil que podría ser.</p>

<p>Nadal puso fin a su carrera en 2024, después de ganar veintidós títulos de Grand Slam. Sin embargo, lo que permanece no se mide únicamente en trofeos: permanece el respeto que mostró hacia sus rivales, permanece aquel puño cerrado después de un punto disputado y permanece la sensación de que siempre merece la pena volver a intentarlo.</p>

<p>Esta es la historia que quise contar en <em>Rafael Nadal, el rey de la tierra batida</em>, de la colección <em>Pequeños Grandes Valientes</em>: la historia real de un campeón que supo ganar, perder y comenzar de nuevo, sin olvidar la humildad con la que sostuvo su primera raqueta.</p>`,
      },
    },
  },
  {
    id: 17,
    slug: 'la-lettura-e-un-viaggio-anche-per-chi-fa-piu-fatica',
    date: '2026-10-06',
    type: 'project',
    content: {
      IT: {
        title: 'La lettura è un viaggio: perché ho scritto Piccoli Grandi Eroi anche per chi fa più fatica ad arrivarci',
        excerpt:
          'Quando un bambino apre uno dei libri di Piccoli Grandi Eroi e comincia a leggere, il suo cervello si mette in cammino, riga dopo riga, dentro un mondo che prima di quel momento non esisteva.',
        body: `<p>Quando un bambino apre uno dei libri di Piccoli Grandi Eroi e comincia a leggere, il suo cervello si mette in cammino, riga dopo riga, dentro un mondo che prima di quel momento non esisteva. Non è soltanto un modo di dire: è quello che succede, in modo concreto, ogni volta che una storia viene letta invece che raccontata. La pagina diventa una strada, e chi legge la percorre da solo, un passo dopo l'altro, fino a un posto in cui non era mai stato.</p>

<p>E in quei libri il mondo che si attraversa non è mai inventato apposta per far sognare chi legge. Chi cammina dentro quelle pagine incontra qualcuno che ha vissuto esattamente quello che il libro racconta, e che ha lasciato dietro di sé una strada reale da poter seguire, non un sentiero disegnato per l'occasione. È un dettaglio che sembra piccolo, ma cambia la natura del viaggio: non si esplora un luogo di fantasia, si ripercorre un luogo che è esistito.</p>

<p>E quel cammino non si fa mai da soli. C'è la relazione con chi ha scritto quelle pagine, con la scelta di ogni parola pensata per arrivare a chi le leggerà. Ma c'è anche un'altra relazione, più silenziosa: quella con chi condivide la stessa storia nello stesso momento in cui viene letta, un bambino che entra da solo in una pagina, e un adulto, che gli sta accanto mentre lo fa, magari senza aggiungere una parola, aspettando solo di sapere come va a finire.</p>

<p>C'è però un punto a cui penso spesso, mentre scrivo per bambini che stanno imparando a leggere: la lettura è un diritto, ma non è un diritto che si esercita allo stesso modo per tutti. Ci sono bambini che aprono un libro e ci entrano senza sforzo, e ci sono bambini per cui ogni riga è una salita, non perché manchi la voglia o l'intelligenza, ma perché decifrare quei segni sulla pagina richiede loro un lavoro che ad altri non serve nemmeno immaginare. E se un testo non tiene conto di questo, il viaggio di cui parlavo all'inizio, quello che il cervello dovrebbe percorrere leggendo, per loro non comincia nemmeno.</p>

<p>È su questo margine che ho lavorato scrivendo Piccoli Grandi Eroi. Ogni frase è costruita per reggersi da sola, senza subordinate che si arrampicano una sull'altra, così che chi fa più fatica non debba fermarsi due volte nella stessa riga. Il contenuto non si semplifica: la storia resta quella vera, con tutta la sua complessità, e quello che cambia è la strada per arrivarci, resa più percorribile per chi normalmente ne resta fuori.</p>

<p>E questo non riguarda solo le frasi. Riguarda anche il momento in cui, accanto al bambino, c'è qualcuno che lo accompagna: un adulto che, senza correggere ogni parola pronunciata a fatica, resta lì, presente, mentre la pagina viene conquistata una riga alla volta. Quella presenza fa parte del libro quanto le frasi stampate, e un testo pensato per essere letto insieme a qualcuno deve lasciare spazio anche a quello, non solo alle parole.</p>

<p>C'è un momento che mi capita di vedere, ed è quello in cui un bambino che di solito si ferma dopo due righe arriva fino in fondo alla pagina. È lo stesso viaggio di cui parlavo all'inizio: un cervello che cammina in un mondo mai esistito prima, questa volta senza restare indietro rispetto a chi cammina più veloce.</p>`,
      },
      EN: {
        title: 'Reading is a journey: why I wrote The Great Heroes for those who find it harder to get there, too',
        excerpt:
          'When a child opens one of the books in The Great Heroes series and begins to read, their brain sets off on a journey, line after line, through a world that did not exist before that moment.',
        body: `<p>When a child opens one of the books in The Great Heroes series and begins to read, their brain sets off on a journey, line after line, through a world that did not exist before that moment. It is more than a figure of speech: it is what happens, in a very real way, every time a story is read rather than told. The page becomes a road, and the reader travels along it on their own, one step after another, until they reach a place they have never been.</p>

<p>And in those books, the world the reader travels through is never one invented simply to let them dream. Whoever walks through those pages meets someone who lived through exactly what the book describes, and who left behind a real path to follow, rather than a trail drawn for the occasion. It is a detail that may seem small, but it changes the nature of the journey: we are not exploring a place of fantasy, but revisiting a place that once existed.</p>

<p>And that journey is never made alone. There is the relationship with the person who wrote those pages, with the choice of every word intended to reach the person who will read it. But there is another relationship too, a quieter one: the bond with someone sharing the same story at the very moment it is being read, a child stepping into a page on their own, and an adult beside them as they do so, perhaps without adding a word, simply waiting to find out how it ends.</p>

<p>There is one point, though, that I often think about when writing for children who are learning to read: reading is a right, but it is not a right that everyone can exercise in the same way. There are children who open a book and step into it effortlessly, and there are children for whom every line is an uphill climb, not because they lack the desire or the intelligence, but because deciphering those marks on the page requires work that others do not even need to imagine. And if a text does not take this into account, the journey I spoke of at the beginning, the one the brain should take when reading, never even begins for them.</p>

<p>It was at this boundary that I worked when writing The Great Heroes. Each sentence is built to stand on its own, without subordinate clauses climbing over one another, so that those who find reading harder do not have to stop twice on the same line. The content is not simplified: the true story keeps all its complexity, and what changes is the path towards it, made easier to follow for those who would normally be left out.</p>

<p>And this is not just about sentences. It is also about the moment when someone is there beside the child, accompanying them: an adult who stays there, present, without correcting every word that is a struggle to say, as the page is conquered one line at a time. That presence is as much a part of the book as the printed sentences, and a text meant to be read with someone must leave room for that too, not just for the words.</p>

<p>There is a moment I sometimes see: a child who usually stops after two lines reaches the bottom of the page. It is the same journey I spoke of at the beginning: a brain walking through a world that has never existed before, this time without being left behind by those who walk faster.</p>`,
      },
      ES: {
        title: 'La lectura es un viaje: por qué escribí Pequeños Grandes Valientes también para quienes encuentran más dificultades para llegar hasta allí',
        excerpt:
          'Cuando un niño abre uno de los libros de Pequeños Grandes Valientes y empieza a leer, su cerebro se pone en camino, línea tras línea, por un mundo que no existía antes de ese momento.',
        body: `<p>Cuando un niño abre uno de los libros de Pequeños Grandes Valientes y empieza a leer, su cerebro se pone en camino, línea tras línea, por un mundo que no existía antes de ese momento. No es solo una forma de hablar: es lo que sucede, de manera concreta, cada vez que una historia se lee en lugar de ser contada. La página se convierte en un camino, y quien lee lo recorre por su cuenta, un paso tras otro, hasta llegar a un lugar en el que nunca había estado.</p>

<p>Y en esos libros, el mundo que se atraviesa nunca se ha inventado expresamente para hacer soñar a quien lee. Quien camina por esas páginas se encuentra con alguien que vivió exactamente lo que cuenta el libro, y que dejó tras de sí un camino real que se puede seguir, no un sendero trazado para la ocasión. Es un detalle que parece pequeño, pero cambia la naturaleza del viaje: no se explora un lugar de fantasía, se recorre de nuevo un lugar que existió.</p>

<p>Y ese camino nunca se recorre a solas. Está la relación con quien escribió esas páginas, con la elección de cada palabra pensada para llegar a quien la leerá. Pero también hay otra relación, más silenciosa: la que se establece con quien comparte la misma historia en el mismo momento en que se lee, un niño que entra solo en una página, y un adulto que permanece a su lado mientras lo hace, quizá sin añadir una palabra, esperando únicamente a saber cómo acaba.</p>

<p>Sin embargo, hay algo en lo que pienso a menudo mientras escribo para niños que están aprendiendo a leer: la lectura es un derecho, pero no es un derecho que todos puedan ejercer de la misma manera. Hay niños que abren un libro y entran en él sin esfuerzo, y hay niños para quienes cada línea se hace cuesta arriba, no porque les falten ganas o inteligencia, sino porque descifrar esos signos en la página les exige un trabajo que otros ni siquiera necesitan imaginar. Y si un texto no tiene en cuenta esto, el viaje del que hablaba al principio, ese que el cerebro debería recorrer al leer, para ellos ni siquiera comienza.</p>

<p>Es en ese límite donde trabajé al escribir Pequeños Grandes Valientes. Cada frase está construida para sostenerse por sí sola, sin subordinadas que se encaramen unas sobre otras, de modo que quienes encuentran más dificultades no tengan que detenerse dos veces en la misma línea. El contenido no se simplifica: la historia sigue siendo la verdadera, con toda su complejidad, y lo que cambia es el camino para llegar a ella, que se hace más transitable para quienes normalmente se quedan fuera.</p>

<p>Y esto no tiene que ver solo con las frases. También tiene que ver con ese momento en el que, al lado del niño, hay alguien que lo acompaña: un adulto que, sin corregir cada palabra pronunciada con esfuerzo, permanece ahí, presente, mientras se conquista la página línea a línea. Esa presencia forma parte del libro tanto como las frases impresas, y un texto pensado para leerse junto a alguien debe dejar espacio también para eso, no solo para las palabras.</p>

<p>Hay un momento que a veces presencio: aquel en el que un niño que suele detenerse después de dos líneas llega hasta el final de la página. Es el mismo viaje del que hablaba al principio: un cerebro que camina por un mundo que nunca había existido antes, esta vez sin quedarse atrás respecto a quienes caminan más deprisa.</p>`,
      },
    },
  },
  {
    id: 18,
    slug: 'hedy-lamarr-donna-piu-bella-del-mondo',
    date: '2026-10-20',
    type: 'character',
    content: {
      IT: {
        title: 'Hedy Lamarr, la donna più bella del mondo che sognava di inventare',
        excerpt:
          'C\'è un\'immagine di Hedy Lamarr che i giornali di Hollywood ripetevano più di ogni altra: il volto illuminato per le riprese, la didascalia che la incoronava la donna più bella del mondo.',
        body: `<p>C'è un'immagine di Hedy Lamarr che i giornali di Hollywood ripetevano più di ogni altra: il volto illuminato per le riprese, la didascalia che la incoronava la donna più bella del mondo. Quella fotografia ha attraversato i decenni, ma ha sempre nascosto l'altra metà della sua vita: le notti passate china su un tavolo da disegno, i fogli coperti di schemi e calcoli, mentre il mondo la guardava solo come un viso.</p>

<p>Da piccola, a Vienna, Hedy smontava gli oggetti per capire come funzionassero. Un carillon, in particolare, la ossessionò per giorni: lo aprì, ne studiò ogni ingranaggio, lo rimontò da sola, solo per il piacere di sapere cosa lo faceva suonare. Suo padre, che lavorava in banca ma amava la meccanica quanto lei, la portava a passeggio per la città spiegandole come nascevano i tram e i giornali. Fu probabilmente lì che imparò a guardare il mondo come un meccanismo da capire, non solo da ammirare.</p>

<p>Crebbe bella, e il mondo si affrettò a ridurla a quello. Lasciò l'Austria e un matrimonio che la soffocava, e arrivò a Hollywood con un nome nuovo e una carriera da costruire da zero. Diventò una delle attrici più desiderate del cinema americano, il volto di film che ancora oggi si guardano. E mentre le luci dei riflettori la trasformavano in un'icona, lei continuava a pensare da ingegnera, in silenzio, quasi di nascosto.</p>

<p>Con la guerra arrivò un problema che la toccò da vicino: i siluri delle navi alleate viaggiavano su un'unica frequenza radio, facile da intercettare e disturbare per il nemico. Hedy si mise a studiarlo con la stessa ostinazione con cui da bambina smontava i carillon. Trovò un alleato inaspettato in George Antheil, un compositore che conosceva a fondo il funzionamento dei pianoli automatici, e insieme immaginarono un modo per far saltare il segnale radio da una frequenza all'altra, in modo sincronizzato e imprevedibile, così veloce da rendere quasi impossibile intercettarlo.</p>

<p>Il loro sistema venne brevettato, ma la Marina americana lo lasciò chiuso in un cassetto per anni, senza mai utilizzarlo mentre lei era in vita. Hedy non vide mai un centesimo per quella sua invenzione, e visse gran parte della vita senza il riconoscimento che avrebbe meritato. Solo molto tempo dopo, quando ormai non poteva più saperlo, il principio alla base del suo brevetto tornò a galla: la tecnica dello spettro diffuso a salti di frequenza divenne la base di tecnologie che oggi diamo per scontate ogni giorno, dal Wi-Fi al Bluetooth, fino al GPS.</p>

<p>Hedy Lamarr morì pensando, forse, che nessuno avrebbe mai saputo cosa si nascondeva dietro il suo volto più fotografato. Solo dopo la sua morte il mondo ha cominciato a chiamarla per quello che era: un'inventrice, prima ancora che un'attrice. Chissà quante altre storie come la sua restano ancora nascoste dietro un'etichetta che sembra dire tutto su una persona, e invece non dice quasi niente.</p>

<p>La storia di Hedy Lamarr è una delle vicende raccontate nella collana Piccoli Grandi Eroi, per bambini curiosi di scoprire cosa si nasconde dietro un volto famoso.</p>`,
      },
      EN: {
        title: 'Hedy Lamarr, the Most Beautiful Woman in the World Who Dreamed of Inventing',
        excerpt:
          'There is an image of Hedy Lamarr that Hollywood magazines repeated more often than any other: her face lit for the cameras, the caption crowning her the most beautiful woman in the world.',
        body: `<p>There is an image of Hedy Lamarr that Hollywood magazines repeated more often than any other: her face lit for the cameras, the caption crowning her the most beautiful woman in the world. That photograph travelled through the decades, yet it always hid the other half of her life: the nights spent bent over a drawing table, sheets covered in diagrams and calculations, while the world saw only a face.</p>

<p>As a child in Vienna, Hedy used to take objects apart to understand how they worked. A music box, in particular, obsessed her for days: she opened it, studied every gear, and put it back together herself, purely for the pleasure of knowing what made it play. Her father, who worked in a bank but loved mechanics as much as she did, took her on walks around the city, explaining how trams and newspapers came into being. It was probably there that she learned to look at the world as a mechanism to be understood, not merely admired.</p>

<p>She grew up beautiful, and the world hastened to reduce her to that. She left Austria and a marriage that suffocated her, arriving in Hollywood with a new name and a career to build from nothing. She became one of the most desired actresses in American cinema, the face of films still watched today. And while the spotlight turned her into an icon, she carried on thinking like an engineer, quietly, almost in secret.</p>

<p>The war brought a problem that touched her directly: Allied torpedoes travelled on a single radio frequency, easy for the enemy to intercept and jam. Hedy set about studying it with the same stubbornness with which, as a child, she had taken music boxes apart. She found an unexpected ally in George Antheil, a composer who understood the workings of player pianos inside out, and together they devised a way to make the radio signal hop from one frequency to another, synchronised and unpredictable, so fast that intercepting it became almost impossible.</p>

<p>Their system was patented, but the US Navy left it shut in a drawer for years, never putting it to use while she was alive. Hedy never saw a penny for her invention, and spent much of her life without the recognition she deserved. Only much later, when she could no longer know it, did the principle behind her patent resurface: frequency-hopping spread spectrum became the foundation of technologies we now take for granted every day, from Wi-Fi to Bluetooth, right through to GPS.</p>

<p>Hedy Lamarr died perhaps believing that no one would ever know what lay behind her most photographed face. Only after her death did the world begin to call her what she truly was: an inventor, before she was ever an actress. One wonders how many other stories like hers still lie hidden behind a label that seems to say everything about a person, yet says almost nothing.</p>

<p>Hedy Lamarr's story is one of those told in The Great Heroes collection, for children curious to discover what lies behind a famous face.</p>`,
      },
      ES: {
        title: 'Hedy Lamarr, la mujer más bella del mundo que soñaba con inventar',
        excerpt:
          'Hay una imagen de Hedy Lamarr que las revistas de Hollywood repetían más que ninguna otra: el rostro iluminado para las cámaras, el pie de foto que la coronaba como la mujer más bella del mundo.',
        body: `<p>Hay una imagen de Hedy Lamarr que las revistas de Hollywood repetían más que ninguna otra: el rostro iluminado para las cámaras, el pie de foto que la coronaba como la mujer más bella del mundo. Esa fotografía atravesó las décadas, pero siempre escondió la otra mitad de su vida: las noches pasadas inclinada sobre una mesa de dibujo, los papeles cubiertos de esquemas y cálculos, mientras el mundo solo veía un rostro.</p>

<p>De pequeña, en Viena, Hedy desmontaba los objetos para entender cómo funcionaban. Una caja de música, en particular, la obsesionó durante días: la abrió, estudió cada engranaje y la volvió a montar ella sola, solo por el placer de saber qué la hacía sonar. Su padre, que trabajaba en un banco pero amaba la mecánica tanto como ella, la llevaba a pasear por la ciudad explicándole cómo nacían los tranvías y los periódicos. Fue probablemente allí donde aprendió a mirar el mundo como un mecanismo que había que entender, no solo admirar.</p>

<p>Creció hermosa, y el mundo se apresuró a reducirla a eso. Dejó Austria y un matrimonio que la asfixiaba, y llegó a Hollywood con un nombre nuevo y una carrera por construir desde cero. Se convirtió en una de las actrices más deseadas del cine americano, el rostro de películas que todavía hoy se ven. Y mientras las luces de los focos la transformaban en un icono, ella seguía pensando como ingeniera, en silencio, casi a escondidas.</p>

<p>Con la guerra llegó un problema que la tocó de cerca: los torpedos de los barcos aliados viajaban en una única frecuencia de radio, fácil de interceptar y bloquear para el enemigo. Hedy se puso a estudiarlo con la misma obstinación con la que, de niña, desmontaba las cajas de música. Encontró un aliado inesperado en George Antheil, un compositor que conocía a fondo el funcionamiento de las pianolas automáticas, y juntos idearon una manera de hacer saltar la señal de radio de una frecuencia a otra, de forma sincronizada e imprevisible, tan rápido que interceptarla resultaba casi imposible.</p>

<p>Su sistema fue patentado, pero la Marina estadounidense lo dejó guardado en un cajón durante años, sin llegar a utilizarlo nunca mientras ella vivía. Hedy jamás vio un céntimo por su invención, y vivió gran parte de su vida sin el reconocimiento que merecía. Solo mucho tiempo después, cuando ya no podía saberlo, el principio en el que se basaba su patente volvió a salir a la luz: la técnica del espectro ensanchado por salto de frecuencia se convirtió en la base de tecnologías que hoy damos por sentadas cada día, desde el Wi-Fi hasta el Bluetooth, pasando por el GPS.</p>

<p>Hedy Lamarr murió pensando, quizá, que nadie sabría jamás qué se escondía detrás de su rostro más fotografiado. Solo después de su muerte el mundo empezó a llamarla por lo que era: una inventora, antes incluso que una actriz. Quién sabe cuántas otras historias como la suya siguen todavía escondidas detrás de una etiqueta que parece decirlo todo sobre una persona, y sin embargo no dice casi nada.</p>

<p>La historia de Hedy Lamarr es una de las que se cuentan en la colección Pequeños Grandes Valientes, para niños curiosos por descubrir qué se esconde detrás de un rostro famoso.</p>`,
      },
    },
  },
  {
    id: 19,
    slug: 'chi-e-bebe-vio-campionessa-paralimpica-scherma',
    date: '2026-11-03',
    type: 'character',
    content: {
      IT: {
        title: 'Chi è Bebe Vio e come è diventata una campionessa paralimpica',
        excerpt:
          'Bebe Vio aveva undici anni e tirava di scherma da quando ne aveva cinque, con la stessa naturalezza con cui altre bambine corrono in cortile.',
        body: `<p>Bebe Vio aveva undici anni e tirava di scherma da quando ne aveva cinque, con la stessa naturalezza con cui altre bambine corrono in cortile. Poi una meningite fulminante ha stravolto tutto in poche ore, e i medici, per salvarle la vita, hanno dovuto amputarle le gambe e gli avambracci.</p>

<p>Quello che è successo dopo è la parte della storia che colpisce di più. Bebe non si è fermata a piangere quello che aveva perso: è tornata a scuola, ha ripreso ad allenarsi, ha imparato a tenere il fioretto con un corpo che non era più lo stesso di prima. Non perché non abbia avuto paura, ma perché ha scelto di continuare a essere se stessa, con gli strumenti che aveva in quel momento.</p>

<p>E quella scelta l'ha portata lontano. Bebe è diventata una delle schermitrici più forti al mondo, ha vinto ori e bronzi alle Paralimpiadi, ha conquistato titoli mondiali ed europei. Ma chi la guarda in pedana non vede solo una campionessa: vede una ragazza che ride, che scherza con le avversarie prima e dopo gli assalti, che parla di sé senza mai chiedere compassione.</p>

<p>C'è un'altra cosa che Bebe ha fatto, forse ancora più importante delle medaglie. Insieme alla sua famiglia ha fondato art4sport, un'associazione che aiuta altri bambini amputati ad avere protesi sportive e a tornare a correre, nuotare, tirare di scherma. Perché lei sa cosa vuol dire perdere qualcosa e ritrovare un modo per continuare a vivere come prima, e non voleva tenere quella possibilità solo per sé.</p>

<p>La sua storia arriva ai bambini senza bisogno di tante spiegazioni. Basta vederla muoversi in pedana, veloce e sicura, per capire che un corpo può cambiare e restare comunque capace di grandi cose. È una lezione che non serve spiegare con le parole giuste: si vede, e basta.</p>

<p>È da qui che nasce "Bebe Vio", il libro della collana Piccoli Grandi Eroi dedicato a lei, per raccontare ai bambini la sua storia con le illustrazioni e il ritmo narrativo pensati apposta per loro.</p>`,
      },
      EN: {
        title: 'Who is Bebe Vio and how she became a Paralympic champion',
        excerpt:
          'Bebe Vio was eleven years old and had been fencing since she was five, with the same ease other girls run about in the playground.',
        body: `<p>Bebe Vio was eleven years old and had been fencing since she was five, with the same ease other girls run about in the playground. Then a fulminant meningitis turned everything upside down within hours, and doctors, in order to save her life, had to amputate her legs and forearms.</p>

<p>What happened afterwards is the part of the story that strikes hardest. Bebe didn't stop to mourn what she'd lost: she went back to school, took up training again, learned to hold a foil with a body that was no longer the same as before. Not because she wasn't afraid, but because she chose to keep being herself, with whatever she had at that moment.</p>

<p>And that choice took her far. Bebe became one of the strongest fencers in the world, winning gold and bronze medals at the Paralympics, along with world and European titles. But anyone watching her on the piste doesn't just see a champion: they see a young woman who laughs, who jokes with her opponents before and after bouts, who talks about herself without ever asking for pity.</p>

<p>There's something else Bebe has done, perhaps even more important than the medals. Together with her family, she founded art4sport, an association that helps other amputee children get sports prostheses and get back to running, swimming, fencing. Because she knows what it means to lose something and find a way to carry on living as before, and she didn't want to keep that chance to herself.</p>

<p>Her story reaches children without needing much explaining. Watching her move on the piste, quick and sure, is enough to understand that a body can change and still be capable of great things. It's a lesson that doesn't need the right words to explain it: you just see it.</p>

<p>This is where "Bebe Vio" comes from, the book from The Great Heroes collection dedicated to her, telling children her story with illustrations and a narrative rhythm made just for them.</p>`,
      },
      ES: {
        title: 'Quién es Bebe Vio y cómo se convirtió en campeona paralímpica',
        excerpt:
          'Bebe Vio tenía once años y practicaba esgrima desde los cinco, con la misma naturalidad con que otras niñas corren por el patio.',
        body: `<p>Bebe Vio tenía once años y practicaba esgrima desde los cinco, con la misma naturalidad con que otras niñas corren por el patio. Entonces una meningitis fulminante lo cambió todo en cuestión de horas, y los médicos, para salvarle la vida, tuvieron que amputarle las piernas y los antebrazos.</p>

<p>Lo que ocurrió después es la parte de la historia que más impresiona. Bebe no se detuvo a llorar lo que había perdido: volvió al colegio, retomó los entrenamientos, aprendió a sostener el florete con un cuerpo que ya no era el mismo de antes. No porque no sintiera miedo, sino porque eligió seguir siendo ella misma, con lo que tenía en ese momento.</p>

<p>Y esa elección la llevó lejos. Bebe se convirtió en una de las mejores esgrimistas del mundo, ganó oros y bronces en los Juegos Paralímpicos, además de títulos mundiales y europeos. Pero quien la ve en la pista no ve solo a una campeona: ve a una joven que ríe, que bromea con sus rivales antes y después de los asaltos, que habla de sí misma sin pedir nunca compasión.</p>

<p>Hay otra cosa que Bebe ha hecho, quizá más importante todavía que las medallas. Junto con su familia, fundó art4sport, una asociación que ayuda a otros niños amputados a conseguir prótesis deportivas y a volver a correr, nadar, practicar esgrima. Porque ella sabe lo que significa perder algo y encontrar la manera de seguir viviendo como antes, y no quiso guardarse esa posibilidad solo para ella.</p>

<p>Su historia llega a los niños sin necesidad de muchas explicaciones. Basta con verla moverse en la pista, rápida y segura, para entender que un cuerpo puede cambiar y seguir siendo capaz de grandes cosas. Es una lección que no necesita las palabras adecuadas para explicarse: se ve, y basta.</p>

<p>De ahí nace "Bebe Vio", el libro de la colección Pequeños Grandes Valientes dedicado a ella, para contar a los niños su historia con las ilustraciones y el ritmo narrativo pensados especialmente para ellos.</p>`,
      },
    },
  },
  {
    id: 20,
    slug: 'perche-bambini-rileggono-sempre-stesso-libro',
    date: '2026-11-17',
    type: 'advice',
    content: {
      IT: {
        title: 'Perché i bambini vogliono rileggere sempre lo stesso libro',
        excerpt:
          'C\'è un libro che torna ogni sera sul comodino, anche se in casa ce ne sono altri dieci ad aspettare il loro turno.',
        body: `<p>C'è un libro che torna ogni sera sul comodino, anche se in casa ce ne sono altri dieci ad aspettare il loro turno. Il bambino lo sceglie di nuovo, indica la stessa pagina, e chi lo mette a letto comincia a chiedersi se dietro quella scelta ci sia pigrizia, oppure la paura di qualcosa di nuovo.</p>

<p>Non è né l'una né l'altra cosa. Quando un bambino torna sullo stesso libro, sa già come va a finire, e questa certezza gli lascia lo spazio per notare quello che la prima lettura aveva lasciato indietro: il modo in cui viene pronunciata una frase, oppure una parola che adesso riconosce da solo. La rilettura non è una scorciatoia: è un modo per entrare più a fondo in una storia che conosce abbastanza bene da poterla abitare.</p>

<p>C'è anche una ragione più semplice, legata alla fiducia. Un bambino piccolo si muove in un mondo che gli sfugge continuamente di mano: le cose cambiano, gli orari cambiano, le persone intorno a lui cambiano umore senza preavviso. Un libro che finisce sempre allo stesso modo è uno dei pochi punti fermi che può controllare del tutto. E tornarci, sera dopo sera, è anche un modo per sentirsi al sicuro prima di addormentarsi.</p>

<p>Per i bambini che stanno imparando a leggere, in particolare, tornare su un testo conosciuto ha anche una funzione pratica precisa. Non devono fermarsi a decifrare ogni parola, possono lasciarsi andare al ritmo della frase, alla storia, alla voce che si sta formando mentre leggono. Uno studio ha messo a confronto bambini di tre anni a cui venivano lette storie sempre diverse con bambini a cui venivano lette le stesse storie più volte nella stessa settimana. A distanza di sette giorni, solo i bambini esposti alle storie ripetute ricordavano le parole nuove incontrate nei racconti, mentre gli altri non le ricordavano più di quanto avrebbero fatto per caso. La ripetizione, più della varietà, è quello che permette al cervello di fissare ciò che ha incontrato.</p>

<p>C'è poi un aspetto meno tecnico, ma altrettanto rilevante. Rileggere significa costruire un rapporto personale con un libro, prendersene cura, tornarci come si torna in un posto che si conosce. È lo stesso gesto che facciamo da adulti quando riapriamo un romanzo rimasto addosso, non per scoprire come va a finire, ma per ritrovarci dentro qualcosa che sappiamo già, e che continua a parlarci.</p>

<p>Forse il consiglio giusto non è spingere verso un libro nuovo. È lasciare che quello vecchio resti ancora un po' lì, sul comodino, pronto per l'ennesima sera. E chissà quale libro, tra quelli riletti da adulti, ha avuto ogni volta un sapore diverso.</p>`,
      },
      EN: {
        title: 'Why Children Want to Read the Same Book Again and Again',
        excerpt:
          'There is a book that turns up on the bedside table every single evening, even when there are ten others in the house waiting for their turn.',
        body: `<p>There is a book that turns up on the bedside table every single evening, even when there are ten others in the house waiting for their turn. The child picks it again, points to the same page, and whoever is putting them to bed starts to wonder whether this is laziness, or a reluctance to try something new.</p>

<p>It is neither. When a child returns to the same book, they already know how it ends, and that certainty leaves room for noticing everything the first reading left behind: the way a particular line is spoken, or a word they can now recognise on their own. Rereading is not a shortcut; it is a way of going deeper into a story they know well enough to properly live inside.</p>

<p>There is also a simpler reason, one rooted in trust. A small child moves through a world that keeps slipping out of their grasp: things change, schedules change, the people around them change mood without warning. A book that always ends the same way is one of the few things a child can fully control. Returning to it, evening after evening, is also a way of feeling safe before falling asleep.</p>

<p>For children who are learning to read, going back to a familiar text serves a particularly practical purpose. They do not have to stop and decode every word; they can simply give in to the rhythm of the sentence, the story, the voice taking shape as they read. A study compared three-year-olds who were read different stories with children who were read the same stories several times within the same week. A week later, only the children exposed to the repeated stories remembered the new words they had encountered in the tales; the others recalled them no better than chance. Repetition, more than variety, is what allows the brain to properly fix what it has come across.</p>

<p>There is also a less technical point, but just as relevant. Rereading means building a personal relationship with a book, looking after it, returning to it the way one returns to a familiar place. It is the same gesture we make as adults when we reopen a novel that has stayed with us, not to find out how it ends, but to find ourselves again inside something we already know, and that keeps speaking to us regardless.</p>

<p>Perhaps the right thing to do is not to steer a child towards something new. It might simply be to let the old book stay there a little longer, on the bedside table, ready for one more evening. And who knows which book, among those you have reread as an adult, has tasted different every single time.</p>`,
      },
      ES: {
        title: 'Por qué los niños quieren releer siempre el mismo libro',
        excerpt:
          'Hay un libro que vuelve cada noche a la mesilla, aunque en casa haya otros diez esperando su turno.',
        body: `<p>Hay un libro que vuelve cada noche a la mesilla, aunque en casa haya otros diez esperando su turno. El niño lo elige de nuevo, señala la misma página, y quien lo acuesta empieza a preguntarse si detrás de esa elección hay pereza, o miedo a algo nuevo.</p>

<p>No es ni una cosa ni la otra. Cuando un niño vuelve al mismo libro, ya sabe cómo termina, y esa certeza le deja espacio para fijarse en lo que la primera lectura había dejado atrás: el modo en que se pronuncia una frase, o una palabra que ahora reconoce solo. Releer no es un atajo: es una forma de entrar más a fondo en una historia que conoce lo bastante bien como para habitarla.</p>

<p>Hay también una razón más sencilla, ligada a la confianza. Un niño pequeño se mueve en un mundo que se le escapa constantemente de las manos: las cosas cambian, los horarios cambian, las personas que lo rodean cambian de humor sin avisar. Un libro que siempre termina igual es uno de los pocos puntos fijos que puede controlar por completo. Y volver a él, noche tras noche, es también una manera de sentirse a salvo antes de dormirse.</p>

<p>Para los niños que están aprendiendo a leer, volver sobre un texto conocido tiene además una función práctica muy concreta. No tienen que detenerse a descifrar cada palabra: pueden dejarse llevar por el ritmo de la frase, por la historia, por la voz que se va formando mientras leen. Un estudio comparó a niños de tres años a quienes se les leían cuentos distintos con niños a quienes se les leían los mismos cuentos varias veces durante la misma semana. Una semana después, solo los niños expuestos a los cuentos repetidos recordaban las palabras nuevas que habían encontrado en los relatos, mientras que los demás no las recordaban mejor de lo que lo habría hecho el azar. La repetición, más que la variedad, es lo que permite al cerebro fijar aquello que ha encontrado.</p>

<p>Hay además un aspecto menos técnico, pero igual de relevante. Releer significa construir una relación personal con un libro, cuidarlo, volver a él como se vuelve a un lugar conocido. Es el mismo gesto que hacemos de adultos cuando reabrimos una novela que se nos ha quedado dentro, no para descubrir cómo termina, sino para reencontrarnos con algo que ya sabemos, y que sigue hablándonos.</p>

<p>Quizás el consejo acertado no sea empujar hacia un libro nuevo. Quizás sea dejar que el viejo se quede un poco más ahí, en la mesilla, listo para una noche más. Y quién sabe qué libro, de los que habéis releído de adultos, ha tenido cada vez un sabor distinto.</p>`,
      },
    },
  },
  {
    id: 21,
    slug: 'chi-era-pablo-picasso',
    date: '2026-12-01',
    type: 'character',
    content: {
      IT: {
        title: 'Chi era Pablo Picasso e perché la sua arte parla ancora ai bambini',
        excerpt:
          'Prima ancora di imparare a parlare, Pablo Picasso disegnava.',
        body: `<p>Prima ancora di imparare a parlare, Pablo Picasso disegnava. Si racconta che la sua prima parola non fosse "mamma" ma "piz", da lápiz, matita: una leggenda che i suoi biografi si tramandano con affetto, e che comunque racconta bene chi sarebbe diventato quel bambino nato a Malaga, in Spagna, verso la fine dell'Ottocento.</p>

<p>Suo padre era pittore e insegnante di disegno, e in casa il colore e la forma erano semplicemente il linguaggio di ogni giorno. E Pablo, fin da piccolo, guardava il mondo in un modo diverso: non vedeva solo un piccione o un volto, vedeva linee da scomporre e ricomporre, superfici da girare finché non si mostravano da ogni lato insieme.</p>

<p>Crescendo si spostò da una città all'altra, seguendo il lavoro del padre, e ovunque arrivasse portava con sé la stessa inquietudine: dipingere non era un compito, era il modo in cui respirava. Da ragazzo aveva già uno studio tutto suo, perché non riusciva a stare fermo dentro le regole delle accademie; sentiva che l'arte doveva muoversi insieme a lui, cambiare pelle ogni volta che lui cambiava.</p>

<p>E infatti cambiò, ancora e ancora, per tutta la vita. Non si accontentò mai di uno stile, nemmeno quando quello stile gli aveva portato successo. Scompose i volti, li mostrò da più angolazioni nello stesso istante, inventò un modo di dipingere che nessuno prima di lui aveva osato: il cubismo, quella corrente che guarda la realtà a pezzi per restituircela intera, ma diversa.</p>

<p>Ma Picasso non dipingeva solo forme: dipingeva quello che sentiva. Quando gli arrivò la notizia che una città spagnola, Guernica, era stata rasa al suolo da un bombardamento durante la guerra civile, si chiuse nel suo studio a Parigi e trasformò il dolore e la rabbia in un'enorme tela in bianco, nero e grigio. In quel quadro non ci sono bandiere né soldati riconoscibili, solo un cavallo che urla e una madre che piange il suo bambino, mentre sopra il caos resta accesa una sola luce. Ci lavorò per settimane, come se non potesse fare altro finché tutto quel male non fosse passato attraverso il pennello.</p>

<p>Quel quadro, oggi conservato a Madrid, è diventato uno dei simboli più forti contro la guerra che l'arte abbia mai prodotto. Eppure Picasso non lo spiegò mai fino in fondo: lasciò che fosse chi guarda a trovarci il proprio significato, perché per lui l'arte doveva far sentire qualcosa, non spiegare qualcosa.</p>

<p>Visse novantun anni, e fino agli ultimi giorni continuò a disegnare, dipingere, scolpire, come se una vita intera non gli fosse mai bastata per dire tutto quello che portava dentro. C'è chi lo ricorda come un genio scontroso, e chi come un uomo capace di generosità improvvise: quello che resta, in ogni racconto su di lui, è la stessa energia da bambino che lo spingeva a disegnare prima ancora di parlare.</p>

<p>Forse i suoi quadri raccontano chi era Picasso meglio di qualunque biografia. Ed è quello che abbiamo provato a fare nel libro "Pablo Picasso" della collana Piccoli Grandi Eroi: raccontare ai bambini non l'artista da manuale, ma il bambino che non smise mai di guardare il mondo a modo suo.</p>`,
      },
      EN: {
        title: 'Who Was Pablo Picasso, and Why His Art Still Speaks to Children',
        excerpt:
          'Before he could even speak, Pablo Picasso was already drawing.',
        body: `<p>Before he could even speak, Pablo Picasso was already drawing. The story goes that his first word wasn't "mummy" but "piz," short for lápiz, pencil: a tale his biographers still love to repeat, and one that captures rather well the child he was, born in Malaga, Spain, towards the end of the nineteenth century.</p>

<p>His father was a painter and a drawing teacher, and in that house colour and shape were simply the language of everyday life. And Pablo, from a very young age, saw the world differently: not just a pigeon or a face, but lines waiting to be taken apart and put back together, surfaces that could be turned until every side showed at once.</p>

<p>As a boy he moved from town to town, following his father's work, and wherever he went he carried the same restlessness with him: painting was never a task, it was how he breathed. While still young he already had a studio of his own, because he couldn't bear the rules of the academies; he felt that art needed to move with him, to change skin every time he changed.</p>

<p>And change he did, again and again, for the rest of his life. He never settled for one style, not even when that style had already brought him success. He broke faces apart and showed them from several angles at once, inventing a way of painting nobody before him had dared attempt: cubism, a way of looking at reality in pieces so it could be handed back to us whole, but different.</p>

<p>Yet Picasso didn't paint shapes alone: he painted what he felt. When news reached him that a Spanish town called Guernica had been flattened by an air raid during the civil war, he shut himself away in his Paris studio and turned grief and fury into an enormous canvas in black, white and grey. There are no flags in that painting, no recognisable soldiers, only a screaming horse and a mother mourning her child, while a single light burns over the chaos. He worked on it for weeks, as though he could do nothing else until all that pain had passed through his brush.</p>

<p>That painting, now kept in Madrid, has become one of the most powerful symbols against war that art has ever produced. Yet Picasso never fully explained it: he left it to whoever stood before it to find their own meaning, because for him art was meant to make you feel something, not to explain it.</p>

<p>He lived to ninety-one, and until his final days he kept drawing, painting, sculpting, as though a whole lifetime had never quite been enough to say everything he carried inside. Some remember him as a difficult genius, others as a man capable of sudden, unexpected generosity: what remains, in every story told about him, is that same childlike energy that had him drawing before he ever learned to speak.</p>

<p>His paintings, perhaps, tell us who Picasso really was better than any biography could. And that is what we tried to do in "Pablo Picasso," the book from The Great Heroes series: not to describe the artist from the textbooks, but the child who never stopped looking at the world in his own way.</p>`,
      },
      ES: {
        title: 'Quién era Pablo Picasso y por qué su arte sigue hablando a los niños',
        excerpt:
          'Antes incluso de aprender a hablar, Pablo Picasso ya dibujaba.',
        body: `<p>Antes incluso de aprender a hablar, Pablo Picasso ya dibujaba. Se cuenta que su primera palabra no fue "mamá" sino "piz", de lápiz: una leyenda que sus biógrafos repiten con cariño, y que retrata bastante bien a ese niño nacido en Málaga, España, hacia finales del siglo XIX.</p>

<p>Su padre era pintor y profesor de dibujo, y en aquella casa el color y la forma eran, sencillamente, el idioma de cada día. Y Pablo, desde muy pequeño, miraba el mundo de otra manera: no veía solo una paloma o un rostro, veía líneas que podían deshacerse y recomponerse, superficies que giraban hasta mostrar todos sus lados a la vez.</p>

<p>De niño se mudó de ciudad en ciudad, siguiendo el trabajo de su padre, y allá donde llegaba se llevaba consigo la misma inquietud: pintar no era una tarea, era su manera de respirar. Siendo aún muy joven ya tenía un estudio propio, porque no soportaba las normas de las academias; sentía que el arte debía moverse con él, cambiar de piel cada vez que él cambiaba.</p>

<p>Y cambió, una y otra vez, durante toda su vida. Nunca se conformó con un solo estilo, ni siquiera cuando ese estilo ya le había dado éxito. Descompuso los rostros, los mostró desde varios ángulos a la vez, inventó una manera de pintar que nadie antes se había atrevido a probar: el cubismo, esa corriente que mira la realidad hecha pedazos para devolvérnosla entera, pero distinta.</p>

<p>Pero Picasso no pintaba solo formas: pintaba lo que sentía. Cuando le llegó la noticia de que una ciudad española, Guernica, había sido arrasada por un bombardeo durante la guerra civil, se encerró en su estudio de París y convirtió el dolor y la rabia en un enorme lienzo en blanco, negro y gris. En ese cuadro no hay banderas ni soldados reconocibles, solo un caballo que grita y una madre que llora a su hijo, mientras sobre el caos queda encendida una única luz. Trabajó en él durante semanas, como si no pudiera hacer otra cosa hasta que todo aquel dolor hubiera pasado por su pincel.</p>

<p>Ese cuadro, que hoy se conserva en Madrid, se ha convertido en uno de los símbolos más potentes contra la guerra que el arte haya producido jamás. Y sin embargo Picasso nunca lo explicó del todo: dejó que fuera quien lo mirara quien encontrara su propio significado, porque para él el arte debía hacer sentir algo, no explicarlo.</p>

<p>Vivió noventa y un años, y hasta sus últimos días siguió dibujando, pintando, esculpiendo, como si toda una vida no le hubiera bastado nunca para decir todo lo que llevaba dentro. Hay quien lo recuerda como un genio arisco, y quien lo recuerda como un hombre capaz de generosidades repentinas: lo que queda, en cada relato sobre él, es esa misma energía de niño que lo empujaba a dibujar antes incluso de aprender a hablar.</p>

<p>Quizá sus cuadros cuenten quién era Picasso mejor que cualquier biografía. Y eso es lo que hemos intentado hacer en el libro "Pablo Picasso" de la colección Pequeños Grandes Valientes: contar a los niños no al artista de los manuales, sino al niño que nunca dejó de mirar el mundo a su manera.</p>`,
      },
    },
  },
  {
    id: 22,
    slug: 'ayrton-senna-coraggio-pioggia',
    date: '2026-12-15',
    type: 'character',
    content: {
      IT: {
        title: 'Ayrton Senna, il coraggio di restare in pista quando piove',
        excerpt:
          'C\'è un modo di stare al mondo che si vede solo nei momenti difficili, quando tutti gli altri rallentano e qualcuno, invece, trova il modo di andare avanti.',
        body: `<p>C'è un modo di stare al mondo che si vede solo nei momenti difficili, quando tutti gli altri rallentano e qualcuno, invece, trova il modo di andare avanti. Ayrton Senna lo ha imparato da bambino, in Brasile, guidando un go-kart sotto la pioggia mentre gli altri ragazzini restavano a guardare da bordo pista. E quella lezione, imparata così presto, lo ha accompagnato per tutta la vita.</p>

<p>Diventato pilota di Formula 1, Senna è rimasto quel bambino che non si tirava indietro davanti al maltempo. Le gare bagnate, che per molti altri piloti significavano paura e rinuncia, per lui diventavano l'occasione per mostrare chi era veramente. Vinceva più della metà delle corse sotto la pioggia, un risultato che nessun altro campione della storia della Formula 1 è mai riuscito a eguagliare, ed è proprio in quelle condizioni che il suo talento sembrava trovare la forma più pura.</p>

<p>Ma la sua storia non è fatta soltanto di velocità e di titoli mondiali. Senna credeva che il proprio dono non gli appartenesse del tutto, e che qualcosa andasse restituito a chi aveva avuto meno fortuna di lui. Negli ultimi mesi della sua vita ne parlava con la sorella Viviane, immaginando un progetto che aiutasse i bambini poveri del Brasile ad andare a scuola.</p>

<p>Non ha fatto in tempo a vederlo nascere. Il primo maggio 1994, durante una gara a Imola, la sua auto è uscita di pista e Senna è morto lì, sul circuito che amava e temeva allo stesso tempo. Aveva trentaquattro anni, e in Brasile milioni di persone hanno pianto la sua morte come si piange qualcuno di famiglia.</p>

<p>E quello che lui non ha potuto costruire, la sua famiglia lo ha costruito per lui: è nato l'Instituto Ayrton Senna, che da allora ha aiutato milioni di bambini brasiliani ad avere un'istruzione. In un certo senso, la sua corsa più importante è cominciata proprio dopo la fine.</p>

<p>Chi conosce questa storia riconosce in Senna qualcosa che riguarda tutti, non solo chi ama i motori: l'idea che si può scegliere di restare in pista anche quando la strada si fa scivolosa, e che il coraggio, più che assenza di paura, è la capacità di correre lo stesso. È da qui che nasce "Ayrton Senna", il libro della collana Piccoli Grandi Eroi.</p>`,
      },
      EN: {
        title: 'Ayrton Senna: the courage to stay on track when it rains',
        excerpt:
          'There is a way of facing the world that only shows itself in difficult moments, when everyone else slows down and someone, instead, finds a way to keep going.',
        body: `<p>There is a way of facing the world that only shows itself in difficult moments, when everyone else slows down and someone, instead, finds a way to keep going. Ayrton Senna learnt this as a child, in Brazil, driving a go-kart through the rain while the other boys stood at the trackside and watched. And that lesson, learnt so early, stayed with him for the rest of his life.</p>

<p>By the time he became a Formula 1 driver, Senna was still that boy who never backed away from bad weather. Wet races, which for many other drivers meant fear and hesitation, became for him a chance to show who he really was. He won more than half of the races held in the rain, a record no other champion in the history of Formula 1 has ever matched, and it was precisely in those conditions that his talent seemed to find its purest form.</p>

<p>But his story is not only made of speed and world titles. Senna believed that his gift did not fully belong to him, and that something needed to be given back to those less fortunate than himself. In the last months of his life, he spoke about this with his sister Viviane, imagining a project that would help poor children in Brazil to go to school.</p>

<p>He never lived to see it come true. On the first of May 1994, during a race at Imola, his car left the track and Senna died there, on the circuit he both loved and feared. He was thirty-four years old, and in Brazil millions of people mourned his death as they would mourn a member of their own family.</p>

<p>And what he was unable to build, his family built for him: the Instituto Ayrton Senna was founded, and since then it has helped millions of Brazilian children gain an education. In a way, his most important race began right after the end.</p>

<p>Anyone who knows this story recognises in Senna something that speaks to everyone, not only to those who love motor racing: the idea that we can choose to stay on track even when the road turns slippery, and that courage, more than the absence of fear, is the ability to race on regardless. This is where "Ayrton Senna" comes from, the book from The Great Heroes collection.</p>`,
      },
      ES: {
        title: 'Ayrton Senna, el coraje de seguir en pista cuando llueve',
        excerpt:
          'Hay una manera de estar en el mundo que solo se manifiesta en los momentos difíciles, cuando todos los demás aminoran la marcha y alguien, en cambio, encuentra el modo de seguir adelante.',
        body: `<p>Hay una manera de estar en el mundo que solo se manifiesta en los momentos difíciles, cuando todos los demás aminoran la marcha y alguien, en cambio, encuentra el modo de seguir adelante. Ayrton Senna aprendió esto de niño, en Brasil, conduciendo un kart bajo la lluvia mientras los demás chavales se quedaban mirando desde el borde de la pista. Y esa lección, aprendida tan pronto, lo acompañó durante toda su vida.</p>

<p>Convertido en piloto de Fórmula 1, Senna seguía siendo aquel niño que no se echaba atrás ante el mal tiempo. Las carreras con lluvia, que para muchos otros pilotos significaban miedo y renuncia, se convertían para él en la ocasión de mostrar quién era en realidad. Ganaba más de la mitad de las carreras disputadas bajo la lluvia, un resultado que ningún otro campeón en la historia de la Fórmula 1 ha logrado igualar, y era precisamente en esas condiciones donde su talento parecía alcanzar su forma más pura.</p>

<p>Pero su historia no está hecha solo de velocidad y títulos mundiales. Senna creía que su don no le pertenecía del todo, y que algo debía devolverse a quienes habían tenido menos suerte que él. En los últimos meses de su vida hablaba de ello con su hermana Viviane, imaginando un proyecto que ayudara a los niños pobres de Brasil a ir a la escuela.</p>

<p>No llegó a verlo hecho realidad. El primero de mayo de 1994, durante una carrera en Imola, su coche se salió de la pista y Senna murió allí, en el circuito que amaba y temía a la vez. Tenía treinta y cuatro años, y en Brasil millones de personas lloraron su muerte como se llora a alguien de la familia.</p>

<p>Y lo que él no pudo construir, su familia lo construyó por él: nació el Instituto Ayrton Senna, que desde entonces ha ayudado a millones de niños brasileños a recibir una educación. En cierto sentido, su carrera más importante empezó justo después del final.</p>

<p>Quien conoce esta historia reconoce en Senna algo que nos concierne a todos, no solo a quienes aman los motores: la idea de que se puede elegir seguir en pista incluso cuando el camino se vuelve resbaladizo, y que el coraje, más que la ausencia de miedo, es la capacidad de seguir corriendo de todos modos. De ahí nace "Ayrton Senna", el libro de la colección Pequeños Grandes Valientes.</p>`,
      },
    },
  },
  {
    id: 23,
    slug: 'regalare-un-libro-a-un-bambino-storia-vera',
    date: '2026-12-19',
    type: 'advice',
    content: {
      IT: {
        title: 'Regalare un libro a un bambino: perché scegliere una storia vera',
        excerpt:
          'Un libro regalato non chiede di essere letto subito: può aspettare finché incontra la curiosità del bambino. Scegliere una storia vera e rispettare i suoi interessi trasforma il dono in un invito senza pressione.',
        body: `<p>Un libro regalato non finisce nel momento in cui viene tolta la carta. Può restare chiuso per qualche giorno, poi ricomparire sul divano o accanto al letto e diventare un luogo nel quale tornare. È questa possibilità, silenziosa e imprevedibile, a rendere il libro un dono diverso dagli altri: non chiede di essere letto tutto subito, aspetta il momento in cui una storia incontra la curiosità di chi la riceve.</p>

<p>Scegliere un libro per un bambino, però, non significa affidarsi soltanto all’età indicata sulla copertina. Quell’informazione aiuta, ma non racconta che cosa lo interessa o quali immagini lo trattengono su una pagina. Conoscere le sue preferenze rende il dono più personale; la ricerca sulla scelta dei libri mostra, infatti, che la motivazione cresce quando i bambini possono avvicinarsi a letture legate ai propri interessi e sentono rispettate le loro inclinazioni.</p>

<p>E una storia vera può offrire un incontro particolare. Il personaggio, che oggi ricordiamo per un risultato importante, all’inizio non sapeva dove lo avrebbe portato quel cammino; osservare le sue scelte e gli ostacoli documentati che ha affrontato permette di vedere l’impresa da una misura più umana. Non occorre trasformare quella vita in una lezione: basta lasciare che il bambino scopra una persona reale, vissuta in un tempo e in un luogo diversi dai suoi, e trovi da sé ciò che lo sorprende.</p>

<p>Quando doniamo un libro, a volte lo accompagniamo con un’aspettativa nascosta. Vorremmo che fosse letto subito o che insegnasse qualcosa di preciso, ma un regalo perde parte della sua libertà se diventa una verifica. Possiamo sfogliarlo insieme e poi lasciarlo a portata di mano, senza chiedere al bambino di dimostrare che gli è piaciuto. La lettura condivisa nasce dalla vicinanza, non dalla prestazione; anche soffermarsi sulle figure o interrompersi prima della fine può essere un modo pieno di abitare quelle pagine.</p>

<p>Anche la forma del libro conta, soprattutto quando la lettura autonoma è agli inizi. Una pagina ariosa consente di orientarsi senza fretta, mentre l’illustrazione accompagna il testo e offre un sostegno quando una parola sembra difficile. Un libro accessibile non impoverisce la storia: sceglie con cura che cosa mostrare, affinché il bambino possa procedere con sicurezza e conservare il desiderio di continuare.</p>

<p>Quando ho creato Piccoli Grandi Eroi, sono partita da questa attenzione. Volevo raccontare vite reali attraverso biografie illustrate che non mettessero pressione a chi stava imparando a leggere; per questo lavoro sul ritmo delle pagine e su parole comprensibili, cercando di avvicinare ogni personaggio senza ridurlo a una frase motivazionale. Il libro può essere letto insieme oppure esplorato in autonomia, secondo il momento e il modo che il bambino preferisce.</p>

<p>E il dono continua anche dopo l’ultima pagina, perché una storia può far nascere una domanda o condurre verso un altro personaggio. Non sappiamo quale dettaglio resterà nella memoria, né quando tornerà a farsi sentire; possiamo soltanto offrire il primo incontro e lasciare che il libro trovi un posto.</p>

<p>Forse, prima di scegliere, potremmo domandarci non quale insegnamento vogliamo consegnare, ma con quale storia il bambino avrebbe piacere di trascorrere un po’ di tempo.</p>`,
      },
      EN: {
        title: 'Giving a child a book: why choose a true story',
        excerpt:
          'A gifted book does not have to be read at once: it can wait until it meets a child’s curiosity. Choosing a true story and respecting their interests turns the gift into a gentle invitation, without pressure.',
        body: `<p>A book’s life as a gift does not end when the wrapping paper comes off. It may remain closed for a few days, then reappear on the sofa or beside the bed and become a place to which a child can return. This quiet, unpredictable possibility is what makes a book different from other presents: it does not ask to be read all at once, but waits for the moment when a story meets the curiosity of the person receiving it.</p>

<p>Choosing a book for a child, however, means looking beyond the age printed on the cover. That information is useful, but it cannot tell us what interests the child or which pictures will make them linger on a page. Knowing their preferences makes the gift more personal; research into children’s book choices shows that motivation grows when children can approach books connected with their interests and feel that their inclinations are respected.</p>

<p>And a true story can offer a particular kind of encounter. The person, whom we now remember for an important achievement, did not know at the beginning where that path would lead; looking at their choices and the documented obstacles they faced allows us to see the achievement on a more human scale. There is no need to turn that life into a lesson: we can let the child discover a real person, who lived in a different time and place, and find for themselves what surprises them.</p>

<p>When we give a book, we sometimes attach an unspoken expectation to it. We would like it to be read immediately or to teach something specific, but a present loses some of its freedom when it becomes a test. We can look through it together and then leave it within reach, without asking the child to prove that they enjoyed it. Shared reading grows from closeness, not performance; lingering over the pictures or stopping before the end can also be a complete way of inhabiting those pages.</p>

<p>The form of the book matters too, especially when independent reading is just beginning. An uncluttered page allows the reader to find their way without hurry, while the illustration accompanies the text and offers support when a word seems difficult. An accessible book does not diminish the story: it chooses carefully what to show so that the child can move forward with confidence and still want to continue.</p>

<p>When I created The Great Heroes, I began with this attention to the reader. I wanted to tell real lives through illustrated biographies that would not place pressure on children who were learning to read; that is why I work on the rhythm of the pages and use understandable words, seeking to bring each person closer without reducing them to a motivational phrase. The book can be read together or explored independently, according to the moment and in the way the child prefers.</p>

<p>And the gift continues beyond the final page, because a story may give rise to a question or lead towards another person. We do not know which detail will stay in the child’s memory, or when it will make itself felt again; we can only offer that first encounter and allow the book to find a place.</p>

<p>Perhaps, before choosing, we could ask ourselves not what lesson we want to deliver, but which story the child might enjoy spending some time with.</p>`,
      },
      ES: {
        title: 'Regalar un libro a un niño: por qué elegir una historia real',
        excerpt:
          'Un libro regalado no tiene que leerse enseguida: puede esperar hasta encontrarse con la curiosidad del niño. Elegir una historia real y respetar sus intereses convierte el regalo en una invitación sin presión.',
        body: `<p>La vida de un libro como regalo no termina cuando se retira el papel que lo envuelve. Puede permanecer cerrado durante unos días, reaparecer después en el sofá o junto a la cama y convertirse en un lugar al que regresar. Esta posibilidad, silenciosa e imprevisible, hace que el libro sea un regalo diferente: no pide que lo lean entero enseguida, sino que espera el momento en el que una historia se encuentra con la curiosidad de quien la recibe.</p>

<p>Elegir un libro para un niño, sin embargo, no significa fijarse únicamente en la edad indicada en la cubierta. Esa información resulta útil, pero no cuenta qué le interesa o qué imágenes consiguen retenerlo en una página. Conocer sus preferencias hace que el regalo sea más personal; las investigaciones sobre la elección de libros muestran, de hecho, que la motivación crece cuando los niños pueden acercarse a lecturas vinculadas con sus intereses y sienten que sus inclinaciones son respetadas.</p>

<p>Y una historia real puede ofrecer un encuentro especial. La persona, a la que hoy recordamos por un logro importante, al principio no sabía adónde la llevaría aquel camino; observar sus decisiones y los obstáculos documentados a los que se enfrentó permite contemplar la hazaña a una escala más humana. No es necesario convertir esa vida en una lección: basta con dejar que el niño descubra a una persona real, que vivió en un tiempo y un lugar diferentes de los suyos, y encuentre por sí mismo aquello que lo sorprende.</p>

<p>Cuando regalamos un libro, a veces lo acompañamos de una expectativa que no expresamos. Quisiéramos que se leyera enseguida o que enseñase algo concreto, pero un regalo pierde parte de su libertad si se convierte en una prueba. Podemos hojearlo juntos y después dejarlo a su alcance, sin pedirle al niño que demuestre que le ha gustado. La lectura compartida nace de la cercanía, no del rendimiento; detenerse en las ilustraciones o interrumpir la lectura antes del final también puede ser una forma plena de habitar esas páginas.</p>

<p>La forma del libro también importa, sobre todo cuando la lectura autónoma está comenzando. Una página despejada permite orientarse sin prisa, mientras la ilustración acompaña el texto y ofrece apoyo cuando una palabra parece difícil. Un libro accesible no empobrece la historia: escoge con cuidado qué mostrar, para que el niño pueda avanzar con seguridad y conserve el deseo de continuar.</p>

<p>Cuando creé Pequeños Grandes Valientes, partí de esta atención hacia el lector. Quería contar vidas reales mediante biografías ilustradas que no presionasen a quienes estaban aprendiendo a leer; por eso trabajo el ritmo de las páginas y utilizo palabras comprensibles, intentando acercar cada personaje sin reducirlo a una frase motivacional. El libro puede leerse en compañía o explorarse con autonomía, según el momento y del modo que el niño prefiera.</p>

<p>Y el regalo continúa después de la última página, porque una historia puede hacer que nazca una pregunta o conducir hacia otro personaje. No sabemos qué detalle permanecerá en la memoria ni cuándo volverá a hacerse sentir; solo podemos ofrecer el primer encuentro y dejar que el libro encuentre un lugar.</p>

<p>Quizá, antes de elegir, podríamos preguntarnos no qué enseñanza queremos entregar, sino con qué historia le gustaría al niño pasar un poco de tiempo.</p>`,
      },
    },
  },
];

export const getAllPosts = () =>
  [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));

export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug) || null;
