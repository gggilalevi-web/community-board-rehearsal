# ERD: לוח קהילה
גרסה 1 - 30.11.2026 - לפי PRD v1. מודל לוגי: הנתונים נשמרים בקובץ `data.js` סטטי, לא ב-DB.

```mermaid
erDiagram
    FIELD ||--o{ MEMBER : "classifies"
    FIELD ||--o{ DAILY_TIP : "tags"
    EVENT {
        string id PK
        string title
        datetime starts_at "Asia/Jerusalem"
        enum type "session | club_meeting"
        string location
    }
    MEMBER {
        string id PK
        string full_name "fake"
        string field_id FK
        text bio "card content TBD"
    }
    FIELD {
        string id PK
        string label "Make, n8n, CRM, AI..."
    }
    DAILY_TIP {
        string id PK
        text body
        string field_id FK
    }
```

## הערות
- **ספירה לאחור** אינה ישות: מחושבת כאירוע `club_meeting` הקרוב שעדיין לא התחיל.
- **טיפ יומי** נבחר בחישוב (יום בשנה מודולו מספר הטיפים), לא נשמר.
- לחברה תחום אחד; אם יוחלט על כמה תחומים, `field_id` יהפוך למערך `field_ids`.
- שדות כרטיס חברה מעבר ל-`full_name`, `field_id`, `bio` ממתינים להחלטת הלקוחה.
