// Variable to test connection activation with LMS
let isScormConnected = false;


document.addEventListener('DOMContentLoaded', function () {
    // Make sure the wrapper exists
    if (!window.pipwerks || !pipwerks.SCORM) {
        console.warn('[SCORM] Wrapper not found.');
        return;
    }

    // Init SCORM connection
    isScormConnected = pipwerks.SCORM.init();
    if (!isScormConnected) {
        console.error('[SCORM] init() failed.');
        return;
    }

    fetchLearnerData();


});


// שליחת נתוני "צור קשר" ל-LMS דרך SCORM כ-interactions
function sendContactFormToLMS() {

    // אם אין חיבור SCORM – לא שולחים
    if (!isScormConnected || !window.pipwerks || !pipwerks.SCORM) return;

    const scorm = pipwerks.SCORM;

    // שליפת ערכי השדות שלך מהטופס
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    // בניית מערך אינטראקציות כמו בשקף
    const interactions = [
        {id: "contact_fullName", type: "fill-in", student_response: fullName, result: "neutral"},
        {id: "contact_email", type: "fill-in", student_response: email, result: "neutral"},
        {id: "contact_phone", type: "fill-in", student_response: phone, result: "neutral"}
    ];

    // נקודת התחלה לאינדקס (כמו בשקף)
    let i = parseInt(scorm.get("cmi.interactions._count") || "0", 10);
    if (!Number.isFinite(i)) i = 0;

    // כתיבה של כל אינטראקציה ל-SCORM
    interactions.forEach(it => {
        const base = `cmi.interactions.${i}`;
        scorm.set(`${base}.id`, it.id);
        scorm.set(`${base}.type`, it.type);
        scorm.set(`${base}.student_response`, it.student_response);
        scorm.set(`${base}.result`, it.result);
        i += 1;
    });

    // שמירה בפועל ל-LMS
    scorm.save();
}


// Get data from LMS שליפת המידע על הלומד, במקרה שלנו שם, מה-LMS
function fetchLearnerData() {
    if (isScormConnected) {
        const learnerName = pipwerks.SCORM.get('cmi.core.student_name') || '';

// Inject learner name into the page
        const nameEl = document.getElementById('student_name');
        if (nameEl && learnerName) {
            nameEl.textContent = learnerName;
        }
    }
}


// Listener for exit
window.addEventListener('beforeunload', saveAndCloseSession);

// Close connection when leaving the page
function saveAndCloseSession() {
    pipwerks.SCORM.save();
    pipwerks.SCORM.quit();
}


const jasonData = {
    "lerningUnits": [
        {
            "title": "היכרות עם התכנית",
            "image": "images/introductionPicture.jpg",
            "description": "סקירה כללית של מטרות התכנית, מבנה הלמידה והציפיות מהמשתתפים.",
            "contentType": "וידאו"
        },
        {
            "title": "מבנה מכון מופ\"ת",
            "image": "images/structurePicture.jpg",
            "description": "היכרות עם מבנה הארגון, היחידות השונות ותפקידי המפתח.",
            "contentType": "מצגת"
        },
        {
            "title": "תפקיד המנחה",
            "image": "images/rolePicture.jpg",
            "description": "הבנת תפקיד המנחה בתהליך הלמידה והליווי של המשתתפים.",
            "contentType": "סרטון"
        },
        {
            "title": "תהליך הליווי השנתי",
            "image": "images/helpPicture.jpg",
            "description": "פירוט שלבי הליווי לאורך השנה והעקרונות המנחים את התהליך.",
            "contentType": "לומדה"
        },
        {
            "title": "אתגרים נפוצים",
            "image": "images/commonChallengesPicture.jpg",
            "description": "סקירת אתגרים שכיחים בליווי והצעות להתמודדות מקצועית.",
            "contentType": "לומדה"
        },
        {
            "title": "תרחישי דוגמה",
            "image": "images/senariousPicture.jpg",
            "description": "דוגמאות למקרי אמת וניתוח דרכי פעולה אפשריות.",
            "contentType": "סרטון"
        },
        {
            "title": "תיעוד ודיווח",
            "image": "images/reportPicture.jpg",
            "description": "הנחיות לתיעוד, דיווח ומעקב אחר תהליכי הליווי.",
            "contentType": "מצגת"
        }
    ]
}


