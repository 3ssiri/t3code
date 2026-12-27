# تقدّم تعريب T3 Code

آخر تحديث: 2026-12-26

## الحالة

| #   | المهمة                           | الحالة                               |
| --- | -------------------------------- | ------------------------------------ |
| 1   | تجهيز مكان العمل وتشغيل البرنامج | منجزة                                |
| 2   | النسخة العلنية على GitHub        | منجزة: `3ssiri/t3code` فرع `arabic`  |
| 3   | الجرد                            | منجزة                                |
| 4   | قاموس المصطلحات ودليل الأسلوب     | معتمدة                               |
| 5   | أدوات الترجمة                    | منجزة                                |
| 6   | تسجيل العربية واتجاه الصفحة      | منجزة                                |
| 7   | ترجمة تجريبية                    | منجزة                                |
| 8   | الترجمة الكاملة                  | منجزة ومراجعة                        |
| 9   | أساس الاتجاه                      | منجزة                                |
| 10  | إصلاحات التنسيق                   | منجزة ومراجعة                        |
| 11  | التحقق الشامل                    | منجزة ومعتمدة من المالك              |
| 12  | دليل التشغيل                     | منجزة: `docs/arabic/README.md`       |
| 13  | المزامنة الأسبوعية                | مجدولة كل أحد 09:00 (منذ 2026-11-20) |
| 14  | الجاهزية للتقديم                 | لم تبدأ                              |

## الأساس

| البند    | القيمة                                                                                 |
| -------- | -------------------------------------------------------------------------------------- |
| الفرع    | `arabic`                                                                               |
| مبني على | `upstream/main` عند `abedeac9245e4bc9ef0f5fb6dc97a4936769145c`                         |
| ملاحظة    | الطلب `#37893` دُمج في الأصل يوم 2026-11-18 (`055b44919`)، فلم نعد نحتاج البناء على فرعه |

## التغطية

| التطبيق    | المترجم       |
| ---------- | ------------- |
| الويب      | `11903/11903` |
| سطح المكتب | `178/178`     |

## الاتجاه

| البند                   | القيمة                                                    |
| ----------------------- | --------------------------------------------------------- |
| مواضع الاتجاه الثابت قبل | `798`                                                     |
| مواضع الاتجاه الثابت بعد | `162`، أغلبها مقصود أو مقرون بمقابل للعربية               |
| الإنجليزية               | مطابقة لما قبل الإصلاح في اللقطات العشر                     |
| الإيداعات                | `401703b2d7` · `363d87f0ac` · `022dc81cd7` · `f4c79a3166` |

اختباران يفشلان قبل تعديلاتنا وبعدها: `AttachmentFilePreview.browser.test.tsx` (قياس ارتفاع) و`VoiceSettingsPanel.browser.test.tsx` (حالتا `loads relay models`).

## الدفعات للأصل

| الدفعة                        | الحالة                     |
| ----------------------------- | -------------------------- |
| 0 — تعليق على النقاش `#37962` | نُشر 2026-11-18 21:58 UTC   |
| 1 — العربية للويب وسطح المكتب | تنتظر طلبًا صريحًا من الفريق |
| 2 — إصلاحات الاتجاه             | تنتظر طلبًا صريحًا من الفريق |
| 3 — الجوال                    | خارج المرحلة الأولى         |
| 4 — الموقع التسويقي           | خارج المرحلة الأولى         |

### إصلاحات خلل مرشّحة للتقديم (لا تحتاج موافقة مسبقة)

| الالتزام      | الخلل                                                                          |
| ------------ | ------------------------------------------------------------------------------ |
| `812ff97055` | `vp run i18n:check` يفشل دائمًا على ويندوز لأنه يشغّل ملف `gt` دون وسيط `cmd.exe` |

## مهلة الرد

نُشر تعليقنا يوم 2026-11-18 الساعة 21:58 UTC، وتنتهي المهلة يوم 2026-12-02.
إن لم يرد الفريق حتى ذلك اليوم نعود إلى المالك ليقرر الخطوة التالية.

رابط التعليق:
https://github.com/pingdotgg/t3code/discussions/37962#discussioncomment-19719468

## آخر مزامنة

- التاريخ: 2026-12-27
- الهدف: `upstream/main` عند `a0a80c4911dea906ad5568e980908c652955c58c`
- عدد المفاتيح الجديدة بلا ترجمة: 21
- الأيام الباقية من مهلة الرد: -25
- ملاحظات الفاحص: 29

أول 20 ملاحظة (التطبيق والمفتاح والقاعدة):

