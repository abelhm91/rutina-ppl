/* Biblioteca de ejercicios.
   p   = patrón de movimiento (hueco que ocupa en una sesión)
   g   = grupo muscular principal (para prioridades)
   eq  = dónde se puede hacer: g gimnasio completo, b gimnasio básico, h casa con mancuernas
   av  = evitar con molestias en: h hombro, c codo, m muñeca, l lumbar, r rodilla
   k   = c compuesto / i aislamiento
   t   = 's' si se mide en segundos */
const LIB = [
  // Empuje horizontal
  {id:"bp_bar",n:"Press banca con barra",p:"hpress",g:"Pecho",m:["Pecho","Tríceps","Hombro anterior"],eq:"g",av:"h",k:"c",q:"press banca barra técnica",tip:"Escápulas juntas y abajo, pies firmes. Baja controlado hasta rozar el esternón."},
  {id:"bp_db",n:"Press banca con mancuernas",p:"hpress",g:"Pecho",m:["Pecho","Tríceps"],eq:"gbh",av:"",k:"c",q:"press banca mancuernas técnica",tip:"Baja las mancuernas a los lados del pecho con los codos a unos 45° del torso."},
  {id:"bp_mach",n:"Press de pecho en máquina",p:"hpress",g:"Pecho",m:["Pecho","Tríceps"],eq:"gb",av:"",k:"c",q:"press pecho maquina técnica",tip:"Ajusta el asiento para que las asas queden a la altura del pecho medio."},
  {id:"pushup",n:"Flexiones",p:"hpress",g:"Pecho",m:["Pecho","Tríceps","Core"],eq:"gbh",av:"m",k:"c",q:"flexiones técnica correcta",tip:"Cuerpo en bloque de cabeza a talones. Si se quedan cortas, eleva los pies o añade lastre."},
  // Empuje inclinado
  {id:"ip_db",n:"Press inclinado con mancuernas",p:"ipress",g:"Pecho",m:["Pecho superior","Hombro"],eq:"gbh",av:"",k:"c",q:"press inclinado mancuernas técnica",tip:"Banco a 30°. Codos a unos 45° del torso, no abiertos en cruz."},
  {id:"ip_bar",n:"Press inclinado con barra",p:"ipress",g:"Pecho",m:["Pecho superior","Hombro","Tríceps"],eq:"g",av:"h",k:"c",q:"press inclinado barra técnica",tip:"Baja la barra a la parte alta del pecho, sin rebotar."},
  {id:"ip_mach",n:"Press inclinado en máquina",p:"ipress",g:"Pecho",m:["Pecho superior","Hombro"],eq:"gb",av:"",k:"c",q:"press inclinado maquina técnica",tip:"Pecho alto y escápulas pegadas al respaldo durante todo el recorrido."},
  // Empuje vertical
  {id:"ohp_bar",n:"Press militar de pie",p:"vpress",g:"Hombros",m:["Hombro","Tríceps","Core"],eq:"g",av:"hl",k:"c",q:"press militar de pie barra técnica",tip:"Aprieta glúteos y abdomen para no arquear la espalda. La barra sube en línea recta."},
  {id:"ohp_db",n:"Press de hombro con mancuernas sentado",p:"vpress",g:"Hombros",m:["Hombro","Tríceps"],eq:"gbh",av:"h",k:"c",q:"press hombro mancuernas sentado técnica",tip:"Respaldo casi vertical. Baja hasta que las mancuernas queden a la altura de las orejas."},
  {id:"ohp_mach",n:"Press de hombro en máquina",p:"vpress",g:"Hombros",m:["Hombro","Tríceps"],eq:"gb",av:"",k:"c",q:"press hombro maquina técnica",tip:"Espalda pegada al respaldo, sube sin bloquear los codos de golpe."},
  {id:"landmine",n:"Press landmine a una mano",p:"vpress",g:"Hombros",m:["Hombro","Pecho superior","Core"],eq:"g",av:"",k:"c",q:"landmine press técnica",tip:"Muy amable con el hombro. Empuja hacia arriba y adelante, con el abdomen firme."},
  // Elevaciones laterales
  {id:"lat_db",n:"Elevaciones laterales con mancuernas",p:"lateral",g:"Hombros",m:["Hombro lateral"],eq:"gbh",av:"",k:"i",q:"elevaciones laterales mancuernas técnica",tip:"Peso ligero, sube hasta la altura del hombro con el codo un poco flexionado. Sin balanceo."},
  {id:"lat_cable",n:"Elevaciones laterales en polea",p:"lateral",g:"Hombros",m:["Hombro lateral"],eq:"gb",av:"",k:"i",q:"elevacion lateral polea técnica",tip:"La polea mantiene tensión abajo. Sube lento y controla la bajada."},
  {id:"lat_mach",n:"Elevaciones laterales en máquina",p:"lateral",g:"Hombros",m:["Hombro lateral"],eq:"g",av:"",k:"i",q:"elevaciones laterales maquina técnica",tip:"Empuja con los codos, no con las manos. Pausa breve arriba."},
  // Aperturas
  {id:"fly_cable",n:"Cruce de poleas",p:"fly",g:"Pecho",m:["Pecho"],eq:"gb",av:"",k:"i",q:"cruce de poleas pecho técnica",tip:"Aprieta el pecho 1 segundo al juntar las manos."},
  {id:"fly_pec",n:"Contractora (pec deck)",p:"fly",g:"Pecho",m:["Pecho"],eq:"gb",av:"",k:"i",q:"pec deck contractora técnica",tip:"Codos ligeramente flexionados y fijos; el movimiento sale del hombro."},
  {id:"fly_db",n:"Aperturas con mancuernas",p:"fly",g:"Pecho",m:["Pecho"],eq:"gbh",av:"h",k:"i",q:"aperturas mancuernas técnica",tip:"Baja solo hasta notar estiramiento en el pecho, sin pasar la línea del hombro."},
  // Tríceps
  {id:"tri_push",n:"Extensión de tríceps en polea",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gb",av:"",k:"i",q:"extension triceps polea técnica",tip:"Codos pegados al cuerpo; solo se mueve el antebrazo."},
  {id:"tri_oh",n:"Extensión de tríceps sobre la cabeza en polea",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gb",av:"c",k:"i",q:"extension triceps sobre la cabeza polea técnica",tip:"Trabaja la cabeza larga del tríceps. Codos apuntando al frente."},
  {id:"tri_sk",n:"Press francés con barra Z",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"g",av:"cm",k:"i",q:"press frances barra z técnica",tip:"Baja la barra hacia la frente o justo detrás, con los codos quietos."},
  {id:"tri_dip",n:"Fondos en paralelas",p:"triceps",g:"Brazos",m:["Tríceps","Pecho"],eq:"g",av:"hm",k:"i",q:"fondos en paralelas triceps técnica",tip:"Torso recto para enfocar tríceps. Baja hasta que el codo forme unos 90°."},
  {id:"tri_db",n:"Extensión de tríceps con mancuerna sobre la cabeza",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gbh",av:"c",k:"i",q:"extension triceps mancuerna sobre la cabeza técnica",tip:"Sujeta una mancuerna con las dos manos y baja detrás de la cabeza."},
  {id:"tri_kick",n:"Patada de tríceps con mancuerna",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gbh",av:"",k:"i",q:"patada de triceps mancuerna técnica",tip:"Brazo pegado al torso y paralelo al suelo; extiende el codo por completo."},
  // Tirón vertical
  {id:"pullup",n:"Dominadas",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"g",av:"",k:"c",q:"dominadas técnica correcta",tip:"Empieza tirando con la espalda, no con los brazos. Si no llegas al rango, usa banda de asistencia."},
  {id:"lat_pd",n:"Jalón al pecho",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"gb",av:"",k:"c",q:"jalon al pecho técnica",tip:"Saca pecho y lleva la barra a la clavícula, bajando los codos hacia los costados."},
  {id:"lat_pdn",n:"Jalón con agarre neutro",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"gb",av:"",k:"c",q:"jalon agarre neutro técnica",tip:"Agarre con las palmas enfrentadas, más cómodo para hombros y codos."},
  {id:"db_pullover_v",n:"Pullover con mancuerna",p:"vpull",g:"Espalda",m:["Dorsal","Pecho"],eq:"h",av:"h",k:"c",q:"pullover mancuerna técnica",tip:"Brazos casi rectos; baja la mancuerna por detrás de la cabeza sintiendo el dorsal."},
  // Tirón horizontal
  {id:"row_bar",n:"Remo con barra",p:"hpull",g:"Espalda",m:["Espalda media","Dorsal","Lumbar"],eq:"g",av:"l",k:"c",q:"remo con barra técnica",tip:"Torso a unos 45°, espalda neutra. Lleva la barra al ombligo."},
  {id:"row_db",n:"Remo con mancuerna a una mano",p:"hpull",g:"Espalda",m:["Dorsal","Espalda media"],eq:"gbh",av:"",k:"c",q:"remo mancuerna una mano técnica",tip:"Apoya rodilla y mano en el banco. Lleva la mancuerna hacia la cadera."},
  {id:"row_cable",n:"Remo en polea baja",p:"hpull",g:"Espalda",m:["Espalda media","Romboides"],eq:"gb",av:"",k:"c",q:"remo polea baja técnica",tip:"Pecho alto, junta las escápulas al final y vuelve despacio."},
  {id:"row_mach",n:"Remo en máquina con apoyo en pecho",p:"hpull",g:"Espalda",m:["Espalda media","Dorsal"],eq:"gb",av:"",k:"c",q:"remo maquina apoyo pecho técnica",tip:"El apoyo descarga la zona lumbar. Tira con los codos, no con las manos."},
  {id:"row_chest",n:"Remo con mancuernas en banco inclinado",p:"hpull",g:"Espalda",m:["Espalda media","Hombro posterior"],eq:"gbh",av:"",k:"c",q:"remo mancuernas banco inclinado técnica",tip:"Túmbate boca abajo en el banco a 30–45° y rema sin despegar el pecho."},
  // Hombro posterior
  {id:"facepull",n:"Face pull",p:"reardelt",g:"Hombros",m:["Hombro posterior","Trapecio"],eq:"gb",av:"",k:"i",q:"face pull técnica",tip:"Cuerda a la altura de la cara, separa las manos al tirar. Muy bueno para la salud del hombro."},
  {id:"rev_fly",n:"Pájaros con mancuernas",p:"reardelt",g:"Hombros",m:["Hombro posterior"],eq:"gbh",av:"l",k:"i",q:"pajaros mancuernas técnica",tip:"Inclínate con la espalda recta y abre los brazos como alas, sin encoger los hombros."},
  {id:"rev_pec",n:"Contractora inversa",p:"reardelt",g:"Hombros",m:["Hombro posterior"],eq:"gb",av:"",k:"i",q:"contractora inversa técnica",tip:"Pecho pegado al respaldo, abre los brazos con los codos casi rectos."},
  // Dorsal aislado
  {id:"pullover_c",n:"Pullover en polea alta",p:"latiso",g:"Espalda",m:["Dorsal"],eq:"gb",av:"",k:"i",q:"pullover polea alta técnica",tip:"Brazos casi rectos, baja la barra hasta los muslos sintiendo el dorsal."},
  {id:"pullover_db",n:"Pullover con mancuerna",p:"latiso",g:"Espalda",m:["Dorsal","Pecho"],eq:"gbh",av:"h",k:"i",q:"pullover mancuerna técnica",tip:"Brazos casi rectos; baja la mancuerna por detrás de la cabeza sintiendo el dorsal."},
  // Bíceps
  {id:"curl_bar",n:"Curl con barra",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"g",av:"m",k:"i",q:"curl con barra biceps técnica",tip:"Codos quietos a los lados, sin impulso con la espalda."},
  {id:"curl_db",n:"Curl alterno con mancuernas",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"gbh",av:"",k:"i",q:"curl alterno mancuernas técnica",tip:"Gira la muñeca hacia fuera al subir y baja en 2–3 segundos."},
  {id:"curl_ham",n:"Curl martillo",p:"biceps",g:"Brazos",m:["Bíceps","Antebrazo"],eq:"gbh",av:"",k:"i",q:"curl martillo técnica",tip:"Agarre neutro (palmas mirándose). Trabaja también el agarre."},
  {id:"curl_cable",n:"Curl en polea",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"gb",av:"",k:"i",q:"curl biceps polea técnica",tip:"La polea mantiene tensión en todo el recorrido. Aprieta arriba un segundo."},
  {id:"curl_pre",n:"Curl predicador en máquina",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"gb",av:"c",k:"i",q:"curl predicador maquina técnica",tip:"Axilas pegadas al apoyo; no extiendas el codo de golpe abajo."},
  // Patrón rodilla
  {id:"sq_bar",n:"Sentadilla con barra",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo","Core"],eq:"g",av:"rl",k:"c",q:"sentadilla con barra técnica",tip:"Rodillas en la dirección de los pies, baja al menos hasta paralelo con la espalda neutra."},
  {id:"leg_press",n:"Prensa de piernas",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"gb",av:"",k:"c",q:"prensa de piernas técnica",tip:"No despegues la zona lumbar del respaldo ni bloquees las rodillas arriba."},
  {id:"sq_hack",n:"Sentadilla hack",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"g",av:"r",k:"c",q:"sentadilla hack maquina técnica",tip:"Pies a la anchura de hombros, baja controlado y sube empujando con todo el pie."},
  {id:"goblet",n:"Sentadilla goblet",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo","Core"],eq:"gbh",av:"",k:"c",q:"sentadilla goblet técnica",tip:"Sujeta la mancuerna pegada al pecho y baja entre las piernas con el torso erguido."},
  // Patrón cadera
  {id:"rdl_bar",n:"Peso muerto rumano con barra",p:"hinge",g:"Piernas",m:["Femoral","Glúteo","Lumbar"],eq:"g",av:"l",k:"c",q:"peso muerto rumano técnica",tip:"Cadera atrás, rodillas un poco flexionadas, barra pegada a las piernas. Para cuando notes el estiramiento."},
  {id:"hip_thrust",n:"Hip thrust",p:"hinge",g:"Glúteo",m:["Glúteo","Femoral"],eq:"gbh",av:"",k:"c",q:"hip thrust técnica",tip:"Espalda alta apoyada en el banco, barbilla al pecho y aprieta glúteo arriba 1 segundo."},
  {id:"rdl_db",n:"Peso muerto rumano con mancuernas",p:"hinge",g:"Piernas",m:["Femoral","Glúteo"],eq:"gbh",av:"l",k:"c",q:"peso muerto rumano mancuernas técnica",tip:"Mancuernas pegadas a los muslos; baja llevando la cadera hacia atrás."},
  {id:"dl",n:"Peso muerto convencional",p:"hinge",g:"Piernas",m:["Femoral","Glúteo","Espalda","Lumbar"],eq:"g",av:"l",k:"c",q:"peso muerto convencional técnica",tip:"Barra sobre el medio del pie, espalda neutra y empuja el suelo con las piernas."},
  {id:"back_ext",n:"Hiperextensiones para glúteo",p:"hinge",g:"Glúteo",m:["Glúteo","Femoral","Lumbar"],eq:"gb",av:"",k:"c",q:"hiperextensiones gluteo técnica",tip:"Redondea ligeramente la espalda alta y sube apretando glúteo, sin hiperextender."},
  // Unilateral
  {id:"bulgarian",n:"Sentadilla búlgara",p:"lunge",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"gbh",av:"r",k:"c",q:"sentadilla bulgara técnica",tip:"Pie trasero sobre el banco. Empieza con mancuernas ligeras: cuesta más de lo que parece."},
  {id:"lunge_db",n:"Zancadas con mancuernas",p:"lunge",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"gbh",av:"r",k:"c",q:"zancadas mancuernas técnica",tip:"Paso largo, baja vertical hasta que la rodilla de atrás casi toque el suelo."},
  {id:"stepup",n:"Subidas al banco (step-up)",p:"lunge",g:"Glúteo",m:["Glúteo","Cuádriceps"],eq:"gbh",av:"",k:"c",q:"step up banco técnica",tip:"Sube empujando solo con la pierna de arriba, sin impulsarte con la de abajo."},
  // Femoral
  {id:"ham_lying",n:"Curl femoral tumbado",p:"hamcurl",g:"Piernas",m:["Femoral"],eq:"gb",av:"",k:"i",q:"curl femoral tumbado técnica",tip:"Cadera pegada al banco. Baja lento, unos 3 segundos."},
  {id:"ham_seat",n:"Curl femoral sentado",p:"hamcurl",g:"Piernas",m:["Femoral"],eq:"gb",av:"",k:"i",q:"curl femoral sentado técnica",tip:"Inclina el torso un poco adelante para estirar más el femoral."},
  {id:"ham_slide",n:"Curl femoral con toalla o deslizadores",p:"hamcurl",g:"Piernas",m:["Femoral","Glúteo"],eq:"h",av:"",k:"i",q:"curl femoral con toalla suelo técnica",tip:"Tumbado boca arriba con la cadera elevada, desliza los talones hacia ti."},
  // Cuádriceps aislado
  {id:"leg_ext",n:"Extensión de cuádriceps",p:"quadext",g:"Piernas",m:["Cuádriceps"],eq:"gb",av:"r",k:"i",q:"extension de cuadriceps maquina técnica",tip:"Aguanta 1 segundo arriba con la pierna estirada."},
  // Gemelos
  {id:"calf_stand",n:"Elevación de gemelos de pie",p:"calves",g:"Piernas",m:["Gemelos"],eq:"gbh",av:"",k:"i",q:"elevacion de gemelos de pie técnica",tip:"Recorrido completo: estira abajo, pausa arriba."},
  {id:"calf_seat",n:"Elevación de gemelos sentado",p:"calves",g:"Piernas",m:["Gemelos","Sóleo"],eq:"gb",av:"",k:"i",q:"gemelos sentado maquina técnica",tip:"Trabaja el sóleo. Pausa de 1 segundo abajo para no rebotar."},
  // Glúteo aislado
  {id:"abduct",n:"Abducción de cadera en máquina",p:"glute",g:"Glúteo",m:["Glúteo medio"],eq:"gb",av:"",k:"i",q:"abduccion cadera maquina técnica",tip:"Inclina el torso un poco adelante para implicar más el glúteo."},
  {id:"kick_cable",n:"Patada de glúteo en polea",p:"glute",g:"Glúteo",m:["Glúteo"],eq:"gb",av:"",k:"i",q:"patada de gluteo polea técnica",tip:"Lleva la pierna atrás sin arquear la zona lumbar."},
  {id:"glute_bridge",n:"Puente de glúteo a una pierna",p:"glute",g:"Glúteo",m:["Glúteo","Femoral"],eq:"gbh",av:"",k:"i",q:"puente de gluteo una pierna técnica",tip:"Empuja con el talón y aprieta arriba 2 segundos."},
  // Core
  {id:"plank",n:"Plancha",p:"core",g:"Abdomen",m:["Abdomen","Core"],eq:"gbh",av:"",k:"i",t:"s",q:"plancha abdominal técnica",tip:"Glúteos y abdomen apretados, cuerpo recto. Respira sin soltar la tensión."},
  {id:"deadbug",n:"Dead bug",p:"core",g:"Abdomen",m:["Abdomen","Core"],eq:"gbh",av:"",k:"i",q:"dead bug ejercicio técnica",tip:"Zona lumbar pegada al suelo mientras extiendes brazo y pierna contrarios."},
  {id:"crunch_cable",n:"Crunch en polea",p:"core",g:"Abdomen",m:["Abdomen"],eq:"gb",av:"",k:"i",q:"crunch en polea técnica",tip:"De rodillas, enrolla la columna llevando los codos hacia los muslos."},
  {id:"pallof",n:"Pallof press",p:"core",g:"Abdomen",m:["Core","Oblicuos"],eq:"gb",av:"",k:"i",q:"pallof press técnica",tip:"Empuja la polea al frente sin dejar que el torso gire. Ideal para la zona lumbar."},
  {id:"hang_leg",n:"Elevación de piernas colgado",p:"core",g:"Abdomen",m:["Abdomen"],eq:"g",av:"l",k:"i",q:"elevacion de piernas colgado técnica",tip:"Sube las piernas sin balanceo, llevando la pelvis hacia arriba."},
  {id:"wheel",n:"Rueda abdominal",p:"core",g:"Abdomen",m:["Abdomen","Core"],eq:"gbh",av:"l",k:"i",q:"rueda abdominal técnica",tip:"Empieza de rodillas y avanza solo hasta donde puedas sin arquear la espalda."}
];


/* Ampliación: solo aparecen al cambiar o añadir un ejercicio (x:1), para no alterar las rutinas ya generadas */
const LIB_EXTRA = [
  // Empuje horizontal
  {id:"bp_smith",n:"Press banca en multipower",p:"hpress",g:"Pecho",m:["Pecho","Tríceps"],eq:"g",av:"",k:"c",q:"press banca multipower técnica",tip:"Coloca el banco para que la barra baje a la parte media del pecho. Ideal si no tienes quien te ayude."},
  {id:"bp_decl",n:"Press declinado con barra",p:"hpress",g:"Pecho",m:["Pecho inferior","Tríceps"],eq:"g",av:"",k:"c",q:"press declinado barra técnica",tip:"Pies bien sujetos y baja la barra a la parte baja del pecho, controlando."},
  {id:"bp_conv",n:"Press de pecho en máquina convergente",p:"hpress",g:"Pecho",m:["Pecho","Tríceps"],eq:"gb",av:"",k:"c",q:"press pecho maquina convergente técnica",tip:"Las asas se juntan al empujar: aprieta el pecho al final sin bloquear los codos."},
  {id:"floor_db",n:"Press en el suelo con mancuernas",p:"hpress",g:"Pecho",m:["Pecho","Tríceps"],eq:"gbh",av:"",k:"c",q:"floor press mancuernas técnica",tip:"Tumbado en el suelo, baja hasta que los codos toquen. Recorrido corto, muy amable con el hombro."},
  {id:"pushup_w",n:"Flexiones con lastre",p:"hpress",g:"Pecho",m:["Pecho","Tríceps","Core"],eq:"gbh",av:"m",k:"c",q:"flexiones con lastre técnica",tip:"Un disco en la espalda o una mochila con peso. Cuerpo en bloque durante todo el recorrido."},
  // Empuje inclinado
  {id:"ip_smith",n:"Press inclinado en multipower",p:"ipress",g:"Pecho",m:["Pecho superior","Hombro"],eq:"g",av:"",k:"c",q:"press inclinado multipower técnica",tip:"Banco a 30°. La barra baja a la clavícula, justo debajo."},
  {id:"ip_dbn",n:"Press inclinado con mancuernas agarre neutro",p:"ipress",g:"Pecho",m:["Pecho superior","Tríceps"],eq:"gbh",av:"",k:"c",q:"press inclinado mancuernas agarre neutro técnica",tip:"Palmas mirándose. Más cómodo para hombros sensibles."},
  {id:"pushup_decl",n:"Flexiones declinadas",p:"ipress",g:"Pecho",m:["Pecho superior","Hombro","Tríceps"],eq:"gbh",av:"m",k:"c",q:"flexiones declinadas pies elevados técnica",tip:"Pies sobre un banco y manos en el suelo. Cuanto más altos los pies, más trabaja la parte alta del pecho."},
  // Empuje vertical
  {id:"arnold",n:"Press Arnold con mancuernas",p:"vpress",g:"Hombros",m:["Hombro","Tríceps"],eq:"gbh",av:"h",k:"c",q:"press arnold técnica",tip:"Empieza con las palmas hacia ti y gíralas al subir. Movimiento controlado, sin rebotes."},
  {id:"ohp_smith",n:"Press militar en multipower",p:"vpress",g:"Hombros",m:["Hombro","Tríceps"],eq:"g",av:"h",k:"c",q:"press militar multipower técnica",tip:"Sentado con el respaldo casi vertical. La barra baja hasta la barbilla."},
  {id:"ohp_dbst",n:"Press de hombro con mancuernas de pie",p:"vpress",g:"Hombros",m:["Hombro","Tríceps","Core"],eq:"gbh",av:"hl",k:"c",q:"press hombro mancuernas de pie técnica",tip:"Glúteos y abdomen apretados para no arquear la espalda."},
  {id:"pike",n:"Flexiones en pica",p:"vpress",g:"Hombros",m:["Hombro","Tríceps"],eq:"gbh",av:"hm",k:"c",q:"pike push up técnica",tip:"Cadera alta formando una V invertida. Baja la cabeza entre las manos."},
  // Lateral
  {id:"lat_uni",n:"Elevación lateral unilateral en polea",p:"lateral",g:"Hombros",m:["Hombro lateral"],eq:"gb",av:"",k:"i",q:"elevacion lateral unilateral polea técnica",tip:"La polea por detrás del cuerpo. Sube hasta la altura del hombro y baja lento."},
  {id:"lat_lean",n:"Elevación lateral tumbado de lado en banco",p:"lateral",g:"Hombros",m:["Hombro lateral"],eq:"gbh",av:"",k:"i",q:"elevacion lateral tumbado banco inclinado técnica",tip:"Tumbado de lado sobre un banco inclinado. Mucha tensión abajo, usa poco peso."},
  {id:"upright_z",n:"Remo al mentón con barra Z",p:"lateral",g:"Hombros",m:["Hombro lateral","Trapecio"],eq:"g",av:"h",k:"i",q:"remo al menton barra z técnica",tip:"Agarre ancho y sube solo hasta la altura del pecho, con los codos por delante."},
  // Aperturas
  {id:"fly_inc",n:"Aperturas en banco inclinado con mancuernas",p:"fly",g:"Pecho",m:["Pecho superior"],eq:"gbh",av:"h",k:"i",q:"aperturas inclinado mancuernas técnica",tip:"Codos algo flexionados y fijos. Baja hasta notar el estiramiento."},
  {id:"fly_low",n:"Cruce de poleas de abajo arriba",p:"fly",g:"Pecho",m:["Pecho superior"],eq:"gb",av:"",k:"i",q:"cruce poleas abajo arriba técnica",tip:"Poleas abajo; sube las manos hasta juntarlas a la altura de la barbilla."},
  // Tríceps
  {id:"tri_rope",n:"Extensión de tríceps con cuerda en polea",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gb",av:"",k:"i",q:"extension triceps cuerda polea técnica",tip:"Separa la cuerda abajo, con los codos pegados al cuerpo."},
  {id:"tri_uni",n:"Extensión de tríceps unilateral en polea",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gb",av:"",k:"i",q:"extension triceps unilateral polea técnica",tip:"Un brazo cada vez para igualar los dos lados."},
  {id:"cgbp",n:"Press banca agarre cerrado",p:"triceps",g:"Brazos",m:["Tríceps","Pecho"],eq:"g",av:"m",k:"c",q:"press banca agarre cerrado técnica",tip:"Manos a la anchura de los hombros y codos pegados. Mueve mucho peso para el tríceps."},
  {id:"tri_bench",n:"Fondos entre bancos",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gbh",av:"hm",k:"i",q:"fondos entre bancos técnica",tip:"Manos en un banco detrás de ti y baja hasta 90° de codo, sin forzar el hombro."},
  {id:"tri_dbfr",n:"Press francés con mancuernas",p:"triceps",g:"Brazos",m:["Tríceps"],eq:"gbh",av:"c",k:"i",q:"press frances mancuernas técnica",tip:"Tumbado, baja las mancuernas a los lados de la cabeza con los codos quietos."},
  {id:"tri_dipm",n:"Fondos en máquina",p:"triceps",g:"Brazos",m:["Tríceps","Pecho"],eq:"gb",av:"",k:"i",q:"fondos en maquina triceps técnica",tip:"Espalda pegada al respaldo y empuja hasta casi estirar los brazos."},
  // Tirón vertical
  {id:"chinup",n:"Dominadas supinas",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"g",av:"c",k:"c",q:"dominadas supinas técnica",tip:"Palmas hacia ti. Trabajan más el bíceps que las dominadas normales."},
  {id:"pull_ast",n:"Dominadas asistidas en máquina",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"gb",av:"",k:"c",q:"dominadas asistidas maquina técnica",tip:"Más peso de asistencia = más fácil. Quítalo poco a poco según progresas."},
  {id:"lat_close",n:"Jalón con agarre cerrado (triángulo)",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"gb",av:"",k:"c",q:"jalon agarre cerrado triangulo técnica",tip:"Inclínate un poco atrás y lleva el triángulo al pecho."},
  {id:"pd_uni",n:"Jalón unilateral en polea",p:"vpull",g:"Espalda",m:["Dorsal"],eq:"gb",av:"",k:"c",q:"jalon unilateral polea técnica",tip:"Un brazo cada vez. Lleva el codo hacia la cadera."},
  {id:"lat_sup",n:"Jalón con agarre supino",p:"vpull",g:"Espalda",m:["Dorsal","Bíceps"],eq:"gb",av:"",k:"c",q:"jalon agarre supino técnica",tip:"Palmas hacia ti y manos a la anchura de los hombros."},
  // Tirón horizontal
  {id:"row_t",n:"Remo en T",p:"hpull",g:"Espalda",m:["Espalda media","Dorsal"],eq:"g",av:"l",k:"c",q:"remo en T técnica",tip:"Pecho alto y espalda neutra. Lleva el agarre al abdomen."},
  {id:"row_pend",n:"Remo Pendlay con barra",p:"hpull",g:"Espalda",m:["Espalda media","Dorsal","Lumbar"],eq:"g",av:"l",k:"c",q:"remo pendlay técnica",tip:"Torso paralelo al suelo. La barra vuelve al suelo en cada repetición."},
  {id:"row_cuni",n:"Remo unilateral en polea",p:"hpull",g:"Espalda",m:["Dorsal","Espalda media"],eq:"gb",av:"",k:"c",q:"remo unilateral polea técnica",tip:"Gira un poco el torso al estirar y lleva el codo atrás."},
  {id:"row_conv",n:"Remo en máquina convergente",p:"hpull",g:"Espalda",m:["Espalda media","Dorsal"],eq:"gb",av:"",k:"c",q:"remo maquina convergente técnica",tip:"Pecho pegado al apoyo. Junta las escápulas al final."},
  {id:"row_inv",n:"Remo invertido",p:"hpull",g:"Espalda",m:["Espalda media","Bíceps"],eq:"g",av:"",k:"c",q:"remo invertido técnica",tip:"Barra en el rack a la altura de la cadera. Cuerpo recto y lleva el pecho a la barra."},
  {id:"row_db2",n:"Remo con mancuernas a dos manos",p:"hpull",g:"Espalda",m:["Espalda media","Dorsal"],eq:"gbh",av:"l",k:"c",q:"remo mancuernas dos manos técnica",tip:"Inclinado con la espalda recta y las rodillas algo flexionadas."},
  // Hombro posterior
  {id:"rear_cable",n:"Pájaros en polea cruzada",p:"reardelt",g:"Hombros",m:["Hombro posterior"],eq:"gb",av:"",k:"i",q:"pajaros polea cruzada técnica",tip:"Cada mano coge la polea contraria. Abre los brazos a la altura de los hombros."},
  {id:"rear_inc",n:"Pájaros tumbado en banco inclinado",p:"reardelt",g:"Hombros",m:["Hombro posterior","Espalda media"],eq:"gbh",av:"",k:"i",q:"pajaros banco inclinado técnica",tip:"Boca abajo en el banco: la espalda no sufre y aíslas mejor el hombro."},
  // Dorsal aislado
  {id:"pull_mach",n:"Pullover en máquina",p:"latiso",g:"Espalda",m:["Dorsal"],eq:"g",av:"",k:"i",q:"pullover maquina técnica",tip:"Lleva los codos hacia abajo y atrás, sintiendo el dorsal."},
  {id:"pull_rope",n:"Jalón con brazos rectos con cuerda",p:"latiso",g:"Espalda",m:["Dorsal"],eq:"gb",av:"",k:"i",q:"jalon brazos rectos cuerda técnica",tip:"Brazos casi rectos y lleva la cuerda a los muslos."},
  // Bíceps
  {id:"curl_inc",n:"Curl en banco inclinado con mancuernas",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"gbh",av:"",k:"i",q:"curl banco inclinado técnica",tip:"Brazos colgando por detrás del cuerpo: estira mucho el bíceps."},
  {id:"curl_conc",n:"Curl concentrado",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"gbh",av:"",k:"i",q:"curl concentrado técnica",tip:"Codo apoyado en el muslo. Aprieta arriba un segundo."},
  {id:"curl_z",n:"Curl con barra Z",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"g",av:"",k:"i",q:"curl barra z técnica",tip:"Más cómodo para las muñecas que la barra recta."},
  {id:"curl_spider",n:"Curl araña con mancuernas",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"gbh",av:"",k:"i",q:"curl araña spider curl técnica",tip:"Boca abajo en un banco inclinado y brazos colgando. Sin balanceo posible."},
  {id:"curl_rope",n:"Curl martillo en polea con cuerda",p:"biceps",g:"Brazos",m:["Bíceps","Antebrazo"],eq:"gb",av:"",k:"i",q:"curl martillo polea cuerda técnica",tip:"Codos pegados y sube la cuerda con las palmas mirándose."},
  {id:"curl_prez",n:"Curl predicador con barra Z",p:"biceps",g:"Brazos",m:["Bíceps"],eq:"g",av:"c",k:"i",q:"curl predicador barra z técnica",tip:"No estires el codo de golpe abajo."},
  {id:"curl_rev",n:"Curl invertido con barra Z",p:"biceps",g:"Brazos",m:["Antebrazo","Bíceps"],eq:"g",av:"m",k:"i",q:"curl invertido barra z técnica",tip:"Palmas hacia abajo. Trabaja antebrazo y braquial."},
  // Patrón rodilla
  {id:"sq_front",n:"Sentadilla frontal",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo","Core"],eq:"g",av:"rm",k:"c",q:"sentadilla frontal técnica",tip:"Barra apoyada delante, codos altos y torso erguido."},
  {id:"sq_smith",n:"Sentadilla en multipower",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"g",av:"",k:"c",q:"sentadilla multipower técnica",tip:"Pies un poco adelantados respecto a la barra. Baja controlado."},
  {id:"sq_pend",n:"Sentadilla péndulo",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"g",av:"",k:"c",q:"sentadilla pendulo maquina técnica",tip:"Espalda pegada al respaldo y baja todo lo que puedas sin despegar los talones."},
  {id:"lp_uni",n:"Prensa a una pierna",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"gb",av:"",k:"c",q:"prensa una pierna técnica",tip:"Corrige diferencias entre piernas. Empieza con la más débil."},
  {id:"sq_sumo",n:"Sentadilla sumo con mancuerna",p:"squat",g:"Piernas",m:["Cuádriceps","Glúteo","Aductores"],eq:"gbh",av:"",k:"c",q:"sentadilla sumo mancuerna técnica",tip:"Pies abiertos y puntas hacia fuera. Baja con el torso erguido."},
  // Patrón cadera
  {id:"dl_sumo",n:"Peso muerto sumo",p:"hinge",g:"Piernas",m:["Glúteo","Femoral","Aductores"],eq:"g",av:"l",k:"c",q:"peso muerto sumo técnica",tip:"Pies muy abiertos, manos por dentro de las piernas y empuja el suelo."},
  {id:"ht_mach",n:"Hip thrust en máquina",p:"hinge",g:"Glúteo",m:["Glúteo"],eq:"g",av:"",k:"c",q:"hip thrust maquina técnica",tip:"Aprieta el glúteo arriba 1 segundo sin arquear la lumbar."},
  {id:"rdl_uni",n:"Peso muerto rumano a una pierna con mancuerna",p:"hinge",g:"Glúteo",m:["Femoral","Glúteo"],eq:"gbh",av:"",k:"c",q:"peso muerto rumano una pierna técnica",tip:"Cadera nivelada y la pierna de atrás en línea con el torso."},
  {id:"goodam",n:"Buenos días con barra",p:"hinge",g:"Piernas",m:["Femoral","Glúteo","Lumbar"],eq:"g",av:"l",k:"c",q:"buenos dias barra técnica",tip:"Barra en la espalda; lleva la cadera atrás con la espalda recta. Usa poco peso."},
  {id:"pullthr",n:"Pull-through en polea",p:"hinge",g:"Glúteo",m:["Glúteo","Femoral"],eq:"gb",av:"",k:"c",q:"pull through polea técnica",tip:"De espaldas a la polea, cuerda entre las piernas, y extiende la cadera apretando glúteo."},
  {id:"bridge_bar",n:"Puente de glúteo con barra",p:"hinge",g:"Glúteo",m:["Glúteo"],eq:"g",av:"",k:"c",q:"puente de gluteo con barra técnica",tip:"Como el hip thrust pero tumbado en el suelo. Recorrido más corto."},
  // Unilateral
  {id:"lunge_walk",n:"Zancadas caminando con mancuernas",p:"lunge",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"gbh",av:"r",k:"c",q:"zancadas caminando técnica",tip:"Pasos largos y torso erguido. Cuenta las repeticiones por pierna."},
  {id:"lunge_rev",n:"Zancada inversa con mancuernas",p:"lunge",g:"Glúteo",m:["Glúteo","Cuádriceps"],eq:"gbh",av:"",k:"c",q:"zancada inversa técnica",tip:"El paso va hacia atrás: menos carga en la rodilla de delante."},
  {id:"bulg_smith",n:"Sentadilla búlgara en multipower",p:"lunge",g:"Piernas",m:["Cuádriceps","Glúteo"],eq:"g",av:"r",k:"c",q:"sentadilla bulgara multipower técnica",tip:"La barra guiada te da estabilidad para cargar más peso."},
  {id:"cossack",n:"Sentadilla lateral (cosaca)",p:"lunge",g:"Piernas",m:["Cuádriceps","Aductores","Glúteo"],eq:"gbh",av:"r",k:"c",q:"sentadilla cosaca técnica",tip:"Pies muy abiertos y baja hacia un lado con la otra pierna estirada."},
  // Femoral
  {id:"nordic",n:"Curl nórdico",p:"hamcurl",g:"Piernas",m:["Femoral"],eq:"gbh",av:"r",k:"i",q:"curl nordico técnica",tip:"Pies sujetos y deja caer el cuerpo lo más lento posible. Muy exigente: empieza con pocas repeticiones."},
  {id:"ham_stand",n:"Curl femoral de pie a una pierna",p:"hamcurl",g:"Piernas",m:["Femoral"],eq:"g",av:"",k:"i",q:"curl femoral de pie maquina técnica",tip:"Una pierna cada vez, sube el talón hacia el glúteo y baja lento."},
  {id:"ham_db",n:"Curl femoral tumbado con mancuerna",p:"hamcurl",g:"Piernas",m:["Femoral"],eq:"gbh",av:"",k:"i",q:"curl femoral mancuerna tumbado técnica",tip:"Mancuerna sujeta entre los pies, tumbado boca abajo en un banco."},
  // Cuádriceps aislado
  {id:"leg_ext_uni",n:"Extensión de cuádriceps a una pierna",p:"quadext",g:"Piernas",m:["Cuádriceps"],eq:"gb",av:"r",k:"i",q:"extension cuadriceps una pierna técnica",tip:"Una pierna cada vez. Aguanta arriba un segundo."},
  {id:"sissy",n:"Sissy squat",p:"quadext",g:"Piernas",m:["Cuádriceps"],eq:"gbh",av:"r",k:"i",q:"sissy squat técnica",tip:"Agarrado a un soporte, inclina el cuerpo atrás mientras doblas las rodillas."},
  {id:"spanish_sq",n:"Sentadilla española con banda",p:"quadext",g:"Piernas",m:["Cuádriceps"],eq:"gbh",av:"",k:"i",q:"sentadilla española banda técnica",tip:"Banda detrás de las rodillas atada a algo fijo. Muy amable con las rodillas."},
  // Gemelos
  {id:"calf_press",n:"Gemelos en prensa",p:"calves",g:"Piernas",m:["Gemelos"],eq:"gb",av:"",k:"i",q:"gemelos en prensa técnica",tip:"Solo las puntas de los pies en la plataforma. Recorrido completo."},
  {id:"calf_smith",n:"Gemelos en multipower",p:"calves",g:"Piernas",m:["Gemelos"],eq:"g",av:"",k:"i",q:"gemelos multipower técnica",tip:"Puntas sobre un disco o escalón para estirar bien abajo."},
  {id:"calf_uni",n:"Gemelo a una pierna con mancuerna",p:"calves",g:"Piernas",m:["Gemelos"],eq:"gbh",av:"",k:"i",q:"gemelo una pierna mancuerna técnica",tip:"En un escalón, sujétate con una mano y sube con una sola pierna."},
  // Glúteo aislado
  {id:"kick_mach",n:"Patada de glúteo en máquina",p:"glute",g:"Glúteo",m:["Glúteo"],eq:"g",av:"",k:"i",q:"patada gluteo maquina técnica",tip:"Empuja con el talón y no arquees la zona lumbar."},
  {id:"adduct",n:"Aducción de cadera en máquina",p:"glute",g:"Piernas",m:["Aductores"],eq:"gb",av:"",k:"i",q:"aduccion cadera maquina técnica",tip:"Cierra las piernas controlando y vuelve despacio."},
  {id:"abd_band",n:"Abducción con banda elástica",p:"glute",g:"Glúteo",m:["Glúteo medio"],eq:"gbh",av:"",k:"i",q:"abduccion banda elastica técnica",tip:"Banda en las rodillas, sentado o en cuclillas, abre las piernas contra la banda."},
  {id:"ht_uni",n:"Hip thrust a una pierna",p:"glute",g:"Glúteo",m:["Glúteo"],eq:"gbh",av:"",k:"i",q:"hip thrust una pierna técnica",tip:"Espalda en el banco y empuja con una pierna. Pausa arriba."},
  // Core
  {id:"crunch_mach",n:"Crunch abdominal en máquina",p:"core",g:"Abdomen",m:["Abdomen"],eq:"gb",av:"",k:"i",q:"crunch abdominal maquina técnica",tip:"Enrolla la columna; no tires con los brazos."},
  {id:"side_plank",n:"Plancha lateral",p:"core",g:"Abdomen",m:["Oblicuos","Core"],eq:"gbh",av:"",k:"i",t:"s",q:"plancha lateral técnica",tip:"Codo bajo el hombro y cadera alta. Haz los dos lados."},
  {id:"captain",n:"Elevación de rodillas en paralelas",p:"core",g:"Abdomen",m:["Abdomen"],eq:"g",av:"",k:"i",q:"elevacion rodillas paralelas técnica",tip:"Espalda apoyada y sube las rodillas al pecho sin balanceo."},
  {id:"rev_crunch",n:"Crunch inverso",p:"core",g:"Abdomen",m:["Abdomen"],eq:"gbh",av:"",k:"i",q:"crunch inverso técnica",tip:"Tumbado, lleva las rodillas al pecho despegando la pelvis del suelo."},
  {id:"hollow",n:"Hollow hold",p:"core",g:"Abdomen",m:["Abdomen","Core"],eq:"gbh",av:"",k:"i",t:"s",q:"hollow hold técnica",tip:"Lumbar pegada al suelo, brazos y piernas estirados un poco elevados."},
  {id:"woodchop",n:"Leñador en polea",p:"core",g:"Abdomen",m:["Oblicuos","Core"],eq:"gb",av:"",k:"i",q:"leñador polea woodchopper técnica",tip:"Gira desde la cadera y los hombros a la vez, con los brazos casi rectos."}
].map(e=>({...e, x:1}));
LIB.push(...LIB_EXTRA);

/* Plantillas de sesión: huecos en orden de importancia (se recortan por tiempo). */
const TPL = {
  push:{name:"Empuje",c:"push",focus:"Pecho · hombro · tríceps",slots:["hpress","vpress","ipress","lateral","triceps","fly","triceps","core"]},
  pull:{name:"Tirón",c:"pull",focus:"Espalda · bíceps · hombro posterior",slots:["vpull","hpull","hpull","reardelt","biceps","latiso","biceps","core"]},
  legs:{name:"Piernas",c:"legs",focus:"Cuádriceps · femoral · glúteo",slots:["squat","hinge","lunge","hamcurl","quadext","calves","glute","core"]},
  upper:{name:"Torso",c:"push",focus:"Pecho · espalda · hombro · brazos",slots:["hpress","hpull","vpress","vpull","lateral","biceps","triceps","reardelt"]},
  upperB:{name:"Torso",c:"pull",focus:"Pecho alto · espalda · hombro · brazos",slots:["ipress","vpull","hpull","lateral","biceps","triceps","vpress","reardelt"]},
  lower:{name:"Pierna",c:"legs",focus:"Cuádriceps · femoral · glúteo · gemelo",slots:["squat","hinge","lunge","hamcurl","quadext","calves","core","glute"]},
  fullA:{name:"Cuerpo completo A",c:"push",focus:"Sentadilla · empuje · jalón",slots:["squat","hpress","vpull","hinge","lateral","biceps","triceps","core"]},
  fullB:{name:"Cuerpo completo B",c:"pull",focus:"Cadera · remo · press hombro",slots:["hinge","hpull","ipress","lunge","vpress","reardelt","core","calves"]},
  fullC:{name:"Cuerpo completo C",c:"legs",focus:"Pierna · pecho · espalda",slots:["squat","hpress","hpull","hamcurl","lateral","triceps","biceps","core"]}
};