function toggleNav() { //תפריט ניווט - הסתרה והצגה של המובייל
    document.getElementById("main-nav").classList.toggle("hide-mobile");
    document.getElementById("close-nav-button").classList.toggle("hide-mobile");
    document.getElementById("topNav").classList.toggle("menu-open");

}

document.addEventListener("DOMContentLoaded", function (event) { //לאחר טעינת העמוד

    const input = document.getElementById("searchInput"); //משתנה שמייצג את שדה ה-input
    const btn = document.getElementById("searchBtn"); //משתנה שמייצג את הכפתור

    function syncSearchButtonState() { //הגדרת פונקציה שמטרתה לשנות את סטאטוס הכפתור לפי שינויים בשדה ה-input
        const hasText = input.value.trim().length > 0; //משתנה בוליאני שהופך ל-true ברגע שמס' התווים (ללא רווחים
        // בהתחלה) בתיבת החיפוש גדול מ-0
        btn.disabled = !hasText; //מצב הפעיל/דיסאייבלד של הכפתור- אם המשתנה של הטקסט מראה "true" -> הכפתור יהפוך
        // לדיסאייבלד ולהיפך

        if (hasText) {
            btn.removeAttribute("aria-disabled"); //אם הכפתור אמור להיות דיסאייבלד, הוא מוריד את התכונה
            // שהופכת אותו לכזה ב-html
        } else {
            btn.setAttribute("aria-disabled", "true"); //אחרת - להפוך את תכונת הדיסאייבלד של הכפתור ל-ture. כלומר
            // כשאין טקסט.
        }
    }

    // הפעלה ראשונית – מציג את כל הכרטיסיות בעת טעינת העמוד
    createCards(jasonData.lerningUnits);

    syncSearchButtonState();  //  הפעלת הפונקציה
    input.addEventListener("input", syncSearchButtonState); // כל הקלדה/מחיקה - אירוע האזנה לשינויים בשדה ה-input


    // ולידציות Bootstrap לטופס צור קשר
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {

        // אם הטופס לא תקין - מונע שליחה ומציג הודעות שגיאה
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            contactForm.classList.add("was-validated");
            return;
        }

        // אם הטופס תקין - לא מרעננים את העמוד
        event.preventDefault();

        // שולחים את הנתונים ל-LMS דרך SCORM
        sendContactFormToLMS();

        // שליפת אלמנטים מה-DOM
        const spinner = document.getElementById("contactSpinner");
        const successMsg = document.getElementById("contactSuccessMsg");

// שלב 1: הסתרת הטופס עצמו
// זה גורם לכך ששדות הקלט לא ייראו בזמן "הטעינה"
        contactForm.classList.add("d-none");

// שלב 2: הצגת הספינר
// מסירים d-none כדי שהספינר יוצג
        spinner.classList.remove("d-none");

// שלב 3: הדמיית טעינה של 3 שניות
        setTimeout(function () {

            // הסתרת הספינר לאחר סיום ה"טעינה"
            spinner.classList.add("d-none");

            // הצגת הודעת הצלחה
            successMsg.classList.remove("d-none");

            // איפוס ערכי הטופס (ניקוי השדות)
            contactForm.reset();

            // הסרת מצב ולידציה של Bootstrap
            contactForm.classList.remove("was-validated");

            // ניקוי מחלקות ולידציה מכל שדה
            // כדי שבפעם הבאה הטופס יתחיל נקי
            contactForm.querySelectorAll("input").forEach(function (field) {
                field.classList.remove("is-valid");
                field.classList.remove("is-invalid");
                field.classList.remove("was-touched");
            });

        }, 3000);



        // הצגת הטופס מחדש לאחר הצגת הודעת ההצלחה
        contactForm.classList.remove("d-none");

// הסתרת הודעת ההצלחה
        successMsg.classList.add("d-none");
        
    });


// כפתור "שלח" – Enable/Disable לפי ולידציות

    const contactSubmitBtn = document.getElementById("contactSubmitBtn");