- `web:f8f6f073d678ce29` — untranslated
- `web:89070b90c828c15d` — bidi-isolate
- `web:89070b90c828c15d` — untranslated
- `web:2241e48a05295b69` — bidi-isolate
- `web:2241e48a05295b69` — untranslated
- `web:c0d96bfefa386713` — plural-forms
- `web:c0d96bfefa386713` — bidi-isolate
- `web:c0d96bfefa386713` — untranslated
- `web:47941cb21442b684` — plural-forms
- `web:47941cb21442b684` — untranslated
- `web:850ba6fd38377f70` — untranslated
- `web:5c77c39ac18de9b7` — plural-forms
- `web:5c77c39ac18de9b7` — untranslated
- `web:8d57cc63381c466a` — plural-forms
- `web:8d57cc63381c466a` — untranslated
- `web:5a7a9cc6bf56f8b1` — untranslated
- `web:f9f76d8292350d09` — untranslated
- `web:f644a73f0a47810d` — untranslated
- `web:0408f69f10dfe816` — untranslated
- `web:7e11663d5385e332` — untranslated

المفاتيح (المفتاح والنص الإنجليزي):

- `web:f8f6f073d678ce29` — "Checkpoint skipped: over 256 MB of new data in a project folder. Its changes in this turn can't be shown as a diff, and a rewind may not restore it. To save checkpoints again, add large build or cache folders to .gitignore."
- `web:89070b90c828c15d` — [["changeRequest"]," #",["number"]," already merged"]
- `web:2241e48a05295b69` — [["changeRequest"]," #",["number"]," already closed"]
- `web:c0d96bfefa386713` — [["watching","plural",{"one":["Watching ",["watching"]," pull request, ",["unwatched"]," not watched"],"other":["Watching ",["watching"]," pull requests, ",["unwatched"]," not watched"]}]]
- `web:47941cb21442b684` — [["count","plural",{"one":["Did not watch ",["count"]," pull request"],"other":["Did not watch ",["count"]," pull requests"]}]]
- `web:850ba6fd38377f70` — "Could not stop sharing"
- `web:5c77c39ac18de9b7` — [["count","plural",{"one":["Tried to change ",["count"]," file"],"other":["Tried to change ",["count"]," files"]}]]
- `web:8d57cc63381c466a` — [["count","plural",{"one":["Tried to run ",["count"]," command"],"other":["Tried to run ",["count"]," commands"]}]]
- `web:5a7a9cc6bf56f8b1` — "Agents here can then launch, message and wait on threads on each machine you pick. Each appears under Clients in that machine's Sharing & access, where it can be revoked."
- `web:f9f76d8292350d09` — "Agents here can then launch, message and wait on threads there. It appears under Clients in that environment's Sharing & access, where it can be revoked."
- `web:f644a73f0a47810d` — "New threads use the current thread’s model or your last pick, then the model shown here. Projects can override this."
- `web:0408f69f10dfe816` — "This machine could not look up the latest version. A newer one may be out."
- `web:7e11663d5385e332` — "Shared threads"
- `web:7281db75fc850ed0` — "guest link stop sharing revoke end access"
- `web:4e571ddcd370f1fc` — "Unload now"
- `web:8d657deca274c0d6` — "Fold short subagent and pull request updates once a newer reply replaces them. Expand the work duration to see them again."
- `web:344b046f45cf423f` — "Fold background updates"
- `web:d5bb83c5a9dc2b6a` — "beta collapse hide subagent review pull request watch status replies chat"
- `web:0f50fb9f56cfb67d` — "Create a link on a machine: Settings → Sharing & access → Clients → Create link, then paste its code here."
- `web:2dda864ac26b7a41` — ["Create a link on ",{"i":1,"v":"v"},": Settings → Sharing & access → Clients → Create link, then paste its code here."]
- `web:b69a52f49e86a2bd` — ["Could not check for provider updates: ",["machines"]]

## طريقة التشغيل والفحص على هذا الجهاز

```bash
# vp from https://vite.plus
vp run dev --home-dir "$PWD/.t3" --no-seed
```

رابط الدخول لا يُطبع في المخرجات. يُستخرج بأمر منفصل والخادم يعمل:

```bash
node apps/server/src/bin.ts pair --base-dir "$PWD/.t3" --ttl 30m
```

فحص الترجمة: `vp run i18n:check` يعمل على ويندوز بعد الالتزام `812ff97055`.

فحص النوع الموجّه: `vp run --filter @t3tools/client-runtime typecheck` ينتهي بلا أخطاء (اقتراحات فقط).

## التحقق الشامل (المهمة 11)

