# تقدّم تعريب T3 Code

آخر تحديث: 2026-12-23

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
| الويب      | `11535/11535` |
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

- التاريخ: 2026-12-24
- الهدف: `upstream/main` عند `282d2b425be5b7bb286005e167fdec107ae332c9`
- عدد المفاتيح الجديدة بلا ترجمة: 176
- مهلة الرد: لم تبدأ (لم يُنشر التعليق بعد).
- ملاحظات الفاحص: 251

أول 20 ملاحظة (التطبيق والمفتاح والقاعدة):

- `web:aba00bc39c08e837` — bidi-isolate
- `web:aba00bc39c08e837` — untranslated
- `web:6b938dd7b55e7e27` — bidi-isolate
- `web:6b938dd7b55e7e27` — untranslated
- `web:178bd873eaeb52d1` — untranslated
- `web:bb037186150844ec` — untranslated
- `web:02e51bc910b0155a` — untranslated
- `web:bf4c74081225126d` — untranslated
- `web:737cf82c622fa96f` — untranslated
- `web:e9f136dec180ee7a` — untranslated
- `web:91472d01d2cbe260` — untranslated
- `web:a08fa7fae2c83e8c` — untranslated
- `web:a1dd2ca7b02c0f85` — untranslated
- `web:281495af8cfb8c0b` — untranslated
- `web:2cc08647bf57a097` — plural-forms
- `web:2cc08647bf57a097` — untranslated
- `web:934dbff92115ad4d` — untranslated
- `web:9d4d6599f0fad84d` — untranslated
- `web:be76cdbc306079a9` — bidi-isolate
- `web:be76cdbc306079a9` — untranslated

المفاتيح (المفتاح والنص الإنجليزي):

