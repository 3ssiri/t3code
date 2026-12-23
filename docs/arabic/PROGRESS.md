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
| الويب      | `11450/11450` |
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

- التاريخ: 2026-12-23
- الهدف: `upstream/main` عند `c1810b1ca0942f4b180041f06304dfb3dd1a951d`
- عدد المفاتيح الجديدة بلا ترجمة: 140
- الأيام الباقية من مهلة الرد: -21
- ملاحظات الفاحص: 175

أول 20 ملاحظة (التطبيق والمفتاح والقاعدة):

- `web:c11300489c517d29` — untranslated
- `web:4c8fdccc2aa47bd4` — untranslated
- `web:8adcfd90f83553fa` — untranslated
- `web:e7a5f92008d567ce` — untranslated
- `web:aa8cc502f57e502a` — untranslated
- `web:a94333217d0fcbd4` — untranslated
- `web:77ce0bd6f40f4c08` — untranslated
- `web:ea8581ebb8f9741b` — untranslated
- `web:053e2daa6d09b84c` — untranslated
- `web:d0ac7748c5bef346` — bidi-isolate
- `web:d0ac7748c5bef346` — untranslated
- `web:654df89ca5d0cb31` — untranslated
- `web:b29ec552c308203a` — untranslated
- `web:4f168b63675a02e1` — untranslated
- `web:cbf47c59b0ae22c4` — untranslated
- `web:a41f942a5d5544d7` — untranslated
- `web:c7b3ae5f93e6f973` — untranslated
- `web:e68dd637d9cfef4e` — untranslated
- `web:ebdbdde697bb064d` — untranslated
- `web:8fe865d8891b046f` — untranslated

المفاتيح (المفتاح والنص الإنجليزي):