| الفحص                    | النتيجة                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| اختبارات سكربتات التعريب | `32/32`                                                                                                                                         |
| فاحص الملف العربي        | سطح المكتب `101` سليم؛ الويب `9641` سليم (`20` مفتاحًا في `keep-english.json` للوحدات وأسماء المنتجات، منها `18` بنص لاتيني مطابق للإنجليزية عمدًا) |
| `i18n:check`             | ينجح بعد إصلاح `65f766d5c5`                                                                                                                      |
| `check:changed`          | التنسيق والتدقيق والأنواع سليمة؛ فشل اختباران بانتهاء المهلة تحت الحِمل ونجحا منفردَين، و`VoiceSettingsPanel` يفشل في الأصل أيضًا                    |
| صيغ الجمع                | `406` رسالة، كلها بالصيغ الست، وتظهر صحيحة عند `0` و`1` و`2` و`3` و`11` و`100`                                                                  |
| الأرقام                   | لا رقم هندي في المحادثة والاستخدام وطلبات السحب والمشكلات و`15` صفحة إعدادات                                                                       |
| مسار وفرع وسط جملة عربية | مقروءان وترتيب الجملة سليم                                                                                                                      |
| سطح المكتب على ويندوز    | الواجهة عربية من اليمين، وأزرار النافذة تنتقل لليسار بلا تداخل                                                                                   |

إصلاحات المهمة 11: `65f766d5c5` (جملة «الصفحة غير موجودة» عادت لمفتاحها المترجم)، `ed9fe5d0a1` (رسائل الخادم الإنجليزية في سجل العمل تتبع اتجاهها فلا تنتقل نقطتها)، `a35b98feb7` (سهما الرجوع والتقدم في سطح المكتب ينقلبان).

مراجعة اللقطات المستقلة (Fable): عيبان مانعان و10 للإصلاح و8 صغيرة. أُصلح المانعان وسبعة: `92c874c5a0` (شريط الطرفية، شرط الاختصار، الأرقام مع وحداتها، الساعات، اسم الفرع الأساسي، سهم ملف الفروق، سطر التفاصيل) و`fc57aa009c` («تنطبق إعدادات» بدل «جارٍ تطبيق إعدادات»).

باقٍ عمدًا:

- نصوص إنجليزية في بطاقات التشخيص (`processes`، `observed`، `HEALTHY`، `unknown`): لم يلفّها الأصل للترجمة، والمواصفة لا تلفّ نصوصًا بنفسها.
- `SnapShots`: اسم ميزة في المنتج.
- الملاحظات الصغيرة الثماني (ترتيب `+N -M`، «معطّل»، كسر `T3 Code` بين سطرين، «بحث» مقابل «ابحث»...): تُعرض على المالك.

اللقطات النهائية: `.arabic-work/shots/ar-final/` و`.arabic-work/shots/t11/`. تقرير المراجعة: `.arabic-work/t11-fable-review.md`. نصوص مراجعة المالك: `.arabic-work/owner-review.md`.

## ما لم يُتحقق منه

- **قائمة سطح المكتب العلوية:** لا تظهر على ويندوز في هذا البرنامج، فلم تُرَ بالعين. نصوصها مترجمة كلها (`101/101`)، وتظهر على `macOS` فقط.
- **تطبيق الجوال:** لا عربية فيه بعد في نسختنا، فلم يُفحص. لقطة «عرض الهاتف» هي الويب بعرض ضيق.
- **صفحة طلبات السحب بمحتوى:** لا حساب `GitHub` متصل في بيانات التجربة، فظهرت الصفحة في حالة التحميل فقط.
- **مفاتيح الأسهم في شجرة الملفات:** لا اختبار لها في المشروع، ولم تُجرَّب يدويًا. اختبارات قائمة مستوى التفكير والصلاحيات نجحت (`8/8`).
- **اختبارات تفشل قبل تعديلاتنا وبعدها:** `AttachmentFilePreview.browser.test.tsx` (قياس ارتفاع) و`VoiceSettingsPanel.browser.test.tsx` (حالتا `loads relay models`).
- **شريط التنقل المصغّر في المحادثة:** عُكس اتجاهه بعد المراجعة الشاملة، لكنه لا يظهر إلا في المحادثات الطويلة، فلم يُرَ بالعين بعد الإصلاح.
- **نصوص يكتبها الخادم:** مثل «أُلغي لأن الخادم أُعيد تشغيله» تبقى بالإنجليزية في كل اللغات. هذا حدّ معروف في الأصل منذ الطلب `#37893`، لا نقص في ترجمتنا.

## المراجعة الشاملة للفرع (2026-11-19)

- لا عيب مانع. أُصلح عيبان: عودة نص «مقابل الفرع» إلى صيغته الأصلية حتى لا يتغيّر العرض الإنجليزي، وعكس شريط التنقل المصغّر.
- أُصلحت ملاحظتان صغيرتان: الرسم البياني في صفحة الاستهلاك يبقى من اليسار إلى اليمين، وسطر استيراد أُعيد كما كان.
- يُذكر في وصف الدفعة الأولى: الجوال غير مشمول، وفرض الأرقام اللاتينية يسري على كل اللغات.
- ملفات `docs/arabic/` و`scripts/arabic/` وإصلاح `i18n-check.ts` لويندوز لا تدخل الدفعتين.