- `web:aba00bc39c08e837` — ["Already added on ",["environments"]]
- `web:6b938dd7b55e7e27` — ["Not available on ",["environments"]]
- `web:178bd873eaeb52d1` — "On"
- `web:bb037186150844ec` — "Off"
- `web:02e51bc910b0155a` — "Every agent in this environment gets it."
- `web:bf4c74081225126d` — "Only agents working in this project get it."
- `web:737cf82c622fa96f` — "Start with every Claude session"
- `web:e9f136dec180ee7a` — "Claude otherwise starts it the first time it uses one of its tools. Turn this on for a server that watches files or opens a port."
- `web:91472d01d2cbe260` — "Enter the client secret again. It stays on the environment that has it."
- `web:a08fa7fae2c83e8c` — "Codex with your ChatGPT subscription"
- `web:a1dd2ca7b02c0f85` — "ACP Registry"
- `web:281495af8cfb8c0b` — "Search agents that speak the Agent Client Protocol"
- `web:2cc08647bf57a097` — [["count","plural",{"one":[["count"]," environment"],"other":[["count"]," environments"]}]]
- `web:934dbff92115ad4d` — "These are in the agents' own configs, which T3 Code never changes."
- `web:9d4d6599f0fad84d` — "Turning it off for an environment stops Claude and Codex from loading it there. Other agents still do."
- `web:be76cdbc306079a9` — ["The MCP gateway is off on ",["environments"],", so sign-ins aren't used there."]
- `web:8deba54eb5e045d1` — "Couldn't read your agents' configs"
- `web:01d3bf21b276a7dc` — "Couldn't check your MCP servers"
- `web:fa08b2e229482baf` — ["It stays on: ",["environments"]]
- `web:3a5b4b9346aff588` — "The MCP gateway is off, so you can't sign in here and agents don't use these sign-ins."
- `web:1c4e7e2f24933ff0` — ["T3 Code on ",["host"]," returned an error"]
- `web:4f2ace4d4e73132b` — ["Retry. If it keeps failing, restart T3 Code on ",["host"],"."]
- `web:559fd34749ff5eb2` — ["If that doesn't help, copy the diagnostics and check T3 Code's log on ",["host"]," for the trace ID."]
- `web:e284e166130fb6fb` — "Choose at least one environment."
- `web:c8b24d4dfd6623cf` — "Not connected. The last save may have reached it."
- `web:846d77f0e8c8d837` — "The details stay the same until every chosen environment has them. Edit them afterwards."
- `web:c68c3eb6b02115cb` — "The last save may have reached an environment that isn't connected. Untick it to change the details."
- `web:76533165ad41b82e` — ["Can't save yet on: ",["environments"]]
- `web:1019f7f4e0084b01` — "Discard changes?"
- `web:93ba9bd4e6aea7c1` — "Your unsaved changes will be lost."
- `web:30276660969a337e` — "Keep editing"
- `web:8e4a0116a2538d46` — [["hidden","plural",{"one":[["hidden"]," hidden"],"other":[["hidden"]," hidden"]}]]
- `web:7e8b2685127adcda` — [["provider"]," isn't installed. You can add it now, and it works once it is."]
- `web:d413fdd7f41e0e04` — [["provider"]," isn't installed on ",["environments"],". You can install it there when you sign in."]
- `web:3be8ce79df0ae6b8` — [["provider"]," isn't installed on ",["environments"],". You can add it now, and it works there once it is."]
- `web:aa30d8b44a042e51` — ["T3 Code checks whether ",["provider"]," is installed once you add it."]
- `web:50a7509fbd1ffd51` — "Close while it's being added?"
- `web:aa2eaad62af67d7b` — "It's still added once that finishes."
- `web:1fb72ef67210fc7b` — "Enter a name for this account."
- `web:d9fa5c9ce5143da4` — ["T3 Code uses the name ",["name"]," for the provider itself. Choose another one for this account."]
- `web:d6e51caf0bf1df54` — "Saved"
- `web:964bf1f1730cb384` — [["provider"]," isn't installed"]
- `web:4167f1bf8f061fad` — "The settings could not be saved."
- `web:e2b87d2ef6a9ce0d` — [["count","plural",{"one":["Not saved on ",["count"]," environment"],"other":["Not saved on ",["count"]," environments"]}]]
- `web:a01dd5f8cb988636` — ["Saved on: ",["environments"]]
- `web:434454a0d31e8eab` — "Failed to start"
- `web:e64431d59b1605cf` — ["Found in ",["agents"]]
- `web:135da465e56d2ce3` — [["count"]," of ",["total"]]
- `web:e70e15600bd79a77` — "Add"
- `web:d75da1327d7c4b27` — "Add the agents' own copy"
- `web:0019e97b2f3494a0` — "Turn on"
- `web:d9490cd0395a943f` — "Turn off"
- `web:be53fcb88a74fd09` — "Edit"
- `web:505a2a9deaa8fa0e` — "Sign out"
- `web:b270daa51cf1d73d` — ["Remove from ",["environment"]]
- `web:795f6b613f378165` — "Remove"
- `web:e5898d81e5421df5` — "This MCP server no longer exists."
- `web:c372405c9b02c6d2` — ["It's removed from: ",["environments"]]
- `web:6b1268f8b7ceaff8` — "Offline"
- `web:fb1e0a1a9e287b2d` — "Needs sign-in"
- `web:da240aea90636e95` — "Couldn't check"
- `web:304d81d7536cfb68` — "Mixed"
- `web:1e827ff95187f71f` — "Ready"
- `web:8f4575b4e6baa835` — ["Needs attention on ",["count"]," environments"]
- `web:60596eecf48fd5ad` — "Toggle DevTools"
- `web:8797da8e9b2e9e27` — [["error"]," ",["count","plural",{"one":[["count"]," more project could not be searched."],"other":[["count"]," more projects could not be searched."]}]]
- `web:89156df0382ac23d` — ["Could not finish searching for “",{"i":1,"v":"v"},"”"]
- `web:169e08ba80f5ac2b` — "This session can view providers but can't change their settings."
- `web:20fb9b2fa519d081` — "Already added"
- `web:f2d17df44c89ca5c` — [["provider"]," isn't installed. You can install it when you sign in."]
- `web:6f09460a39aa7994` — "The details use a secret of another environment. Add the provider here separately."
- `web:89f5fbe6118a6737` — "A registry ID, or a command on the environment"
- `web:45dd2a4d6316cdbe` — "Simlock pool"
- `web:fe670bac1732e300` — ["This session can view providers but can't change their settings on: ",["environments"]]
- `web:7248ef5cf79edcd9` — [["name"]," isn't installed on ",["environment"],". Installing downloads it onto that machine."]
- `web:9c26d39bf4b19a1c` — [["name"]," isn't installed on ",["environment"],". Installing downloads ",["size"]," MB onto that machine."]
- `web:a41fb26933aa649e` — "Turn on the agents' own copy"
- `web:9a0aa0b29b94b524` — "Turn off the agents' own copy"
- `web:4cb6713c457f6d35` — ["Unreachable on ",["environment"]]
- `web:b965ada8a9c8bad5` — ["Failed to start on ",["environment"]]
- `web:70816a739305477f` — ["Unreachable on ",["count"]," environments"]
- `web:9fad101f09918244` — ["Failed to start on ",["count"]," environments"]
- `web:0e3fe0755dea4902` — ["Needs sign-in on ",["environment"]]
- `web:54028c4f8c1efe1e` — ["Needs sign-in on ",["count"]," environments"]
- `web:6da62d67c035a71b` — ["Couldn't check ",["environments"]]
- `web:72d1c7bd9f9a10ec` — "Previous month"
- `web:8b20245acb50edfd` — "Next month"
- `web:a30f97d7f85ecb99` — "Selected"
- `web:6b5c7ae770d1cd1c` — ["Could not add ",["provider"]]
- `web:66d9d64f86af6d49` — "Use letters, numbers, and underscores for the name, and don't start with a number."
- `web:39c008a0b477ef12` — "This provider already has a variable with that name."
- `web:9f9e7a9a88cb93e1` — "This variable has its own field under Setup. Set it there."
- `web:2686d440417a2cd8` — "This variable was removed on another device."
- `web:cec3e9be0100d829` — "Your organization manages this variable."
- `web:64de83dfff7365ff` — "Its saved settings, including any custom binary path, will be removed. It will also be turned off."
- `web:9b48dee535176302` — ["The selected project has no checkout on ",["environment"],"."]
- `web:80fc2800a419891f` — "On in some of this project's checkouts, off in others."
- `web:bf60cc833b8ad1a8` — "Used or revoked"
- `web:a23b92692940232f` — "It disconnects now and needs a new pairing link to connect again."
- `web:ba804d5da65a41af` — "It disconnects now. If it is another device, it has to be approved here before it can connect again."
- `web:d94faa282a751961` — "This client can create or revoke access for other devices."
- `web:8dd67277f2d1cd24` — "Approval for new devices is off, so a revoked device signed in to your T3 Connect account can connect again on its own."
- `web:2a2edb6abfed5ac8` — "Connect this environment to manage who can access it."
- `web:084c575a3deafc62` — "This connection does not have permission to manage access."
- `web:05eafb32f5469017` — "Revoked access for all other devices"
- `web:af4c8d786e76f11e` — "Only you"
- `web:7a3fbaac3170fbda` — [["count","plural",{"one":[["count"]," session"],"other":[["count"]," sessions"]}]]
- `web:346112031bda707f` — "Connected now"
- `web:02bd7fbe438241b8` — ["Last connected ",["time"]]
- `web:0fe88389c9dcfe8d` — "Can't manage"
- `web:1af78ee204448b39` — ["Revoke on ",["count"]]
- `web:4e78b94f800a981d` — [["name"]," may still have access"]
- `web:a35f28f68e2bdf8a` — ["Revoked on: ",["environments"]]
- `web:785ab3baf50c6767` — ["Revoke this session on ",["environment"],"?"]
- `web:bc25b5601e5a26dc` — [["name"],", paired ",["date"],"."]
- `web:9632dbc64e5b24b5` — [["name"]," at ",["address"],", paired ",["date"],"."]
- `web:e7fd8be9c0d74e48` — [["count","plural",{"one":"The other session keeps its access.","other":["The other ",["count"]," sessions keep their access."]}]]
- `web:4abebb673c8083bb` — "This session of your device ends. The one you're using now stays."
- `web:99b7764d4fd93957` — "This also ends any other sessions here that T3 Code recognizes as this client."
- `web:95f9bfb16d2ac924` — "If it is another device, its other sessions here can end too."
- `web:b68dc15c45b968f1` — [["name"]," needs approval"]
- `web:902b5f6a61a1be0e` — [["count"]," devices need approval"]
- `web:f2fef14cfa53f32d` — [["count"]," pairing links open"]
- `web:11b1bf5f772c686d` — ["Pairing link open, ",["count"]," min left"]
- `web:865aa978667a3574` — ["Pairing link open, ",["count"]," h left"]
- `web:fbe75e806cee70d9` — ["Pairing link open, ",["count"]," d left"]
- `web:ac4e802cda2c7745` — [["name"]," connected"]
- `web:63598fd2314dd4fa` — [["first"]," and ",["second"]," connected"]
- `web:e2934e6d2ee854c1` — [["count","plural",{"one":[["name"]," and ",["count"]," other connected"],"other":[["name"]," and ",["count"]," others connected"]}]]
- `web:236ef89f5456efc7` — ["Not shown because this device can't see who has access: ",["environments"]]
- `web:13f1e50c1cee26df` — "Now"
- `web:e4dd96709b8fccf9` — "Can connect"
- `web:eae1124565a84f49` — ["Paired ",["date"]]
- `web:1ae506180ae7a7da` — "You're using this device, so you can't revoke it here."
- `web:d95d19c4df945da6` — "They look the same, but may be different devices."
- `web:eac6d541ac41cebc` — ["This device isn't allowed to revoke clients on ",["environments"],"."]
- `web:870561906726e7b1` — "No access"
- `web:c97264361b2fcd48` — "Wants access"
- `web:e93c7d300004d24c` — ["Wants access to ",["environment"]]
- `web:d5fc596e8730f22e` — "Limited"
- `web:c0531c35fd2a5cdc` — "It has to be approved here before it can connect again."
- `web:46ba525042bcf602` — ["Revoke ",["name"]," on ",["environment"],"?"]
- `web:146a671f11d4b6ad` — ["Revoke ",["name"]," on ",["count"]," environments?"]
- `web:4daa733cecc2f30f` — ["This signs this client out of ",["environments"],". If it's also listed as a separate client, revoke that one too."]
- `web:cb7c41ffec7c6814` — ["Any access it has to ",["environments"]," stays, because T3 Code can't reach that now."]
- `web:a9c1a2d4dba9bd09` — ["Its access to ",["environments"]," couldn't be checked and doesn't change."]
- `web:ffcb5edff7f668ac` — ["It keeps its access to ",["environments"],", where you can't revoke clients."]
- `web:4060dde727a89567` — [["environment"]," didn't answer."]
- `web:62542601efda1082` — [["environment"]," gave an unexpected answer."]
- `web:506dde8d68833380` — "Unknown"
- `web:5d2ca69ab7cf2c10` — "Pairing link open, less than a minute left"
- `web:bb79f70a0e4acec7` — ["It may still have access to ",["environments"],". T3 Code can't check until the connection is back."]
- `web:e48527440345225c` — "This environment no longer asks for approval, so a waiting device gets in the next time it connects."
- `web:d13c145e3c4c55a2` — "Only a device that can manage access to this environment can approve it."
- `web:00b07ccfc441a061` — "Clients"
- `web:4448aefa25b4f40a` — "Every device and browser that can connect, and when each environment last saw it."
- `web:8056ab028242a2bd` — "Couldn't check who has access"
- `web:b5dc71921c078689` — "No connected environments."
- `web:e638c560cb338127` — "No authorized clients."
- `web:f019762dfe74c117` — "Other clients"
- `web:2e4714efb137d03f` — "Clients on every environment"
- `web:de69229a2886f20a` — "Client"
- `web:ea8701b3facb4a6f` — "This client isn't listed by any connected environment."
- `web:6ed6c61fb4fc82c3` — "Show access by"
- `web:3bc87e304318762a` — "The action could not be completed. Try again."
- `web:ab78101c235783a5` — "Separate sessions with the same name"
- `web:b74e994bcf970883` — "What each environment says about this client"
- `web:49117e987fca1a96` — ["Revoke on ",["environment"]]
- `web:6f67d1124faee517` — ["Revoke on ",["count"]," environments"]
- `web:923bdaf621ef007b` — "devices browsers sessions access revoke last connected everywhere"
- `web:8d4eca3355d9ff35` — ["Not shown while offline: ",["environments"]]
- `web:92a87c41f8368428` — "T3 Code can't tell whether this is the device you're using. To revoke it, open one of these environments."
- `web:24c2ed79ad9fe161` — ["Revoke all other clients on ",["environment"],"?"]
- `web:bd119eaca90fe559` — ["This signs out: ",["clients"],"."]
- `web:33a463528e3f883a` — "Unused pairing links stop working too."
- `desktop:7ac6c5e098aabe51` — "wslpath timed out waiting for WSL to respond."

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