- `web:c11300489c517d29` — "T3 Code already has a server with this name."
- `web:4c8fdccc2aa47bd4` — "Use lowercase letters, digits, - and _, starting with a letter."
- `web:8adcfd90f83553fa` — "Enter the command that starts the server."
- `web:e7a5f92008d567ce` — "Enter the server's URL."
- `web:aa8cc502f57e502a` — "Enter an http:// or https:// URL."
- `web:a94333217d0fcbd4` — "Enter the client ID you registered."
- `web:77ce0bd6f40f4c08` — "Give it a name without spaces."
- `web:ea8581ebb8f9741b` — "This name is already used above."
- `web:053e2daa6d09b84c` — "Enter a value, or remove it."
- `web:d0ac7748c5bef346` — ["Write ",["reference"]," to read a value from the environment's variables instead of saving it here."]
- `web:654df89ca5d0cb31` — "Agents in T3 Code will stop loading this server. The original config stays in place. You can turn it back on under Found in your agents."
- `web:b29ec552c308203a` — "T3 Code signs out unless another configuration uses this sign-in."
- `web:4f168b63675a02e1` — "Agents stop getting it from T3 Code."
- `web:cbf47c59b0ae22c4` — "Signed in"
- `web:a41f942a5d5544d7` — "Needs sign-in"
- `web:c7b3ae5f93e6f973` — "Other servers"
- `web:e68dd637d9cfef4e` — "The MCP gateway is off, so you can't sign in here."
- `web:ebdbdde697bb064d` — "The MCP gateway is off, so agents don't use these sign-ins."
- `web:8fe865d8891b046f` — "The MCP gateway is off. Turn it on in Labs to use sign-ins here."
- `web:2aabcddd7a2b2a6b` — ["'",["name"],"' exceeds the ",["limit"]," MB attachment limit over T3 Connect. Connect over LAN or Tailscale to attach files up to ",["directLimit"]," GB."]
- `web:41bbc658cf19dbe0` — ["'",["name"],"' exceeds the ",["limit"]," MB attachment limit on this connection. Connect over LAN or Tailscale to attach files up to ",["directLimit"]," GB."]
- `web:dcc0fd24f848fc86` — "Off"
- `web:990b6a78dc878559` — "Minimal"
- `web:d4c47b2921ebb786` — "Full"
- `web:928306326d4ebe04` — "Sends no usage data, error reports or diagnostics."
- `web:e2975947d89f00fb` — "Sends basic usage data, such as the providers and models you use."
- `web:22f223ff60f70712` — "Also sends error reports, performance data and custom model names."
- `web:501567d807c92c56` — "T3 Code is open source. Telemetry tells us how many people use it and which providers and models they use."
- `web:24d9cbd49d4a3685` — "The connection dropped before this finished."
- `web:4250f1bc9600c13a` — "No file at that path matches a supported model variant that is not installed yet."
- `web:b703a07bf0c84227` — "Copy file"
- `web:263afa19a3ef31de` — [["attempt","plural",{"one":["Provider recovered (",["progress"]," retry)"],"other":["Provider recovered (",["progress"]," retries)"]}]]
- `web:52d574b7f1eaf3ce` — [["attempt","plural",{"one":["Usage limit reached after ",["progress"]," retry"],"other":["Usage limit reached after ",["progress"]," retries"]}]]
- `web:a0b431fe56ba143a` — [["attempt","plural",{"one":["Provider error after ",["progress"]," retry"],"other":["Provider error after ",["progress"]," retries"]}]]
- `web:da7eaac788ee189c` — ["Forked from ",["title"]]
- `web:9387a8ef7971f6fa` — ["Started by ",["title"]]
- `web:b0cfab8608b4fb40` — ["Open workflow run: ",["title"]]
- `web:06833c1a3d034eac` — "Source thread"
- `web:9238b273e323d140` — "Failed to undo snooze"
- `web:4c0c891c91aca1dd` — "Could not mark thread unread"
- `web:6bb3737f6cec520c` — ["On a device already connected to this environment, open Settings → Sharing & access and approve the code. Or run"," ",{"t":"code","i":1,"c":["t3 auth connect-device approve ",{"i":2,"v":"v"}]}," ","on the environment's machine. Then reload this page."]
- `web:b2df1f5aabfaddb7` — "Add to message"
- `web:27418c5d14b935cf` — "Use letters, digits and underscores, starting with a letter or underscore."
- `web:706af922fb7e59d9` — "This message already has a key with that name."
- `web:cabc718fa1a5c436` — "Value"
- `web:34aabf4a37fed1e5` — "Add a secret"
- `web:40adb5cd08074f76` — "Output truncated"
- `web:08f051faff6541de` — "Copy log path"
- `web:6b9a9acebe42c1e4` — "Attach"
- `web:e5c66582b2bd9e12` — "Attach files or a secret"
- `web:faa1b39d65f7cb62` — "Secret…"
- `web:ef739f0494c3851b` — ["Open thread ",["title"]]
- `web:d888e308d64709c6` — "Open parent agent on a linked environment"
- `web:dd551f89d570c20b` — "Open original thread"
- `web:c200964be0b383bb` — "Stopped before the agent confirmed reading this. It may not have been delivered."
- `web:70e007bc58648755` — "Cancelled"
- `web:0aee0f02b1b40ceb` — [{"t":"span","i":1,"c":"answered by"}," ",{"i":2,"v":"v"}]
- `web:1ab7245a1a413ac2` — "Context merged back. Your next message will include it."
- `web:d081e3732b61a373` — "Add a key or password, kept out of chat"
- `web:9e0d01a5e08c6f0a` — "This line is too long for screen readers. Disable line wrapping to read it."
- `web:09f1f528b665c4e2` — [["count","plural",{"one":["[blob: ",["count"]," byte]"],"other":["[blob: ",["count"]," bytes]"]}]]
- `web:8251def45cd3f5ad` — "Open in panel"
- `web:f05f9e7ce750bfdf` — [["path"]," changed on disk while you were editing. Open it again to choose which version to keep."]
- `web:354e20c203638cd8` — "Downloading file…"
- `web:11ac2059c450348e` — "You can paste it when the download finishes."
- `web:21394636104a9b95` — "Copying file…"
- `web:eeb78eea8e8a26a5` — [["hidden","plural",{"other":[["hidden"]," hidden"]}]]
- `web:cde589a75b36d8bb` — "File copied"
- `web:aed6bdfce1106a08` — "The file could not be saved on this computer. Check its free disk space."
- `web:da747dbbf25cb77b` — ["Not changed: ",["names"],"."]
- `web:eaedd21a082e28dd` — ["T3 Code collects pseudonymous product usage data to improve the app. To change the level or turn it off, open Settings. For details, see the"," ",{"t":"a","i":1,"c":"privacy policy"},"."]
- `web:4b385e7de73cb88a` — [["count","plural",{"one":[["count"],"+ files"],"other":[["count"],"+ files"]}]]
- `web:dce58d50fa8b38e9` — "Previously approved"
- `web:183ff20025514abd` — [["count","plural",{"one":[["count"]," ",["terms","select",{"cr":"change requests","mr":"merge requests","other":"pull requests"}]," chained by base branch."],"other":[["count"]," ",["terms","select",{"cr":"change requests","mr":"merge requests","other":"pull requests"}]," chained by base branch."]}]]
- `web:f81210ecb91f54fd` — "Only this machine can connect, plus your own devices when T3 Connect is on."
- `web:26cd67453faa971d` — "T3 Code handles HTTP MCP sign-in. Sign in again here if you signed in elsewhere. Once T3 Code knows the tools, Claude starts command servers on first use. To start a server every session, use Settings → Tools. Changes apply when the agent restarts."
- `web:770555c758a61386` — "Permanently delete tool calls and reasoning after a subagent is idle for 2 days or another thread for 30 days, and long tool input and output from before a compaction after 2 days. Messages and answers stay. Runs only when the database is over 1 GiB."
- `web:5d4bc25be26e6736` — "Delete old tool calls"
- `web:438623164fe8ee89` — "These are EXPERIMENTAL features."
- `web:4ce090096269a1dc` — "Things here can break, change and disappear at any point"
- `web:95b576909ec269d0` — ["Scheduled by"," ",{"i":1,"v":"v"}]
- `web:652e3e4292197762` — "Only when a thread needs you"
- `web:fef3b2a44c4bbc0f` — "Open file links in"
- `web:63d8ab81051a8bf2` — "Privacy & telemetry"
- `web:43101688c1b8ad39` — "File links"
- `web:f1cf825eb937c677` — "Where a click on a file in the chat opens it. The dialog leaves the side panel as it is."
- `web:39e88767c80a4321` — "Reset where file links open to default"
- `web:50abca311e4884c6` — "Dialog"
- `web:80a5a5cada75eaa6` — "Approvals, questions and failures. Finished turns stay quiet."
- `web:fd95adc37a0f38d4` — "Dialog"
- `web:38b45c3faaa2f21d` — ["Locked by ",["source"]]
- `web:7f88501bdc37dd74` — "Older version"
- `web:91918dfbe73ab070` — "Paused until its login shell answers"
- `web:97f824a265ee1e18` — "Telemetry is off on this computer."
- `web:6cbc054cf15f1091` — "Turn telemetry off?"
- `web:c80d8d0fee52ffa6` — ["Use ",["level"]," telemetry?"]
- `web:f9a8bf7a0e75f97a` — ["Applies to: ",["names"],"."]
- `web:688280f8a1e75025` — "Turn off"
- `web:0ee7299e06421f87` — ["Use ",["level"]]
- `web:2521a9e6a981eb30` — "Telemetry level"
- `web:5fbc215fa4304404` — "Also send more from"
- `web:22b99825e8a1eb24` — "Learn more"
- `web:16d979b18d797ea4` — "Apply everywhere"
- `web:e3dc3aec2178d44a` — "Start with every Claude session"
- `web:500ee9f256ddaf2f` — "Untrusted certificate"
- `web:75bda118b81be0be` — "T3 Code couldn't verify the MCP server's TLS certificate when checking for sign-in. If you use a private CA, set NODE_EXTRA_CA_CERTS to its PEM file and restart the T3 Code server."
- `web:ad480c858a398334` — "Runs on this machine."
- `web:b7a7f16b7321aaf2` — "sorry"
- `web:058e1fec997e39e2` — "beta database size disk storage cleanup retention tool output reasoning"
- `web:0aa70bdc67e51816` — "notification sound quiet completion finished approval input failure"
- `web:6cb68f069d92ec24` — "Telemetry"
- `web:5d54f2709400fd46` — "privacy analytics usage data tracking opt out diagnostics crash reports off minimal full"
- `web:9c14669e3cb7e075` — "click file path chip preview dialog popup modal right panel side panel"
- `web:49a7a4ee4cebf518` — "Model mappings cannot form a cycle."
- `web:479fd7841e2bcf7c` — [["field"]," is required."]
- `web:c3de9d2c72180c5a` — [["count","plural",{"=1":[["target"]," maps this model. Remove it from \"Apply to\" or clear its mapping first."],"other":[["target"]," map this model. Remove them from \"Apply to\" or clear their mappings first."]}]]
- `web:76d971e4bb0bb02c` — "The T3 Connect sign-in did not load."
- `web:55253b2649fa3c7a` — "This device's T3 Connect sign-in did not load"
- `web:c2ab471c74abf17c` — "Reload or restart T3 Code on this device."
- `web:9e2a4250338e7b0b` — "If it still does not load, sign in to T3 Connect again in Settings."
- `web:b32762d16cdfa7a3` — "T3 Connect sign-in did not load"
- `web:1ac67990326d3510` — ["Reload to reconnect ",["environment"],"."]
- `web:8d152cc8a5489b5d` — "Value"
- `web:9f42ea1a264a99bd` — ["Opened ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:dd64ea6549b72a54` — ["Closed ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:0ae5631a48a3f69f` — ["Updated ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:9da2c420fd6b4f71` — ["Requested ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:6788f89a9d8b676d` — ["asked ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:82db057fe2984d62` — ["answered ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:87b26e723e2264c4` — ["by you, ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:f1acf6250b2122a1` — ["by ",["who"],", ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:0423fedc1a75d222` — [["workflow"]," · started ",["unit","select",{"hours":[["count"],"h ago"],"minutes":[["count"],"m ago"],"now":"just now","other":[["count"],"d ago"]}]]
- `web:945d51eefb352167` — "A guest sent this thread a message. Review it before snoozing the thread."
- `web:1e7db752035af50b` — "This thread is still starting a turn. Try again once it's running."
- `web:0a3aced20df43c2c` — "Add machine to T3 Connect?"
- `web:a45e9ac0fee48bf8` — "Review"
- `web:c92bbabf1eecd3d7` — "T3 Connect join requests"
- `web:af82430ae1f4707a` — "Show a notification when a machine asks to join. Dismissing or rejecting a request silences new notifications for 24 hours."
- `web:01a419e11bbdf6df` — "Add machine"
- `web:db97f5806fa2df30` — "Reported name"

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
