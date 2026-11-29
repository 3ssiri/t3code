# تقدّم تعريب T3 Code

آخر تحديث: 2026-11-26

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
| مبني على | `upstream/main` عند `b8b5affac42a8fd55d89214996c28afdb3c54ab1`                         |
| ملاحظة    | الطلب `#37893` دُمج في الأصل يوم 2026-11-18 (`055b44919`)، فلم نعد نحتاج البناء على فرعه |

## التغطية

| التطبيق    | المترجم     |
| ---------- | ----------- |
| الويب      | `9641/9641` |
| سطح المكتب | `101/101`   |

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

- التاريخ: 2026-11-29
- الهدف: `upstream/main` عند `0fbd32628b41e1de98f14b2ac178b50409cabc91`
- عدد المفاتيح الجديدة بلا ترجمة: 168
- الأيام الباقية من مهلة الرد: 3
- ملاحظات الفاحص: 217

أول 20 ملاحظة (التطبيق والمفتاح والقاعدة):

- `web:6c6e16b9488f8b91` — untranslated
- `web:035aab5e99159bd8` — plural-forms
- `web:035aab5e99159bd8` — bidi-isolate
- `web:035aab5e99159bd8` — untranslated
- `web:011b1ef726fa9928` — untranslated
- `web:1a04c8d36a7b29d3` — bidi-isolate
- `web:1a04c8d36a7b29d3` — untranslated
- `web:4a727b074bbbc5b2` — untranslated
- `web:b40c70c4488dcebe` — untranslated
- `web:1e89798e3a9050c6` — bidi-isolate
- `web:1e89798e3a9050c6` — untranslated
- `web:c3ab6f9e8b29fbf1` — bidi-isolate
- `web:c3ab6f9e8b29fbf1` — untranslated
- `web:fd551a92f829316d` — untranslated
- `web:f7b40089dae502b6` — plural-forms
- `web:f7b40089dae502b6` — bidi-isolate
- `web:f7b40089dae502b6` — untranslated
- `web:3771480d7421e412` — untranslated
- `web:00fa8cef0040eed9` — untranslated
- `web:ad70bb0e647d4f2a` — untranslated

المفاتيح (المفتاح والنص الإنجليزي):

