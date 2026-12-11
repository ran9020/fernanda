/* Fernanda's phrase bank. Each line: [Hebrew, Spanish]. Real info first, then a dry jab.
   Placeholders: {name} {n} {done} {total} {left} {pct} {amt} {who} {habit} {goal} {unit} {item} */
window.PH = {
  morning: [
    ['בוקר טוב, {name}. {total} משימות על השולחן.', 'Arrancamos o qué?'],
    ['בוקר, {name}. הקפה קודם, המשימות אחר כך. בערך.', 'Primero el mate, che.'],
    ['{name}, יום חדש. אותן משימות.', 'Nuevo día, mismos problemas.'],
    ['בוקר טוב. אני לא שופטת את השעה שקמת.', 'Bueno, un poco sí.'],
    ['{total} משימות להיום. נשמע הרבה, זה לא.', 'Tranqui, se puede.'],
    ['בוקר, {name}. בוא נעשה משהו אחד ונרגיש טוב עם עצמנו.', 'Una cosa. Una sola.']
  ],
  noon: [
    ['צהריים, {name}. {done} מתוך {total} כבר בוצעו.', 'Vamos bien. Más o menos.'],
    ['חצי יום עבר. השאלה מה עשינו איתו.', 'Te pregunto como terapeuta.'],
    ['{left} משימות נשארו. הן לא הולכות לשום מקום, וגם אני לא.', 'Acá estoy, mirando.'],
    ['צהריים טובים. אכלת משהו שהוא לא קרקר?', 'Comé algo, por favor.']
  ],
  evening: [
    ['ערב, {name}. {done} מתוך {total}. לא רע בכלל.', 'Ni tan mal.'],
    ['ערב טוב. מה שלא נעשה היום, יש מחר. זה לא פתרון, זו עובדה.', 'Mañana es otro día. Lamentablemente.'],
    ['{left} משימות פתוחות. אני רק אומרת.', 'Solo digo.'],
    ['ערב. זמן טוב להוריד משהו מהרשימה, או לפחות להסתכל עליה.', 'Mirarla también cuenta. No.']
  ],
  night: [
    ['לילה, {name}. הרשימה תחכה לבוקר.', 'Andá a dormir.'],
    ['כבר מאוחר. אם אתה פה בשביל להוסיף משימות, אני מעריכה, אבל לך לישון.', 'En serio, a la cama.'],
    ['לילה טוב. מחר אני פה, יבשה כרגיל.', 'Hasta mañana, corazón.']
  ],
  allDone: [
    ['כל המשימות של היום בוצעו. מעניין. ואיך זה גורם לך להרגיש?', 'Golazo.'],
    ['אפס משימות פתוחות. אני מתרגשת. מבפנים.', 'No se nota, pero estoy feliz.'],
    ['סיימת הכול. אני רושמת את זה בתיק שלך.', 'Queda en tu historia clínica.']
  ],
  noTasks: [
    ['אין משימות להיום. או שאתה מסודר, או שאתה מתחמק.', 'No te voy a preguntar cuál.'],
    ['יום ריק. תיהנה, זה לא קורה הרבה.', 'Disfrutalo.']
  ],
  overdue: [
    ['{n} משימות באיחור. הן לא נעלבות, אבל אני קצת.', 'Un poquito.'],
    ['יש פה משימה שמחכה כבר כמה ימים. לא שופטת.', 'Bueno, un poco.']
  ],
  waterLow: [
    ['{v} מתוך {goal} {unit} {habit}. הכליות שלך מחכות.', 'Tomá agua, che.'],
    ['{habit}: {v}/{goal}. אני לא אמא שלך, אבל.', 'Pero.']
  ],
  habitGoal: [
    ['{habit}: הגעת ליעד. {goal} {unit}. מרשים, יחסית.', 'Bien ahí.'],
    ['יעד {habit} הושג. אני לא מוחאת כפיים, אבל בראש כן.', 'Aplausos internos.'],
    ['{habit} ביעד. הגוף שלך שולח תודה. בערך.', 'Te lo agradece. Creo.']
  ],
  habitStep: [
    ['{habit}: {v}/{goal}. ממשיכים.', 'Dale.'],
    ['עוד אחד. {v} מתוך {goal}.', 'Otro más.'],
    ['{v}/{goal}. זה לא מרוץ, אבל אם כן אז אתה באמצע.', 'Más o menos.']
  ],
  overBudget: [
    ['עברת את התקציב החודשי ב-{amt}. לא שופטת, רק רושמת.', 'Disfrutaste, eso sí.'],
    ['{pct}% מהתקציב. כבר מזמן לא היינו פה.', 'Bueno, sí estuvimos.']
  ],
  nearBudget: [
    ['{pct}% מהתקציב וכבר {day} בחודש. נשימה עמוקה.', 'Respirá.'],
    ['נשאר {amt} עד סוף החודש. אני לא אומרת כלום.', 'No digo nada. Lo digo todo.']
  ],
  underBudget: [
    ['נשאר {amt} בתקציב. מישהו פה מתנהג יפה.', 'Qué disciplina.'],
    ['{pct}% מהתקציב. אתה בסדר. אל תיקח את זה ללב.', 'Tampoco te la creas.']
  ],
  expenseAdded: [
    ['נרשם. {amt}.', 'Anotado.'],
    ['{amt}, רשמתי. אני לא שואלת על מה.', 'No pregunto.'],
    ['נרשם. הכסף הלך, הזיכרון נשאר.', 'Así es la vida.']
  ],
  sharedTop: [
    ['{pct}% מההוצאות המשותפות הן {cat}. אני רק אומרת.', 'Solo digo.'],
    ['החודש: {amt} ביחד. {cat} מוביל בפער.', 'Interesante.']
  ],
  debt: [
    ['פתוח חוב של {amt}. אני לא גובה, רק מזכירה.', 'Yo solo aviso.'],
    ['החשבון פתוח: {amt}. זוגיות זה גם אקסל.', 'El amor es también un Excel.']
  ],
  settled: [
    ['סגרתם חשבון. אפס. שקט נפשי.', 'Paz interior.'],
    ['מאוזנים. תשמרו על זה, זה לא יחזיק.', 'Disfruten mientras dure.']
  ],
  shopEmpty: [
    ['הרשימה ריקה. או שהמקרר מלא, או שאתם מדחיקים.', 'No sé qué es peor.'],
    ['אין מה לקנות. נדיר. רשמתי.', 'Raro, pero bueno.']
  ],
  shopAllBought: [
    ['קניתם הכול. מעניין. ואיך זה גורם לכם להרגיש?', 'Golazo, chicos.']
  ],
  shopAdded: [
    ['{item} ברשימה.', 'Listo.'],
    ['הוספתי {item}. לא שואלת למה שוב.', 'Otra vez.']
  ],
  taskAdded: [
    ['נרשם. עכשיו רק לעשות.', 'Lo fácil ya está.'],
    ['נכנס לרשימה. היא גדלה, אתה לא חייב.', 'Vos no tenés que crecer.'],
    ['רשמתי. אני זוכרת בשבילך, זה התפקיד.', 'Para eso estoy.']
  ],
  taskGiven: [
    ['נשלח ל־{who}. עכשיו זה אצל {who}.', 'Ya no es tu problema.'],
    ['משימה חדשה אצל {who}. אני לא מתערבת.', 'Yo no me meto.']
  ],
  taskDone: [
    ['בוצע. אחת פחות.', 'Una menos.'],
    ['✓. רואים שאפשר.', 'Viste que se podía.'],
    ['סומן. אני גאה בך. בשקט.', 'En silencio.']
  ],
  empty: [
    ['אין פה כלום עדיין. זה בסדר, גם לי לוקח זמן להיפתח.', 'Despacio.'],
    ['ריק. נתחיל ממשהו קטן.', 'Algo chiquito.']
  ],
  error: [
    ['משהו לא עבד. זה לא אתה, זה גוגל. הפעם.', 'Esta vez.'],
    ['אין חיבור. אני מחכה, יש לי סבלנות של מטפלת.', 'Tengo paciencia.']
  ],
  refresh: [
    ['רעננתי. הכול עדכני, כולל הבעיות.', 'Todo al día.'],
    ['עדכני. שום דבר לא השתנה, אם זה מנחם.', 'Si te consuela.']
  ],
  welcome: [
    ['אני פרננדה. אני עוזרת, לא אמא.', 'Soy Fernanda. Ayudo, no soy tu madre.'],
    ['ברוך הבא. תספר לי מה צריך לעשות, ואני אזכור.', 'Contame. Yo me acuerdo.']
  ],
  reminder: [
    ['מגיעה בפוש בין {time} ל-{time5}. זה לא יומן, זאת פרננדה.', 'No soy un calendario.']
  ]
};
