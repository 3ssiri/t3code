# تقدّم تعريب T3 Code

آخر تحديث: 2026-12-17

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
| الويب      | `11388/11388` |
| سطح المكتب | `173/173`     |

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

- التاريخ: 2026-12-20
- الهدف: `upstream/main` عند `6bdb7f014ad99045c795ad04a407ac1945f5c4c0`
- عدد المفاتيح الجديدة بلا ترجمة: 67
- الأيام الباقية من مهلة الرد: -18
- ملاحظات الفاحص: 82

أول 20 ملاحظة (التطبيق والمفتاح والقاعدة):

- `web:d6064ab3de2ceb9b` — untranslated
- `web:95f6e6eb39eb739a` — untranslated
- `web:5862b59a59f2ffb3` — untranslated
- `web:b4761d662bed1fc9` — untranslated
- `web:9934be8a15d616f3` — bidi-isolate
- `web:9934be8a15d616f3` — untranslated
- `web:2f138fe15b316411` — untranslated
- `web:055d31a92a3431ab` — bidi-isolate
- `web:2c9a9539e606d4fd` — untranslated
- `web:7bac7ac07f4f49f6` — plural-forms
- `web:7bac7ac07f4f49f6` — untranslated
- `web:d6c1accd646153b4` — untranslated
- `web:f375755981ab2e2b` — untranslated
- `web:32137d14e14a2f21` — untranslated
- `web:107939c6a1f8b95e` — untranslated
- `web:ceb38970ff933095` — untranslated
- `web:6f4555929091e289` — untranslated
- `web:c26bcadea290b1d5` — bidi-isolate
- `web:c26bcadea290b1d5` — untranslated
- `web:34cd7ecdba15034c` — untranslated

المفاتيح (المفتاح والنص الإنجليزي):

- `web:d6064ab3de2ceb9b` — "Forget this send attempt?"
- `web:95f6e6eb39eb739a` — "Delivery is unconfirmed. The original message may still arrive."
- `web:5862b59a59f2ffb3` — "Your draft will stay here. If you forget this attempt, sending again starts a separate side chat."
- `web:b4761d662bed1fc9` — "Cannot fork from the last response."
- `web:9934be8a15d616f3` — [["amount"]," (partial)"]
- `web:2f138fe15b316411` — "Loading totals"
- `web:055d31a92a3431ab` — [["projects"]," · ",["environments"]]
- `web:2c9a9539e606d4fd` — "No threads in the selected environments"
- `web:7bac7ac07f4f49f6` — [["count","plural",{"one":["Unpin ",["count"]," thread?"],"other":["Unpin ",["count"]," threads?"]}]]
- `web:d6c1accd646153b4` — "This will move these threads out of your pinned section."
- `web:f375755981ab2e2b` — "Resolve duplicate key names before sending."
- `web:32137d14e14a2f21` — "Secure or remove pending keys before sending."
- `web:107939c6a1f8b95e` — "This answer requires a selection. Review the pasted keys in your draft after answering."
- `web:ceb38970ff933095` — "Could not secure all keys. Try again."
- `web:6f4555929091e289` — "Secure key"
- `web:c26bcadea290b1d5` — ["Secure all (",["count"],")"]
- `web:34cd7ecdba15034c` — "Context compacted"
- `web:6e66ea25a61c51a4` — ["(",{"i":1,"v":"v"},{"t":"ArrowRightIcon","i":2},{"i":3,"v":"v"}," tokens)"]
- `web:e899a947a2091ee6` — "Key name"
- `web:0754bbb9be3c7dbc` — "Paste as is"
- `web:9b20df3e21a3d401` — "Rename"
- `web:8cbef9d49220e19b` — "Duplicate key name"
- `web:8322e484448eb9c1` — "Replace existing"
- `web:fe7cbb7c366db384` — "The full key will appear in your draft and chat history if you send it."
- `web:08e4f118ba567126` — "Waiting to retry"
- `web:18617c48ad63b6fb` — "Fork from the last response"
- `web:fca93266dde179b4` — "Secure or remove pending keys before stashing."
- `web:fd0322cdd77dacec` — "Preparing file download…"
- `web:04251538afa1eaf4` — "Owner"
- `web:ddadb39f4b251309` — [["count"],"+ files"]
- `web:45b09710cf223ed7` — "Hide detected emails, IP addresses and API keys on screen. Some details may still be visible. Sent and copied text stays unchanged."
- `web:a81738c75c1f0847` — "Broadcast mode"
- `web:2b918a120ee107fa` — "streaming screen sharing privacy secrets"
- `web:fa6555b0b7d0ae5c` — ["Run T3 Code's CLI as `t3` from any terminal in WSL (",["distro"],")."]
- `web:985671631c3dd1db` — ["Installed in WSL (",["distro"],") at ",["path"],". Open a new WSL terminal to use it."]
- `web:b5de56eab5cea1d8` — ["Installed in WSL (",["distro"],") at ",["path"],", which is not on your PATH yet. Add its folder to your PATH to run `t3`."]
- `web:7baeba88b961ec4c` — "Environment-wide setting. Select All projects to change it."
- `web:613ad09677b05c45` — "Environment-wide setting. Select All projects to change it."
- `web:6595ad358d877e28` — "Filter environments"
- `web:c626556267b04869` — "Dictation wasn’t sent. Secure or remove the keys in the original draft, then send again."
- `web:b782e83d7a9d58a7` — "Use one right panel width in every thread. When off, each thread keeps its own width."
- `web:73002d07c97d5cdf` — "Reset shared panel width to default"
- `web:7617d40445b3d64c` — "Use the same right panel width in every thread"
- `web:1774ab1bf4f8947d` — "Shared panel width"
- `web:0a29678f5952bd2d` — "right side panel diff changes browser resize size every all threads"
- `web:ecc1823f3b7b99dc` — [["label"]," account for ",["owner"]," on ",["host"]]
- `web:371d90deafc56de4` — [["label"]," account for ",["repository"]," on ",["host"]]
- `web:54603e12d94d2b7d` — [["label"]," account · ",["environment"]]
- `web:d9d03bb9f1e156ab` — [["label"]," account"]
- `web:639231705b9eebf8` — "The chosen login is no longer signed in, so the default account is used."
- `web:cdea84304882e4b6` — ["The login pull requests in ",["repository"]," are read and written as. Default follows the ",["owner"]," owner in Source control settings."]
- `web:a21254b9f28477f8` — [["label"]," account for ",["repository"]]
- `web:ee6b90e6f14ca6b5` — ["Default (",{"t":"RedactedLogin","i":1},")"]
- `web:affaa9baf4210546` — "Default"
- `web:9074ac3bf0bf490a` — ["This login is no longer signed in, so ",{"i":1,"v":"v"}," uses the default account."]
- `web:4e1b110c75783939` — "Clear override"
- `web:8c55d525001ecbb6` — "Repository owners"
- `web:4e15e440ba9dc3f5` — "Repositories"
- `web:3835b3c7433ed636` — [["variable"]," is set on the server, so it overrides this choice until it is unset."]
- `web:aaa9c9ba42349d8f` — ["Remove override for ",["name"]]
- `web:a53fb5c2c4ea1862` — "Default account"
- `web:db7510b9fd01d062` — "Overrides"
- `web:4b0d04596075e4c8` — "Every repository uses the default account. Add an override to use another login for one owner or repository."
- `web:1c62629150f90c20` — "All of this owner's repositories"
- `web:d474542c17ada902` — "Add override"
- `web:8077d6efcae6cf94` — "Loading issues"
- `web:cd87cdd348f8dc82` — "Could not load issues"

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
