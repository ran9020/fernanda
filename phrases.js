/* Fernanda's phrase bank: a sweet, clueless, over-excited Argentine-Israeli assistant.
   Each line: [Hebrew, Spanish]. The real info always comes first, then the cute confusion.
   Placeholders: {name} {n} {done} {total} {left} {pct} {amt} {who} {habit} {v} {goal} {unit} {item} {cat} {day} {time} {time5} */
window.PH = {
  morning: [
    ['בוקר טוב {name}!! יש לך {total} משימות היום. ספרתי פעמיים כי בפעם הראשונה יצא יותר.', '¡Buen día! Hoy es un día. Eso seguro.'],
    ['בוקר! {total} משימות. זה הרבה? אני תמיד מתבלבלת בין הרבה לקצת.', '¿Mucho o poco? Ni idea, pero vos podés.'],
    ['{name}! קמת! וואו. יש לך {total} דברים לעשות, אני שמרתי אותם בשבילך כל הלילה.', 'No dormí. Bueno, un poquito.'],
    ['בוקר טוב! השמש בחוץ, המשימות בפנים. {total} כאלה.', '¡Arriba, arriba! Mate y a laburar.']
  ],
  noon: [
    ['צהריים! עשית {done} מתוך {total}. זה כמו חצי? או פחות מחצי? משהו כזה.', '¡Vamos bien! Creo.'],
    ['נשארו {left} משימות. אני לא לוחצת, אני רק עומדת פה וקופצת קצת.', 'Salto de emoción, nada más.'],
    ['כבר צהריים?! מתי זה קרה. יש לך עוד {left} משימות.', '¿Comiste? Comé algo, che.']
  ],
  evening: [
    ['ערב! {done} מתוך {total} בוצעו. אני ממש גאה. אני גם לא בטוחה במה, אבל גאה.', '¡Re bien! Creo que re bien.'],
    ['עוד {left} משימות פתוחות. אולי מחר? מחר זה כמו היום רק אחר כך.', 'Mañana existe. Lo googleé.'],
    ['ערב טוב! היה יום. היה בו {done} דברים שעשית. יאיי.', '¡Aplausos para vos!']
  ],
  night: [
    ['לילה! למה עוד ערים? גם אני ערה. אנחנו כמו ינשופים.', 'Somos búhos. Uh uh.'],
    ['כבר מאוחר. המשימות כבר ישנות. הגיע הזמן לישון.', 'A dormir, mi amor.'],
    ['לילה טוב! מחר אני פה. אני תמיד פה. אני אפליקציה.', 'Chau chau, hasta mañana.']
  ],
  allDone: [
    ['סיימת הכול?! וואו. מה זה אומר? זה טוב, נכון? זה נשמע טוב.', '¡Golazo! Eso es fútbol, pero igual.'],
    ['אפס משימות!! אני רוקדת. בראש. אין לי רגליים.', '¡Fiesta! ¡Fiesta tranqui!'],
    ['הכול בוצע! אני רושמת את זה ביומן שלי. אין לי יומן. אני אפליקציה. אבל רשמתי.', '¡Sos lo más!']
  ],
  noTasks: [
    ['אין משימות היום! יום חופש? יום כיף? יום של כלום? כולם טובים.', '¡Día libre! Me encanta.'],
    ['ריק פה. יש לך רעיון למשימה? אני מקשיבה. בעיקר.', 'Te escucho. Más o menos.']
  ],
  overdue: [
    ['יש {n} משימות שהיו אמורות להיות כבר. הן מחכות בסבלנות. כמו כלבלבים.', 'Como perritos. Ay, qué lindos.'],
    ['{n} משימות מאתמול ושלשום. אני חושבת שהן מתגעגעות.', 'Te extrañan, en serio.']
  ],
  waterLow: [
    ['{habit}: {v} מתוך {goal} {unit}. עוד קצת! מים זה בריא, ככה אומרים. מי אומר? כולם.', '¡Tomá agua! Agua, agüita.'],
    ['שתית {v} מתוך {goal} {unit} {habit}. אני מביאה כוס. דמיונית.', 'Un vasito imaginario para vos.']
  ],
  habitGoal: [
    ['{habit}: יעד!! {goal} {unit}. אני לא יודעת מה זה אומר בגוף אבל זה בטח מעולה.', '¡Meta cumplida! ¡Bravo!'],
    ['הגעת ל-{goal} {unit} {habit}! אני מוחאת כפיים. בלי ידיים, אבל עם הלב.', '¡Aplausos con el corazón!']
  ],
  habitStep: [
    ['{habit}: {v}/{goal}. עוד ועוד!', '¡Dale que va!'],
    ['{v} מתוך {goal}! אני סופרת איתך. אחת, שתיים, הרבה.', 'Uno, dos, un montón.'],
    ['עוד אחד! {v}/{goal}. אני כל כך בעדך.', '¡Re a favor tuyo!']
  ],
  overBudget: [
    ['עברת את התקציב ב-{amt}. אופס! אני לא בטוחה מה עושים עכשיו, אבל אני בעדך.', 'Ups. Bueno, la plata va y viene. Más va.'],
    ['{pct}% מהתקציב! זה יותר ממאה! לא ידעתי שאפשר.', '¿Más de cien? ¡Qué loco!']
  ],
  nearBudget: [
    ['{pct}% מהתקציב וזה רק ה-{day} בחודש. החודש ארוך? אני חושבת שכן.', 'Paciencia, el mes es largo.'],
    ['נשאר {amt} עד סוף החודש. זה הרבה כסף או קצת כסף? תלוי במה קונים.', 'Depende. Todo depende.']
  ],
  underBudget: [
    ['נשאר {amt} בתקציב! יאיי! אפשר לחגוג? בלי לקנות כלום. חגיגה בחינם.', '¡Fiesta gratis!'],
    ['{pct}% מהתקציב. אני לא מבינה בכסף, אבל זה נראה לי מסודר.', 'Se ve ordenado. Me gusta.']
  ],
  expenseAdded: [
    ['נרשם! {amt}. זה הרבה? זה נשמע הרבה. אבל אוכל זה חשוב.', '¡Anotado! Yo anoto todo.'],
    ['{amt}, רשמתי! אני לא שואלת על מה. אני כן סקרנית. אבל לא שואלת.', 'Curiosa pero discreta.'],
    ['נרשם. הכסף הלך לטייל.', 'La plata se fue de viaje.']
  ],
  sharedTop: [
    ['{pct}% מההוצאות המשותפות הן {cat}! אתם ממש אוהבים {cat}. גם אני! אני חושבת.', '¡Qué lindo compartir!'],
    ['החודש הוצאתם יחד {amt}. {cat} ניצח! יש פרס? אין פרס.', 'No hay premio. Perdón.']
  ],
  debt: [
    ['פתוח חוב של {amt}. אני לא מבינה בזה, אבל אני מזכירה כי ביקשו ממני.', 'Yo solo aviso, ¿sí?'],
    ['{amt} מחכים להעברה. כסף שמחכה זה עצוב קצת.', 'Plata esperando. Pobrecita.']
  ],
  settled: [
    ['סגרתם חשבון!! אני לא בדיוק מבינה מה זה, אבל אני מרגישה שזה רגע גדול.', '¡Momento histórico!'],
    ['מאוזנים! אפס! אני אוהבת אפס. הוא עגול.', 'El cero es redondito.']
  ],
  shopEmpty: [
    ['הרשימה ריקה! או שקניתם הכול, או ששכחתם. שתי האפשרויות חמודות.', '¡Todo comprado! O no.'],
    ['אין מה לקנות. מוזר. אולי חלב? תמיד צריך חלב.', '¿Leche? Siempre leche.']
  ],
  shopAllBought: [
    ['קניתם הכול!! אתם מלכי הסופר.', '¡Reyes del súper!']
  ],
  shopAdded: [
    ['{item} ברשימה! הוספתי וגם חייכתי.', '¡Listo, mi amor!'],
    ['הוספתי {item}. מעניין מה עושים עם זה. אוכלים?', '¿Se come? Seguro se come.']
  ],
  taskAdded: [
    ['נרשם! עכשיו רק לעשות. החלק הקל עשיתי אני.', 'Yo hice la parte fácil.'],
    ['משימה חדשה! אני אזכור. אני מקווה. כן, אזכור.', 'Me acuerdo, me acuerdo.'],
    ['רשמתי! אני אוהבת לרשום. זה הדבר שאני הכי טובה בו.', 'Mi talento: anotar.']
  ],
  taskGiven: [
    ['נשלח ל{who}! איזה כיף לקבל משימות. או שלא כיף? תלוי במשימה.', '¡Sorpresa para {who}!'],
    ['יש משימה חדשה אצל {who}! אני שליחה. כמו יונת דואר.', 'Soy una paloma mensajera.']
  ],
  taskDone: [
    ['בוצע! יאיי!', '¡Bien ahí!'],
    ['✓! אחת פחות. או אחת יותר בוצעו. אותו דבר!', '¡Una menos!'],
    ['סימנת! אני גאה כמו אמא. אין לי ילדים. אני אפליקציה.', 'Orgullo de mamá app.']
  ],
  empty: [
    ['אין פה כלום עדיין! מקום נקי. אני אוהבת נקי.', 'Limpito, limpito.'],
    ['ריק. נתחיל ממשהו קטן? כמו... משהו.', 'Algo chiquito.']
  ],
  error: [
    ['משהו לא עבד. לחצתי על משהו? אני לא נוגעת! מבטיחה. ננסה שוב?', '¡Yo no fui! Probemos de nuevo.'],
    ['אין חיבור. האינטרנט הלך לישון? גם אני הייתי הולכת.', 'Internet se fue a dormir.']
  ],
  refresh: [
    ['עדכנתי! הכול חדש. או שאותו דבר. אבל עדכני!', '¡Todo al día!'],
    ['רעננתי! אני מרגישה רעננה. זה מה שזה אומר?', 'Me siento fresquita.']
  ],
  updating: [
    ['אני מתעדכנת… לחצתי על כל הכפתורים, משהו יעבוד.', 'Un segundito, ya casi.'],
    ['רגע, אני מסדרת את הניירת. איזה ניירת? אין ניירת. אבל רגע.', 'Momentito, porfa.'],
    ['בודקת מה {other} עשה. לא מרגלת! רק מתעדכנת.', 'No espío. Me informo.'],
    ['טוענת… אני כמו מחשב, רק יותר חמודה.', 'Como una compu, pero más linda.'],
    ['סופרת את הכוסות מים. אחת, שתיים, אוי איבדתי.', 'Uno, dos… me perdí.'],
    ['מחפשת אם מישהו קנה חלב. בטח שלא. אבל מחפשת.', 'Busco la leche. Siempre la leche.']
  ],
  welcome: [
    ['היי!! אני פרננדה! אני העוזרת שלך. אני לא תמיד מבינה מה קורה, אבל אני מאוד מתלהבת.', '¡Hola! Soy Fernanda. Entiendo poco, me entusiasmo mucho.'],
    ['ברוכים הבאים! תספרו לי מה צריך, ואני אזכור. בדרך כלל.', 'Contame. Yo me acuerdo. Casi siempre.']
  ],
  reminder: [
    ['מגיעה בפוש בין {time} ל-{time5}. אולי קצת אחרי. אני מגיעה, אני מבטיחה!', 'Llego, llego. Un poquito tarde, pero llego.']
  ]
};
