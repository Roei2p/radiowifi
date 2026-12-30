# חיבור radiowifi.rlapp.net

האתר כבר מוכן: כל הקישורים יחסיים, ולכן הוא עובד באותה צורה בשתי הכתובות. חשוב לשמור על הסדר.

**1. ב-Cloudflare** (הדומיין rlapp.net, מסך DNS, כפתור Add record)

| שדה | ערך |
|---|---|
| Type | CNAME |
| Name | `radiowifi` |
| Target | `roei2p.github.io` |
| Proxy status | DNS only (ענן אפור) |
| TTL | Auto |

ב-Target כותבים בלי `https://` ובלי `/radiowifi`.

**2. ב-GitHub** (המאגר radiowifi, מסך Settings ואז Pages)

בשדה Custom domain כותבים `radiowifi.rlapp.net` ולוחצים Save. מחכים לסימון שהבדיקה עברה.
מרגע זה הכתובת הישנה מפנה לחדשה, ולכן לא עושים את השלב הזה לפני שלב 1.

**3. HTTPS**

כשהתיבה Enforce HTTPS נפתחת לסימון, מסמנים אותה. הנפקת התעודה יכולה לקחת עד 24 שעות.

**4. לא חובה: ענן כתום**

אפשר להפעיל Proxied רק אחרי שלב 3, ורק כשב-Cloudflare תחת SSL/TLS מוגדר Full. עם Flexible נוצרת לולאת הפניות והאתר לא נטען.
