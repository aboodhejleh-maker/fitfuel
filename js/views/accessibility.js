/* הצהרת נגישות. פתוחה לכולם, גם בלי התחברות. */
(function () {
  // פרטי הקשר לפניות בנושא נגישות
  var CONTACT = { name: 'זכי מגדלאווי', email: 'majd.zaki.abood@gmail.com' };
  var UPDATED = '29.11.2026';

  function block(title, inner) {
    return '<section class="' + UI.CARD + ' flex flex-col gap-2">' +
      '<h2 class="font-headline-sm text-headline-sm text-on-surface">' + title + '</h2>' + inner + '</section>';
  }
  function list(items) {
    return '<ul class="list-disc pr-5 flex flex-col gap-1.5 text-on-surface-variant">' +
      items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }
  function p(text) { return '<p class="text-on-surface-variant">' + text + '</p>'; }

  Views.accessibility = {
    nav: false, back: true, title: 'הצהרת נגישות',
    render: function () {
      var contact = CONTACT.email
        ? p('נתקלתם בבעיית נגישות או שחלק מהאפליקציה לא נגיש עבורכם? נשמח לשמוע ולתקן.') +
          p((CONTACT.name ? 'איש הקשר: ' + UI.esc(CONTACT.name) + '. ' : '') +
            'אימייל: <a class="text-primary underline" dir="ltr" href="mailto:' + UI.esc(CONTACT.email) + '">' + UI.esc(CONTACT.email) + '</a>') +
          p('כדי שנוכל לטפל בפנייה, כדאי לציין באיזה מסך נתקלתם בבעיה, מה ניסיתם לעשות, ובאיזה דפדפן וטכנולוגיה מסייעת השתמשתם.')
        : p('פרטי הקשר לפניות בנושא נגישות יתפרסמו כאן לפני עליית האפליקציה לאוויר.');

      return '<section class="flex flex-col gap-1 mt-1">' +
          '<h1 class="font-headline-lg text-headline-lg text-on-surface">הצהרת נגישות</h1>' +
          p('אנחנו רוצים שכל סטודנט וסטודנטית יוכלו להשתמש ב-FitFuel, כולל אנשים עם מוגבלות. ההצהרה עודכנה בתאריך ' + UPDATED + '.') +
        '</section>' +
        block('איך הונגשה האפליקציה',
          p('פעלנו להתאים את האפליקציה להנחיות תקן ישראלי 5568 חלק 1, המבוסס על הנחיות WCAG 2.0 ברמה AA. בין ההתאמות:') +
          list([
            'אפשר להפעיל את כל האפליקציה במקלדת בלבד, והרכיב שבמיקוד מסומן במסגרת בולטת.',
            'לכל כפתור, שדה וקישור יש שם שקורא מסך מקריא, וכפתורי בחירה מדווחים אם הם מסומנים.',
            'אייקונים לקישוט מוסתרים מקוראי מסך, ולמדי ההתקדמות יש תיאור מילולי.',
            'במעבר בין מסכים כותרת הדף מתעדכנת והמיקוד עובר לתוכן החדש. הודעות ושגיאות מוקראות אוטומטית.',
            'ניגודיות הצבעים בין הטקסט לרקע עומדת ביחס של 4.5:1 לפחות.',
            'אפשר להגדיל את התצוגה עד 200% בלי לאבד תוכן, והאפליקציה מותאמת למסכים קטנים.',
            'האנימציות מבוטלות למי שהגדיר במכשיר העדפה להפחתת תנועה.',
            'האפליקציה כתובה בעברית מימין לשמאל, עם מבנה כותרות מסודר.'
          ])) +
        block('איך משתמשים',
          list([
            '<b class="text-on-surface">Tab</b> ו-<b class="text-on-surface">Shift+Tab</b> עוברים בין הרכיבים, <b class="text-on-surface">Enter</b> או <b class="text-on-surface">רווח</b> מפעילים כפתור.',
            'הקישור "דילוג לתוכן הראשי" מופיע בלחיצה הראשונה על Tab ומדלג על הכותרת.',
            'להגדלת התצוגה: <span dir="ltr">Ctrl</span> ו-<span dir="ltr">+</span> במחשב, או צביטה במסך מגע.',
            'האפליקציה נבדקה בדפדפן Chrome. היא אמורה לעבוד גם בדפדפנים עדכניים אחרים ועם קוראי מסך.'
          ])) +
        block('מה עדיין לא נגיש',
          list([
            'האפליקציה לא נבדקה על ידי מורשה נגישות ולא נבדקה עם קורא מסך בפועל, ולכן ייתכן שנותרו בה ליקויים.',
            'קיימת ערכת צבעים כהה בלבד, ללא מצב בהיר או מצב ניגודיות גבוהה.',
            'הגופן והאייקונים נטענים מהאינטרנט. בלי חיבור לרשת האייקונים עלולים להופיע כטקסט באנגלית.'
          ])) +
        block('יצירת קשר בנושא נגישות', contact);
    }
  };
})();