- `web:6c6e16b9488f8b91` — "Scroll to read all of it."
- `web:035aab5e99159bd8` — "{count, plural, one {… {hidden} character in the middle is not shown.} other {… {hidden} characters in the middle are not shown.}} The text ends with:"
- `web:011b1ef726fa9928` — "Scroll each part to read all of it."
- `web:1a04c8d36a7b29d3` — "Install {fj} 0.6 or later from {fjUrl} and run {fjLogin}, or install {gt} 2.0 or later from {gtUrl} and run {gtLogin} for each Forgejo or Gitea server."
- `web:4a727b074bbbc5b2` — "Not connected. Add your personal API key to list its issues."
- `web:b40c70c4488dcebe` — "Not connected. Add your API token to list its issues."
- `web:1e89798e3a9050c6` — "Connected as {account} · no projects linked yet. Link one to a Linear team to list its issues."
- `web:c3ab6f9e8b29fbf1` — "Connected as {account} · no projects linked yet. Link one to a Jira project to list its issues."
- `web:fd551a92f829316d` — "Indefinitely"
- `web:f7b40089dae502b6` — "{total, plural, one {{live} of {total} agent working} other {{live} of {total} agents working}}"
- `web:3771480d7421e412` — "This file requires a password."
- `web:00fa8cef0040eed9` — "Incorrect password. Try again."
- `web:ad70bb0e647d4f2a` — "This file uses encryption that the preview cannot open."
- `web:541090660afda71b` — "File password"
- `web:51cbb1c3dc221ce0` — "Unlock"
- `web:53c28271192e5707` — "This file is damaged or is not a valid Office document."
- `web:0f959b69c5eb2499` — "This ebook requires a reader that supports its DRM."
- `web:533f7af3d2552cd0` — "This is not a valid Office Open XML file."
- `web:161135f0aea4d1ca` — "{source}: No Codex, Claude, or Grok accounts. Skipped {providers}."
- `web:cb5c27218e96e407` — "Username"
- `web:182a659d70f8ea72` — "Password"
- `web:7a5864ba348e1f8e` — "Close selected tabs"
- `web:bf45d68027d21097` — "{organization} turned off product usage data."
- `web:c40bb6e8d7ad5568` — "Couldn't open the folder picker"
- `web:c7f5c98f1e79cc6c` — "{count, plural, one {Show {count} more image attachment} other {Show {count} more image attachments}}"
- `web:c7f8c4c950ab5a22` — "Attach files or a folder"
- `web:4b560e8031503fc3` — "Attach files or a folder"
- `web:5f1018e6ac1d0b37` — "Files…"
- `web:5170ee5a3814cc69` — "Folder…"
- `web:e2e660429c930759` — "Copy for chat apps"
- `web:7b8a7cd89a22d822` — "Copy as PNG"
- `web:fdf273ca647a967f` — "Delete"
- `web:f55c5e2d516fc269` — "Pending"
- `web:7342bfc328008926` — "Running"
- `web:fae3639874428042` — "Tasks"
- `web:291bc7eb04e08b2e` — "All done"
- `web:b7c07326bcac9d32` — "Collapse tasks, {done} of {total} completed"
- `web:137bf11a29363d75` — "Expand tasks, {done} of {total} completed"
- `web:07e44eb170a90112` — "Stopped by user"
- `web:5ddcf0d3bb87225f` — "Stopped by the provider"
- `web:09735b0e3ab4e5b2` — "Agent tasks"
- `web:46f927ee332c1065` — "{others, plural, =0 {It is shared with other working threads. Stop those to free it.} one {It is shared with {others} working thread. Stop that thread to free it.} other {It is shared with {others} working threads. Stop those to free it.}}"
- `web:31a71fec6b5f2bf3` — "Android Devices"
- `web:1bd21d5284dc2d8e` — "iOS Devices"
- `web:f28d1d2b5f30a8cd` — "Physical"
- `web:0e573160f73e19bc` — "The file is unavailable."
- `web:a0f7092265ddd953` — "File ready to copy. Press Copy again."
- `web:0db9c445225f7238` — "This EPUB has no readable chapters or image pages."
- `web:bbe126c259d4d596` — "This document requires too much work to decrypt in the preview."
- `web:b089e0792d542bed` — ["T3 Code collects pseudonymous product usage data to improve the app. To opt out, see the"," ",{"t":"a","i":1,"c":"privacy policy"},"."]
- `web:a766a8ac2670096c` — "{count, plural, one {{count} merge loaded} other {{count} merges loaded}}"
- `web:28988b067c83383c` — ["Show the quota of every Codex, Claude, and Grok account the hub pools, next to the providers on ",{"i":1,"k":"_gt_value_1","v":"v"},". The key stays on that server."]
- `web:d6ccca83a1676fcb` — "Show the floating preview when an agent opens a browser or device unless the agent says otherwise, and when you close the right panel."
- `web:6394fa415ab91b34` — "Terminal: Previous"
- `web:2f766180f9d12615` — "Terminal: Next"
- `web:29ad77b406a55b40` — "Reinstall needed"
- `web:64e6e51dff228fec` — "This installation is missing files it needs to start. Reinstall it to fix it."
- `web:a25ef497af7e6835` — "Reinstall"
- `web:9fd31461cee8ff82` — "{count, plural, one {{count} process} other {{count} processes}}"
- `web:57320c95780c065c` — "{processStarts, plural, one {{processStarts} start} other {{processStarts} starts}} · {processExits, plural, one {{processExits} exit} other {{processExits} exits}}"
- `web:dc52330df5cc4586` — "{bytes} observed"
- `web:cb9f65e224af203d` — "{retained}/{scanned} retained"
- `web:36d52134b8b8d455` — "{count, plural, one {{count} route} other {{count} routes}}"
- `web:5603f949e77925d5` — "Tunnel connected. Give this URL to a hosted agent, such as ChatGPT: {url}"
- `web:93a6d008cde82198` — "T3 Connect is unreachable right now, so a hosted agent can use this URL after the tunnel recovers: {url}"
- `web:79e3840f1ef8741e` — "Give this URL to a hosted agent, such as ChatGPT: {url}"
- `web:1d5f687593c4e8ed` — "Give this URL to an agent running on this machine: {url}"
- `web:3db385bf17d8f48e` — "Give this URL to an agent that can reach this environment: {url}"
- `web:ffd3cdd328e21c9d` — "Copy"
- `web:652e3aad21933d17` — "{summary} · {count, plural, one {{count} project override} other {{count} project overrides}}"
- `web:bcbd81fcef7fff67` — "How we handle your data, including the pseudonymous product usage data T3 Code collects."
- `web:fc3bfdc366686e4b` — "Toggle source control account visibility: {account}"
- `web:90d1efbdea5f026b` — "{count, plural, one {{formatted} download} other {{formatted} downloads}}"
- `web:b96de95f92a8eeeb` — "MCP URL"
- `web:c0ca4e817099761e` — "outside agents chatgpt claude codex hosted bot oauth server address copy"
- `web:461acc49f173eb0b` — "Pin thread"
- `web:717c1c47a852a1a5` — "Pause narration"
- `web:0eceb5780908eb6c` — "Read aloud"
- `web:3ee98da81538c6de` — "Could not play narration."
- `web:95435f0b59cb2193` — "Audio preview"
- `web:4a12506938295127` — "Enter the {field} first."
- `web:5807c08e225c6b3d` — "Download"
- `web:0d50b5bfe7151ece` — "Could not download file"
- `web:eb1fd384ad5919dd` — "Internal note"
- `web:b45f0b467e9406d0` — "Reply to customer"
- `web:d454bfdeea6f1129` — "Open preview"
- `web:8363b914aade0bdc` — "Maximize panel ({shortcut})"
- `web:6f9f7ac334779864` — "Restore panel size ({shortcut})"
- `web:2461bdd8e58e0a72` — "T3 Connect environments cannot be renamed here."
- `web:97b2dbeab0530a77` — "Could not rename environment"
- `web:dbb0d030f5ddf24d` — "The label was not saved."
- `web:7a5b4572ef7aeae7` — "Rename environment"
- `web:12213bee093a9859` — "Label"
- `web:a7f525695195f5b3` — "Rename…"
- `web:2d4b888d587a5b70` — "Draw on {name}"
- `web:cfa1fc62923d3d32` — "Drawing tool"
- `web:3b7a720d84d54cd5` — "Draw freehand (D)"
- `web:2f5782fab3b69ec0` — "Draw"
- `web:d921a0a1ba87a665` — "Erase a stroke (E)"
- `web:449a265c477785b0` — "Erase"
- `web:a8ed2dbdd7333ead` — "Stroke color"
- `web:650afcc1cdb79840` — "Theme color"
- `web:42102b61a3c388ad` — "The drawing could not be saved. Try again or cancel."
- `web:e1abc4e22afc6c41` — "Draw on image"
- `web:677fbda9e901b45e` — "Red"
- `web:c23be241b9d249c9` — "Orange"
- `web:c63d942911808821` — "Green"
- `web:75f923f6e3e41def` — "White"
- `web:04cabf0f2aa08368` — "Black"
- `web:a992afd4cdaa1317` — "Cancel drawing"
- `web:175fd48b1f788f46` — "Allow usage access to show this agent's limits."
- `web:e69560805f86c879` — "Set up"
- `web:ffbe05f2f405850a` — "Usage access"
- `web:40b7d767de71d529` — "Usage access for {provider}"
- `web:b1407315384f1c1b` — "Could not save usage access"
- `web:d0eb90f0a42166b7` — "Don't allow"
- `web:c23c1f8ee3808edb` — "Allow"
- `web:53d6f3510e1d2505` — "Bring in your projects"
- `web:f38cfff76578bff1` — "Find my projects"
- `web:845c5d64893a2cd1` — "Reads its session history, and its sign-in to ask xAI for your credits."
- `web:693a46777fff9c2c` — "Reads its usage database, and its Go key to ask OpenCode for your Go limits."
- `web:53e3445f40979e50` — "Reads its conversation history."
- `web:a7990527035b13c7` — "Asks Cursor for your account's usage, using the API key you gave T3 Code."
- `web:dd05e52097323d6a` — "Reads its session history."
- `web:1c90379ba4454864` — "Also show my usage stats from these agents, which can read their sign-in to check limits"
- `web:16d657e5243b12c1` — ["T3 Code can read your ",{"i":1,"k":"_gt_value_1","v":"v"}," session history to find the folders you worked in, and their git remotes."]
- `web:bdce0ad68690fdc1` — "Reads its session history, and its sign-in to match limits to your account and ask Anthropic for your reset credits."
- `web:8d802467f2a7f93b` — "Show agent usage?"
- `web:7722abfa18e471c0` — "T3 Code reads these from each agent, system-wide. Pick which agents to allow."
- `web:0ef08693f1224444` — "Session history and sign-in"
- `web:bb9866823586b67a` — "Usage database and Go key"
- `web:8380d6f1828fe191` — "Conversation history"
- `web:1f2036cf25caaf16` — "Account usage from Cursor"
- `web:51aa7700c1f967d2` — "Session history"
- `web:447d5aeabd07566d` — "Almost out of disk space"
- `web:84930cd1713e96e5` — "Machine overloaded"
- `web:9ca8e667746136de` — "{name} is almost out of disk space"
- `web:176aba8a861db321` — "{agent} (shared)"
- `web:12ea247d59a97dbd` — "Memory is slowing agents on {name}"
- `web:cf9874a4670a6222` — "Memory is slowing agents down"
- `web:35da0095824a8cc6` — "Work waits on disk reads and writes most of the time, so agents run slowly."
- `web:4eea40e490415662` — "Agents keep waiting while the system frees up memory, so they may stop responding. Stopping the largest agent helps the rest."
- `web:2f2b0cbe90c3cc0e` — "Work waits for a free CPU most of the time, so agents and builds run slowly."
- `web:91316984b6b05675` — "{free} left where T3 Code keeps its data and worktrees. Agents fail once it is full. Remove worktrees you no longer need."
- `web:a349392bbf6b17e8` — "Agents fail once the disk is full. Remove worktrees you no longer need."
- `web:10970ce8145804c6` — "{name} is overloaded"
- `web:e0abcc7d6ecd020e` — "{count, plural, one {{count} core} other {{count} cores}}"
- `web:b2595cc6ae823b8e` — "{count} machines need attention"
- `web:ebf5fc9e10d0ac80` — "Memory is slowing agents on {count} machines"
- `web:5d9bc70d1cb3b596` — "{count} machines are almost out of disk space"
- `web:7bb6d3c4fe5cea0f` — "{count} machines are overloaded"
- `web:b48a4b390016a4f0` — "Using {usage} while memory is slowing agents down. Stopping it helps the rest."
- `web:0d23483df1d6fc87` — "Using {usage} while this machine is overloaded. Stopping it helps the rest."
- `web:aa178bd3094f0e60` — "{free} free"
- `web:4c5abe08ddf306a2` — "Disk"
- `web:09d64bd5fdc06a60` — "{count, plural, one {{count} CPU} other {{count} CPUs}}"
- `web:c51c980459a069c6` — "Memory"
- `web:f2794ede6bf61adb` — "{available} available"
- `web:7bf57d0b2a7d6fa1` — "Machine load"
- `web:393308c663f983cb` — "Machine load"
- `web:236911500e5aff7c` — "Agents keep waiting while the system frees up memory."
- `web:81aafe06d7fede9a` — "Where T3 Code keeps its data and worktrees"
- `web:9429f8ff8866edac` — "CPU"
- `web:79a21371b8db96da` — "Work waits for a free CPU or for the disk, so agents run slowly."
- `web:4845d80ee1fe19a3` — "Until it clears"
- `web:8ecce321b138f497` — "For 1 hour"
- `web:ade891d044b9530c` — "Until tomorrow"
- `web:c49a17fe2c9e1346` — "Dismiss notice"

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