// פונקציה שמסנכרנת את מצב הכפתור לפי תקינות הטופס
    function syncContactButtonState() {
        const isValid = contactForm.checkValidity(); // true רק אם כל השדות עומדים בוולידציות
        contactSubmitBtn.disabled = !isValid;

        if (isValid) {
            contactSubmitBtn.removeAttribute("aria-disabled");
        } else {
            contactSubmitBtn.setAttribute("aria-disabled", "true");
        }
    }

// הפעלה ראשונית – הכפתור יתחיל Disabled עד שהכל תקין
    syncContactButtonState();

// אירועי האזנה – כל שינוי בשדות יעדכן מיד את מצב הכפתור
    contactForm.addEventListener("input", syncContactButtonState);  // הקלדה/מחיקה
    contactForm.addEventListener("change", syncContactButtonState); // שינוי/הדבקה/אוטופיל במקרים מסוימים

// הצגת שגיאות רק לשדה שהמשתמש נגע בו (ולא לכל הטופס)
    const contactInputs = contactForm.querySelectorAll("input");

    contactInputs.forEach(function (field) {
        field.addEventListener("focus", function () {
            // blur = רק כשהמשתמש יוצא מהשדה
            field.classList.add("was-touched");
        });

        field.addEventListener("input", function () {
            // תוך כדי הקלדה – נעדכן צבעים רק לשדה הזה (אם כבר נגעו בו)
            if (field.classList.contains("was-touched")) {
                field.classList.add("is-invalid");
                field.classList.add("is-valid");

                // ננקה לפי מצב אמיתי
                if (field.checkValidity()) {
                    field.classList.remove("is-invalid");
                    field.classList.add("is-valid");
                } else {
                    field.classList.remove("is-valid");
                    field.classList.add("is-invalid");
                }
            }
        });
    });

    // אירוע האזנה – חיפוש דינמי תוך כדי הקלדה
    input.addEventListener("input", function () {

        syncSearchButtonState(); // עדכון מצב הכפתור 


        const searchText = input.value.trim().toLowerCase();
        // שמירת הטקסט שהוקלד, באותיות קטנות להשוואה אחידה

        // אם אין טקסט – מציגים את כל הכרטיסיות
        if (searchText.length === 0) {
            createCards(jasonData.lerningUnits); // אם אין טקסט – מציגים הכל
            return;
        }

        // סינון המידע מתוך ה-JSON לפי כותרת
        const filteredUnits = jasonData.lerningUnits.filter(unit =>
            unit.title.toLowerCase().includes(searchText)
        );

        // יצירת כרטיסיות מחדש לפי הסינון
        createCards(filteredUnits);


    });


    // פונקציה ליצירת הכרטיסיות
    function createCards(unitsArray) {

        // הבאת האלמנט בו ניצור את הכרטיסיות בדף
        const cardsContainer = document.getElementById("cardsContainer");

        // איפוס של האלמנט
        cardsContainer.innerHTML = "";

        // מעבר על המערך והוספת כרטיסייה בכל סיבוב
        unitsArray.forEach(unit => {

            // יצירת כרטיסייה
            const card = document.createElement("div");
            card.classList.add("learning-card");
            card.setAttribute("dir", "rtl");
            card.setAttribute("lang", "he");

            //  כותרת 
            const header = document.createElement("div");
            header.classList.add("card-header");

            const title = document.createElement("h3");
            title.classList.add("card-title");
            title.appendChild(document.createTextNode(unit.title));

            header.appendChild(title);

            //  תמונה 
            const img = document.createElement("img");
            img.classList.add("card-media");
            img.setAttribute("src", unit.image);
            img.setAttribute("alt", unit.title);

            // גוף הכרטיס
            const body = document.createElement("div");
            body.classList.add("card-body");

            const desc = document.createElement("p");
            desc.classList.add("card-desc");
            desc.appendChild(document.createTextNode(unit.description));

            const chip = document.createElement("div");
            chip.classList.add("card-tag");
            chip.appendChild(document.createTextNode(unit.contentType));

            // חיבור גוף הכרטיס
            body.appendChild(desc);
            body.appendChild(chip);

            // חיבור כל חלקי הכרטיס
            card.appendChild(header);
            card.appendChild(img);
            card.appendChild(body);

            // הוספת הכרטיס לדף
            cardsContainer.appendChild(card);
        });
    }
});