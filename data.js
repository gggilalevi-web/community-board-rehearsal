// Static data for the community board (shapes per docs/erd.md).
// All fake except the two real events marked below. No photos, phones or emails.
window.DATA = {
  fields: [
    { id: 'make', label: 'Make' },
    { id: 'n8n', label: 'n8n' },
    { id: 'crm', label: 'CRM' },
    { id: 'ai', label: 'AI' },
    { id: 'excel', label: 'Excel' },
    { id: 'sites', label: 'אתרים' }
  ],

  members: [
    { id: 'm01', full_name: 'נועה ברקן', field_id: 'make', bio: 'בונה תרחישי Make שמחברים בין טפסים, מיילים וגיליונות.' },
    { id: 'm02', full_name: 'שירה אלמוג', field_id: 'make', bio: 'מאוטמטת תהליכי הזמנות לעסקים קטנים.' },
    { id: 'm03', full_name: 'מאיה רוזנטל', field_id: 'n8n', bio: 'מריצה n8n על שרת משלה ואוהבת webhooks.' },
    { id: 'm04', full_name: 'הדס כרמלי', field_id: 'n8n', bio: 'מחברת מערכות ישנות ל-API חדשים בעזרת n8n.' },
    { id: 'm05', full_name: 'תמר שגיא', field_id: 'crm', bio: 'מטמיעה CRM לקליניקות ולמשרדי שירות.' },
    { id: 'm06', full_name: 'רוני פלד', field_id: 'crm', bio: 'מסדרת צנרת מכירות ומעקב לידים.' },
    { id: 'm07', full_name: 'יעל דגן', field_id: 'ai', bio: 'בונה עוזרי AI שעונים ללקוחות בעברית.' },
    { id: 'm08', full_name: 'ליאת חזן', field_id: 'ai', bio: 'מלמדת צוותים לכתוב פרומפטים טובים יותר.' },
    { id: 'm09', full_name: 'אורית בן נון', field_id: 'excel', bio: 'הופכת גיליונות מבולגנים לדשבורדים ברורים.' },
    { id: 'm10', full_name: 'דנה לוינסון', field_id: 'excel', bio: 'מומחית ל-Power Query ולנוסחאות דינמיות.' },
    { id: 'm11', full_name: 'גלית אשכנזי', field_id: 'sites', bio: 'בונה אתרי תדמית מהירים לעסקים מקומיים.' },
    { id: 'm12', full_name: 'עדי שטרן', field_id: 'sites', bio: 'מחברת טופסי אתר ישירות למערכות העסק.' }
  ],

  // starts_at: ISO 8601 with Israel offset (+02:00 in Nov-Dec).
  // type: 'session' | 'club_meeting'. The next club_meeting drives the countdown.
  events: [
    { id: 'e01', title: 'מפגש המועדון - נובמבר', starts_at: '2026-11-02T19:00:00+02:00', type: 'club_meeting', location: 'זום' },
    { id: 'e02', title: 'מבוא ל-Make: התרחיש הראשון', starts_at: '2026-11-09T18:00:00+02:00', type: 'session', location: 'זום' },
    { id: 'e03', title: 'n8n למתחילות', starts_at: '2026-11-16T20:00:00+02:00', type: 'session', location: 'זום' },
    { id: 'e04', title: 'CRM קטן לעסק קטן', starts_at: '2026-11-23T10:00:00+02:00', type: 'session', location: 'תל אביב' },
    // Real event
    { id: 'e05', title: 'איך לנהל פרויקט שלם עם Claude Code', starts_at: '2026-11-30T10:00:00+02:00', type: 'session', location: 'יעודכן' },
    { id: 'e06', title: 'Excel חכם: נוסחאות שחוסכות שעות', starts_at: '2026-12-03T19:30:00+02:00', type: 'session', location: 'זום' },
    // Real event
    { id: 'e07', title: 'מפגש המועדון', starts_at: '2026-12-07T10:00:00+02:00', type: 'club_meeting', location: 'יעודכן' },
    { id: 'e08', title: 'אתר נחיתה בשעה', starts_at: '2026-12-10T18:00:00+02:00', type: 'session', location: 'זום' },
    { id: 'e09', title: 'סוכני AI בעבודה היומיומית', starts_at: '2026-12-15T20:00:00+02:00', type: 'session', location: 'זום' },
    { id: 'e10', title: 'מפגש המועדון - סיכום שנה', starts_at: '2026-12-21T10:00:00+02:00', type: 'club_meeting', location: 'חיפה' }
  ],

  tips: [
    { id: 't01', body: 'תנו לכל תרחיש ב-Make שם שמתאר מה הוא עושה ולמי, לא "Integration 3".', field_id: 'make' },
    { id: 't02', body: 'הוסיפו ב-Make נתיב שגיאה ששולח לכן מייל, כדי לדעת מיד כשמשהו נשבר.', field_id: 'make' },
    { id: 't03', body: 'ב-n8n, שמרו נתוני דוגמה (pin data) בזמן בנייה כדי לא להפעיל את הטריגר שוב ושוב.', field_id: 'n8n' },
    { id: 't04', body: 'פצלו workflow ארוך ב-n8n לתתי-workflows קטנים שקל לבדוק אחד-אחד.', field_id: 'n8n' },
    { id: 't05', body: 'הגדירו ב-CRM שדה חובה אחד בלבד בהתחלה: מקור הליד. השאר יבוא אחר כך.', field_id: 'crm' },
    { id: 't06', body: 'כשאתן מבקשות מ-AI לנסח, תנו לו דוגמה אחת של טקסט שאתן אוהבות.', field_id: 'ai' },
    { id: 't07', body: 'בקשו מ-AI לשאול אתכן שאלות הבהרה לפני שהוא מתחיל לעבוד.', field_id: 'ai' },
    { id: 't08', body: 'הפכו טווח ב-Excel לטבלה (Ctrl+T) כדי שנוסחאות וגרפים יתעדכנו לבד.', field_id: 'excel' },
    { id: 't09', body: 'השתמשו ב-XLOOKUP במקום VLOOKUP: היא לא נשברת כשמוסיפים עמודה.', field_id: 'excel' },
    { id: 't10', body: 'חברו את טופס האתר ישירות ל-CRM או לגיליון, ולא רק למייל.', field_id: 'sites' }
  ]
};
