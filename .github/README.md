# تعريب T3 Code

واجهة عربية كاملة لتطبيق [T3 Code](https://github.com/pingdotgg/t3code)، تعمل من اليمين إلى اليسار. هذه نسخة مجتمعية غير رسمية، ولا يتبنّاها فريق المشروع الأصلي.

⭐ **إذا أفادك التعريب، فادعمه بنجمة للمستودع** من زر `Star` أعلى هذه الصفحة. النجوم تساعد غيرك على اكتشافه، وتُظهر لفريق المشروع الأصلي أن هناك طلبًا على العربية.

## اختر طريقة التنزيل

|                    | نسخة ويندوز جاهزة                                                                                                       | الواجهة العربية فقط                                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **التنزيل**        | **[تنزيل أحدث نسخة لويندوز](https://github.com/3ssiri/t3code/releases/latest/download/T3-Code-Arabic-Windows-x64.exe)** | **[تنزيل أحدث واجهة](https://github.com/3ssiri/t3code/releases/download/arabic-frontend-latest/t3code-arabic-frontend.zip)** |
| **تناسب**          | من يريد برنامجًا كاملًا على ويندوز `x64`                                                                                   | من لديه التطبيق الرسمي على أي نظام                                                                                           |
| **قوائم النظام**   | عربية                                                                                                                   | بلغة التطبيق الرسمي                                                                                                          |
| **التحديث**        | تنزّل المثبّت الجديد بنفسك                                                                                                | يتحدث التطبيق الرسمي وحده، وتنزّل الواجهة بنفسك                                                                               |
| **التوقيع الرقمي** | غير موقّعة                                                                                                               | يبقى توقيع التطبيق الرسمي                                                                                                    |

لا يحتاج التنزيل إلى حساب.

## نسخة ويندوز الجاهزة

> [!WARNING]
> هذه النسخة غير رسمية وغير موقّعة رقميًا، فقد يعرض ويندوز تحذير `SmartScreen`. تحل محل `T3 Code` الرسمي إن كان مثبّتًا في حسابك وتستخدم بياناته نفسها، فخذ نسخة احتياطية من مجلد `.t3` أولًا. ولا تتضمن خدمة `T3 Connect`.

1. أغلق `T3 Code` إن كان مفتوحًا، ثم [نزّل المثبّت](https://github.com/3ssiri/t3code/releases/latest/download/T3-Code-Arabic-Windows-x64.exe).
2. قارن بصمته بالبصمة المكتوبة في [صفحة الإصدار](https://github.com/3ssiri/t3code/releases/latest):

   ```powershell
   Get-FileHash .\T3-Code-Arabic-Windows-x64.exe
   ```

3. شغّل المثبّت. إن ظهر تحذير `SmartScreen`، فلا تتابع إلا إذا تطابقت البصمة وكنت تثق بهذا المستودع.
4. اختر `Settings → General → Language`، ثم العربية.

**التحديث الأسبوعي:** يُزامَن التعريب مع المشروع الأصلي كل أسبوع، ثم تُبنى نسخة جديدة. لا تُنشر إلا بعد اكتمال الترجمة ونجاح تثبيتها وفتحها بالعربية على جهاز ويندوز سحابي. إن فشل شيء، تبقى النسخة السابقة هي المتاحة. البرنامج لا يحدّث نفسه، والرابط أعلاه يعطيك دائمًا أحدث نسخة ناجحة.

**النسخ السابقة:** كلها في [قائمة إصدارات ويندوز](https://github.com/3ssiri/t3code/releases?q=arabic-windows). لترجع إلى التطبيق الرسمي، ثبّته من [المشروع الأصلي](https://github.com/pingdotgg/t3code/releases/latest). قد لا تفتح النسخة الأقدم بيانات عدّلتها نسخة أحدث، ولهذا تلزم النسخة الاحتياطية.

## الواجهة العربية داخل التطبيق الرسمي

تحمّل الواجهة العربية داخل تطبيق سطح المكتب الرسمي، وتبقى تحديثاته التلقائية كما هي.

1. [حمّل الواجهة العربية](https://github.com/3ssiri/t3code/releases/download/arabic-frontend-latest/t3code-arabic-frontend.zip) من [صفحة الإصدارات](https://github.com/3ssiri/t3code/releases/tag/arabic-frontend-latest). لا يحتاج التنزيل إلى حساب.
2. فك ضغطها في مجلد دائم.
3. في التطبيق افتح `View → Use Custom Frontend`. في ويندوز ولينكس اضغط `Alt` لإظهار القائمة.
4. اختر عبر `Browse` المجلد الذي يحتوي على `index.html` مباشرة، ثم `Trust and Use`.
5. اختر `Settings → General → Language`، ثم العربية.

للرجوع إلى الواجهة الأصلية: `View → Restore Bundled Frontend`.

تحديث التطبيق الرسمي لا يحدّث الواجهة العربية. الرابط نفسه يعطيك دائمًا أحدث نسخة. لتحديثها، حمّلها من جديد واختر مجلدها بالطريقة نفسها.

## التفاصيل

- [دليل الاستخدام الكامل والتشغيل من المصدر](https://github.com/3ssiri/t3code/blob/arabic/docs/arabic/README.md)
- [نقاش دعم العربية في المشروع الأصلي](https://github.com/pingdotgg/t3code/discussions/37962)
- [المشروع الأصلي](https://github.com/pingdotgg/t3code)
- الرخصة: `MIT`، كما في [ملف الرخصة](https://github.com/3ssiri/t3code/blob/arabic/LICENSE).

---

**English:** Unofficial community Arabic (RTL) localization of T3 Code. Windows x64 users can download an [unsigned installer](https://github.com/3ssiri/t3code/releases/latest). On any platform, load it into the official desktop app via `View → Use Custom Frontend` using the [latest bundle](https://github.com/3ssiri/t3code/releases/download/arabic-frontend-latest/t3code-arabic-frontend.zip) from the [releases page](https://github.com/3ssiri/t3code/releases/tag/arabic-frontend-latest). The original project README is [here](https://github.com/3ssiri/t3code/blob/arabic/README.md).
