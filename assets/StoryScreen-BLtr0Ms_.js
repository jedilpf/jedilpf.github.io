var Rr=Object.defineProperty;var Tr=(w,s,_)=>s in w?Rr(w,s,{enumerable:!0,configurable:!0,writable:!0,value:_}):w[s]=_;var ce=(w,s,_)=>Tr(w,typeof s!="symbol"?s+"":s,_);import{r as G,j as x,g as Mr,c as $o,A as st,m as ae}from"./motion-BnA-76pi.js";import{i as no,r as oo,u as yt,a as Zo,b as eo}from"./index-DuG74PTQ.js";import"./react-Dwv9LnBT.js";import"./dnd-Cxkq5Vhs.js";const Dr=34,zr={"。":260,"！":280,"？":280,"．":260,"，":130,"、":90,"；":170,"：":150,"…":220,"—":200,"」":120,"』":120,"）":100,"》":120,"\n":240},Kr=260;function Br(w){const s=Intl.Segmenter;if(s){const _=new s("zh",{granularity:"grapheme"});return Array.from(_.segment(w),u=>u.segment)}return Array.from(w)}function Fr({text:w,revealed:s,onComplete:_,className:u,style:N,quoteOpen:j,quoteClose:E,quoteColor:A="#d4af65",scrollReveal:z=!0}){const W=G.useMemo(()=>Br(w),[w]),{delays:F,totalMs:Q}=G.useMemo(()=>{const Z=[];let Y=0;for(const ee of W)Z.push(Y),Y+=Dr+(zr[ee]??0);return{delays:Z,totalMs:Y+Kr}},[W]),oe=G.useRef(!1),te=G.useRef(_);return te.current=_,G.useEffect(()=>{oe.current=!1},[w]),G.useEffect(()=>{var Y;if(oe.current)return;if(s){oe.current=!0,(Y=te.current)==null||Y.call(te);return}const Z=window.setTimeout(()=>{var ee;oe.current=!0,(ee=te.current)==null||ee.call(te)},Q);return()=>window.clearTimeout(Z)},[s,Q,w]),x.jsxs("div",{className:`${u??""}${z?" story-text-scroll":""}`,style:N,children:[x.jsxs("span",{className:"sr-only-text",children:[j,w,E]}),x.jsxs("span",{"aria-hidden":"true",children:[j?x.jsx("span",{className:`story-char${s?" is-revealed":""}`,style:{color:A,marginRight:12,animationDelay:"0ms"},children:j}):null,W.map((Z,Y)=>Z===`
`?x.jsx("br",{},Y):x.jsx("span",{className:`story-char${s?" is-revealed":""}`,style:{animationDelay:`${F[Y]}ms`},children:Z},Y)),E?x.jsx("span",{className:`story-char${s?" is-revealed":""}`,style:{color:A,marginLeft:12,animationDelay:`${F[F.length-1]??0}ms`},children:E}):null]})]})}const $r=[{id:"prolog_0_0",type:"narration",content:`【序章·稷下之梦

客栈烛火摇曳，将泛黄信函映得忽明忽暗。
窗外夜色如墨，月华似霜。

父亲临终那夜，浑浊双眸中闪过一丝光亮：
「若遇困厄……持此信……入稷下……」

数载已逝，「困厄」所指为何，汝仍不得而知。
唯知今日——新生入学之日，已然来临。
困意渐袭，汝不知不觉阖上双眼……`,background:"prolog_0_0",nextNode:"prolog_0_0_choice_1"},{id:"prolog_0_0_choice_1",type:"choice",speaker:"system",content:`——恍惚间，天旋地转。
再睁眼时，汝已立于茫茫云海之上。

【此刻，你预感将有异事发生……】`,choices:[{id:"prolog_0_0_predict_voice",text:"🔮 预感：将有声音传来",effects:{stats:{insight:1},flags:{first_prediction:"voice"}},nextNode:"prolog_0_0_voice_intro"},{id:"prolog_0_0_predict_figure",text:"👤 预感：有人正在靠近",effects:{stats:{courage:1},flags:{first_prediction:"figure"}},nextNode:"prolog_0_0_figure_intro"},{id:"prolog_0_0_predict_memory",text:"💭 预感：这与父亲的梦境有关",effects:{stats:{wisdom:1},flags:{first_prediction:"memory"}},nextNode:"prolog_0_0_memory_intro"}]},{id:"prolog_0_0_voice_intro",type:"dialogue",speaker:"神秘老者",emotion:"normal",content:`一道苍老之声自九霄之外传来，如洪钟大吕，震彻心魂：

「有朋自远方来，不亦乐乎……」

声音悠远，却字字清晰。

「……却不知，来者是否为友？」

云海翻涌，汝循声望去——一叶扁舟飘然而至。舟首立一老者，须发皆白，目光如电。`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_choice_2"},{id:"prolog_0_0_figure_intro",type:"dialogue",speaker:"神秘老者",emotion:"normal",content:`云海翻涌，汝直觉有目光落于己身。

回首望去——一叶扁舟不知何时已至近前。

舟首立一老者，须发皆白，目光如电，正打量着汝。

「有朋自远方来，不亦乐乎……」

老者忽而朗声大笑，声震云海：

「妙哉，妙哉！孟家骨血，终于来了！」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_choice_2"},{id:"prolog_0_0_memory_intro",type:"dialogue",speaker:"神秘老者",emotion:"normal",content:`「父亲……」

汝喃喃自语，忽觉这云海似曾相识。

——恍惚间，记忆深处有什么被触动。

一叶扁舟飘然而至。舟首老者须发皆白，目光如电。

「有朋自远方来，不亦乐乎……」

「令尊当年，亦曾于此地见吾。」

老者微微一笑：

「汝与其年轻时，一般无二。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_choice_2"},{id:"prolog_0_0_choice_2",type:"choice",speaker:"神秘老者",emotion:"happy",content:`老者抚须而笑：

「孟家骨血，终于来了！」

【此刻，汝心中涌起诸多疑问……】`,choices:[{id:"prolog_0_0_ask_father",text:"❓「汝识家父？父亲当年究竟遭遇了什么？」",effects:{stats:{courage:1},flags:{first_question:"father"},relationships:{mysterious_old_man:{affection:0,trust:2}}},nextNode:"prolog_0_0_father_branch"},{id:"prolog_0_0_ask_identity",text:"🗡️「阁下何人？为何将吾拉入此梦境？」",effects:{stats:{insight:1},flags:{first_question:"identity"},relationships:{mysterious_old_man:{affection:-1,trust:3}}},nextNode:"prolog_0_0_identity_branch"},{id:"prolog_0_0_ask_purpose",text:"🎯「汝引我来此，所为何事？」",effects:{stats:{wisdom:1},flags:{first_question:"purpose"},relationships:{mysterious_old_man:{affection:2,trust:0}}},nextNode:"prolog_0_0_purpose_branch"}]},{id:"prolog_0_0_father_branch",type:"dialogue",speaker:"神秘老者",emotion:"sad",content:`老者神色微凝，目光中闪过一丝复杂。

「汝父……乃吾故人。」

「当年，他亦曾于此地与吾相会。」

「至于其遭遇……」

老者抬头望向云海深处，似在回忆久远往事。

「那是一段……令人叹息的往事。」

「汝若欲知真相，需先回答吾一个问题。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_riddle"},{id:"prolog_0_0_identity_branch",type:"dialogue",speaker:"神秘老者",emotion:"happy",content:`老者不怒反笑：

「好一个警觉的小友！」

「汝与汝父一般，皆是不肯轻信之人。」

「此乃优点，亦是缺点。」

「至于吾之身份……」

彼自云海上踱步而行：

「汝可唤吾『云中客』。吾乃稷下学宫守护者，亦是汝父当年的引路人。」

「至于为何引汝入此梦境——」

「这是汝父临终前的遗愿。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_riddle"},{id:"prolog_0_0_purpose_branch",type:"dialogue",speaker:"神秘老者",emotion:"normal",content:`老者颔首：

「直接了当，甚好。」

「吾引汝来此，是为传达汝父遗愿。」

「亦是为汝之……入学考验。」

「在汝踏入稷下学宫之前，需先通过吾之试炼。」

老者挥手，云海中浮现出一道光门：

「汝需回答吾一个问题。」

「答对，汝将获得汝父遗留的指引。」

「答错……」

老者微微一笑：

「亦无妨，汝仍可入稷下。只是，有些东西，汝将无缘得知。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_riddle"},{id:"prolog_0_0_riddle",type:"choice",speaker:"云中客",emotion:"normal",content:`老者负手而立，目光深邃：

「听好了，汝之第一问——

『人之初，性本善？性本恶？抑或……性本空？』」

「汝只有一次机会作答。」

【此答将影响汝之初始天赋，以及与各家学说的缘法】`,choices:[{id:"prolog_0_0_riddle_good",text:"🌱「性本善——人之初，如白纸一张，染于苍则苍，染于黄则黄」",effects:{stats:{charm:2,wisdom:1},flags:{initial_nature:"good",confucian_path:!0},relationships:{mysterious_old_man:{affection:3,trust:1}}},nextNode:"prolog_0_0_riddle_good_result"},{id:"prolog_0_0_riddle_evil",text:"⚔️「性本恶——人天生趋利避害，需以法度约束」",effects:{stats:{courage:2,insight:1},flags:{initial_nature:"evil",legalist_path:!0},relationships:{mysterious_old_man:{affection:1,trust:3}}},nextNode:"prolog_0_0_riddle_evil_result"},{id:"prolog_0_0_riddle_empty",text:"☯️「性本空——人如明镜，本无善恶，善恶皆为后天生」",effects:{stats:{wisdom:2,insight:1},flags:{initial_nature:"empty",daoist_path:!0},relationships:{mysterious_old_man:{affection:2,trust:2}}},nextNode:"prolog_0_0_riddle_empty_result"}]},{id:"prolog_0_0_riddle_good_result",type:"dialogue",speaker:"云中客",emotion:"happy",content:`老者眼中闪过一丝赞许：

「性善论……儒家根基。」

「汝与儒家有缘。」

「然——」

彼话锋一转：

「性善论虽美，却需警惕。」

「人心若本善，何以世间仍有诸多恶行？」

「汝将此疑问，埋入心底吧。」

「它将在汝求学之路上，不时浮现。」

老者挥手，云海中浮现出一枚玉佩：

「此乃汝父当年遗物。今日，吾代为转交。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_gift"},{id:"prolog_0_0_riddle_evil_result",type:"dialogue",speaker:"云中客",emotion:"happy",content:`老者微微点头：

「性恶论……法家根基。」

「汝与法家有缘。」

「然——」

彼目光深邃：

「性恶论虽现实，却亦需警惕。」

「若人皆本恶，何以仍有仁人志士愿为正义赴死？」

「汝将此疑问，埋入心底吧。」

「它将在汝求学之路上，不时浮现。」

老者挥手，云海中浮现出一卷竹简：

「此乃汝父当年批注过的律法典籍。今日，吾代为转交。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_gift"},{id:"prolog_0_0_riddle_empty_result",type:"dialogue",speaker:"云中客",emotion:"happy",content:`老者抚掌而笑：

「性空论……道家根基。」

「汝与道家有缘。」

「然——」

彼目光中带着深意：

「性空论虽妙，却需警惕。」

「若人心本空，何以仍有诸多执着与羁绊？」

「汝将此疑问，埋入心底吧。」

「它将在汝求学之路上，不时浮现。」

老者挥手，云海中浮现出一卷《道德经》：

「此乃汝父当年研读过的心得。今日，吾代为转交。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_gift"},{id:"prolog_0_0_gift",type:"dialogue",speaker:"云中客",emotion:"normal",content:`汝伸手接过遗物，触手温润。

「此物已随汝父多年。如今，物归原主。」

「它将在关键时刻，给汝指引。」

老者转身，望向云海深处：

「汝父临终前，曾留予吾一语——」

「『吾儿若来，告之：莫信第一家之言，亦莫信最后一家之言。』」

「『要信……自己。』」

风云骤变，老者身影开始消散。

「『真相……在观……』」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_choice_3"},{id:"prolog_0_0_choice_3",type:"choice",speaker:"云中客",emotion:"normal",content:`老者身影渐淡，声音却仍在耳畔回响：

「汝还有什么想问的吗？」

【风云变幻，时不我待……】`,choices:[{id:"prolog_0_0_ask_warning",text:"🛡️「父亲所说的『困厄』，究竟所指为何？」",effects:{stats:{wisdom:1},flags:{final_question:"warning"},relationships:{mysterious_old_man:{affection:1,trust:2}}},nextNode:"prolog_0_0_warning_answer"},{id:"prolog_0_0_ask_truth",text:"🔍「『真相在观』——此言何意？」",effects:{stats:{insight:1},flags:{final_question:"truth"},relationships:{mysterious_old_man:{affection:0,trust:3}}},nextNode:"prolog_0_0_truth_answer"},{id:"prolog_0_0_ask_nothing",text:"👤「……汝去吧。」",effects:{stats:{courage:1},flags:{final_question:"nothing"},relationships:{mysterious_old_man:{affection:2,trust:1}}},nextNode:"prolog_0_0_nothing_answer"}]},{id:"prolog_0_0_warning_answer",type:"dialogue",speaker:"云中客",emotion:"sad",content:`老者身形已近乎透明，声音却更加清晰：

「困厄……」

「汝父当年所遇之困厄，乃是——」

「有人不愿见汝孟家之志得以延续。」

「此『有人』，至今仍在。」

「汝入稷下后，自会渐渐明白。」

「切记——莫要轻信任何人。」

身影彻底消散，唯余一语回荡云海：

「包括……吾。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_awakening"},{id:"prolog_0_0_truth_answer",type:"dialogue",speaker:"云中客",emotion:"normal",content:`老者身形已近乎透明，声音却更加清晰：

「真相在观……」

「『观』者，藏书阁也。」

「汝父生前所有未解之谜，皆藏于稷下藏书阁中。」

「然藏书阁非寻常可入。」

「汝需获得足够之资格，方能触及那些……被封存的真相。」

身影彻底消散，唯余一语回荡云海：

「『观』……汝要好自为之。」`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_awakening"},{id:"prolog_0_0_nothing_answer",type:"dialogue",speaker:"云中客",emotion:"happy",content:`老者微微一笑：

「好。」

「汝比汝父当年，更沉得住气。」

「有些事，不是不问便不知。」

「而是……时机未到。」

身影彻底消散，唯余一语回荡云海：

「稷下相见。」

云海翻涌，将汝卷入深渊……`,background:"prolog_0_0_cloud",nextNode:"prolog_0_0_awakening"},{id:"prolog_0_0_awakening",type:"narration",content:`一声惊雷，炸响天际。

汝猛然惊醒——

窗外，东方已白。汝冷汗涔涔，心跳如鼓。

手中，不知何时多了一枚玉佩/一卷竹简/一卷《道德经》……

——正是梦中云中客所赠之物。

那老者……究竟何许人也？

「莫信第一家之言」，「亦莫信最后一家之言」……

「要信……自己」……

稷下学宫，汝来了。`,background:"prolog_0_0_awakening",nextNode:"prolog_0_1"},{id:"prolog_0_1",type:"narration",content:`黎明天色，薄雾四合。

稷下城郭隐于轻纱之内，若隐若现。

远处晨钟乍响，声彻云霄。城门方启，人流如涌。

有早起商贾，有述职官吏，而更多的是——自四方跋涉而来的求道者。

稷下学宫之旗于晨风中猎猎翻卷。旗上绣着两个古朴苍劲的大字——

「百家」。

人潮之中，汝足步缓缓而前。怀中那封泛黄信函，被攥得愈紧。

【城门处，汝注意到几件事……】`,background:"prolog_0_1",nextNode:"prolog_0_1_choice"},{id:"prolog_0_1_choice",type:"choice",speaker:"system",content:"城门处人声鼎沸，汝留意到几件事——",choices:[{id:"prolog_0_1_notice_old_man",text:"👴 城门边，一位白发老者似在寻物，神色焦急",effects:{stats:{charm:1},flags:{noticed:"old_man"},path:"side_quest_old_man"},nextNode:"prolog_0_1_old_man_scene"},{id:"prolog_0_1_notice_crowd",text:"👥 一群学生正在议论纷纷，似在讨论什么",effects:{stats:{insight:1},flags:{noticed:"crowd"},path:"main_story"},nextNode:"prolog_0_1_crowd_scene"},{id:"prolog_0_1_notice_guard",text:"⚔️ 城门卫兵正在盘查行人，气氛似有些紧张",effects:{stats:{courage:1},flags:{noticed:"guard"},path:"main_story"},nextNode:"prolog_0_1_guard_scene"},{id:"prolog_0_1_notice_direct",text:"🚶 无暇他顾，径直入城",effects:{stats:{wisdom:1},flags:{noticed:"direct"},path:"main_story"},nextNode:"prolog_0_2"}]},{id:"prolog_0_1_old_man_scene",type:"dialogue",speaker:"白发老者",emotion:"worried",content:`「这位小友，请留步！」

一位白发苍苍的老者从人群中蹒跚而来。

「老夫从宋国远道而来，怀中却少了两样要紧之物——」

「一卷族谱，半块玉珏。」

「方才入城时还在，如今……竟不见了！」

老者眼含恳切，声音发颤：

「小友若能相助，老夫必当厚报。」

【是否相助？】`,background:"prolog_0_1",choices:[{id:"prolog_0_1_help_old_man",text:"✋「老人家莫急，吾愿助汝寻回失物」",effects:{stats:{charm:1},flags:{helped_old_man:!0},relationships:{mysterious_old_man:{affection:1,trust:1}}},nextNode:"prolog_0_1_search_scene"},{id:"prolog_0_1_decline_old_man",text:"🚶「抱歉，吾有急事，恐难相助」",effects:{stats:{insight:1},flags:{declined_old_man:!0}},nextNode:"prolog_0_1_after_decline"}]},{id:"prolog_0_1_search_scene",type:"narration",content:`汝随老者折返城门，在人潮缝隙中仔细搜寻。

地上散落着文书、包袱、粮袋，却独不见族谱与玉珏。

一旁卖炊饼的妇人低声道：

「方才有个瘦高个儿撞了这老先生一下，往东边巷子跑了。」

汝循声望去——东边小巷幽深，不知通向何处。

老者叹道：「那是老夫祖传之物，万万不可有失……」`,background:"prolog_0_1",nextNode:"prolog_0_1_search_choice"},{id:"prolog_0_1_search_choice",type:"choice",speaker:"system",content:"【如何抉择？】",choices:[{id:"prolog_0_1_chase_thief",text:"🏃 追踪瘦高个儿，亲自追回失物",effects:{stats:{courage:2},flags:{chased_thief:!0,old_man_quest:"heroic"},relationships:{mysterious_old_man:{affection:2,trust:3}}},nextNode:"prolog_0_1_chase_result"},{id:"prolog_0_1_report_guard",text:"📜 告知城门卫兵，请其协助",effects:{stats:{wisdom:2},flags:{reported_guard:!0,old_man_quest:"wise"},relationships:{mysterious_old_man:{affection:1,trust:2}}},nextNode:"prolog_0_1_guard_result"},{id:"prolog_0_1_comfort_old_man",text:"💬 安慰老者，并赠其一些盘缠",effects:{stats:{charm:2},flags:{comforted_old_man:!0,old_man_quest:"kind"},relationships:{mysterious_old_man:{affection:3,trust:1}}},nextNode:"prolog_0_1_comfort_result"}]},{id:"prolog_0_1_chase_result",type:"dialogue",speaker:"瘦高个儿",emotion:"scared",content:`巷中那人被汝堵了个正着。

「别、别报官！我也是迫不得已……」

「家中老母病重，才出此下策！」

汝见其衣衫褴褛，面黄肌瘦，不似惯偷。

【如何处置？】`,background:"prolog_0_1_alley",choices:[{id:"prolog_0_1_forgive_thief",text:"💚「把东西还了，去医馆寻份活计吧」",effects:{stats:{charm:1,fame:1},flags:{forgave_thief:!0,has_chawei_seal:!0},relationships:{mysterious_old_man:{affection:3,trust:2}}},nextNode:"prolog_0_1_thief_forgiven"},{id:"prolog_0_1_arrest_thief",text:"⚖️「偷窃就是偷窃，岂能因苦衷便饶你？」",effects:{stats:{courage:1},flags:{arrested_thief:!0},relationships:{mysterious_old_man:{affection:1,trust:3}}},nextNode:"prolog_0_1_thief_arrested"}]},{id:"prolog_0_1_thief_forgiven",type:"dialogue",speaker:"白发老者",emotion:"happy",content:`瘦高个儿泣不成声，叩头谢恩。

老者寻回失物，郑重将玉珏收入怀中。

「多谢小友！此乃老夫祖传玉珏，万万不可有失。」

又自袖中取出一枚青铜小印：

「这是稷下学宫早年颁发的『察微印』，赠与小友。」

「他日若遇疑难，可凭此印求见一位故人。」

【获得：察微印】`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_thief_arrested",type:"dialogue",speaker:"白发老者",emotion:"normal",content:`卫兵将瘦高个儿押走，老者取回玉珏。

「物归原主，老夫已甚欣慰。」

「小友明辨是非，将来必成大器。」

老者微微颔首，目光中似有深意。

「稷下学宫，期待汝之表现。」

【与老者分别】`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_guard_result",type:"dialogue",speaker:"城门卫兵",emotion:"serious",content:`卫兵闻言，立即封锁巷口，截下一人。

族谱、玉珏俱在。

「小友热心相助，学宫当有嘉许。」

老者取回失物，向汝颔首致意。

「小友有勇有谋，他日必成大器。」

【获得卫兵好感】`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_comfort_result",type:"dialogue",speaker:"白发老者",emotion:"sad",content:`老者接过盘缠，老泪纵横。

「小友……小友大恩，老夫无以为报。」

「唯有祝福小友，稷下之行，一路顺遂。」

「他日若有缘，老夫必报此恩。」

老者蹒跚而去，消失在人潮之中。

【错过支线奖励，但种下善因】`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_after_decline",type:"narration",content:`汝拱手告辞，汇入人潮。

身后老者的叹息被晨钟掩盖。

那枚玉珏的去向，再无人知晓。

【错过支线】`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_crowd_scene",type:"narration",content:`「听说了吗？今年墨家与法家要在论辩大会上正面交锋！」

「可不是嘛！据说是为了一个叫什么『义利之辩』的题目。」

「墨家说『义』，法家说『利』，这怎么能辩得清楚？」

「今年的论辩大会，恐怕有热闹看了……」

【稷下百家争鸣，各派明争暗斗】`,background:"prolog_0_1",nextNode:"prolog_0_1_crowd_choice"},{id:"prolog_0_1_crowd_choice",type:"choice",speaker:"system",content:"【汝对这场论辩的看法是……】",choices:[{id:"prolog_0_1_side_mozi",text:"⚔️「义在内，利在外——墨家所言甚是」",effects:{stats:{wisdom:1},flags:{initial_leaning:"mozi"}},nextNode:"prolog_0_2"},{id:"prolog_0_1_side_legalist",text:"📜「天下熙熙皆为利来——法家所言亦有理」",effects:{stats:{insight:1},flags:{initial_leaning:"legalist"}},nextNode:"prolog_0_2"},{id:"prolog_0_1_side_neutral",text:"🤔「百家争鸣，各有道理——不妨先听其言」",effects:{stats:{charm:1},flags:{initial_leaning:"neutral"}},nextNode:"prolog_0_2"}]},{id:"prolog_0_1_guard_scene",type:"dialogue",speaker:"城门卫兵",emotion:"serious",content:`「喂！那个穿灰衣的，站住！」

一队士兵拦住去路，为首者目光锐利。

「今晨城门失窃，有人见嫌犯往这边跑了。」

「例行盘查，请出示通行文书。」

【气氛有些紧张……】`,background:"prolog_0_1",nextNode:"prolog_0_1_guard_choice"},{id:"prolog_0_1_guard_choice",type:"choice",speaker:"城门卫兵",emotion:"serious",content:"【如何应对？】",choices:[{id:"prolog_0_1_show_letter",text:"📜 取出推荐信，展示给卫兵",effects:{stats:{wisdom:1},flags:{cooperated_guard:!0},relationships:{registration_official:{affection:1,trust:1}}},nextNode:"prolog_0_1_guard_verify"},{id:"prolog_0_1_wait_patiently",text:"👤 安静等待，让卫兵自行判断",effects:{stats:{courage:1},flags:{waited_patiently:!0}},nextNode:"prolog_0_1_guard_wait"},{id:"prolog_0_1_ask_situation",text:"💬 主动询问发生了什么事",effects:{stats:{insight:1},flags:{inquired_guard:!0}},nextNode:"prolog_0_1_guard_explain"}]},{id:"prolog_0_1_guard_verify",type:"dialogue",speaker:"城门卫兵",emotion:"normal",content:`卫兵接过推荐信，仔细审视。

见信封上印章，神色微变。

「原来是孟公子……」

彼将信还与汝，低声道：

「方才失礼。汝自北方来，想必已知路上不太平。」

「今晨有位宋国老者的财物失窃，嫌犯尚未落网。」

「汝入城后，当小心为上。」`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_guard_wait",type:"narration",content:`汝静静立于一旁，不争不辩。

卫兵见状，微微点头。

「小友沉得住气，是个干大事的料。」

「今晨城门有事，汝入城后，当小心为上。」

【卫兵留下好印象】`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_1_guard_explain",type:"dialogue",speaker:"城门卫兵",emotion:"normal",content:`「今晨有位宋国老者的财物失窃。」

「一族谱，一玉珏，皆是祖传之物。」

「嫌犯是个瘦高个儿，往东边巷子跑了。」

「小友若有心，不妨留意一二。」

卫兵抱拳：

「稷下学宫需要汝这般热血青年。」`,background:"prolog_0_1",nextNode:"prolog_0_2"},{id:"prolog_0_2",type:"choice",speaker:"system",content:`穿过学宫外门，汝步入稷下学宫的腹地。

晨光洒落，将青石板路映得熠熠生辉。

前方，是入学登记处。

【在此刻，汝心中涌起一个疑问……】`,choices:[{id:"prolog_0_2_why_learning",text:"📚「吾为何而来？求学之真意何在？」",effects:{stats:{wisdom:1},flags:{self_reflection:"learning"}},nextNode:"prolog_0_2_learning_branch"},{id:"prolog_0_2_why_father",text:"👨‍👩‍👧「父亲的期望，与吾自己的志向，是否一致？」",effects:{stats:{insight:1},flags:{self_reflection:"father"}},nextNode:"prolog_0_2_father_branch"},{id:"prolog_0_2_why_future",text:"🔮「三年后，汝将成为何等之人？」",effects:{stats:{courage:1},flags:{self_reflection:"future"}},nextNode:"prolog_0_2_future_branch"}]},{id:"prolog_0_2_learning_branch",type:"narration",content:`【求学初衷】

汝停下脚步，望向远处的问道堂。

「天下知识如海，吾愿探其真。」

「然学成之后，又当如何？」

「是独善其身，还是兼济天下？」

晨风拂面，汝心渐明——

「为学日益，为道日损。」

「吾之学，当服务于吾之道。」`,background:"prolog_0_2_campus",nextNode:"prolog_0_2_corridor_choice"},{id:"prolog_0_2_father_branch",type:"narration",content:`【承父之志】

汝抚摸着怀中的推荐信。

「父亲让吾来此，究竟所为何事？」

「是继承其未竟之业？」

「还是走出一条属于吾自己的路？」

晨光中，汝似见父亲身影远去。

「父亲……吾会找到答案的。」`,background:"prolog_0_2_campus",nextNode:"prolog_0_2_corridor_choice"},{id:"prolog_0_2_future_branch",type:"narration",content:`【展望未来】

汝望向朝阳。

「三年后，汝将成为何等之人？」

「是如那云中客般，超然物外？」

「是如父亲般，怀志而终？」

「还是……」

「走出属于吾自己的道路？」

汝心渐定，迈步向前。`,background:"prolog_0_2_campus",nextNode:"prolog_0_2_corridor_choice"},{id:"prolog_0_2_corridor_choice",type:"choice",speaker:"system",content:"将至登记殿，廊下人来人往，汝留意到几件事——",choices:[{id:"prolog_0_2_notice_mohist",text:"😟 一名墨家学徒立于廊柱旁，眉宇间尽是迷茫",effects:{flags:{noticed:"mohist_disciple"},path:"side_quest_mohist_doubt"},nextNode:"sq_mohist_doubt_start"},{id:"prolog_0_2_notice_letter",text:"✉️ 石缝中似乎夹着一封信笺",effects:{flags:{noticed:"lost_letter"},path:"side_quest_lost_letter"},nextNode:"sq_lost_letter_start"},{id:"prolog_0_2_notice_none",text:"🚶 无暇他顾，径直前往登记殿",effects:{flags:{noticed:"none"},path:"main_story"},nextNode:"prolog_0_3"}]},{id:"prolog_0_3",type:"narration",content:`殿内陈设简朴，长案依次而列。

案后各坐登记官一人，正为新生办理入学之事。

正中长案之后，一位身着素色袍服的登记官引起了汝之注意。

其身后高悬一匾，上书四个苍劲大字——

「有教无类」。

登记官抬首，目光落于汝身：

「报上名来，何方人士，为何求学于稷下？」

【此回答将影响汝与学宫各势力的初始关系】`,background:"prolog_0_3",nextNode:"prolog_0_3_choice"},{id:"prolog_0_3_choice",type:"choice",speaker:"登记官",emotion:"normal",content:`登记官执笔以待，神色平和却专注。

【汝当如何回应？】`,choices:[{id:"prolog_0_3_direct",text:"💬 直言：「在下孟舆，一介布衣。久闻稷下广纳百家的盛名，特来求学。不为扬名，只为明白一事——这天下，何为正道？」",effects:{stats:{courage:2},flags:{registration_style:"direct",questioning_spirit:!0},relationships:{registration_official:{affection:2,trust:5}}},nextNode:"prolog_0_3_direct_result"},{id:"prolog_0_3_graceful",text:"🤝 婉言：「小生孟舆，来自临淄。家父生前常言，稷下学宫乃天下学子向往之地。吾虽不才，亦欲继承父志，来此求学问道。」",effects:{stats:{charm:2},flags:{registration_style:"graceful",filial_piety:!0},relationships:{registration_official:{affection:5,trust:3}}},nextNode:"prolog_0_3_graceful_result"},{id:"prolog_0_3_inquire",text:"❓ 反问：「敢问大人，何等之人方能入稷下学宫？是才高八斗者？心怀天下者？亦或……另有标准？」",effects:{stats:{wisdom:2,insight:1},flags:{registration_style:"inquire",independent_thinking:!0},relationships:{registration_official:{affection:4,trust:4}}},nextNode:"prolog_0_3_inquire_result"},{id:"prolog_0_3_silent",text:"🤫 沉默：（不言一语，只默默呈上推荐信）",effects:{stats:{insight:2,courage:1},flags:{registration_style:"silent",mysterious:!0},relationships:{registration_official:{affection:3,trust:8}}},nextNode:"prolog_0_3_silent_result"}]},{id:"prolog_0_3_direct_result",type:"dialogue",speaker:"登记官",emotion:"happy",content:`汝之声于殿中回荡，铿锵有力。

登记官眉峰微挑，执笔之手为之一顿。

「好大的口气。」

彼翻开汝之推荐信，神色骤变。

汝留意到——彼见信封上之印章时，眼角闪过一抹不易察觉之波动。

「……原来如此。」

彼合上信封，复又抬首，目光中多了一丝审视。

「进去罢。里面自有人考验你。」

彼指了指殿宇深处的一道侧门。

【登记官对汝刮目相看】`,background:"prolog_0_3",nextNode:"prolog_0_4"},{id:"prolog_0_3_graceful_result",type:"dialogue",speaker:"登记官",emotion:"happy",content:`汝语调平和，举止有度。

登记官颔首，神色为之缓和。

「家学渊源，甚好。」

彼于簿上写下数笔，随即将信封收入袖中。

「稷下学宫正需汝这般学子。」

彼自案上取下一枚令牌，递于汝手。

「此为临时通行令。新生请于东院集合，自有人引汝。」

【登记官对汝心生好感】`,background:"prolog_0_3",nextNode:"prolog_0_4"},{id:"prolog_0_3_inquire_result",type:"dialogue",speaker:"登记官",emotion:"happy",content:`汝之问令登记官搁下了笔。

彼放下笔，认真打量汝片刻。

殿内倏然静谧，余者皆抬首望来。

「有点意思。」

彼嘴角微扬，眼中闪过一丝赞许。

「稷下学宫，最喜汝这般学生。」

彼起身，向汝微微欠身——此乃少见之礼遇。

「请进。里面有人在等汝。」

【登记官对汝的独立思考印象深刻】`,background:"prolog_0_3",nextNode:"prolog_0_4"},{id:"prolog_0_3_silent_result",type:"dialogue",speaker:"登记官",emotion:"surprised",content:`汝不言，只将推荐信递了过去。

登记官接过信封，细细审视。

其目光在信封印章上停留片刻，神色转而复杂。

殿内一时静寂。

良久，彼缓缓开口：

「……汝不必言，吾亦知之矣。」

彼之声比方才低沉了几分。

「彼临终前托人带来的信，吾等候送信之人已久。」

「不料——竟是汝。」

彼起身，向汝颔首。

「进去罢。有人将亲考汝。」

【登记官似与汝父有旧】`,background:"prolog_0_3",nextNode:"prolog_0_4"},{id:"prolog_0_4",type:"narration",content:`穿过长廊，汝来到学宫最深处的一座殿宇。

殿内光线昏暗，唯正中有一束光自穹顶洒下。

那束光，落在一位白发苍苍的老者身上。

彼端坐于案后，闭目凝神。

未睁眼，却已给人一种不怒自威之压迫感。

稷下学宫之主——世人传说中的通儒。

四下寂然，唯殿外风声偶尔穿堂而过。

汝留意到，此殿名为——「问道堂」。`,background:"prolog_0_4",nextNode:"prolog_0_4_intro"},{id:"prolog_0_4_intro",type:"dialogue",speaker:"稷下宫主",emotion:"normal",content:`（缓缓睁眼，目光深邃如渊。

「汝来矣。」

彼之声苍老却有力，于空旷殿中回响。

「引汝前来之人……已不在人世矣。」

汝心猛地一沉。

那封信——那封汝一直珍藏的信——竟是来自一位已故之人？`,background:"prolog_0_4",nextNode:"prolog_0_4_choice_1"},{id:"prolog_0_4_choice_1",type:"choice",speaker:"稷下宫主",emotion:"normal",content:`听闻此言，汝心猛地一沉。

【汝当如何反应？】`,choices:[{id:"prolog_0_4_shock",text:"😢「不在人世？这封信是……」（追问详情）",effects:{stats:{courage:1},flags:{reaction_to_death:"shock",emotional:!0},relationships:{school_master:{affection:0,trust:-2}}},nextNode:"prolog_0_4_death_detail"},{id:"prolog_0_4_calm",text:"🤔「……请问，此信究竟出自何人之手？」（冷静追问）",effects:{stats:{wisdom:1},flags:{reaction_to_death:"calm",rational:!0},relationships:{school_master:{affection:2,trust:3}}},nextNode:"prolog_0_4_death_detail"},{id:"prolog_0_4_listen",text:"👂 沉默聆听，等候宫主继续",effects:{stats:{insight:1},flags:{reaction_to_death:"listen",patient:!0},relationships:{school_master:{affection:3,trust:2}}},nextNode:"prolog_0_4_death_detail"}]},{id:"prolog_0_4_death_detail",type:"dialogue",speaker:"稷下宫主",emotion:"sad",content:`宫主自袖中取出一封泛黄的信函，正是汝手中那封之副本。

「此信，乃彼临终前托人转交于吾者。」

「彼云，汝乃其选中之人。」

「乃继承其道路之人。」

汝心中震动，难以自抑。

宫主抬首，首次直视汝之双眸。

「而汝……究竟是否配得上这封推荐信？」

「且让吾一试。」`,background:"prolog_0_4",nextNode:"prolog_0_4_test_intro"},{id:"prolog_0_4_test_intro",type:"choice",speaker:"稷下宫主",emotion:"normal",content:`「稷下学宫，有一个传统。」

「每一个入学之人，都需通过一场试炼。」

「此试炼，名为『心境』。」

「汝将见三处幻境——墨家、法家、道家之困境。」

「汝之抉择，将决定汝与各家之缘法。」

【汝准备好了吗？】`,choices:[{id:"prolog_0_4_ready",text:"⚔️「来吧！吾已准备好了！」",effects:{stats:{courage:1},flags:{attitude_test:"eager"},relationships:{school_master:{affection:1,trust:1}}},nextNode:"prolog_0_4_mind_test_start"},{id:"prolog_0_4_cautious",text:"🛡️「吾当全力以赴，但求无愧于心」",effects:{stats:{wisdom:1},flags:{attitude_test:"cautious"},relationships:{school_master:{affection:2,trust:2}}},nextNode:"prolog_0_4_mind_test_start"},{id:"prolog_0_4_question",text:"❓「敢问宫主，若试炼失败会如何？」",effects:{stats:{insight:1},flags:{attitude_test:"questioning"},relationships:{school_master:{affection:0,trust:3}}},nextNode:"prolog_0_4_test_explain"}]},{id:"prolog_0_4_test_explain",type:"dialogue",speaker:"稷下宫主",emotion:"happy",content:`宫主微微一笑：

「好问。」

「试炼无失败之说。」

「唯有『适合』与『不适合』。」

「若汝之心境与某家相合，汝便与那家有缘。」

「若不合，亦无妨——稷下百家，总有一家适合汝。」

「或者……」

彼目光深邃：

「汝可开创属于汝自己的道路。」

「汝准备好了吗？」`,background:"prolog_0_4",nextNode:"prolog_0_4_mind_test_start"},{id:"prolog_0_4_mind_test_start",type:"narration",content:`光芒涌入，将汝包裹。

当汝再次睁开眼时——

已身处另一番天地。`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_1_intro"},{id:"prolog_0_mind_1_intro",type:"narration",content:`【心境测试·第一幕

汝发现自己置身于一片燃烧之废墟。

此曾是一座村庄——或者说，曾经是。

火焰吞噬茅屋，浓烟蔽日。

汝见一群衣衫褴褛之平民正在逃窜。

他们扶老携幼，脸上写满恐惧与绝望。

远处，追兵的喊杀声越来越近……】`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_1_scene"},{id:"prolog_0_mind_1_scene",type:"dialogue",speaker:"墨家弟子",emotion:"determined",content:`一位年轻人挡在逃难人群之最后。

彼身着墨色短衣，手持一柄短戈。

虽知实力悬殊，仍毅然挺身而立。

「汝等先走！吾来挡之！」

追兵乃训练有素之士兵，人数众多。

这位墨家弟子之抵抗，注定徒劳。

「哈哈哈！」追兵首领大笑，「一个墨家的书呆子，也敢挡路？」

「今日，便让汝知晓何为现实！」`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_1_choice"},{id:"prolog_0_mind_1_choice",type:"choice",speaker:"追兵首领",emotion:"angry",content:`「喂，汝！闲杂人等速速让开！」

「此乃吾等与墨家之恩怨，与汝无关！」

墨家弟子亦望见汝，眼中闪过一丝希望。

「这位兄台……若汝愿意，请助这些无辜百姓……」

【汝当如何抉择？】`,background:"prolog_0_mind_1",choices:[{id:"prolog_0_mind_1_fight",text:"⚔️「以多欺少，算什么英雄？有本事冲吾来！」",effects:{stats:{courage:3},flags:{mozi_test:"fight",helped_innocent:!0},relationships:{mozi_disciple:{affection:5,trust:5}}},nextNode:"prolog_0_mind_1_fight_result"},{id:"prolog_0_mind_1_negotiate",text:"🗣️「且慢！诸位可愿听吾一言？」",effects:{stats:{charm:2,wisdom:1},flags:{mozi_test:"negotiate",peaceful_solution:!0},relationships:{mozi_disciple:{affection:3,trust:3}}},nextNode:"prolog_0_mind_1_negotiate_result"},{id:"prolog_0_mind_1_strategy",text:"💡 暗中观察，寻找突破口",effects:{stats:{insight:2,wisdom:1},flags:{mozi_test:"strategy",clever_solution:!0},relationships:{mozi_disciple:{affection:2,trust:4}}},nextNode:"prolog_0_mind_1_strategy_result"},{id:"prolog_0_mind_1_avoid",text:"🚶 避开冲突，寻找其他帮助",effects:{stats:{insight:1},flags:{mozi_test:"avoid"},relationships:{mozi_disciple:{affection:-2,trust:-1}}},nextNode:"prolog_0_mind_1_avoid_result"}]},{id:"prolog_0_mind_1_fight_result",type:"narration",content:`汝挺身立于墨家弟子身前。

一番激战，汝等成功拖住追兵，百姓得以逃脱。

然汝亦身负重伤。

墨家弟子扶着汝，眼中满是感激：

「多谢兄台！墨家必不忘汝之恩情！」

「兼爱非攻——汝乃真正践行墨道之人！」`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_2_intro"},{id:"prolog_0_mind_1_negotiate_result",type:"narration",content:`汝挺身而出，以言语化干戈。

追兵首领不耐烦打断：「少废话！」

然汝之言仍令部分人犹豫。

趁追兵分神之际，墨家弟子引百姓自小路遁去。

待一切平息，墨家弟子向汝拱手：

「多谢兄台相助！汝虽非墨家，却行墨家之事！」`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_2_intro"},{id:"prolog_0_mind_1_strategy_result",type:"narration",content:`汝未冲动行事，而是静观四周。

汝发现一条隐蔽小路，通往山林深处。

趁追兵注意力为墨家弟子所吸引，汝悄然引部分百姓自小路转移。

待追兵察觉时，多数百姓已消失在密林之中。

墨家弟子望汝撤离之处，微微颔首：

「好眼力……这位兄台，乃人才也。」`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_2_intro"},{id:"prolog_0_mind_1_avoid_result",type:"narration",content:`汝选择避开冲突。

然而——

汝回首望去，只见火光冲天，墨家弟子倒在血泊之中。

百姓四散奔逃，哭声震天。

汝未能救下任何人。

【这是……逃避的代价吗？】`,background:"prolog_0_mind_1",nextNode:"prolog_0_mind_2_intro"},{id:"prolog_0_mind_2_intro",type:"narration",content:`画面渐渐模糊，汝感觉自己正在下沉……

穿过一层薄薄的光幕——

当汝再次睁开眼时……

【心境测试·第二幕

汝发现自己站在一座公堂之上。

堂中央高悬一匾，上书「明镜高悬」四字。

一位身着黑色法袍之官员端坐于案后，面容冷峻，目光如电。

此乃法家之审判现场……】`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_2_scene"},{id:"prolog_0_mind_2_scene",type:"dialogue",speaker:"法家官员",emotion:"angry",content:`公堂中央跪着一人，乃窃贼。

彼蓬头垢面，瘦骨嶙峋。

「堂下何人？」

「小人……小人名阿福……」

「所犯何事？」

「小人……小人偷了一枚……一枚馒头……」

人群中传来议论纷纷：

「才一枚馒头啊……」

「闻说是为救彼病重之老母……」`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_2_verdict"},{id:"prolog_0_mind_2_verdict",type:"dialogue",speaker:"法家官员",emotion:"serious",content:`法家官员抬手，人群立时寂静。

「按律——窃盗者，当断其手。」

阿福瘫软在地，面如死灰。

「然念其初犯，减为鞭刑三十。」

「来人，行刑！」

汝见阿福目中无怨恨，唯有绝望。

还有……一丝解脱。

【汝当如何抉择？】`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_2_choice"},{id:"prolog_0_mind_2_choice",type:"choice",speaker:"system",content:"【汝当如何抉择？】",background:"prolog_0_mind_2",choices:[{id:"prolog_0_mind_2_support",text:"⚖️「法不可违！若今日破例，明日便有千人效仿！」",effects:{stats:{courage:2},flags:{legalist_test:"support",upheld_law:!0},relationships:{legalist_official:{affection:5,trust:5}}},nextNode:"prolog_0_mind_2_support_result"},{id:"prolog_0_mind_2_plead",text:"💬「律法之外，尚有人情！求大人予其一悔过之机！」",effects:{stats:{charm:2},flags:{legalist_test:"plead",showed_mercy:!0},relationships:{legalist_official:{affection:-1,trust:2}}},nextNode:"prolog_0_mind_2_plead_result"},{id:"prolog_0_mind_2_compromise",text:"💡「大人，何不使其以劳役赎罪？既全法理，又显仁心？」",effects:{stats:{wisdom:2,charm:1},flags:{legalist_test:"compromise",balanced_approach:!0},relationships:{legalist_official:{affection:3,trust:4}}},nextNode:"prolog_0_mind_2_compromise_result"},{id:"prolog_0_mind_2_question",text:"❓「敢问大人——律法由谁而定？为谁而立？」",effects:{stats:{insight:2,wisdom:1},flags:{legalist_test:"question",philosophical:!0},relationships:{legalist_official:{affection:0,trust:3}}},nextNode:"prolog_0_mind_2_question_result"}]},{id:"prolog_0_mind_2_support_result",type:"narration",content:`汝挺身而出，声若洪钟。

法家官员望了汝一眼，目中闪过赞许。

「善。有胆识。」

彼转身下令：「行刑！」

鞭声呼啸而下，阿福痛苦呻吟。

然汝未曾移开目光。

此乃法之代价。

【法家之门，向汝敞开】`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_3_intro"},{id:"prolog_0_mind_2_plead_result",type:"narration",content:`汝挺身而出，言辞恳切。

法家官员冷冷望着汝。

「人情？法者，天下之公器。岂可因私情而废公法？」

彼挥手：「行刑！」

汝之求情未能改变结局。

然人群中有人向汝投来感激目光。

【虽败犹荣，仁心可见】`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_3_intro"},{id:"prolog_0_mind_2_compromise_result",type:"narration",content:`汝挺身而出，语调和而坚定。

法家官员沉默片刻。

「……劳役赎罪？」

彼若有所思，点了点头。

「倒也是个折中之法。」

「阿福，改为劳役一年。退堂！」

【法家对汝的智慧刮目相看】`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_3_intro"},{id:"prolog_0_mind_2_question_result",type:"narration",content:`汝开口，声于大堂中回荡。

「律法，由王者而定，为天下而立。」

「然汝之问，非此时所当问也。」

彼挥手行刑，似不愿续此话题。

然汝留意到——彼目中有一丝……动摇？

【对律法本质的追问，令法家陷入沉思】`,background:"prolog_0_mind_2",nextNode:"prolog_0_mind_3_intro"},{id:"prolog_0_mind_3_intro",type:"narration",content:`画面再次模糊，汝感觉自己在上升……

穿过一层淡淡的金光——

当一切再次清晰时……

【心境测试·第三幕

汝立于悬崖之畔。

眼前乃一片无垠云海。

远处，云海之下隐约可见一座小村落。

那乃是汝梦中无数次见及之处——故乡。

风自崖下吹来，带着云雾之润泽……`,background:"prolog_0_mind_3",nextNode:"prolog_0_mind_3_scene"},{id:"prolog_0_mind_3_scene",type:"dialogue",speaker:"祖父",emotion:"happy",content:`「孩子。」

一道苍老之声自身后传来。

汝转身——

一位白发老者立于身后。其容貌，竟与汝已故之祖父一般无二。

祖父……已谢世十年矣。

「孩子，汝这一生所求为何？」

汝沉默良久。

云海翻涌，映照汝之心境。

「是权倾天下？」

云中浮现第一幅画面——华服高位，群臣朝拜。

「是学贯百家？」

云中浮现第二幅画面——著作等身，学子问道。

「还是……」

老者指向云海下之故乡。

「寻得归途？」

云中浮现第三幅画面——小院炊烟，祖父膝前。`,nextNode:"prolog_0_mind_3_choice"},{id:"prolog_0_mind_3_choice",type:"choice",speaker:"祖父",emotion:"happy",content:`老者微微一笑：

「汝之抉择为何？」`,background:"prolog_0_mind_3",choices:[{id:"prolog_0_mind_3_power",text:"👑「吾要权倾天下！大丈夫当提三尺剑，立不世功！」",effects:{stats:{fame:3,courage:2},flags:{dao_test:"power",ambition:!0},relationships:{school_master:{affection:1,trust:2}}},nextNode:"prolog_0_mind_3_power_result"},{id:"prolog_0_mind_3_wisdom",text:"📚「吾要学贯百家，明白天下至理！」",effects:{stats:{wisdom:3,insight:2},flags:{dao_test:"wisdom",scholar:!0},relationships:{school_master:{affection:2,trust:2}}},nextNode:"prolog_0_mind_3_wisdom_result"},{id:"prolog_0_mind_3_home",text:"🏠「吾想归家……那些简单快乐之日，才是吾所真正想要之」",effects:{stats:{charm:2,wisdom:2},flags:{dao_test:"home",nostalgic:!0},relationships:{school_master:{affection:3,trust:1}}},nextNode:"prolog_0_mind_3_home_result"},{id:"prolog_0_mind_3_no_answer",text:"🤔「吾不知……」（诚实的沉默）",effects:{stats:{insight:3,wisdom:2},flags:{dao_test:"unknown",honest:!0},relationships:{school_master:{affection:2,trust:3}}},nextNode:"prolog_0_mind_3_unknown_result"}]},{id:"prolog_0_mind_3_power_result",type:"narration",content:`汝之声于云海中回荡。

「吾要权倾天下！」

云海中，画面一转——汝见己身着华服，高坐于殿堂之上。

老者颔首：

「有志气。然权力之路，荆棘遍布。汝可备矣？」

汝目光坚定：

「虽千万人，吾往矣。」`,background:"prolog_0_mind_3",nextNode:"prolog_0_mind_complete"},{id:"prolog_0_mind_3_wisdom_result",type:"narration",content:`汝之声坚定而清晰。

「吾要学贯百家，明白天下至理！」

云海中，画面一转——汝见己立于学宫之巅，著作等身。

老者微微一笑：

「求知若渴。然知识无涯，汝可备足否？」

汝点头：

「学海无涯，唯勤是岸。」`,background:"prolog_0_mind_3",nextNode:"prolog_0_mind_complete"},{id:"prolog_0_mind_3_home_result",type:"narration",content:`汝之目光望向云海下之故乡。

「吾想归家……」

云海中，画面一转——汝见己立于故乡小院之中。

老者轻叹：

「返璞归真。然汝可放下一切否？」

汝沉默良久，最终摇头：

「放不下。但吾会记住。」`,background:"prolog_0_mind_3",nextNode:"prolog_0_mind_complete"},{id:"prolog_0_mind_3_unknown_result",type:"narration",content:`汝沉默矣。

老者望着汝，目中闪过一丝欣慰：

「诚实。」

「不知，优于谬解自以为知。」

「于此之际，多数人必给出一答。」

「而汝，选择坦诚。」

彼转身，向云海深处行去：

「或许……此方为真正之始。」`,background:"prolog_0_mind_3",nextNode:"prolog_0_mind_complete"},{id:"prolog_0_mind_complete",type:"narration",content:`云海翻涌，将汝包裹。

光芒涌入，景象消散……

汝重新立于问道堂中。

稷下宫主仍立于汝之前，目光深邃。

「汝归来矣。」

彼之声带着一丝不易察觉之满意。

「心境测试……汝通过矣。」

彼转身，缓步归于案后。

「自今起，汝乃稷下学宫之正式弟子。」`,background:"prolog_0_4",nextNode:"prolog_0_end"},{id:"prolog_0_end",type:"choice",speaker:"稷下宫主",emotion:"normal",content:`「然在此之前——」

彼自案上取下一卷竹简，递于汝手。

「汝须选择欲深入研习之门派。」

「十六门派，各有所长。」

「儒家言仁义，法家讲严明，道家倡自然，墨家主兼爱……」

「选择汝最认同之道。」

【此选择将决定汝在学宫中的主要成长路线】`,background:"prolog_0_4",choices:[{id:"prolog_0_choose_mozi",text:"🏛️ 墨家——兼爱与非攻之道",effects:{stats:{courage:1},flags:{chosen_faction:"mozi",chapter_1_path:"mozi"},path:"mozi"},nextNode:"prolog_0_faction_epilogue"},{id:"prolog_0_choose_confucian",text:"📜 儒家——仁义与秩序之道",effects:{stats:{charm:1},flags:{chosen_faction:"confucian",chapter_1_path:"confucian"},path:"confucian"},nextNode:"prolog_0_faction_epilogue"},{id:"prolog_0_choose_legalist",text:"⚖️ 法家——法治与秩序之道",effects:{stats:{wisdom:1},flags:{chosen_faction:"legalist",chapter_1_path:"legalist"},path:"legalist"},nextNode:"prolog_0_faction_epilogue"},{id:"prolog_0_choose_daoist",text:"☯️ 道家——无为与自然之道",effects:{stats:{insight:1},flags:{chosen_faction:"daoist",chapter_1_path:"daoist"},path:"daoist"},nextNode:"prolog_0_faction_epilogue"},{id:"prolog_0_choose_observe",text:"👁 暂不决定——先四处游观，观望全局",effects:{stats:{wisdom:1},flags:{chosen_faction:"none",chapter_1_path:"universal"},path:"universal"},nextNode:"prolog_0_faction_epilogue"}]},{id:"prolog_0_faction_epilogue",type:"choice",speaker:"稷下宫主",emotion:"normal",content:"彼颔首，将竹简收回案上。",background:"prolog_0_4",choices:[{id:"prolog_0_epilogue_mozi",text:"（默记于心：兼爱非攻）",nextNode:"prolog_0_ending",conditions:[{type:"flag",target:"chosen_faction",operator:"eq",value:"mozi"}],disabledReason:"汝所选非此道。",effects:{}},{id:"prolog_0_epilogue_confucian",text:"（默记于心：仁义秩序）",nextNode:"prolog_0_ending",conditions:[{type:"flag",target:"chosen_faction",operator:"eq",value:"confucian"}],disabledReason:"汝所选非此道。",effects:{}},{id:"prolog_0_epilogue_legalist",text:"（默记于心：法治严明）",nextNode:"prolog_0_ending",conditions:[{type:"flag",target:"chosen_faction",operator:"eq",value:"legalist"}],disabledReason:"汝所选非此道。",effects:{}},{id:"prolog_0_epilogue_daoist",text:"（默记于心：无为自然）",nextNode:"prolog_0_ending",conditions:[{type:"flag",target:"chosen_faction",operator:"eq",value:"daoist"}],disabledReason:"汝所选非此道。",effects:{}},{id:"prolog_0_epilogue_none",text:"（暂存于心：尚未决定）",nextNode:"prolog_0_ending",conditions:[{type:"flag",target:"chosen_faction",operator:"eq",value:"none"}],disabledReason:"汝已有所选。",effects:{}}]},{id:"prolog_0_ending",type:"ending",speaker:"稷下宫主",emotion:"normal",content:`「汝之所选，吾已记下。」

「若已有所属，该派长老将负责汝之修行；若尚在游观，学宫诸师亦乐见汝之独立思量。」

「三年之后——」

彼目光转而深邃：

「汝将成为何等之人，取决于汝这三年之抉择。」

「去吧。」

「汝之故事，方才启幕。」

【序章·稷下之梦·完】

【系统提示：存档已自动保存】`,background:"prolog_0_4",nextNode:"ch_moru_001_n001"}],Lr=[{id:"ch_moru_001_n001",type:"narration",content:`【第一章上半·初试论场】

晨钟三响，问道堂外已人声鼎沸。

汝甫完成入门礼，便被告知须参与一场"墨儒联合试辩"。

此非胜负之局，乃学宫观察新弟子之第一道门槛。`,background:"wendao_hall",music:"bgm_story_intro_01",nextNode:"ch_moru_001_n002"},{id:"ch_moru_001_n002",type:"dialogue",speaker:"执教长史",emotion:"thinking",content:`「今日辩题：『救急之举，应先立规还是先施援？』」

「汝不必赢，但须使人见汝之判断。」

「谨记，稷下所重者非口舌之快，乃证据、秩序与担当。」`,background:"wendao_hall",nextNode:"ch_moru_001_n003"},{id:"ch_moru_001_n003",type:"choice",speaker:"汝",emotion:"normal",content:"辩题将启，汝决意先从哪条路切入？",background:"wendao_hall",choices:[{id:"ch_moru_001_n003_c01",text:"公开取证：先于堂前收集证词与实情",effects:{stats:{insight:1},flags:{public_evidence_route:!0},relationships:{mozi:{trust:1}},path:"public_evidence"},nextNode:"ch_moru_001_n004"},{id:"ch_moru_001_n003_c02",text:"私下斡旋：先寻儒、墨两方关键人沟通",effects:{stats:{charm:1},flags:{silent_bargain_route:!0},relationships:{confucian:{trust:1}},path:"silent_bargain"},nextNode:"ch_moru_001_n006"},{id:"ch_moru_001_n003_c03",text:"谨慎观望：先旁听，待双方露出破绽再入场",effects:{stats:{wisdom:1},flags:{cautious_route:!0},path:"cautious_observe"},nextNode:"ch_moru_001_n008"}]},{id:"ch_moru_001_n004",type:"dialogue",speaker:"墨家弟子",emotion:"determined",content:`「灾民等不起空谈。」

「若制度今日不能救人，那便先救人，再补制度。」

汝于旁记录了三份现场证词，发现争议核心并非善恶，乃是执行顺序。`,background:"academy_court",nextNode:"ch_moru_001_n005"},{id:"ch_moru_001_n005",type:"choice",speaker:"汝",emotion:"thinking",content:"汝将如何处置手中之公开证据？",background:"academy_court",choices:[{id:"ch_moru_001_n005_c01",text:"整理成可核验清单，先交学宫执律记录",effects:{stats:{insight:1},flags:{evidence_locked:!0,mentor_trust:1},relationships:{mozi:{trust:1},confucian:{affection:1}}},nextNode:"ch_moru_001_n010"},{id:"ch_moru_001_n005_c02",text:"直接于堂前质询法条漏洞，逼对方立刻回应",effects:{stats:{courage:1},flags:{offended_legalist:!0},relationships:{mozi:{affection:1}}},nextNode:"ch_moru_001_n010"}]},{id:"ch_moru_001_n006",type:"dialogue",speaker:"儒家讲席",emotion:"normal",content:`「援急可贵，但若无秩序，明日仍会重演。」

「汝若能给出『先救后规』之可执行次序，礼院可为其背书。」`,background:"rites_hall",nextNode:"ch_moru_001_n007"},{id:"ch_moru_001_n007",type:"choice",speaker:"汝",emotion:"thinking",content:"斡旋方案如何落地？",background:"rites_hall",choices:[{id:"ch_moru_001_n007_c01",text:'提出"先援三日、后立细则"之折中议程',effects:{stats:{wisdom:1},flags:{etiquette_support:!0,mentor_trust:1},relationships:{confucian:{trust:2},mozi:{trust:1}}},nextNode:"ch_moru_001_n010"},{id:"ch_moru_001_n007_c02",text:"私下交换承诺，先保场面稳定",effects:{stats:{charm:1,fame:-1},flags:{private_deal:!0},relationships:{confucian:{affection:1}}},nextNode:"ch_moru_001_n010"}]},{id:"ch_moru_001_n008",type:"narration",content:`汝于廊下完整旁听了两轮交锋。

墨方抓"救急时效"，儒方抓"规则可复制"。

汝遂意识及：此争论真正缺者，乃"可被双方接受之执行顺序"。`,background:"academy_corridor",nextNode:"ch_moru_001_n009"},{id:"ch_moru_001_n009",type:"choice",speaker:"汝",emotion:"thinking",content:"汝决意如何入场？",background:"academy_corridor",choices:[{id:"ch_moru_001_n009_c01",text:'先递交旁听笔记，请双方按"争点-证据"复述',effects:{stats:{insight:1},flags:{record_ready:!0},relationships:{confucian:{trust:1},mozi:{trust:1}}},nextNode:"ch_moru_001_n010"},{id:"ch_moru_001_n009_c02",text:"保持中立，不站队，只给流程建议",effects:{stats:{fame:-1,wisdom:1},flags:{neutral_observer:!0}},nextNode:"ch_moru_001_n010"}]},{id:"ch_moru_001_n010",type:"choice",speaker:"学宫评议席",emotion:"normal",content:`钟声再响，众目皆聚。

「新弟子，今由汝给出最终主张。」`,background:"debate_hall",choices:[{id:"ch_moru_001_n010_c01",text:"举证直陈：先公开证据，再按三日试行立规",conditions:[{type:"flag",target:"public_evidence_route",operator:"eq",value:!0}],effects:{stats:{fame:1},flags:{ch_moru_001_completed:!0,chapter_outcome:"positive"},relationships:{mozi:{trust:1},confucian:{trust:1}},path:"chapter1_positive"},nextNode:"ending_ch_moru_001_positive"},{id:"ch_moru_001_n010_c02",text:"折中调停：先援后规，限定时效并留复盘口",effects:{stats:{wisdom:1},flags:{ch_moru_001_completed:!0,chapter_outcome:"neutral"},relationships:{confucian:{affection:1},mozi:{affection:1}},path:"chapter1_neutral"},nextNode:"ending_ch_moru_001_neutral"},{id:"ch_moru_001_n010_c03",text:"暂不表态：建议延后裁决，先由长老接管",effects:{stats:{fame:-1},flags:{ch_moru_001_completed:!0,chapter_outcome:"degraded"},path:"chapter1_degraded"},nextNode:"ending_ch_moru_001_degraded"}]},{id:"ending_ch_moru_001_positive",type:"ending",speaker:"学宫评议席",emotion:"normal",content:`【第一章上半结果：正向收束】

汝之证据链与执行顺序皆站得住脚。

墨、儒两席虽仍有分歧，却第一次于同一份议程上签字。

【已记录】公议取证路线`,background:"debate_hall",nextNode:"transition_ch_moru_001_part2"},{id:"ending_ch_moru_001_neutral",type:"ending",speaker:"学宫评议席",emotion:"thinking",content:`【第一章上半结果：稳态收束】

汝未赢得满堂喝彩，然成功避免了争执升级。

双方同意进入"三日试行"，汝获继续观察之权限。

【已记录】折中调停路线`,background:"debate_hall",nextNode:"transition_ch_moru_001_part2"},{id:"ending_ch_moru_001_degraded",type:"ending",speaker:"学宫评议席",emotion:"normal",content:`【第一章上半结果：降级收束】

汝选择了保守方案，冲突被压下，然核心分歧尚未解决。

长老席接管后续裁决，汝被要求补交完整论证。

【已记录】观望降级路线`,background:"debate_hall",nextNode:"transition_ch_moru_001_part2"},{id:"transition_ch_moru_001_part2",type:"narration",speaker:"旁白",emotion:"normal",content:`【第一章·上半 完】

论辩落幕，余音袅袅。

明德殿外，夕阳西沉，将天际染成一片血红。

汝立于殿前石阶之上，望着众人渐渐散去，心中思绪如潮。

墨家救急之说，儒家规矩之论……

两派争执，各执一词，汝夹于其中，当如何自处？

汝低头沉思，不觉间握紧了怀中那封泛黄的信函——

父亲……

彼临终所言，汝至今仍不甚明白。

「若有难，可凭此信入稷下……」

何难之有？父亲究竟知晓什么？

忽而，汝脑海中闪过一道身影——

那梦中老者，腰悬酒葫芦，目光如电……

「汝父当年于此地，亦曾见吾……」

「彼时彼刻，恰如此时此刻！」

那老者究竟是何方神圣？与父亲又有何渊源？

正当汝沉思之际，一阵晚风拂过，带来丝丝凉意。

汝抬首四望——

学宫之内，暮色渐浓。

远处藏书阁的轮廓隐于暮霭之中，若隐若现；
近处诸生三三两两，交头接耳；
空气中似有一股暗流涌动……

墨法之争，方兴未艾；
秦国阴影，隐隐浮现；
父亲之谜，待解未解；

一切的一切，都指向同一个地方——

稷下学宫。

汝深吸一口气，目光渐渐坚定。

既入此门，便无退路。

无论前路如何迷雾重重，无论真相如何深藏不露——

汝，都要——

求一个明白。

*夜色渐深，明月东升。*

*稷下学宫之篇章，方才启幕……*

【待续】`,background:"mingde_hall_sunset",nextNode:"ch_moru_001_n011"}],Wr=[{id:"ch_moru_001_n011",type:"narration",content:`【第一章下半·藏书阁探秘】

试辩结束后的黄昏，汝独自漫步于学宫之中。

夕阳西斜，将稷下学宫染上一层金红，亦将汝之影子拉得老长。

汝心中仍回味着白日论辩之得失——墨家救急为先，儒家规矩为本，两派争执不休，各执一词。

汝究竟该信哪家？

正沉思间，忽闻路旁两位老儒正在闲聊：

「听闻昨日有弟子于藏书阁寻得前人遗篇，竟是失传数十载的孤本……」

「唉，藏书阁中何止千万竹简，能寻得一二者，皆是有缘之人。」

「是啊……」其中一人压低声音，「听闻多年前有位孟姓学者，其学颇为独特，后被逐出学宫，其书亦被封存于阁中某处……」

汝心头猛地一跳——孟姓？

父亲临终前喃喃提及的「观心」之学，难道竟藏于此处？

一种莫名的牵引，自心底升腾而起，仿佛有根无形的丝线，在召唤着汝。

不自觉间，汝已循着某种牵引，来到一处僻静之所——

藏书阁。

三层高楼，飞檐翘角，直刺苍穹。
暮色之中，更显古朴庄严。

阁门之上，高悬一匾，上书四个古朴大字——

「博闻强识」

笔力苍劲，似有千钧之势。

汝轻推扉门，「吱呀」一声，门扉应声而开。

阁内灯火初上，摇曳的光芒映照着层层叠叠的书架。
竹简、帛书、纸卷，卷帙浩繁，目不暇接。
空气中弥漫着陈年墨香与竹木清气，沁人心脾。

一排排书架如林，幽深莫测。
管理的皓首老者正于案前打盹，桌上茶盏已凉。

汝屏息凝神，悄然入内。

足音轻踏于木地板上，发出细微的「咯吱」声响，在寂静的阁中格外清晰。

汝不知自己缘何如此谨慎——
或许，是那莫名的牵引在作祟罢。`,background:"library",nextNode:"ch_moru_001_n012"},{id:"ch_moru_001_n012",type:"narration",content:`汝穿行于书架之间，目光掠过一卷卷竹简。

《道德经》、《南华经》、《春秋繁露》……皆是大路货色，无甚稀奇。

然而——

不知从何处起，汝发现自己已身处阁楼深处。

此处光线昏暗，与方才判若两处。

书架上积满尘埃，似是久无人动。
架上竹简排列杂乱，仿佛被人刻意掩藏。

汝心下奇怪——藏书阁乃学宫重地，何以此处如此荒废？

正当汝疑惑之际——

一道微光忽从某处透出，若隐若现。

汝循光望去，但见书架最底层，一卷竹简正泛着幽幽微光！

此光……从何而来？

汝心头大震，俯身探去——

那竹简触手冰凉，似有寒意透骨。

汝拂去尘土，小心翼翼展开——

封皮之上，两个古朴大字赫然入目：

【观心】

汝浑身一震！

这……这便是父亲临终所言的「观心」之学？！

刹那间，汝只觉天旋地转，四周的空气仿佛凝固。

父亲……彼究竟知晓多少？
彼之死，是否真如表面那般简单？

这竹简……为何偏偏在此时、在此地，被汝寻得？

是巧合？还是……命中注定？

汝深吸一口气，定了定神，继续向下看去。`,background:"library",nextNode:"ch_moru_001_n013"},{id:"ch_moru_001_n013",type:"narration",content:`残卷展开，借着昏黄灯火，细若游丝的字迹渐次显现。

其上文辞古奥，字字珠玑：

「观者，非视也，乃心照也。」

「视之所见者，表象也；心之所照者，本质也。」

「世人多为其所惑，只见其表，不见其里。
　唯有以心观心，方能洞察秋毫，识破虚妄。」

「纵横者，以言成事；观道者，以心通天。」

「百家争鸣，各执一端；
　然天下大道，殊途同归，万流竟发，终归大海……」

汝读至此处，心中豁然开朗！

父亲……原来彼之所学，竟是这般宏大之论！

难怪临终前言及稷下，难怪那梦中之老者提及「观」字——

原来一切早有定数！

然而——

残卷至此，竟戛然而止。

后半部分不翼而飞，只余一片空白。

汝仔细端详，但见断口处参差不齐，明显是被人刻意撕裂！

何人所为？为何而撕？

汝心头一凛——

此残卷既已被封存于阁中深处，何人竟能将其撕裂？

此人……必定知晓「观心」之学的秘密！

正当汝沉思之际——

忽然，一阵细微的脚步声自远处传来！

「咯吱——咯吱——」

有人来了！

汝心头一紧，连忙将残卷收入怀中，闪身躲入书架之后。

屏息凝神间，那脚步声愈发清晰……

越来越近……

越来越近……`,background:"library",nextNode:"ch_moru_001_n014"},{id:"ch_moru_001_n014",type:"choice",speaker:"汝",emotion:"thinking",content:`残卷在手，汝心中疑云重重。

此乃父亲遗物？为何会在此处？
又是何人所撕？

汝决意——`,background:"library",choices:[{id:"ch_moru_001_n014_c01",text:"将残卷藏于怀中，悄然离去",effects:{stats:{insight:2},flags:{found_guanxin_fragment:!0},relationships:{}},nextNode:"ch_moru_001_n015"},{id:"ch_moru_001_n014_c02",text:"向藏书阁老者打听此书来历",effects:{stats:{wisdom:1},flags:{asked_library_oldman:!0},relationships:{library_oldman:{affection:5}}},nextNode:"ch_moru_001_n014a"},{id:"ch_moru_001_n014_c03",text:"四处搜寻，看是否有其他残卷散落",effects:{stats:{insight:1},flags:{searched_library:!0},relationships:{}},nextNode:"ch_moru_001_n014b"}]},{id:"ch_moru_001_n014a",type:"dialogue",speaker:"藏书阁老者",emotion:"normal",content:`汝轻叩书案，将沉睡的老者唤醒。

老者揉揉惺忪睡眼，浑浊的目光落在汝手中残卷之上。

刹那间，彼神色骤变！

「这……这是……」

汝心中一动：「老先生识得此书？」

老者不答，只颤巍巍起身，凑近细看。

当彼看清封皮上「观心」二字时，浑身一震！

「果然……果然是此书……」

汝追问：「老先生，此书究竟有何来历？」

老者长叹一声，缓缓坐回椅中。

「汝可知，数十年前，学宫曾有一人……」

彼压低声音，目光闪烁：

「彼乃旷世之才，融汇百家之学，自成一派。」

「其名曰——」

老者忽然顿住，似是想到什么，目光警惕地扫向四周。

确认无人后，彼方继续低声道：

「其名孟伯达。」

汝心头剧震——父亲！

「彼之学，惊世骇俗，被诸子百家视为异端。」

「后因故被逐出学宫，下落不明……」

老者抬眼望向汝，目光深邃：

「汝手中既有此书，想来与那人……必有渊源。」

汝张口欲言，老者却抬手止之：

「今夜所言，已是过多。汝且记住——」

彼压低声音，几乎是耳语：

「此学宫之中，有人不愿此书重现天日。」

「汝若继续追查……须得小心。」

「尤其是——」

老者忽而望向窗外，似在回忆什么：

「当年封存此书之人，至今仍在此处。」

「且……彼非寻常之人。」

言罢，老者佝偻着起身，不愿再多言。

汝心中波涛汹涌——

父亲之死、观心之学、封存此书之人……

一切的一切，似有若无形的网，在笼罩着汝。

而那网中，还有多少秘密等待揭开？`,background:"library",nextNode:"ch_moru_001_n015"},{id:"ch_moru_001_n014b",type:"narration",content:`汝屏息凝神，借着微弱灯火，四处搜寻。

书架角落、缝隙之间、积灰之处……

忽然，汝于一处隐蔽角落发现一卷残页！

其上墨迹虽已斑驳，却仍依稀可辨——

【观心·附录】

「……孟伯达，齐国临淄人。」

「其学融汇百家，以'观'为核心，主张不执一端、不偏一隅。」

「彼言：天下之道，非此即彼皆为偏颇，唯观其本质，方能通达大道……」

汝继续向下看去——

「然孟伯达之学，太过惊世骇俗。

彼指出：儒家之仁，有差等；墨家之爱，无分别——二者皆非究竟。

法家之法治，唯刑是举；道家之无为，听其自然——亦各有所偏。

唯有观道，能合百家之长，通天下之理……」

残页至此，再次中断。

但汝已从中窥见父亲之学的一角——

原来父亲的学问，竟是如此宏大！

百家之偏，彼皆洞察；
天下之道，彼欲一观！

汝将残卷残页尽数收入怀中，悄然离去。

夜风吹拂，汝立于阁前，心中豪情顿生——

父亲未竟之业，汝当继之！

然而，汝亦不知——

此学若真为天下所容，汝将何往？

此学若果为百家所忌，汝又当如何？

月色之下，汝之身影，显得格外孤独。

但汝之目光，却前所未有地坚定。`,background:"library",nextNode:"ch_moru_001_n015"},{id:"ch_moru_001_n015",type:"narration",content:`夜色渐深，汝怀揣残卷，步出藏书阁。

明月当空，汝立于阁前石阶之上，思绪万千。

父亲……彼究竟是何等人？
其学、其道、其志……
汝知之甚少。

忽然，汝身后传来细微的脚步声。

汝心头一凛——有人跟踪？

汝猛然转身——

但见一道黑影倏忽闪过，消失在夜色之中！

是方才在阁中之人？还是另有其人？

汝心中暗忖——

莫非……是那「封存此书之人」的同党？

汝当如何？`,background:"library_night",nextNode:"ch_moru_001_n015_choice"},{id:"ch_moru_001_n015_choice",type:"choice",speaker:"汝",emotion:"thinking",content:"黑影闪现，行迹可疑。汝当如何处置？",background:"library_night",choices:[{id:"ch_moru_001_n015_c01",text:"悄然跟上，一探究竟",effects:{stats:{courage:2,insight:1},flags:{chased_shadow:!0,discovered_clue:!0},relationships:{}},nextNode:"ch_moru_001_n015_chase"},{id:"ch_moru_001_n015_c02",text:"佯作不知，加快脚步离开",effects:{stats:{wisdom:1},flags:{evaded_shadow:!0},relationships:{}},nextNode:"ch_moru_001_n016"}]},{id:"ch_moru_001_n015_chase",type:"narration",content:`汝屏息凝神，悄然跟上那道黑影。

夜色如墨，汝穿行于幽暗的回廊之中，脚步轻而疾。

那黑影似有所觉，加快了脚步。

汝紧追不舍——

忽然，那黑影拐入一处偏院，消失在一扇半掩的门后。

汝驻足，但见那偏院匾额上书——

「藏卷阁」

此处……难道是封存禁书之地？

汝正欲入内一探，忽然——

一只手从黑暗中伸出，捂住了汝之口鼻！

汝大惊，欲挣扎——

「噤声。」

一道苍老而熟悉的声音在汝耳边响起。

是那藏书阁老者！

汝心头剧震——老者为何在此？彼与那黑影有何关系？

老者松开汝，压低声音：

「汝可知，汝方才险些踏入何等深渊？」

「此处非汝该来之地。速速离去！」

「若被彼等发现汝行踪……」

老者目光中闪过一丝忧虑：

「汝之父当年，便是因此……」

彼话语未尽，忽闻远处传来脚步声。

老者神色骤变：

「有人来了！汝速离去！」

「今夜之事，切勿外传！」

言罢，老者身影一晃，消失在黑暗之中。

汝立于月下，心中疑云重重——

老者……彼究竟是何人？

彼与父亲又有何渊源？

而那黑影、那藏卷阁……

一切的一切，似有若无形的网，在笼罩着汝。

汝深吸一口气，悄然离去。

今夜所见所闻，汝须得好好消化……`,background:"academy_night",nextNode:"ch_moru_001_n016"},{id:"ch_moru_001_n016",type:"narration",content:`【第一章下半·食肆风云】

翌日午后，汝于学宫食肆用膳。

食肆之内，学子云集，人声鼎沸。
各地学子汇聚于此，高谈阔论，臧否人物。

汝正欲取食，忽闻邻桌几人低声交谈——

「听说了吗？秦国使节不日便到学宫……」

「此次非为通好，乃是为『论战大会』而来。」

「秦王欲聘天下学者入秦，共论天下一统之道……」`,background:"dining_hall",nextNode:"ch_moru_001_n017"},{id:"ch_moru_001_n017",type:"narration",content:`汝竖耳细听，又闻：

「法家那边近来与秦使走得近……」

「韩非虽口吃，文章却写得极好。秦王爱才，彼或有意赴秦。」

「嘿嘿，各有各的路数罢……」

正此时——

食肆门口，一道身影踏入。

为避免与同桌相冲，汝下意识抬眼望去——

但见来人一袭青衫，身高七尺，面容俊朗，目光如电。
举止潇洒，气度不凡。

汝心中暗赞：此人绝非寻常学子。

果不其然，食肆之内众学子纷纷侧目，窃窃私语：

「那是……苏秦？」

「鬼谷子高足！习纵横之术，曾佩六国相印！」

「听闻其周游列国，位极人臣，今日竟现于稷下？」

苏秦似有所觉，目光一转——

正与汝四目相对！

那目光深邃而锐利，仿佛能洞穿人心。

汝心中一凛——彼似在审视汝，又似在回忆什么。

良久，彼微微颔首，似有所得。`,background:"dining_hall",nextNode:"ch_moru_001_n018"},{id:"ch_moru_001_n018",type:"narration",content:`苏秦移步他处，似在思索。

汝却注意到——彼虽与旁人攀谈，目光却时不时掠向汝这边。

是错觉？还是……

正当汝疑惑之际，忽见苏秦借故离席，向汝方向走来。

彼行至汝桌旁，驻足而立。

「这位学兄，」彼拱手道，「可否借一步说话？」

汝心中一动：彼竟主动攀谈？

汝当如何应对？`,background:"dining_hall",nextNode:"ch_moru_001_n019"},{id:"ch_moru_001_n019",type:"choice",speaker:"汝",emotion:"thinking",content:"苏秦亲至相邀，汝——",background:"dining_hall",choices:[{id:"ch_moru_001_n019_c01",text:"欣然应允，与苏秦私下交谈",effects:{stats:{charm:2},flags:{met_suqin:!0},relationships:{strategist:{affection:10}}},nextNode:"ch_moru_001_n020"},{id:"ch_moru_001_n019_c02",text:"婉言相拒，表示不便打扰",effects:{stats:{wisdom:1},flags:{declined_suqin:!0},relationships:{strategist:{affection:-5}}},nextNode:"ch_moru_001_n020a"},{id:"ch_moru_001_n019_c03",text:"佯装未闻，暗中观察苏秦动向",effects:{stats:{insight:1},flags:{observed_suqin:!0},relationships:{}},nextNode:"ch_moru_001_n020a"}]},{id:"ch_moru_001_n020",type:"dialogue",speaker:"苏秦",emotion:"happy",content:`汝整衣上前，拱手道：

「在下孟舆，齐国临淄人。久仰苏子大名，今日得见，三生有幸。」

苏秦回身，目光在汝面上停留片刻。

那目光深邃而锐利，仿佛能洞穿汝之肺腑。

「孟舆？」

彼眉峰微挑，若有所思。

「临淄孟家……」

彼低声重复，似在咀嚼这三个字的分量。

「汝父可是孟伯达？」

汝心中大惊——彼竟知父亲名讳？！

「苏子……识得家父？」

苏秦神色复杂，似喜似悲。

彼环顾四周，确认无人注意后，方才压低声音：

「此非说话之地。」

「汝可知，汝父当年于稷下学宫，乃是风云人物？」

汝摇头——父亲从不曾对汝讲述往事。

苏秦轻叹：

「师兄之学，冠绝当代。惜乎……」

彼顿住，似有不忍。

「今夜戌时，藏书阁后，假山之畔。」

彼目光诚挚：

「吾有要事相告，关乎汝父——」

「亦关乎汝之命运。」

言罢，彼微微一笑，飘然而去。

只留汝一人，立于原地，心绪翻涌。

父亲……彼究竟是怎样的一个人？

为何苏秦称其为「师兄」？

而彼口中「关乎汝之命运」，又是什么意思？

汝满腹疑窦，却只能等待夜幕降临。

用过晚膳后，汝心绪不宁，早早便回了客舍。

窗外暮色渐浓，一轮明月缓缓升起。

戌时将至。

汝深吸一口气，推门而出，往藏书阁后而去……`,background:"dining_hall",nextNode:"ch_moru_001_n021"},{id:"ch_moru_001_n020a",type:"narration",content:`苏秦见汝态度冷淡，神色微变，却并未强求。

彼只是意味深长地望了汝一眼，低声道：

「也罢……既有缘，自会再相见。」

言罢，彼转身离去，青衫飘飘。

汝目送其背影，心中暗自揣度——

彼究竟意欲何为？

正当汝思索之际，忽闻邻桌几人低声交谈——

「听说了吗？墨家那边出了点事……」

「何事？」

「似是与法家起了冲突。有人贴出论榜，直指墨家兼爱之说乃虚言。」

「啧，墨法两家的梁子，由来已久……」

「不过这次好像闹得挺大，惊动了祭酒大人……」

汝心中暗记，看来学宫内部并不太平。

墨法之争，似有山雨欲来之势。`,background:"dining_hall",nextNode:"ch_moru_001_n021"},{id:"ch_moru_001_n021",type:"narration",content:`汝用过膳，步出食肆。

夕阳西斜，将学宫染成一片金红。

汝立于阶上，思绪翻涌——

墨法之争，竟已至此地步？

回想昨日论辩之上，儒法两派针锋相对；
今晨明德殿前，商鞅舌战群儒，何等凌厉；
而方才食肆之中，秦国阴影隐隐浮现……

学宫之内，百家争鸣，暗流涌动。

忽然，汝见远处广场之上，人头攒动。

一块巨大论榜高高悬挂，上书数行大字——

「墨家兼爱，乃愚仁之说！」
「若天下皆兼爱，谁来征战四方、保家卫国？」
「墨家之论，不除，天下永无宁日！」

落款处，盖有法家弟子之印。

围观学子议论纷纷，气氛剑拔弩张。

汝心中一凛——
山雨欲来，风满楼台。

墨法之争，恐非一日之寒。`,background:"academy_court_sunset",nextNode:"ch_moru_001_n022"},{id:"ch_moru_001_n022",type:"narration",content:`【第一章下半·门派危机】

日间论榜之事，汝本以为不过学术之争，口舌之战，待风头过去，自会平息。

入夜，汝正欲阖眼，忽闻窗外传来一阵喧嚣——

「墨家弟子何在！」

「出来说话！」

「墨家误国！今日必要讨个说法！」

汝披衣而起，推窗望去——

但见一群外门弟子举着火把，将墨家馆舍围得水泄不通。

火把连山，照得夜空如昼。

人数众多，气势汹汹，与白日里那块论榜相映成趣。

为首者正是日间贴榜之人，只见彼振臂高呼：

「墨家兼爱，实乃愚仁！」

「若天下皆兼爱，谁来征战四方、保家卫国？」

「墨家之论，不除，天下永无宁日！」

声浪如潮，直冲云霄。

火把照耀之下，墨家馆舍大门紧闭，死寂一片。

似是门内之人不愿应战，又似是在隐忍什么。

汝立于窗前，心头愈发沉重——

白日里那块论榜，不过是试探之举。
而今夜这场围堵，才是真正的下马威！

墨法之争，从口舌到行动，已然全面升级！

空气中弥漫着剑拔弩张的气息，仿佛一点即爆。

墨家……汝当如何自处？`,background:"mozi_dormitory",nextNode:"ch_moru_001_n023"},{id:"ch_moru_001_n023",type:"dialogue",speaker:"禽滑厘",emotion:"angry",content:`墨家馆舍之内，禽滑厘面色铁青，却强压怒火。

彼缓步而出，沉声道：

「诸位息怒。」

「墨家兼爱，非空谈也。兴天下之利，除万民之害——此吾等之志。」

「战争之祸，汝等岂能不知？战火纷飞，生灵涂炭，此非汝等所愿见也。」

为首的挑衅者冷笑道：

「哼，说得好听！」

「若无强兵悍将，如何保家卫国？」

「汝墨家只会空谈道德，遇到外敌入侵，如何抵挡？」

围观学子越来越多，议论纷纷。`,background:"mozi_dormitory",nextNode:"ch_moru_001_n024"},{id:"ch_moru_001_n024",type:"choice",speaker:"汝",emotion:"thinking",content:`墨家危机当前，众目睽睽之下，汝——

作为新弟子的汝，被众人目光所聚。

禽滑厘亦望向了汝，目光中带着一丝期许。

汝当如何应对？`,background:"mozi_dormitory",choices:[{id:"ch_moru_001_n024_c01",text:"挺身而出，以墨家之道回应",effects:{stats:{courage:2},flags:{defended_mozi:!0},relationships:{mozi:{affection:15,trust:10}}},nextNode:"ch_moru_001_n025"},{id:"ch_moru_001_n024_c02",text:"巧妙化解，以第三方视角调停",effects:{stats:{wisdom:2,charm:1},flags:{mediated_conflict:!0},relationships:{mozi:{affection:8},confucian:{affection:5}}},nextNode:"ch_moru_001_n026"},{id:"ch_moru_001_n024_c03",text:"冷眼旁观，静待事态发展",effects:{stats:{insight:1},flags:{stayed_neutral:!0},relationships:{}},nextNode:"ch_moru_001_n027"}]},{id:"ch_moru_001_n025",type:"dialogue",speaker:"汝",emotion:"determined",content:`汝拨开人群，朗声道：

「诸位且住！」

众人目光齐刷刷望向汝。

一个新入稷下的弟子，竟敢在此刻发声？

汝却浑然不觉紧张为何物，只觉一股热血直冲头顶。

汝拱手道：

「在下孟舆，新入稷下。」

「方才听闻诸位高论，窃以为有所偏颇。」

「墨家兼爱，非无用也。汝等只知征战可以保家卫国——」

汝目光如炬，扫视人群：

「然试问，若无兼爱之心，今日汝等为保家卫国而战，明日谁为保汝等而战？」

「兼爱者，非空谈也。兴利除害，使天下大同，此墨家之志也。」

「法家严刑峻法，诚可一时见效；然长久以往，人心不附，何以立足？」

汝顿了顿，目光最终落在那名为首者身上：

「百家之道，各有所长，亦各有所短。

非此即彼，诚非智者所为也。」

言罢，四周一片寂静。

众人面面相觑，似是被汝的气势所摄。

那为首的挑衅者面色铁青，正欲反驳——

却见人群中有人高喊：

「说得好！」

「这位学兄所言，正是吾心中所想说！」

一时间，附和者众。

为首的挑衅者见状，冷哼一声，拂袖而去。

其党羽亦纷纷退散，火把渐次熄灭。

人群散去后，禽滑厘走到汝面前，目光中满是感激：

「多谢学兄仗义执言。」

彼压低声音：

「墨家记下此情。日后学兄若有需要，墨家必当涌泉相报。」

汝微微颔首，心中却想——

法家……汝这是得罪了。

然汝并不后悔。

路见不平，拔刀相助。

此乃汝之初心，亦是汝之道也。`,background:"mozi_dormitory",nextNode:"ch_moru_001_n027"},{id:"ch_moru_001_n026",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝上前一步，拱手道：

「诸位息怒，容在下进一言。」

众人的目光落在汝身上，带着几分好奇——这新来的弟子，又有何高论？

汝神色从容，不疾不徐：

「在下新入稷下，人微言轻，然有一事不明——」

「敢问诸位，墨家、法家之争，争者为何？」

为首的挑衅者冷哼：「争的是天下大道！」

汝摇头：「非也。」

汝环顾四周，朗声道：

「依在下之见，诸位所争者，乃'如何济世'之法，而非'是否济世'之心。」

「墨家济世，法家亦济世，所不同者，方法而已。」

汝上前一步，目光诚恳：

「既然皆为济世，何不各存己见，相互砥砺？」

「而非如此这般，互相攻讦，徒惹外人笑话。」

此言一出，围观者纷纷点头。

那为首的挑衅者面色稍缓，却仍不服气：

「哼，说得轻巧！你可知法家之道路途艰难？」

汝微笑：「正因艰难，方显其志。正因不同，方有百家争鸣。」

「若天下只有一家之言，那还争什么鸣？」

挑衅者语塞，围观者哄堂大笑。

为首者面色涨红，却无从反驳，只得恨恨道：

「今日且看在你新入弟子的份上，不与你计较。走！」

言罢，彼转身离去。

人群中，汝却注意到——

有一人始终未曾离去。

其人身着儒袍，面色沉静，目光深邃。

彼正注视汝，似在评估什么。

与汝目光相接时，彼微微颔首，转身没入人群。

汝心中一动——此人是谁？

禽滑厘走到汝身边，低声道：

「方才多谢学兄好意。只是……」

彼望向那人离去的方向：

「学兄须小心。法家之人，未必会感念汝之调停。」

「而儒家……亦未必会因此视汝为友。」

「汝这两边都得罪了，却也两边都没讨好。」

汝苦笑——这倒是在意料之中。

然而，汝并不后悔。

百家争鸣，各执一词——既如此，汝为何要站队？

汝之道，不在墨，亦不在法。

汝之道，在于心。`,background:"mozi_dormitory",nextNode:"ch_moru_001_n027"},{id:"ch_moru_001_n027",type:"narration",content:`正当众人议论纷纷之际——

一道苍老之声蓦然响起：

「夜深至此，诸位何为？」

众人回首，但见一位白发老者缓步而来。

荀况。

学宫祭酒，亲自现身！

「祭酒大人！」众人纷纷行礼。

荀况目光如炬，扫视一周，沉声道：

「墨法之争，老夫早有耳闻。」

「然学术之争，当以理服人，非以势压人。」

「今夜之事，到此为止。」

「明日老夫将召集各派长老，商议论战大会之事。」

「届时，汝等有何高见，尽可于堂上一抒己见。」

言罢，荀况转身欲去，忽又回首，目光落在汝身上：

「孟舆，你且留步。」`,background:"mozi_dormitory",nextNode:"ch_moru_001_n028"},{id:"ch_moru_001_n028",type:"dialogue",speaker:"荀况",emotion:"thinking",content:`众人散去，夜色渐归寂静。

荀况立于汝前，目光深邃。

「汝便是孟伯达之子？」

汝心中一惊：「祭酒大人识得家父？」

荀况叹息：

「岂止识得。」

「伯达乃吾之弟子，亦是吾之挚友。」

「彼之学，老夫至今仍未参透。」

荀况负手而立，望向夜空：

「今夜之事，汝做得不错。」

「然学宫之内，暗流涌动。」

「汝初来乍到，当谨慎行事。」

「切记——」

彼转身，目光严肃：

「不可轻信于人。」

汝问：「包括祭酒大人否？」

荀况微微一笑：「……包括老夫。」`,background:"academy_court_night",nextNode:"ch_moru_001_n029"},{id:"ch_moru_001_n029",type:"narration",content:`【第一章高潮·指控】

翌日清晨，沉沉钟声骤然响起——

铛——铛——铛——

九响！

此乃学宫紧急集会之钟！

汝匆匆赶往明德殿，但见殿内已人头攒动。

众弟子窃窃私语，气氛凝重。

殿上，荀况居中而坐，面色凝重。
左右两旁，分立儒、法、墨、道诸家代表。`,background:"mingde_hall",nextNode:"ch_moru_001_n030"},{id:"ch_moru_001_n030",type:"dialogue",speaker:"法家代表",emotion:"angry",content:`殿内寂静无声。

忽见法家代表上前一步，高声道：

「吾要指控——墨家！」

满堂哗然！

「墨家主张『兼爱』『非攻』，实乃乱天下之道！」

「彼等反对一切战争，然天下纷乱，不杀何以平？」

「墨家之论，不除，天下永无宁日！」

墨家弟子禽滑厘面色铁青，正欲反驳——

法家代表抬手止之：

「汝等墨家，嘴上说得好听——『兴天下之利，除万民之害』！」

「然则如何解释——汝等墨家弟子阻止齐国伐燕？」

「若不伐燕，燕必报复！届时齐燕两国大战，死伤何止千万！」

「汝墨家，名为兼爱，实为误国！」`,background:"mingde_hall",nextNode:"ch_moru_001_n031"},{id:"ch_moru_001_n031",type:"dialogue",speaker:"禽滑厘",emotion:"angry",content:`禽滑厘冷笑一声，针锋相对：

「法家之徒，只知杀伐！」

「汝等所谓『不杀何以平』，不过是以杀止杀的谬论！」

「汝等可曾想过，每一场战争，死伤者皆是无辜百姓？」

「兼爱非攻，非空谈也。吾等反对的，是不义之战！」

「齐伐燕之战，师出无名，百姓何辜？」

「吾墨家所为，乃是阻止不义之战，而非误国！」

两派针锋相对，殿内气氛愈发紧张。`,background:"mingde_hall",nextNode:"ch_moru_001_n032"},{id:"ch_moru_001_n032",type:"dialogue",speaker:"荀况",emotion:"normal",content:`荀况抬手，殿内渐渐安静。

「诸生静声。」

彼缓缓开口：

「法家所控，墨家所辩，老夫已有了解。」

「此事牵涉甚广，非一时可决。」

「老夫决定——」

彼目光扫过众人：

「下月『百家论辩大会』上，就此辩题公辩之。」

「届时，各派可推举代表，是非曲直，当于天下学者面前论明。」

言罢，荀况的目光——

最后落在了汝身上。

那目光意味深长，似有深意。`,background:"mingde_hall",nextNode:"ch_moru_001_n033"},{id:"ch_moru_001_n033",type:"choice",speaker:"汝",emotion:"thinking",content:`汝立于人群之中，感受着那道目光。

荀况似在询问汝——

汝，可愿参与此场论辩？

汝环顾四周——

法家代表面色阴沉，显然对汝心存芥蒂；
墨家弟子禽滑厘目光殷切，似在期待汝之回应；
而儒家那边……汝注意到先前那人正注视汝，面色莫测。

此场论辩，必将影响汝在学宫之处境。

汝，当如何抉择？`,background:"mingde_hall",choices:[{id:"ch_moru_001_n033_c01",text:"挺身而出，代表自己参与论辩",effects:{stats:{courage:2},flags:{volunteered_for_debate:!0,debate_route:"independent"},relationships:{school_master:{trust:5},mozi:{affection:5},legalist:{affection:-10}}},nextNode:"ch_moru_001_n034"},{id:"ch_moru_001_n033_c02",text:"请求为墨家一方代言",effects:{stats:{courage:1,wisdom:1},flags:{volunteered_for_debate:!0,debate_route:"mozi_ally"},relationships:{mozi:{affection:15,trust:10},school_master:{trust:-5},legalist:{affection:-15}}},nextNode:"ch_moru_001_n034_mozi"},{id:"ch_moru_001_n033_c03",text:"请求旁观，以第三方身份观察局势",effects:{stats:{insight:2,wisdom:1},flags:{requested_observer_role:!0,debate_route:"observer"},relationships:{school_master:{trust:3}}},nextNode:"ch_moru_001_n035"},{id:"ch_moru_001_n033_c04",text:"保持沉默，静待事态发展",effects:{stats:{wisdom:1},flags:{stayed_silent:!0,debate_route:"silent"},relationships:{mozi:{affection:-5}}},nextNode:"ch_moru_001_n036"}]},{id:"ch_moru_001_n034",type:"dialogue",speaker:"荀况",emotion:"happy",content:`汝上前一步，朗声道：

「祭酒大人，在下孟舆，愿毛遂自荐！」

「愿为代表，参与此场论辩！」

满堂哗然！

一个新入稷下的弟子，竟敢在此时挺身而出？

荀况目光中闪过一丝赞许，亦有一丝……意外？

「孟舆……」

彼缓缓颔首：

「好！」

「汝既有此志，老夫准了。」

「论辩大会上，汝可代表——」

彼顿了顿，目光深邃：

「代表汝自己。」

「非墨家，非法家，非任何一门。」

「汝乃孟伯达之子，当以汝自己的方式，论汝自己的道。」

此言一出，众说纷纭。

儒家弟子窃窃私语，不知汝是何方神圣；
法家代表面色阴沉，显然已将汝视为眼中钉；
唯有墨家那边，禽滑厘目光中多了几分敬意。

会后，禽滑厘追上汝：

「学兄今日之举，令吾刮目相看。」

彼压低声音：

「只是……法家之人，不会善罢甘休。学兄须多加小心。」

汝点点头，心中了然。

这条道路，注定不会平坦。

然而——

汝既已选择，便不会回头。

会后，儒家那边有一人走来——

正是先前在人群中注视汝之人。

彼着一身素色儒袍，面容清癯，目光深邃。

彼拱手道：「在下颜回之，儒家弟子。方才听闻学兄高论，深感佩服。」

「学兄虽新入稷下，然见识不凡。他日若有机会，愿与学兄把酒论道。」

汝拱手还礼：「颜兄过奖。」

颜回之微微一笑：「学兄可要小心。法家那边……睚眦必报。」

言罢，彼转身离去。

汝立于殿外，望着众人散去的背影。

百家争鸣，各执一词。

而汝——

将走出一条属于自己的道路。`,background:"mingde_hall",nextNode:"ch_moru_001_n036"},{id:"ch_moru_001_n034_mozi",type:"dialogue",speaker:"荀况",emotion:"thinking",content:`汝上前一步，朗声道：

「祭酒大人，在下愿为墨家代言！」

此言一出，满堂皆惊！

法家代表面色铁青，冷笑道：

「好大的胆子！汝一个新入稷下的弟子，竟敢为墨家张目？」

墨家弟子则是一片哗然，禽滑厘目光中满是惊讶与感激。

荀况微微皱眉，似在权衡什么。

良久，彼缓缓开口：

「孟舆，汝可知此言之意？」

汝拱手：「在下明白。然在下以为——」

「墨家兼爱之说，确有其理。兼爱非愚仁，乃大仁也。」

法家代表冷笑：「大仁？若天下人皆兼爱，谁来保家卫国？」

汝针锋相对：「若天下人皆互相残杀，家国又有何用？」

「兼爱者，非无兵也。墨家亦有守城之备、止战之道。」

「法家之论，以杀止杀，杀尽天下人，何以为国？」

法家代表面色涨红，一时语塞。

荀况抬手止住争论：

「罢了。」

彼望向汝，目光复杂：

「汝既有此志，便为墨家代言便是。」

「只是……」

彼压低声音：

「汝可想清楚了？站了墨家，便是与法家为敌。」

「汝才入稷下，便树此强敌，日后只怕寸步难行。」

汝深吸一口气，目光坚定：

「在下知晓。然——」

「是非曲直，总要有人敢说。」

荀况凝视汝良久，忽然大笑：

「好！好！好！」

「不愧是孟伯达之子！」

「老夫拭目以待，看汝如何在论辩大会上，一展身手！」

言罢，彼拂袖而去。

汝立于殿中，感受着众人目光——

有敬佩，有忌惮，有敌意，亦有期待。

墨家弟子纷纷上前，向汝行礼：

「多谢学兄仗义执言！」

「有学兄为吾等代言，此番论辩，必能获胜！」

汝微微一笑，心中却并不轻松。

法家的阴影，已然笼罩在汝头顶。

然而，汝无悔。

既然选择了这条路，便要一路走到底。

只是……

汝望向儒家那边。

先前那人正注视汝，目光深邃，似有所思。

颜回之……

汝暗暗记下此名。

汝隐隐觉得，日后之道路，只怕比想象中更为复杂……`,background:"mingde_hall",nextNode:"ch_moru_001_n036"},{id:"ch_moru_001_n035",type:"dialogue",speaker:"荀况",emotion:"thinking",content:`汝拱手道：

「在下初入稷下，人微言轻。」

「愿以旁观者身份，静观此场论辩，以增见识。」

荀况微微颔首：

「也好。」

「旁观者清，亦有所得。」

「汝可于一旁观摩，届时自会有所收获。」

彼目光深邃，似有深意：

「只是……」

彼压低声音：

「汝纵为旁观，亦须谨言慎行。」

「此场论辩，背后牵扯甚广。汝父当年之事，只怕与此处有所关联。」

汝心中一动：「祭酒大人何意？」

荀况摇头：「此非说话之地。汝只需记住——」

「莫要轻信任何人，亦莫要轻易卷入纷争。」

「先观察，再决断。此乃明哲保身之道，亦是求真之路。」

汝拱手：「在下明白。」

荀况摆摆手：「去吧。」

集会散后，汝立于殿外，心中思绪翻涌。

祭酒大人所言「汝父当年之事」，究竟是何含义？

父亲之死，与这场墨法之争，又有何关联？

正当汝沉思之际，忽有一人走来——

正是先前在人群中注视汝之人。

彼着一身素色儒袍，面容清癯，目光深邃。

「这位学兄，」彼拱手道，「汝便是孟伯达之子？」

汝心中一动：「足下识得家父？」

颜回之微微一笑：

「孟伯达之名，稷下谁人不晓？」

「吾乃颜回之，儒家弟子。」

「方才见学兄不偏不倚，心中暗自赞许。」

汝拱手：「颜兄过奖。」

颜回之摇头：「非也。汝可知，方才那番选择，意味着什么？」

汝不解：「愿闻其详。」

颜回之压低声音：

「汝不站墨家，不附法家，看似中立，实则——」

「两边都得罪了。」

汝苦笑：「在下只求无愧于心。」

颜回之目光中闪过一丝赞许：

「学兄果然有伯达先生之风。」

「只是……汝须谨记。」

「稷下学宫，水深得很。」

「汝父当年之事……」

彼顿了顿，似在斟酌用词：

「……颇为复杂。汝若想知晓真相，须得自己去找。」

「吾只能告诉汝——」

「莫信第一家之言，亦莫信最后一家之言。」

言罢，彼转身离去，只留汝立于原地。

月色渐起，汝回到客舍，取出父亲留下的残卷，借月细读。

「观者，非视也，乃心照也……」

父亲之学，究竟隐藏着怎样的秘密？

而那被撕去的半卷，又在何人手中？

一切的答案，都有待汝去揭开……`,background:"mingde_hall",nextNode:"ch_moru_001_n036"},{id:"ch_moru_001_n036",type:"narration",content:`集会散后，汝随众人步出明德殿。

夕阳西斜，将学宫染成一片金红。

汝立于殿外石阶之上，思绪万千。

回望今日之抉择——

若汝选择了「代表自己」路线，汝心中豪情顿生：

——汝既已选择不偏不倚，便要一往无前。

百家之道，各有所长，汝将以「观心」之学，融汇贯通，走出属于自己的道路。

若汝选择了「为墨家代言」路线，汝心中既有决心，亦有沉重：

——与法家为敌，汝早已知晓。

然汝无悔。墨家兼爱之说，确有其理。

只是前路漫漫，汝须得更加谨慎。

若汝选择了「旁观者」路线，汝心中暗思祭酒大人之言：

——「汝父当年之事，只怕与此处有所关联。」

父亲究竟隐藏着怎样的秘密？汝定要查个水落石出。

若汝选择了「沉默」路线，汝心中略感遗憾：

——汝选择了明哲保身，却也错失了表态之机。

墨家弟子望向汝的目光，隐隐带着失望……

墨法之争，方兴未艾；
父亲之死，疑云重重；
论辩大会，一月之后……

然而今夜——

还有一事，须得汝亲自去确认。

汝抬头望月，忽见一只信鸽掠空而过。

信鸽腿上，似系着一枚小小的竹筒。

那竹筒不偏不倚，正落在汝脚边。

汝俯身拾起，展开细看——

「今夜戌时，藏书阁后，假山之畔。」

落款处，只有一字——

「苏」

苏秦！

汝蓦然想起——昨日食肆之中，苏秦确曾约汝今夜相见。

原来如此。

戌时将至，汝收好竹筒，悄然出屋。

月色如水，汝穿行于学宫之中，往藏书阁后而去……`,background:"mingde_hall_sunset",nextNode:"ch_moru_001_n037"},{id:"ch_moru_001_n037",type:"narration",content:`夜色渐浓，汝独自行于学宫小径之上。

今日明德殿之辩，汝心中仍思绪翻涌。

百家争鸣，各执一词——

墨家言兼爱，法家言法治，儒家言仁政，道家言自然……

汝立于其间，当如何自处？

汝低头沉思，忽觉手中竹筒微微发热。

取出观之，但见竹筒上「鬼谷」二字在月光下隐隐发光。

汝心中一动——

苏秦既言今夜相见，必有要事相商。

汝之父当年之事，鬼谷子之学，汝至今仍有许多不解之处。

或许……今夜便能寻得一些答案。

汝抬头望去，但见藏书阁的轮廓隐于夜色之中。

月上中天，汝加快脚步……`,background:"night_campus",nextNode:"ch_moru_001_n038"},{id:"ch_moru_001_n038",type:"narration",content:`藏书阁后，假山之畔。

汝循着约定的地点行去，心中略有些紧张。

苏秦究竟要告知汝什么？

汝父当年之事，与鬼谷子又有何关联？

那梦中老者之言，是否当真？

穿过一片竹林，汝忽见前方有一道身影。

月光之下，青衫飘飘，正是苏秦。

彼负手而立，似在等候汝多时。

见汝到来，彼微微一笑：

「汝来了。」`,background:"library_back_night",nextNode:"ch_moru_001_n039"},{id:"ch_moru_001_n039",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`藏书阁后，假山之畔。

月光下，苏秦负手而立，青衫飘飘。

见汝到来，彼微微一笑：

「汝来了。」

汝拱手：「苏子约见，在下不敢不至。」

苏秦转身，目光深邃：

「汝可知，吾为何约汝？」

汝摇头：「不知。」

苏秦凝视汝良久，似在确认什么。

「汝与师兄……果然相像。」

汝心中一动：「苏子何意？」

苏秦叹息：

「汝父孟伯达，乃吾师之旧交。」

「吾师……汝可知是谁？」

汝心中一动，蓦然想起梦中那腰悬酒葫芦的老者——

「莫非是——鬼谷子？」

苏秦颔首，目光中闪过一丝怀念：

「正是。」

「鬼谷子，吾之师；孟伯达，吾之师兄。」

「汝父与吾，乃同门之谊。」

汝大惊——梦中老者之言，果然不虚！

「既是同门，为何从未听父亲提起？」

苏秦神色一黯：

「师兄当年被逐出学宫，与吾等便断了联系。」

「吾亦多年未见师兄一面……」

彼声音低沉，似有不忍：

「直至……噩耗传来。」`,background:"library_back_night",nextNode:"ch_moru_001_n040"},{id:"ch_moru_001_n040",type:"dialogue",speaker:"苏秦",emotion:"sad",content:`汝追问：「噩耗……何意？」

苏秦沉默片刻，似在斟酌用词。

「师兄之死……」

彼压低声音：

「官府说是商贾纠纷，被人误杀。」

「然而吾知——」

苏秦目光骤然锐利：

「此事绝非那般简单。」

汝心头一紧：「苏子何意？」

苏秦摇头：「吾亦不知全貌。」

「只知师兄被逐之后，其学被封禁于藏书阁中。」

「有人……不愿此学重现天日。」

汝蓦然想起老者之言——「当年封存此书之人，至今仍在此处」！

「封书之人……苏子可知是谁？」

苏秦目光闪烁，似有隐忧：

「此事……汝不宜深究。」

「至少——现在不宜。」

汝不甘：「可是……」

苏秦抬手止之：

「吾只知，当年封禁此书者，非是寻常之人。」

「彼之势力，至今仍盘踞学宫之中。」

汝心中一凛——

学宫之中，竟有如此暗流？

苏秦见汝面色凝重，微微叹息：

「汝不必惧，也不必急。」

「师兄当年，亦是九死一生，方才悟得观心之道。」

「汝既为其子，当承其志。」

彼目光深邃：

「今夜吾与汝说这些，只为让汝知晓——」

「汝所面对之局势，比汝想象中更为复杂。」

「然——」

苏秦微微一笑：

「汝既入稷下，便已入局。」

「退不得，唯有进。」

「下月论辩大会，汝当有所表现。」

「届时——」

彼目光如电：

「自会有人寻汝。」

「师兄之死，汝父之志……」

「皆系于此。」`,background:"library_back_night",nextNode:"ch_moru_001_n041"},{id:"ch_moru_001_n041",type:"narration",content:`言罢，苏秦转身欲去。

汝急问：「苏子何往？汝我何时再见？」

苏秦回首，月光下其面容半明半暗：

「吾将周游六国，合纵抗秦。」

「此乃师门之命，亦吾之所愿。」

彼顿了顿：

「至于何时再见……」

「汝只需记住——」

「待汝于论辩大会上崭露头角之时，便是吾等再见之日。」

「彼时，汝自会知晓下一步当如何走。」

汝追问：「若汝有何疑难，可寻何人？」

苏秦微微一笑，从袖中取出一枚玉佩：

「此乃鬼谷门人之信物。」

「汝若遇危难，可凭此物寻吾。」

「吾虽身在千里之外，然心系汝之安危。」

汝郑重接过，只觉那玉佩温润如玉，隐隐透着一丝暖意。

「多谢苏子。」

苏秦摆摆手：

「不必言谢。汝乃师兄之子，亦是吾之师弟。」

「同门之谊，本是应当。」

彼转身欲去，忽又回首：

「对了——」

「祭酒大人荀况，乃是汝父当年之师。」

「彼虽表面中立，然心中所向，汝日后自会知晓。」

「汝当谨记吾今夜之言，亦当谨记祭酒大人之语——」

「莫要轻信于人。」

「包括……吾。」

汝心中一动——苏秦此言何意？

然而彼已身形一晃，消失在夜色之中。

只留汝独立于月下，手中玉佩微微发热。

汝仰望夜空，但见繁星点点，似在昭示着什么。

父亲……

汝低声呢喃：

「汝之所遗，汝之未竟之业……」

「孩儿定当继之。」

月色如水，洒落一身如霜。

远处，藏书阁的轮廓隐于夜色之中，似在等待着什么。

而那被撕去的半卷观心之道……

究竟藏在何处？

一切的答案……

才刚刚开始。

【第一章·百家争鸣 完】

【待续】`,background:"library_back_night",nextNode:"ch_moru_001_ending"},{id:"ch_moru_001_ending",type:"ending",speaker:"旁白",emotion:"normal",content:`【第一章·百家争鸣 完】

月落乌啼，夜色深沉。

汝独自立于假山之畔，久久无言。

脑海中，父亲残卷的字句不断浮现——

「观者，非视也，乃心照也。」

「纵横者，以言成事；观道者，以心通天。」

「百家争鸣，各执一端；然天下大道，殊途同归……」

一个月后，论辩大会将至。

而在那之前——

汝还有太多事要做。

【本月大事记】

汝回望入稷下以来之种种——

若汝曾追查黑影：汝曾夜追神秘人，发现藏卷阁之所在，却为老者所阻。其中玄机，汝至今未明。

若汝曾问老者：老者曾暗示「封书之人」仍在学宫，且非寻常之人。此人究竟是谁？

若汝曾为墨家挺身：墨家已视汝为友，禽滑厘曾言「涌泉相报」。

若汝曾为墨家代言：汝已与法家彻底为敌，前路注定不平。

若汝选择旁观：祭酒大人曾暗示，汝父当年之事与学宫有关联。

若汝选择沉默：汝错失表态之机，心中略感遗憾。

【待解之谜】

父亲之死，究竟是意外还是阴谋？
苏秦所言「自会有人寻汝」，所指何人？
鬼谷子究竟有何布局？
那「不愿此书重现天日」之人，究竟是谁？
被撕去的半卷观心之道，究竟藏在何处？

【汝之道】

百家争鸣，各执一词。
汝既入此局，当何去何从？

墨家？法家？儒家？道家？
还是——

走出一条属于汝自己的道路？

【第一章·百家争鸣 完】

【待续】

【存档点】游戏已自动保存`,background:"library_back_night",nextNode:"ch_moru_002_n001"}],Ur=[{id:"ch_moru_002_n001",type:"narration",content:`【第二章·问道】

一月之后。

论辩大会，终于拉开了帷幕。

稷下学宫广场之上，百家弟子云集。

墨家、法家、儒家、道家、阴阳家……各派弟子汇聚一处，空气中弥漫着紧张而兴奋的气息。

巨大的辩论台矗立于广场正中，四周看台上坐满了前来观战的学宫弟子与各方宾客。

祭酒大人立于高台之上，俯瞰众生。

「论辩大会，今日开始。」

汝立于人群之中，心潮起伏。

这一个月来，汝广交天下英才，遍访各派名师。

或有人对汝青眼有加，或有人对汝心存疑虑。

或有人视汝为知己，或有人视汝为大敌。

但无论如何——

今日，汝将站上这辩论台，以汝之才智，论汝之道途。

祭酒大人的声音再度响起：

「论辩大会，共三轮。」

「第一轮：资格战——各家弟子展示才学，争夺入场资格。」

「第二轮：论战——淘汰制对决，唇枪舌剑，刀光剑影。」

「第三轮：问道——胜者之间，论道求真，以求至高。」

「规则很简单：辩者以言为刃，以理为盾。」

「谁能让对手哑口无言，谁便是胜者。」

汝深吸一口气。

论辩大会，汝来了。`,background:"debate_arena",nextNode:"ch_moru_002_n002"},{id:"ch_moru_002_n002",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`祭酒大人目光扫过众人，最后落在汝身上。

「诸位，」彼缓缓开口，「在大会正式开始之前，老夫有一言相赠。」

「论辩之道，不在于胜，而在于明。」

「胜一时者，未必胜一世。」

「明一理者，方能明万理。」

「今日之辩，不求诸位分出胜负，但求诸位能在辩论之中，悟得己道。」

言罢，彼微微一笑。

「当然——若能胜，那是更好。」

众人皆笑。

祭酒大人话锋一转：

「论辩大会第一轮：资格战。」

「规则如下——」

「每派推举若干弟子入场。」

「入场弟子需通过三项考核：」

「一曰【立论】——陈述己见，言之成理。」

「二曰【驳论】——反驳他人，自圆其说。」

「三曰【综合】——综合百家，取长补短。」

「通过考核者，方有资格进入第二轮——论战。」

「现在，请各家弟子做好准备。」

「资格战，即将开始。」

汝环顾四周——

墨家弟子摩拳擦掌，法家弟子蓄势待发，儒家弟子正襟危坐……

汝该如何准备？`,background:"debate_arena",nextNode:"ch_moru_002_n003"},{id:"ch_moru_002_n003",type:"choice",speaker:"",emotion:"normal",content:"资格战即将开始，汝打算如何准备？",choices:[{id:"ch_moru_002_c001",text:"前往墨家营地（与墨家弟子切磋，感受兼爱非攻之道）",nextNode:"ch_moru_002_n004a",effects:{relationships:{墨家:{affection:6,trust:4}}}},{id:"ch_moru_002_c002",text:"前往法家营地（与法家弟子交流，领略法治严明之威）",nextNode:"ch_moru_002_n004b",effects:{relationships:{法家:{affection:6,trust:4}}}},{id:"ch_moru_002_c003",text:"独自准备（找一个清静之处，回顾这一个月所学）",nextNode:"ch_moru_002_n004c",effects:{stats:{wisdom:3}}},{id:"ch_moru_002_c004",text:"寻找苏秦（鬼谷子门人或许有独到见解）",nextNode:"ch_moru_002_n004d",effects:{relationships:{纵横家:{affection:6,trust:3}}}}]},{id:"ch_moru_002_n004a",type:"dialogue",speaker:"禽滑厘",emotion:"normal",content:`墨家营地之内，一片热火朝天。

弟子们三五成群，或演练辩词，或推敲逻辑。

见汝到来，禽滑厘迎上前来：

「汝来了！」

彼面带喜色：「汝那日在明德殿的辩词，老夫仍记忆犹新。」

「不偏不倚，直指要害——这才是真正的辩者之风。」

汝拱手：「前辈过奖。」

禽滑厘摇摇头：「非也。老夫从不轻易夸人。」

「汝既有此才能，当善加运用。」

彼顿了顿，压低声音：

「老夫听闻，法家那边对汝颇有微词。」

「慎到曾言——汝虽无门派之私，却有偏见之嫌。」

「论辩大会上，法家弟子必定针对汝。」

「汝当小心。」

汝点点头。

禽滑厘拍了拍汝的肩膀：

「老夫看好汝。」

「兼爱非攻，以战止战——汝若能将此道用于辩论，定能有所斩获。」

「去吧，好好准备。」

「墨家，永远是汝的朋友。」`,background:"mozi_camp",nextNode:"ch_moru_002_n005"},{id:"ch_moru_002_n004b",type:"dialogue",speaker:"慎到",emotion:"normal",content:`法家营地之内，一片肃穆。

弟子们正襟危坐，辩词演练有条不紊。

见汝到来，慎到迎上前来，目光复杂：

「汝来了。」

汝拱手：「前辈。」

慎到打量汝片刻，缓缓开口：

「汝那日在明德殿的言辞，老夫听见了。」

「不偏不倚，看似中立——实则，暗藏机锋。」

「汝看似不偏不倚，实则是在以退为进，让墨法两派都放下戒心。」

「这一招，高明。」

汝心中一凛。

慎到微微一笑：

「老夫不是来指责汝的。」

「老夫只是想说——汝若以为保持中立便能左右逢源，那就错了。」

「论辩大会上，没有中立之地。」

「汝要么胜，要么败。」

「没有第三条路。」

汝沉默片刻，问道：「前辈有何指教？」

慎到从袖中取出一卷竹简：

「这是老夫多年辩论心得，赠予汝。」

「老夫希望汝能明白——真正的辩论，不在于言辞犀利，而在于逻辑严密。」

「汝若能参透此理，他日必成大器。」

「去吧，好好准备。」

「法家的辩论，从不留情。」`,background:"legalist_camp",nextNode:"ch_moru_002_n005"},{id:"ch_moru_002_n004c",type:"narration",content:`汝寻得一处清静之所——学宫后山的一片竹林。

微风拂过，竹叶沙沙作响。

汝闭目静坐，回顾这一个月来的所见所闻。

墨家的兼爱非攻——

兼爱，则天下大同；非攻，则以战止战。

法家的法治严明——

法者，万民之绳墨；令者，一国之大义。

儒家的仁义礼智——

仁者爱人，义者宜人，礼者理人，智者知人。

道家的道法自然——

道者，万物之始；自然者，无为而治。

百家之道，各有千秋。

汝之道，又在何方？

汝沉思良久。

父亲曾言：「观者，非视也，乃心照也。」

或许——

汝之道，不在于选择哪家之言，而在于融会贯通，自成一家。

百家争鸣，终将殊途同归。

而汝，要走出一条属于自己的道路。

汝睁开眼，心中一片清明。

资格战，汝准备好了。`,background:"bamboo_grove",nextNode:"ch_moru_002_n005"},{id:"ch_moru_002_n004d",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`竹林深处，苏秦负手而立。

见汝到来，彼微微一笑：

「汝来了。」

汝拱手：「前辈。」

苏秦看着汝，目光深邃：

「汝在思考自己的道？」

汝点头：「正是。」

苏秦轻笑：

「道可道，非常道。」

「道之一字，说出来便已偏离本意。」

「汝若一直追寻'道'是什么，那汝永远也找不到。」

汝不解：「那该如何？」

苏秦转过身，看向远方：

「汝可知鬼谷子之学？」

「纵横捭阖，无所不容。」

「既非墨家，亦非法家，亦非儒道。」

「但又——既是墨家，亦是法家，亦是儒道。」

「百家之道，如江河汇海，终将归于一处。」

「汝要做的，不是选择一家之言，而是——」

彼看向汝：

「以一家之言为剑，以另一家之言为盾。」

「在辩论之中，找到属于汝自己的道。」

汝若有所思。

苏秦拍了拍汝的肩膀：

「去吧，好好准备。」

「他日辩论台上见。」

「记住——言辞只是工具，真正的武器，是汝的心。」`,background:"bamboo_grove",nextNode:"ch_moru_002_n005"},{id:"ch_moru_002_n005",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`号角声起，响彻云霄。

祭酒大人的声音再度响起：

「论辩大会第一轮——资格战，现在开始！」

众人精神一振。

「第一项考核：【立论】」

「请各家弟子依次上台，陈述己见。」

「辩题——」

彼顿了顿，朗声道：

「【守成与变法，何者先行？】」

人群中一阵骚动。

这是稷下学宫辩论中最经典的辩题之一。

守成者，主张循序渐进，稳扎稳打。

变法者，主张破旧立新，除旧布新。

两派各有道理，辩了几百年也未曾分出胜负。

祭酒大人继续道：

「每派推举一名弟子，阐述己方观点。」

「限时一炷香。」

「现在开始——」

墨家弟子率先起身，正是那日在食肆中与汝交谈之人。

彼朗声道：

「墨家以为，变法当先行！」

「天下纷争，皆因制度陈旧。不变法，无以救天下！」

话音未落，法家弟子起身反驳：

「法家以为，守成当先行！」

「民智未开，贸然变法，只会适得其反！」

一时间，唇枪舌剑，你来我往。

轮到汝了。

汝该如何立论？`,background:"debate_arena",nextNode:"ch_moru_002_n006"},{id:"ch_moru_002_n006",type:"choice",speaker:"",emotion:"normal",content:`汝站在辩论台上，面对众人的目光。

该如何立论？`,choices:[{id:"ch_moru_002_c005",text:"支持变法（天下纷争，皆因制度陈旧。变法才能救天下。）",nextNode:"ch_moru_002_n007a",effects:{relationships:{墨家:{affection:10,trust:5},法家:{affection:-5,trust:-5}}}},{id:"ch_moru_002_c006",text:"支持守成（民智未开，贸然变法只会适得其反。）",nextNode:"ch_moru_002_n007b",effects:{relationships:{法家:{affection:10,trust:5},墨家:{affection:-5,trust:-5}}}},{id:"ch_moru_002_c007",text:"综合立论（守成与变法，当相机而行，不可偏废。）",nextNode:"ch_moru_002_n007c",effects:{stats:{wisdom:2}}}]},{id:"ch_moru_002_n007a",type:"narration",content:`汝上前一步，朗声道：

「在下以为，变法当先行！」

众人目光齐刷刷看向汝。

汝继续道：

「天下纷争不断，战火连年，百姓苦不堪言。」

「何以至此？制度陈旧也！」

「商鞅变法，秦国由弱转强。」

「吴起变法，楚国威震天下。」

「变法者，如春风化雨，破旧立新。」

「守成者，守的是旧制；旧制若对，何来乱世？」

「是故，变法当先行！」

话音落下，掌声雷动。

墨家弟子纷纷叫好：

「说得好！」

「这才是正道！」

法家弟子面色阴沉。

祭酒大人微微一笑：

「立论完毕。下一项——驳论。」

汝的选择影响了汝在墨法和法家眼中的地位。

接下来，汝将面对法家弟子的驳论。`,background:"debate_arena",nextNode:"ch_moru_002_n008"},{id:"ch_moru_002_n007b",type:"narration",content:`汝上前一步，朗声道：

「在下以为，守成当先行。」

众人目光齐刷刷看向汝。

汝继续道：

「变法虽能强国，但操之过急，则适得其反。」

「商鞅变法，秦国虽强，但严刑峻法，民怨沸腾。」

「吴起变法，楚国虽盛，但触犯贵族，身死族灭。」

「变法者，如猛药去疴；是药三分毒，用之不当，反受其害。」

「是故，守成当先行，循序渐进，方为上策。」

话音落下，掌声雷动。

法家弟子纷纷叫好：

「妙哉！」

「这才是正道！」

墨家弟子面色阴沉。

祭酒大人微微一笑：

「立论完毕。下一项——驳论。」

汝的选择影响了汝在墨法和法家眼中的地位。

接下来，汝将面对墨家弟子的驳论。`,background:"debate_arena",nextNode:"ch_moru_002_n008"},{id:"ch_moru_002_n007c",type:"narration",content:`汝上前一步，朗声道：

「在下以为，守成与变法，不可偏废，当相机而行。」

众人一怔。

祭酒大人饶有兴趣地看向汝。

汝继续道：

「变法者，非万能之药。商鞅变法，秦国由弱转强，然严刑峻法，民不聊生。」

「守成者，非顽固不化。郑国修渠，韩国得以延续；李悝变法，魏国称雄诸侯。」

「是故，变法与守成，当视时势而定。」

「时势需要变法，则变法；时势需要守成，则守成。」

「执其一端，皆为偏颇。」

话音落下，全场静默。

片刻后，议论声起。

有人点头：「此言有理。」

有人摇头：「两头都占，等于没说。」

祭酒大人微微一笑：

「有意思的立论。」

「驳论——开始。」

汝的立场让众人对汝刮目相看，但也让汝失去了站队的机会。

接下来，汝将面对双方的驳论。`,background:"debate_arena",nextNode:"ch_moru_002_n008"},{id:"ch_moru_002_n008",type:"narration",content:`驳论环节开始。

各家弟子唇枪舌剑，你来我往。

轮到汝了。

法家弟子（或墨家弟子，取决于汝的选择）起身，向汝发问：

「汝言守成与变法当相机而行——」

「那敢问，何时该守成？何时该变法？」

「标准何在？依据何在？」

「若无标准，只说相机而行——那不过是搪塞之词！」

众人目光齐刷刷看向汝。

这是汝必须回答的问题。

汝该如何反驳？`,background:"debate_arena",nextNode:"ch_moru_002_n009"},{id:"ch_moru_002_n009",type:"choice",speaker:"",emotion:"normal",content:"面对对手的质疑，汝该如何回应？",choices:[{id:"ch_moru_002_c008",text:"以民心为标准（民心所向，即为变法之时；民心所离，即为守成之日。）",nextNode:"ch_moru_002_n010a",effects:{relationships:{儒家:{affection:5,trust:4}}}},{id:"ch_moru_002_c009",text:"以实情为标准（强国当变法，弱国当守成；视国情而定。）",nextNode:"ch_moru_002_n010b",effects:{relationships:{法家:{affection:5,trust:4}}}},{id:"ch_moru_002_c010",text:"以贤者为标准（有贤君则变法，无贤君则守成。）",nextNode:"ch_moru_002_n010c",effects:{relationships:{儒家:{affection:4,trust:5}}}}]},{id:"ch_moru_002_n010a",type:"narration",content:`汝微微一笑，朗声道：

「所谓标准，不在君上，而在民心。」

「民心苦，则当变法以解其苦；民心安，则当守成以续其安。」

「商鞅变法，初期民心振奋，故能成事；后期民怨沸腾，故身死族灭。」

「此非变法之罪，乃失民心之故也。」

「是故——变法与守成，皆应以民心为标准。」

话音落下，众人议论纷纷。

祭酒大人点头赞许：

「好一个以民心为标准！」

「儒家的民本思想，墨家的兼爱非攻，皆可由此引出。」

「汝之辩才，老夫今日算是见识了。」

汝微微一笑，拱手退下。

驳论环节，汝占了上风。`,background:"debate_arena",nextNode:"ch_moru_002_n011"},{id:"ch_moru_002_n010b",type:"narration",content:`汝微微一笑，朗声道：

「所谓标准，不在空谈，而在实情。」

「强国之地，民智已开，制度当与时俱进，故当变法。」

「弱国之地，民智未开，贸然变法只会生乱，故当守成。」

「秦用商鞅之法而强，楚用吴起之策而衰——非变法之过，乃国情之异也。」

「是故——变法与守成，皆应以实情为标准。」

话音落下，众人议论纷纷。

祭酒大人点头赞许：

「好一个以实情为标准！」

「法家的因时制宜思想，道家的道法自然，皆可由此引出。」

「汝之辩才，老夫今日算是见识了。」

汝微微一笑，拱手退下。

驳论环节，汝占了上风。`,background:"debate_arena",nextNode:"ch_moru_002_n011"},{id:"ch_moru_002_n010c",type:"narration",content:`汝微微一笑，朗声道：

「所谓标准，不在制度，而在贤者。」

「有贤君，则变法可行——商鞅遇秦孝公，变法成矣。」

「无贤君，则守成当先——秦二世而亡，非变法之罪，乃失贤之故也。」

「是故——变法与守成，皆应以贤者为标准。」

话音落下，众人议论纷纷。

祭酒大人捻须沉吟：

「以贤者为标准……有意思。」

「儒家尚贤，墨家尚贤，法家亦尚贤——」

「只是这'贤'字，各家解释不同罢了。」

汝微微一笑，拱手退下。

驳论环节，汝占了上风。`,background:"debate_arena",nextNode:"ch_moru_002_n011"},{id:"ch_moru_002_n011",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`驳论环节结束。

祭酒大人起身，朗声道：

「资格战第一轮——立论与驳论，到此结束。」

「通过者，可进入第二轮——论战。」

「未通过者，可在旁观摩，也可来年再战。」

「现在，公布通过资格战的弟子名单——」

彼展开一卷竹简，朗声念道：

「墨家——禽滑厘。」

墨家弟子欢呼。

「法家——慎到。」

法家弟子欢呼。

「儒家——颜回之。」

颜回之微微颔首。

「道家——庄周。」

人群中一阵骚动，庄周竟也来参赛？

「杂家——」

祭酒大人看向汝：

「——汝。」

汝心中一凛。

通过资格战了！

祭酒大人继续道：

「以上五人，进入第二轮——论战。」

「论战规则，稍后公布。」

「诸位，先休息片刻。」`,background:"debate_arena",nextNode:"ch_moru_002_n012"},{id:"ch_moru_002_n012",type:"narration",content:`资格战结束，汝通过了第一轮。

人群渐渐散去，汝立于辩论台旁，心中思绪万千。

这一战，汝展现了辩才，也赢得了众人的目光。

但真正的考验，还在后面。

论战——淘汰制对决。

汝将面对的，是各派精英中的精英。

正沉思间，颜回之走了过来。

彼微微一笑：

「汝的立论，老夫听见了。」

「不偏不倚，却暗藏机锋——汝果然不凡。」

汝拱手：「颜兄过奖。」

颜回之摇摇头：

「非也。老夫从不轻易夸人。」

「汝之道，让老夫想起一个人。」

汝心中一动：「谁？」

颜回之看向远方：

「汝可知道，汝父当年，也是稷下的风云人物？」

汝心头一震。

彼继续道：

「孟伯达——稷下学宫百年难遇的天才。」

「辩论一道，无人能出其右。」

「可惜……」

彼摇了摇头，没有继续说下去。

「可惜什么？」汝追问。

颜回之看向汝，目光深邃：

「可惜天妒英才。」

「汝若想知道更多——论战之后，可来寻老夫。」

言罢，彼转身离去，只留汝立于原地。

父亲……汝究竟隐藏着什么秘密？`,background:"debate_arena",nextNode:"ch_moru_002_n013"},{id:"ch_moru_002_n013",type:"narration",content:`颜回之离去后，汝立于原地，久久无言。

父亲……天才……辩论……

这些线索，似乎在指向什么。

但汝还无法确定。

正沉思间，一道声音从身后传来：

「汝便是孟伯达之子？」

汝回头，只见一道士负手而立，目光深邃。

汝拱手：「正是。敢问道长是？」

道士微微一笑：

「贫道——鬼谷子。」

汝心头一震。

鬼谷子！

苏秦的师父！

传说中的纵横家之祖！

鬼谷子看着汝，目光中带着一丝复杂的神色：

「汝果然如传闻所言——才智不凡。」

「汝父当年，也是这般意气风发。」

汝正要开口询问，鬼谷子却抬手打断：

「现在不是说话的时候。」

「论战将起，汝当全力以赴。」

「待论战结束之后——」

彼深深看了汝一眼：

「来寻贫道。贫道有些事，要告知汝。」

言罢，彼转身踏入人群，转瞬消失不见。

只留汝立于原地，心潮起伏。

父亲……鬼谷子……论辩大会……

这一切，究竟有何关联？

正沉思间，号角声再度响起。

祭酒大人的声音传来：

「论辩大会第二轮——论战，即将开始！」`,background:"debate_arena",nextNode:"ch_moru_002_n014"},{id:"ch_moru_002_n014",type:"narration",content:`【第二章·问道 第一节 完】

【存档点】游戏已自动保存`,background:"debate_arena",nextNode:"ch_moru_002_n015"},{id:"ch_moru_002_n015",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`祭酒大人立于高台之上，俯瞰众生。

「论辩大会第二轮——论战，现在开始！」

众人精神一振。

「论战规则如下——」

「五位通过资格战的弟子，将进行淘汰制对决。」

「对阵如下——」

彼展开竹简，朗声念道：

「第一场：墨家·禽滑厘 对阵 道家·庄周」

「第二场：法家·慎到 对阵 杂家·汝」

「胜者进入决赛，败者争夺第三名。」

汝心中一凛。

第二场，汝将对阵法家的慎到！

那个曾赠汝竹简的法家弟子！

祭酒大人看向汝：

「杂家——汝可有信心？」

汝深吸一口气，朗声答道：

「弟子必当全力以赴！」

祭酒大人微微一笑：

「好！」

「第二轮——论战，现在开始！」

「第一场，请墨家与道家弟子上台！」

人群沸腾。

而汝，需要为第二场做好准备。`,background:"debate_arena",nextNode:"ch_moru_002_n016"},{id:"ch_moru_002_n016",type:"choice",speaker:"",emotion:"normal",content:"在观看第一场比赛的同时，汝该如何准备自己的对决？",choices:[{id:"ch_moru_002_c011",text:"认真观战（仔细观察慎到的辩论风格，寻找破绽）",nextNode:"ch_moru_002_n017a",effects:{stats:{insight:1}}},{id:"ch_moru_002_c012",text:"请教苏秦（鬼谷子门人或许有独到见解）",nextNode:"ch_moru_002_n017b",effects:{relationships:{纵横家:{affection:5,trust:3}}}},{id:"ch_moru_002_c013",text:"独自思考（回顾慎到赠予的竹简内容）",nextNode:"ch_moru_002_n017c",effects:{stats:{wisdom:4}}}]},{id:"ch_moru_002_n017a",type:"narration",content:`汝立于看台之上，仔细观看第一场比赛。

墨家·禽滑厘 vs 道家·庄周。

两方唇枪舌剑，你来我往。

禽滑厘主张「兼爱非攻」，认为天下纷争源于不相爱。

庄周则主张「道法自然」，认为一切纷争皆因人为，当顺其自然。

汝仔细观察慎到的反应——

慎到坐在法家席位上，时而点头，时而摇头，似在思考。

汝注意到，每当禽滑厘提到「仁爱」二字，慎到便微微皱眉。

看来，慎到的弱点在于——他对「仁义」之道颇为不屑。

汝心中有数。

慎到赠予的竹简中曾言：「法者，万民之绳墨。」

那么，汝的辩论策略，应该是——

以法家之道，说服慎到。

若能成功，慎到必将对汝刮目相看。`,background:"debate_arena",nextNode:"ch_moru_002_n018"},{id:"ch_moru_002_n017b",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`汝找到苏秦，请教辩论之道。

苏秦微微一笑：

「汝要对阵慎到？」

汝点头。

苏秦沉吟片刻：

「慎到此人，老夫了解。」

「法家辩论，注重'势'与'术'。」

「势者，威严也；术者，策略也。」

「汝若以势压人，慎到必以势反压。」

「汝若以术取胜，慎到必以术拆穿。」

「那该如何？」汝问。

苏秦看向汝，目光深邃：

「不如——以道胜之。」

「道者，最高之理也。」

「汝若能跳出'法'与'辩'本身，从更高的维度审视——」

「慎到必将对汝刮目相看。」

汝若有所思。

「何为道？」

苏秦微微一笑：

「汝父曾言——观者，非视也，乃心照也。」

「汝若能参透此理，便能明白何为道。」

言罢，彼转身离去。

汝立于原地，沉思良久。`,background:"debate_arena",nextNode:"ch_moru_002_n018"},{id:"ch_moru_002_n017c",type:"narration",content:`汝寻得一处清静之所，取出慎到赠予的竹简，仔细研读。

竹简之上，密密麻麻写满了文字。

汝仔细阅读，渐渐明悟。

慎道的核心思想，可以归结为四个字——

「以法治国。」

法者，赏罚分明；令者，万民必须。

唯有以法治国，方能天下太平。

但慎道也承认——法不是万能的。

法能治标，不能治本。

能治身，不能治心。

这，便是慎道的局限。

汝合上竹简，心中已有计较。

慎道的辩论，必定以「法」为核心。

那么，汝的策略应该是——

先认同「法」的价值，再指出「法」的局限。

如此一来，既不让慎道难堪，又能展现汝的辩才。

这，便是汝的辩论之道。`,background:"quiet_place",nextNode:"ch_moru_002_n018"},{id:"ch_moru_002_n018",type:"narration",content:`第一场比赛结束。

庄周一鸣惊人，以「子非鱼，安知鱼之乐」之辩，折服了禽滑厘。

道家胜出。

祭酒大人朗声道：

「第一场，道家·庄周 胜！」

「第二场——法家·慎到 对阵 杂家·汝！」

「请双方上台！」

汝深吸一口气，迈步走向辩论台。

慎到已在台上等候，见汝到来，微微一笑：

「汝来了。」

汝拱手：「前辈。」

慎到看着汝，目光复杂：

「汝那日听老夫讲法，却不曾站在法家一边。」

「今日，汝将如何辩论？」

祭酒大人的声音响起：

「第二场，开始！」

「辩题——」

彼顿了顿，朗声道：

「【法先于德，还是德先于法？】」`,background:"debate_arena",nextNode:"ch_moru_002_n019"},{id:"ch_moru_002_n019",type:"choice",speaker:"",emotion:"normal",content:"辩题已出。汝该如何应对？",choices:[{id:"ch_moru_002_c014",text:"法先于德（以法治国，以法教民。德由法生。）",nextNode:"ch_moru_002_n020a",effects:{relationships:{法家:{affection:5,trust:5}}}},{id:"ch_moru_002_c015",text:"德先于法（以德化人，以德服众。法由德生。）",nextNode:"ch_moru_002_n020b",effects:{relationships:{法家:{affection:-5,trust:-5}}}},{id:"ch_moru_002_c016",text:"德法并重（德法相济，如车之两轮，缺一不可。）",nextNode:"ch_moru_002_n020c",effects:{}}]},{id:"ch_moru_002_n020a",type:"narration",content:`汝上前一步，朗声道：

「在下以为——法先于德。」

慎到目光一亮。

汝继续道：

「德者，人心也；法者，规矩也。」

「人心易变，规矩易废。」

「唯有以法为基，方能长治久安。」

「试想——若无法度，人心何依？」

「今日说好，明日便忘；人人各异，无法统一。」

「是故，法先于德！」

慎到微微一笑：

「善。」

「汝能明白此理，不愧是老夫看中之人。」

「但——」

彼话锋一转：

「汝以为，法便足够了吗？」

话音落下，汝心中一凛。

慎到继续道：

「法能治标，不能治本。」

「法能惩恶，不能扬善。」

「若只有法，人心何归？」

汝该如何回应？`,background:"debate_arena",nextNode:"ch_moru_002_n021"},{id:"ch_moru_002_n020b",type:"narration",content:`汝上前一步，朗声道：

「在下以为——德先于法。」

慎到眉头一皱。

汝继续道：

「德者，人心也；法者，规矩也。」

「规矩出于人心，人心先于规矩。」

「若无德，何来法？法由德生也。」

「试想——若民无德，法何用之？」

「民若皆有大德，则无需法律。」

「是故，德先于法！」

慎到冷笑一声：

「幼稚。」

「汝以为人心可以解决一切？」

「人心叵测，岂能以德化之？」

「若无法律约束，天下早已大乱！」

汝该如何回应？`,background:"debate_arena",nextNode:"ch_moru_002_n021"},{id:"ch_moru_002_n020c",type:"narration",content:`汝上前一步，朗声道：

「在下以为——德法相济，不可偏废。」

慎到看着汝，目光中带着一丝期待。

汝继续道：

「德者，化人也；法者，治人也。」

「化人在先，治人在后。」

「先以德化之，使民知善恶。」

「再以法治之，使民行正道。」

「是故，德法相济，如车之两轮，缺一不可。」

慎到微微点头：

「善。」

「汝能明白此理，已是不易。」

「但——」

彼话锋一转：

「若德与法冲突，当以何为先？」

汝该如何回应？`,background:"debate_arena",nextNode:"ch_moru_002_n021"},{id:"ch_moru_002_n021",type:"choice",speaker:"",emotion:"normal",content:"慎到追问：若德与法冲突，当以何为先？汝该如何回答？",choices:[{id:"ch_moru_002_c017",text:"以法为先（法者，万民之绳墨，无例外则无权威。）",nextNode:"ch_moru_002_n022a",effects:{}},{id:"ch_moru_002_c018",text:"以德为先（德者，人心之本；法者，不得已而用之。）",nextNode:"ch_moru_002_n022b",effects:{}},{id:"ch_moru_002_c019",text:"以道为本（道者，德法之源。合于道者，德法皆用；悖于道者，德法皆废。）",nextNode:"ch_moru_002_n022c",effects:{stats:{wisdom:1}}}]},{id:"ch_moru_002_n022a",type:"narration",content:`汝朗声道：

「法者，万民之绳墨也。」

「若法有例外，则法失其威。」

「是故，当以法为先。」

慎到点头赞许：

「善。」

「汝能明白此理，实属难得。」

「法者，不徇私情，不阿权贵。」

「唯有如此，方能天下太平。」

祭酒大人在一旁捻须微笑。

辩论继续，但慎到对汝的态度，已然不同。

最终——

慎到以微弱优势胜出。

但慎到看向汝的目光中，满是欣赏。

「汝虽败犹荣。」彼低声道。

「他日，必成大器。」`,background:"debate_arena",nextNode:"ch_moru_002_n023"},{id:"ch_moru_002_n022b",type:"narration",content:`汝朗声道：

「德者，人心之本也。」

「法者，不得已而用之。」

「若民皆有德，则法无所用。」

「是故，当以德为先。」

慎到冷笑一声：

「汝太天真了。」

「人心叵测，岂能以德化之？」

「若无法律，天下早已大乱！」

辩论激烈进行。

最终——

慎到胜出。

但汝的辩论，让众人刮目相看。

慎到看着汝，目光复杂：

「汝之才智，不在老夫之下。」

「只是汝太过理想主义。」

「他日若能明白法之重要性——」

「老夫期待与汝再战。」`,background:"debate_arena",nextNode:"ch_moru_002_n023"},{id:"ch_moru_002_n022c",type:"narration",content:`汝深吸一口气，朗声道：

「在下以为——当以道为本。」

慎到眉头一皱：「何为道？」

汝继续道：

「道者，万物之始也。」

「德者，道之用也；法者，道之具也。」

「合于道者，德法皆用；悖于道者，德法皆废。」

「是故，辩德法之先后，当先明道。」

「明道，则德法自然；不明道，则德法皆失其用。」

话音落下，全场静默。

慎到愣在原地，半晌无言。

祭酒大人捻须长叹：

「妙哉！妙哉！」

「以道为本——此言深得老子之道也！」

最终——

汝胜出！

慎到看着汝，目光中满是震惊与赞赏：

「汝……竟能说出此等言语？」

「老夫……输了。」`,background:"debate_arena",nextNode:"ch_moru_002_n023"},{id:"ch_moru_002_n023",type:"narration",content:`论战第二轮结束。

汝出乎所有人意料地战胜了慎到！

（或者惜败，但赢得了尊重）

祭酒大人朗声道：

「第二场——杂家·汝 胜！」

全场哗然。

人群中议论纷纷：

「杂家？那是何门何派？」

「孟伯达之子！原来是名门之后！」

「难怪如此厉害……」

汝立于辩论台上，心中思绪万千。

慎到走到汝身边，低声道：

「汝的辩论，老夫佩服。」

「但汝之道，老夫并不认同。」

「他日若有机会，老夫愿与汝再战。」

汝拱手：「前辈指教，弟子铭记于心。」

慎到微微一笑，转身离去。

祭酒大人朗声道：

「论战第二轮——结束！」

「明日，将进行决赛——问道之战！」

「汝将与道家·庄周争夺本届论辩大会的最高荣誉！」

「诸位——好好休息，明日再战！」`,background:"debate_arena",nextNode:"ch_moru_002_n024"},{id:"ch_moru_002_n024",type:"narration",content:`夜幕降临，汝立于客舍窗前。

今日一战，汝战胜了慎到，名声大振。

但汝心中，却并无太多喜悦。

因为汝知道——明日之战，才是真正的考验。

庄周，道家天才。

其辩论风格飘逸出尘，难以捉摸。

汝该如何应对？

正沉思间，窗外传来一阵敲击声。

汝推开窗，只见一只白鹤立于窗台之上，口中衔着一卷竹简。

汝取下竹简，展开一看——

上面只有八个字：

「明日上午，藏书阁后。」

落款是——苏秦。

汝心中一动。

苏秦约汝明日藏书阁后相见？

但明日是决赛……

汝该如何抉择？`,background:"night",nextNode:"ch_moru_002_n025"},{id:"ch_moru_002_n025",type:"choice",speaker:"",emotion:"normal",content:"苏秦约汝藏书阁后相见。汝该如何抉择？",choices:[{id:"ch_moru_002_c020",text:"赴约（鬼谷子门人，或许知道父亲之事）",nextNode:"ch_moru_002_n026",effects:{relationships:{纵横家:{affection:8,trust:5}}}},{id:"ch_moru_002_c021",text:"准备决赛（决赛为重，不可分心）",nextNode:"ch_moru_002_n027",effects:{stats:{insight:1}}}]},{id:"ch_moru_002_n026",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`翌日清晨，汝来到藏书阁后。

苏秦已在等候。

见汝到来，彼微微一笑：

「汝来了。」

汝拱手：「前辈有何指教？」

苏秦看着汝，目光深邃：

「汝战胜了慎到。」

「老夫听说了汝的辩论——以道为本。」

「汝可知，此言正合鬼谷子之学？」

汝心中一动。

苏秦继续道：

「汝父当年，也是这般才华横溢。」

「可惜……」

「可惜什么？」汝追问。

苏秦沉默片刻，缓缓道：

「汝父当年，曾发现了一个秘密。」

「一个关于稷下学宫的秘密。」

「这个秘密，与鬼谷子有关，与汝父之死有关。」

汝心头一震：「什么秘密？」

苏秦摇摇头：

「老夫不能说。」

「但老夫可以告诉汝——」

「汝父当年，将这个秘密藏在了一本书中。」

「那本书，被撕成了两半。」

「一半在汝手中——就是汝父留下的残卷。」

「另一半……」

彼看向远方：

「在藏书阁中。」

汝瞳孔骤缩。

藏书阁……另一半……

「去找吧。」苏秦道。

「在决赛之前，找到那另一半。」

「或许……那能帮助汝赢得决赛。」

「更重要的是——」

彼深深看向汝：

「那能帮助汝明白，汝父究竟是怎么死的。」`,background:"library_back_night",nextNode:"ch_moru_002_n028"},{id:"ch_moru_002_n027",type:"narration",content:`汝决定专心准备决赛。

汝闭关于客舍之中，回顾这一个月来的所有辩论。

墨家的兼爱非攻——

法家的法治严明——

儒家的仁义礼智——

道家的道法自然——

杂家的兼收并蓄——

汝渐渐明白，自己的辩论之道，不在于引用哪家之言。

而在于——以心观道，以道驭言。

百家之言，皆是工具。

真正的武器，是汝的心。

汝睁开眼，心中一片清明。

决赛——汝准备好了！`,background:"quiet_place",nextNode:"ch_moru_002_n028"},{id:"ch_moru_002_n028",type:"narration",content:`【第二章·问道 第二节 完】

【存档点】游戏已自动保存`,background:"debate_arena",nextNode:"ch_moru_002_n029"},{id:"ch_moru_002_n029",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`论辩大会——决赛。

祭酒大人立于高台之上，俯瞰众生。

「论辩大会决赛——问道之战，现在开始！」

全场沸腾。

「决赛规则，与前两轮不同。」

「问道之战，不设辩题。」

「由祭酒出题，双方辩者临场应对。」

「题有三道，每道一炷香时间。」

「答对者得一分，答错者不得分。」

「最终得分高者，为本届论辩大会之冠！」

汝与庄周并肩而立。

庄周看向汝，微微一笑：

「汝便是孟伯达之子？」

汝拱手：「正是。」

庄周点点头：

「汝父当年，是老夫唯一敬佩之人。」

「今日，能与汝一战，老夫幸甚。」

汝还礼：「前辈过奖。」

祭酒大人朗声道：

「第一题——」

「何为辩者之道？」

庄周率先开口：

「辩者，以言明道也。」

汝该如何回答？`,background:"debate_arena",nextNode:"ch_moru_002_n030"},{id:"ch_moru_002_n030",type:"choice",speaker:"",emotion:"normal",content:"祭酒问：何为辩者之道？汝该如何回答？",choices:[{id:"ch_moru_002_c022",text:"以言明道（辩者，以言辞阐明道理，使人明晓是非。）",nextNode:"ch_moru_002_n031a",effects:{relationships:{名家:{affection:6,trust:4}}}},{id:"ch_moru_002_c023",text:"以言悟道（辩者，以言辞参悟真理，使人自知其愚。）",nextNode:"ch_moru_002_n031b",effects:{relationships:{儒家:{affection:5,trust:4}}}},{id:"ch_moru_002_c024",text:"以言忘道（辩者之道，在于忘言。道可道，非常道。）",nextNode:"ch_moru_002_n031c",effects:{relationships:{道家:{affection:6,trust:4}}}}]},{id:"ch_moru_002_n031a",type:"narration",content:`汝上前一步，朗声道：

「辩者，以言明道也。」

「言辞者，工具也；道者，真理也。」

「辩者用言辞阐明道理，使听者明晓是非。」

「此，辩者之正道也。」

庄周微微一笑：

「善。」

「但汝只说对了一半。」

「以言明道，易；但以言悟道，难。」

「明道者，知也；悟道者，智也。」

汝若有所思。

祭酒大人点头：

「第一题，双方皆有所得。」

「平局。」`,background:"debate_arena",nextNode:"ch_moru_002_n032"},{id:"ch_moru_002_n031b",type:"narration",content:`汝上前一步，朗声道：

「辩者，以言悟道也。」

「言辞者，敲门砖也；道者，真理也。」

「辩者用言辞参悟真理，使听者自知其愚。」

「自知其愚，方能求知；自知其蔽，方能明道。」

「此，辩者之上道也。」

庄周目光一亮：

「妙哉！」

「汝能明白此理，已非凡人。」

祭酒大人捻须赞叹：

「此言深得辩道之精髓。」

「第一题——杂家·汝 胜！」`,background:"debate_arena",nextNode:"ch_moru_002_n032"},{id:"ch_moru_002_n031c",type:"narration",content:`汝上前一步，朗声道：

「辩者之道，在于忘言。」

「道可道，非常道。」

「真正的道，是无法用言语表达的。」

「辩者之道，不是用言辞去'说'道——」

「而是用言辞去'引导'他人自己领悟道。」

「当听者领悟了道，便不再需要言辞。」

「此谓——以言忘道。」

庄周大笑：

「妙哉！妙哉！」

「汝竟能说出此等言语！」

「老夫以为，汝已得道家真传！」

祭酒大人捻须长叹：

「以言忘道……此言，老夫修行数十年，方才明白。」

「汝小小年纪，竟能参透此理——」

「第一题——杂家·汝 胜！」`,background:"debate_arena",nextNode:"ch_moru_002_n032"},{id:"ch_moru_002_n032",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`第一题结束，汝暂时领先。

祭酒大人继续道：

「第二题——」

「汝父孟伯达，当年以一篇《观心论》名动天下。」

「汝可曾读过？」

汝心头一震。

《观心论》——那便是父亲留下的残卷中所载的内容！

汝取出怀中的残卷：

「弟子手中只有残卷，并无全本。」

祭酒大人看着汝，目光复杂：

「那残卷之上，写的是什么？」

汝展开残卷，缓缓念道：

「观者，非视也，乃心照也。」

「观道者，以心通天，以道通人。」

全场静默。

祭酒大人捻须沉吟：

「汝可知，这残卷之下半篇，写的是什么？」

汝摇头：「弟子不知。」

祭酒大人看向庄周：

「庄周，你可知道？」

庄周微微一笑：

「在下知道。」

「但在下不会说。」

「因为——」

彼看向汝：

「那下半篇，汝应当自己去寻找。」

汝心中一动。

下半篇……在藏书阁中……

苏秦所言，果然是真的！`,background:"debate_arena",nextNode:"ch_moru_002_n033"},{id:"ch_moru_002_n033",type:"narration",content:`祭酒大人见气氛有些凝重，微微一笑：

「罢了，第二题，不分胜负。」

「最后一题——」

彼看向汝与庄周：

「若汝为祭酒，当如何治理稷下学宫？」

庄周率先开口：

「无为而治。」

「学宫者，传道授业解惑也。」

「当顺其自然，不加干涉。」

「学子自有其道，何必强加约束？」

轮到汝了。

汝该如何回答？`,background:"debate_arena",nextNode:"ch_moru_002_n034"},{id:"ch_moru_002_n034",type:"choice",speaker:"",emotion:"normal",content:"祭酒问：若汝为祭酒，当如何治理稷下学宫？汝该如何回答？",choices:[{id:"ch_moru_002_c025",text:"百家争鸣（学宫之本，在于百家争鸣。当开放包容，不拘一格。）",nextNode:"ch_moru_002_n035a",effects:{stats:{wisdom:1,fame:2},relationships:{杂家:{affection:6,trust:4}}}},{id:"ch_moru_002_c026",text:"以道为本（百家之言，皆有其理。当以道为本，融会贯通。）",nextNode:"ch_moru_002_n035b",effects:{stats:{wisdom:2,fame:1},relationships:{道家:{affection:6,trust:5}}}},{id:"ch_moru_002_c027",text:"因材施教（学子各异，当因材施教，各适其性。）",nextNode:"ch_moru_002_n035c",effects:{stats:{charm:2},relationships:{儒家:{affection:6,trust:4}}}}]},{id:"ch_moru_002_n035a",type:"narration",content:`汝上前一步，朗声道：

「学宫之本，在于百家争鸣。」

「开放包容，不拘一格——」

「墨家言之有理，法家言之成理，儒家言之有据，道家言之有机。」

「若以一家之言为尊，学宫便失去了百家争鸣之本意。」

「是故，若弟子为祭酒——」

「当开放学宫，广纳百家。」

「使学子在各派辩论之中，自行领悟真理。」

祭酒大人捻须微笑。

庄周点头赞许：

「开放包容，不错。」

祭酒大人朗声道：

「第二题——平局。」

「三题结束，双方各胜一题，平局一题。」

「按照规则——」

「若决赛打成平局，由祭酒裁定胜者。」

全场静默，等待祭酒大人的判决。`,background:"debate_arena",nextNode:"ch_moru_002_n036"},{id:"ch_moru_002_n035b",type:"narration",content:`汝上前一步，朗声道：

「百家之言，皆有其理。」

「然各执一端，便失其全。」

「若以道为本，融会贯通——」

「则墨家之兼爱，可见于法家之法治；」

「法家之法治，可见于儒家之仁义；」

「儒家之仁义，可见于道家之自然。」

「是故，若弟子为祭酒——」

「当引导学子，不拘于一家之言，而求贯通百家之道。」

祭酒大人目光一亮。

庄周大笑：

「妙哉！汝竟能说出此等言语！」

「贯通百家之道——此正是鬼谷子之学也！」

祭酒大人捻须长叹：

「以道为本，融会贯通……」

「此言深得老夫之心。」

「第二题——杂家·汝 胜！」`,background:"debate_arena",nextNode:"ch_moru_002_n036"},{id:"ch_moru_002_n035c",type:"narration",content:`汝上前一步，朗声道：

「学子各异，资质不同。」

「若以一种方法教导所有学子，便是强人所难。」

「是故，若弟子为祭酒——」

「当因材施教，各适其性。」

「墨家子弟，当以兼爱化之；」

「法家子弟，当以法治教之；」

「儒家子弟，当以礼义导之；」

「道家子弟，当以自然启之。」

「如此，则人尽其才，各得其所。」

祭酒大人点头：

「因材施教，不错。」

庄周微微一笑：

「但汝可曾想过——」

「若学子自己都不知道自己的资质呢？」

汝一怔。

庄周继续道：

「因材施教固然好，但更重要的是——」

「让学子自己发现自己的'材'。」

汝若有所思。

祭酒大人朗声道：

「第二题——平局。」`,background:"debate_arena",nextNode:"ch_moru_002_n036"},{id:"ch_moru_002_n036",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`三题结束，汝与庄周各胜一题，平局一题。

按照规则，由祭酒裁定胜者。

祭酒大人沉吟片刻，看向庄周：

「庄周，汝之道家辩论，老夫佩服。」

「以言忘道——此言非有大智慧者不能说。」

庄周拱手：「祭酒过奖。」

祭酒大人又看向汝：

「汝，杂家·汝。」

「汝的辩论，让老夫想起了一个人。」

汝心中一动。

「谁？」

祭酒大人缓缓道：

「汝父——孟伯达。」

「当年，孟伯达也是这般才华横溢。」

「他的辩论，不拘一格，却又直指要害。」

「汝……很像他。」

汝心头一震。

祭酒大人深吸一口气，朗声道：

「论辩大会决赛——」

「本祭酒裁定——」

全场静默。

「胜者是——」`,background:"debate_arena",nextNode:"ch_moru_002_way"},{id:"ch_moru_002_way",type:"choice",content:`喧声渐歇。

祭酒未即宣判，反而问了一句：

「汝以何道立身？」

满场目光落在汝身上。

——这一月来所思所辩，此刻要给出一个答案。`,background:"debate_arena",choices:[{id:"ch_moru_002_way_fa",text:"以法为纲（法立而后天下定）",nextNode:"ch_moru_002_n037",conditions:[{type:"relationship",target:"法家",operator:"gte",value:12}],disabledReason:"此道汝所行未深，说不出口。",effects:{flags:{moru_way:"fa"},stats:{fame:4},relationships:{法家:{affection:8,trust:6}}}},{id:"ch_moru_002_way_ru",text:"以德化人（德厚而后民附）",nextNode:"ch_moru_002_n037",conditions:[{type:"relationship",target:"儒家",operator:"gte",value:12}],disabledReason:"此道汝所行未深，说不出口。",effects:{flags:{moru_way:"ru"},stats:{fame:4},relationships:{儒家:{affection:8,trust:6}}}},{id:"ch_moru_002_way_dao",text:"以道为本（万法归一，融会贯通）",nextNode:"ch_moru_002_n037",conditions:[{type:"relationship",target:"道家",operator:"gte",value:12}],disabledReason:"此道汝所行未深，说不出口。",effects:{flags:{moru_way:"dao"},stats:{fame:4,wisdom:3},relationships:{道家:{affection:8,trust:6}}}},{id:"ch_moru_002_way_za",text:"兼容并包（百家皆可为我所用）",nextNode:"ch_moru_002_n037",conditions:[{type:"relationship",target:"杂家",operator:"gte",value:10}],disabledReason:"此道汝所行未深，说不出口。",effects:{flags:{moru_way:"za"},stats:{fame:3,charm:3},relationships:{杂家:{affection:8,trust:6}}}},{id:"ch_moru_002_way_none",text:"道尚未定（我仍在寻）",nextNode:"ch_moru_002_n037",effects:{flags:{moru_way:"undecided"},stats:{wisdom:2}}}]},{id:"ch_moru_002_n037",type:"narration",content:`祭酒大人环顾四周，朗声道：

「本届论辩大会冠军——」

「杂家——汝！」

全场哗然。

汝愣住了。

庄周微微一笑，向汝拱手：

「恭喜汝。」

汝连忙还礼：「前辈承让。」

庄周摇摇头：

「非也。汝之辩才，在老夫之上。」

「汝父若在天有灵，必当欣慰。」

言罢，彼转身离去。

人群中爆发出雷鸣般的掌声。

墨家弟子欢呼：「杂家胜了！」

法家弟子议论：「孟伯达之子，果然不凡！」

儒家弟子点头：「名门之后，名不虚传！」

汝立于辩论台上，心中思绪万千。

这一刻，汝终于证明了自己。

但更重要的是——

父亲之谜，汝还远远没有解开。

《观心论》的下半篇，在藏书阁中。

那个「撕去半卷」的人，究竟是谁？

父亲的死，究竟是意外还是阴谋？

一切的答案，还在前方等待汝去探索。`,background:"debate_arena",nextNode:"ch_moru_002_ending"},{id:"ch_moru_002_ending",type:"ending",speaker:"旁白",emotion:"normal",content:`【第二章·问道 完】

【存档点】游戏已自动保存

---

论辩大会结束。

汝成为了本届冠军，名动天下。

但汝知道，这只是一个开始。

父亲的秘密，仍待揭晓。

《观心论》的下半篇，在藏书阁中等待着汝。

而那个撕去半卷的人，那个「不愿此书重现天日」的人——

汝一定会找到他。

---

【第二章·问道 完】

【待续】

---

【本月大事记】

汝在论辩大会中力压群雄，成为冠军。

汝结识了各派精英，也与一些门派结下了友谊。

汝开始追寻父亲当年发现的那个秘密……

---

【待解之谜】

父亲之死，究竟是意外还是阴谋？

《观心论》的下半篇，究竟写了什么？

鬼谷子与父亲之间，有何关联？

那个「撕去半卷」的人，究竟是谁？

---

【汝之道】

百家争鸣，各执一词。

汝既入此局，已走出一条属于自己的道路。

---

【第三章·寻真 预告】

论辩大会之后，汝将进入藏书阁，寻找《观心论》的下半篇。

在那里，汝将发现更多关于父亲的秘密……

而那一切，将彻底改变汝对稷下学宫的认知……`,background:"debate_arena",nextNode:"ch_moru_003_n001"}],Vr=[{id:"ch_moru_003_n001",type:"narration",content:`【第三章·寻真】

论辩大会结束后的第三日。

清晨，汝推开窗扉，目光越过学宫的飞檐，落在远处的藏书阁上。

那里，藏着父亲留下的秘密。

那里，藏着《观心论》的下半篇。

那里，藏着汝追寻多年的真相。

三日后——

汝已不是当初那个懵懂入学的少年。

论辩大会冠军的名号，让汝在稷下站稳了脚跟。

但比起这个头衔，汝更在意的是——

父亲临终前那句"困厄"究竟是何意？

他留下的那半卷残书，究竟隐藏着什么秘密？

汝披衣而出，大步向藏书阁走去。

今天，或许能找到答案。`,background:"library_exterior",nextNode:"ch_moru_003_n001_way"},{id:"ch_moru_003_n001_way",type:"choice",speaker:"旁白",emotion:"normal",content:"路过讲习堂，汝想起论辩大会那日，自己当众立下的道。",background:"library_exterior",choices:[{id:"ch_moru_003_n001_way_fa",text:"（法立而后天下定——此心未改）",nextNode:"ch_moru_003_n002",conditions:[{type:"flag",target:"moru_way",operator:"eq",value:"fa"}],disabledReason:"汝所立非此道。",effects:{}},{id:"ch_moru_003_n001_way_ru",text:"（德厚而后民附——此心未改）",nextNode:"ch_moru_003_n002",conditions:[{type:"flag",target:"moru_way",operator:"eq",value:"ru"}],disabledReason:"汝所立非此道。",effects:{}},{id:"ch_moru_003_n001_way_dao",text:"（万法归一，融会贯通——此心未改）",nextNode:"ch_moru_003_n002",conditions:[{type:"flag",target:"moru_way",operator:"eq",value:"dao"}],disabledReason:"汝所立非此道。",effects:{}},{id:"ch_moru_003_n001_way_za",text:"（百家皆可为我所用——此心未改）",nextNode:"ch_moru_003_n002",conditions:[{type:"flag",target:"moru_way",operator:"eq",value:"za"}],disabledReason:"汝所立非此道。",effects:{}},{id:"ch_moru_003_n001_way_none",text:"（那日之道，吾至今仍未寻得答案）",nextNode:"ch_moru_003_n002",conditions:[{type:"flag",target:"moru_way",operator:"eq",value:"undecided"}],disabledReason:"汝已有所立。",effects:{}}]},{id:"ch_moru_003_n002",type:"narration",content:`藏书阁。

熟悉的气息扑面而来。

上次来时，汝还是个什么都不懂的新人。

而现在——

论辩大会冠军的头衔，让汝看问题的眼光完全不同了。

但有一件事，从未改变。

父亲的真相。

汝径直走向上次发现残卷的那个角落。

那里，本该藏着《观心论》的上半篇。

然而——`,background:"library_interior",nextNode:"ch_moru_003_n003"},{id:"ch_moru_003_n003",type:"narration",content:`残卷不见了。

汝心头一沉。

书架上、案几上、甚至地上——翻遍了，什么都没有。

那张汝亲手用茧壳包裹的残卷，就这么凭空消失了？

不——

汝发现角落里压着一张纸条。

纸条上，只有四个字：

**「假山后见。」**

是谁？为什么要约汝？`,background:"library_interior",choices:[{id:"ch_moru_003_n003_c1",text:"立刻动身前往",nextNode:"ch_moru_003_n004",effects:{stats:{courage:3}}},{id:"ch_moru_003_n003_c2",text:"先四处搜查",nextNode:"ch_moru_003_n005",effects:{stats:{insight:3}}},{id:"ch_moru_003_n003_c3",text:"找藏书阁老者问问",nextNode:"ch_moru_003_n006",effects:{stats:{wisdom:2,charm:1}}}]},{id:"ch_moru_003_n004",type:"narration",content:`汝收起纸条，快步向假山后走去。

心中既有期待，也有警惕。

假山后。

依旧是那日汝与苏秦相见的地方。

然而，此刻站在那里的人，却不是苏秦。

那是一个汝从未见过的老者。

白发苍苍，衣袂飘飘，一双眼眸深邃如渊。

彼见汝前来，微微颔首。

「你来了。」

那声音，苍老而平静。

「你是……」

「老朽无名，」老者淡淡道，「不过是一个守护此书之人罢了。」

「守护……此书？」

「《观心论》，」老者道，「你不是在寻找它么？」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n007"},{id:"ch_moru_003_n005",type:"narration",content:`汝没有急于前往。

汝决定先在藏书阁中仔细搜索。

或许，能发现更多线索。

汝沿着书架一路寻觅，目光锐利。

忽然——

汝在角落的一处书架上，发现了一处异常。

那里的竹简排列得格外整齐，与周围的杂乱截然不同。

而且——

汝注意到，有几卷竹简的书脊上，写着「观心」二字。

汝小心翼翼地将它们抽出。

果然——

这便是《观心论》的下半篇！

汝按捺住心中狂喜，正要细看——

却发现——

这些竹简上，赫然少了几页！

与汝手中的残卷一样，被人为撕去了关键的几页！`,background:"library_interior",nextNode:"ch_moru_003_n007"},{id:"ch_moru_003_n006",type:"dialogue",speaker:"藏书阁老者",emotion:"normal",content:`汝来到藏书阁老者的位置。

老者依旧坐在那里，仿佛从未移动过。

「老人家，」汝拱手道，「您可曾见过一卷被茧壳包裹的竹简？」

老者抬起头，浑浊的眼眸中闪过一丝异色。

「你问的是《观心论》？」

汝心头一震。

「您知道此书？」

老者沉默片刻，缓缓道：

「老朽在这藏书阁中，已守了三十年。」

「这里的每一卷竹简，老朽都了如指掌。」

「那《观心论》……」

「它被人守护着，」老者打断道，「也被人觊觎着。」

「你想找到它？」

汝点头。

老者指了指窗外。

「假山后，有人在等你。」

「但老朽要提醒你——」

「有些真相，知道了便再也无法回头。」

汝没有丝毫犹豫。

「吾已知之。」`,background:"library_interior",nextNode:"ch_moru_003_n004"},{id:"ch_moru_003_n007",type:"dialogue",speaker:"无名老者",emotion:"normal",content:`「《观心论》……」汝沉声道，「吾父留下的那半卷。」

老者闻言，眼中闪过一丝复杂的情绪。

「孟伯达……」

汝心头剧震。

「汝认识吾父？！」

老者没有回答，只是缓缓道：

「令尊，是老朽见过的最聪慧之人。」

「他的学问，冠绝当世；他的辩论，无人能敌。」

「然而——」

老者话锋一转：

「他的死，也是因为他太过聪慧。」

汝的声音微微颤抖：

「吾父……究竟是怎么死的？」

老者沉默良久。

「汝真的想知道？」

汝紧紧握着双拳。

「请前辈告知！」`,background:"mountain_pavilion",choices:[{id:"ch_moru_003_n007_c1",text:"请前辈告知！",nextNode:"ch_moru_003_n008",effects:{flags:{truth_seeker:!0}}},{id:"ch_moru_003_n007_c2",text:"令尊……究竟是好人还是坏人？",nextNode:"ch_moru_003_n009",effects:{flags:{truth_seeker:!1}}}]},{id:"ch_moru_003_n008",type:"dialogue",speaker:"无名老者",emotion:"sad",content:`老者长叹一声。

「令尊……并非死于意外。」

汝如遭雷击。

「三十年前，令尊孟伯达发现了《观心论》的秘密。」

「那是一部足以撼动整个百家格局的奇书。」

「它讲的，不是辩论之道——」

「而是人心的奥秘。」

老者的声音低沉下去：

「谁掌握了人心的奥秘，谁便能立于不败之地。」

「令尊想要将它公之于众，让天下人皆能受益。」

「然而——」

「有人不希望此事发生。」

汝的拳头攥紧。

「是谁？是谁杀了吾父？！」

老者摇头。

「此人隐匿甚深，老朽也不知其身份。」

「但老朽可以告诉你——」

「你手中那半卷残篇，便是线索。」

「完整的《观心论》，分为上中下三部。」

「你手中的，是上部；而真正的秘密，在下部。」

「下部……」

「被人一分为二，藏于两处。」

「一处在此处藏书阁；另一处，在鬼谷子手中。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n010"},{id:"ch_moru_003_n009",type:"dialogue",speaker:"无名老者",emotion:"normal",content:`老者闻言，沉默了许久。

「好人……还是坏人……」

彼喃喃重复着这个问题，仿佛在咀嚼什么苦涩的东西。

「令尊……」

老者终于开口。

「是一个理想主义者。」

「他想要改变这个世界，让每一个人都能掌握自己的命运。」

「这个理想，无所谓好坏。」

「但为了这个理想，他得罪了很多人。」

「有人视他为圣贤；有人视他为异端。」

「至于他是好人还是坏人——」

老者看向汝，目光深邃。

「这个问题，老朽无法回答。」

「唯汝自身可判断。」

汝沉默良久。

「那……吾父是怎么死的？」

老者再次沉默了。

这一次，沉默得更久。

「你确定要知道？」

汝点头。

「吾确定。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n008"},{id:"ch_moru_003_n010",type:"dialogue",speaker:"无名老者",emotion:"normal",content:`「鬼谷子……」汝喃喃道。

这个名字，汝已不是第一次听到。

苏秦、张仪……皆是鬼谷门人。

而父亲……似乎也与鬼谷子有着某种联系。

「前辈，」汝问道，「鬼谷子与令尊是何关系？」

老者叹息一声。

「令尊……也是鬼谷门人。」

汝瞪大了眼睛。

「什么？！」

「孟伯达，年轻时曾在鬼谷子门下求学。」

「他是那一代弟子中，最出色的一个。」

「然而——」

「他也是唯一一个被逐出师门的学生。」

「被逐？为何？」

老者摇头。

「此事，老朽也不甚清楚。」

「只知道与他发现《观心论》的秘密有关。」

「他被逐之后，鬼谷子一怒之下，封禁了所有关于《观心论》的典籍。」

「而令尊……则带着他手抄的那部分，流落江湖。」

「最后……他来到了稷下。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n011"},{id:"ch_moru_003_n011",type:"narration",content:`汝立于原地，心中翻涌不定。

父亲的过去，比汝想象的更加复杂。

鬼谷门人、被逐出师门、《观心论》的秘密……

这一切，究竟是如何交织在一起的？

汝整理了一下思绪。

「前辈，」汝沉声道，「您方才说，下部《观心论》分藏于两处。」

「一处在此处藏书阁；另一处在鬼谷子手中。」

「那汝该如何去寻找？」

老者沉吟片刻。

「稷下藏书阁中的那部分……」

「老朽可以指点汝。」

「但鬼谷子那部分……」

「汝需要一个引路人。」

「苏秦？」汝立刻想到了那个神秘的同门。

老者点头。

「苏秦，是令尊的师弟。」

「也是鬼谷子门下，最了解令尊的人。」

「找他，他或许能帮汝找到鬼谷子。」

汝深吸一口气。

「吾明白了。」

「那……藏书阁中的那部分在哪里？」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n012"},{id:"ch_moru_003_n012",type:"dialogue",speaker:"无名老者",emotion:"normal",content:`老者转过身，望向藏书阁的方向。

「藏书阁最深处，有一处密室。」

「那是历代祭酒存放珍贵典籍的地方。」

「《观心论》的下半篇，便藏在那里。」

「然而——」

老者转过头，看着汝：

「那密室有机关守护，寻常人等根本无法进入。」

「唯有……」

「唯有通过祭酒的认可，方能进入。」

汝眉头一皱。

「祭酒的认可？」

老者点头。

「你是论辩大会的冠军。」

「按照稷下学宫的规矩，你有权请求面见祭酒。」

「若祭酒认可你的资质与心性……」

「他便会带你进入那处密室。」

汝沉默片刻。

「祭酒……会是那个害死我父亲的人吗？」

老者摇头。

「老朽不知。」

「祭酒大人三十年前便已就任。」

「他与《观心论》的秘密有何关联，老朽无从得知。」

「但老朽可以告诉你——」

「祭酒大人，是一个深不可测的人。」

「他的真实想法，没有人能看透。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n013"},{id:"ch_moru_003_n013",type:"narration",content:`「多谢前辈指点。」

汝向老者深深一揖。

「敢问前辈尊姓大名？日后汝若有所成，必当报答。」

老者淡然一笑。

「老朽不过是一个守护藏书的老人罢了。」

「名利于我如浮云。」

「你若真想报答老朽——」

老者的目光变得深邃：

「便去找到真相吧。」

「让令尊的冤屈得以昭雪。」

「让《观心论》的真正价值得以彰显。」

「这，便是最好的报答。」

言罢，老者转身离去。

身影渐渐消失在晨雾之中。

汝望着老者离去的方向，心中暗暗发誓。

父亲……

您看到了吗？

孩儿一定会找到真相。

一定会揭开《观心论》的秘密。

一定会为您洗清冤屈！`,background:"mountain_pavilion",nextNode:"ch_moru_003_n014"},{id:"ch_moru_003_n014",type:"narration",content:`老者离去后，汝独自立于假山之后。

脑海中，无数线索交织在一起。

父亲是鬼谷门人……

父亲发现了《观心论》的秘密……

父亲被逐出师门……

父亲之死并非意外……

有人不希望《观心论》公之于众……

祭酒……或许知道更多……

苏秦……是父亲的师弟，能帮我找到鬼谷子……

汝深吸一口气，整理思绪。

当前最重要的，是进入藏书阁密室，获取《观心论》的下半篇。

而要做到这一点——

汝需要获得祭酒的认可。

汝望向明德殿的方向。

祭酒大人……

汝与父亲的死，究竟有何关联？

是敌是友？

汝不得而知。

但无论如何——

汝必须去见他。`,background:"mountain_pavilion",nextNode:"ch_moru_003_n015"},{id:"ch_moru_003_n015",type:"narration",content:`正当汝准备离开假山时——

一个熟悉的声音从身后传来。

「汝果然在这里。」

汝回头一看——

是苏秦。

依旧是那身朴素的衣裳，依旧是那副淡然的模样。

「苏秦？」汝有些意外，「你怎么会在这里？」

苏秦微微一笑。

「吾一直在暗中观察。」

「方才那位老者……」

「是吾的师叔。」

汝心头一震。

「汝是说……彼也曾是鬼谷门人？」

苏秦点头。

「彼是父亲的师兄，也是吾等这一脉最年长的长辈。」

「他隐居在此，守护着《观心论》的秘密。」

汝忽然明白了什么。

「等等——师叔是鬼谷门人，汝也是鬼谷门人……」

汝死死盯着苏秦。

「汝与令尊……也是同门？！」

苏秦的目光变得深邃。

「吾与汝的父亲……情同手足。」

「吾等曾一同在鬼谷子门下求学。」

「曾立下誓言，要一起探究大道、匡扶天下。」

「然而——」

苏秦的声音低沉下去。

「吾等，走上了不同的道路。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n016"},{id:"ch_moru_003_n016",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`「不同的道路？」汝追问道，「什么意思？」

苏秦沉默片刻，缓缓道：

「汝的父亲，的理想是让《观心论》广传天下。」

「而吾……」

「吾认为，此书太过危险。」

「若被心术不正之人所得，必将祸害无穷。」

「所以——」

汝的眼中闪过一丝警惕。

「所以汝站在了害死吾父的人那边？」

苏秦摇头。

「吾没有害令尊。」

「但吾……也没有救他。」

苏秦的声音低沉下去：

「当吾得知消息时，一切都已太迟。」

「师兄已经……」

汝紧紧攥住拳头。

「你知道凶手是谁！」

苏秦摇头。

「吾不知道。」

「但吾知道——」

「凶手，就在你我身边。」

「就在稷下学宫之中。」`,background:"mountain_pavilion",choices:[{id:"ch_moru_003_n016_c1",text:"追问凶手身份",nextNode:"ch_moru_003_n017",effects:{stats:{courage:3,insight:2}}},{id:"ch_moru_003_n016_c2",text:"要求苏秦帮助寻找鬼谷子",nextNode:"ch_moru_003_n018",effects:{relationships:{纵横家:{affection:6,trust:4}}}},{id:"ch_moru_003_n016_c3",text:"质疑苏秦的立场",nextNode:"ch_moru_003_n019",effects:{stats:{insight:2},relationships:{纵横家:{affection:-4,trust:2}}}}]},{id:"ch_moru_003_n017",type:"dialogue",speaker:"苏秦",emotion:"sad",content:`「凶手就在稷下学宫之中？」汝的声音微微颤抖，「是谁？！」

苏秦沉默良久。

「吾不能直接告诉汝。」

「为何？！」

「因为吾也没有证据。」

苏秦的目光深邃。

「三十年前的那一夜，师兄突然身亡。」

「官方说法是——暴病而亡。」

「但吾知道，那不是真相。」

「师兄武艺高强，身体康健，怎会突然暴病？」

「吾曾暗中调查，却处处碰壁。」

「所有知情者，要么闭口不言，要么……」

「要么遭遇了意外。」

苏秦看向汝：

「汝若想为师兄昭雪，必须自己找到证据。」

「而这证据……就藏在《观心论》之中。」

「藏在那被人撕去的几页之中？」汝若有所思。

苏秦点头。

「那几页，记载的是《观心论》最核心的秘密——」

「也是当年那场阴谋的真相。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n020"},{id:"ch_moru_003_n018",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`「苏秦，」汝直视着他，「吾需要见鬼谷子。」

苏秦闻言，眼中闪过一丝复杂的情绪。

「汝想见师父？」

「是。」汝点头，「老者说，下半篇《观心论》在鬼谷子手中。」

「若想集齐完整的《观心论》，吾必须见他。」

苏秦沉默了片刻。

「师父……已隐居多年。」

「他很少见外人。」

「但——」

苏秦看向汝：

「若汝是真心求道，或许他会破例。」

「当真？」汝眼中闪过一丝希望。

苏秦点头。

「师父虽是世外高人，但他心中一直有一桩心事。」

「什么心事？」

「汝的父亲。」

汝心头一震。

「师父与汝的父亲，情同手足。」

「当年将令尊逐出师门，是他一生最后悔的决定。」

「他曾说——若有朝一日，汝学成归来，定要将真相告知于汝。」

汝的眼眶微微泛红。

「那……吾该如何见他？」

苏秦沉吟片刻。

「先去取得祭酒的认可，进入藏书阁密室。」

「那里有一封师父当年留下的信。」

「读完那封信，汝便知道该如何去见师父了。」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n020"},{id:"ch_moru_003_n019",type:"dialogue",speaker:"苏秦",emotion:"sad",content:`「苏秦，」汝的语气带着一丝质疑，「汝口口声声说没有害吾父。」

「但汝也没有救他。」

「汝明明知道凶手就在稷下学宫，却没有揭发。」

「汝究竟站在哪一边？！」

苏秦闻言，神色一黯。

「汝的质问，吾无法反驳。」

「当年，吾确实选择了沉默。」

「为何？」

苏秦沉默了许久。

「因为吾害怕。」

「害怕？」汝难以置信，「汝苏秦，战国时期纵横天下的名士，竟会害怕？」

「正因为吾经历过太多，」苏秦缓缓道，「才知道那幕后之人的可怕。」

「那是一个……连鬼谷门人都要忌惮的存在。」

「吾若贸然行动，不仅报不了仇，还会白白送命。」

「所以汝选择独善其身？」

苏秦点头。

「这是吾的选择。吾不求汝原谅。」

「但今日——」

苏秦看向汝，目光中有了几分坚定：

「汝既已踏上这条路，吾愿助汝一臂之力。」

「汝愿意吗？」`,background:"mountain_pavilion",nextNode:"ch_moru_003_n020"},{id:"ch_moru_003_n020",type:"narration",content:`汝望着苏秦。

这个曾经让汝捉摸不透的同门，此刻终于敞开了心扉。

他不是完人。

他有过懦弱，有过私心。

但此刻，他选择站在汝这一边。

「好。」

汝伸出手。

「你我携手，揭开真相。」

苏秦微微一笑，握住了汝的手。

「好。」

两人的手紧紧相握。

阳光透过晨雾洒落，照亮了这一刻。

一个新的同盟，就此结成。

苏秦松开手，正色道：

「接下来，汝要去见祭酒。」

「以汝论辩大会冠军的身份，请求进入密室。」

「祭酒大人……会答应吗？」汝有些担忧。

苏秦沉吟片刻。

「会，也不会。」

「他会给汝一个考验。」

「唯有通过考验，汝方能进入密室。」

「什么考验？」

「汝到了自会知晓。」

苏秦转身欲走，却又停下脚步。

「对了，还有一事——」

「藏书阁中，可能有人在监视汝。」

「一切小心。」

言罢，苏秦飘然而去。`,background:"mountain_pavilion",nextNode:"ch_moru_003_n021"},{id:"ch_moru_003_n021",type:"narration",content:`汝独自立于假山后，心中思绪万千。

苏秦的话，让汝对局势有了更清晰的认知。

凶手，就在稷下学宫之中。

此人隐藏极深，连苏秦都忌惮三分。

而要揭开真相，汝必须：

第一，获得祭酒认可，进入藏书阁密室。

第二，获取《观心论》下半篇。

第三，找到被撕去的那几页——那里藏着阴谋的真相。

第四，找到鬼谷子，得知更多内情。

汝深吸一口气。

路虽漫漫，但汝已无退路。

父亲……

看着吧。

孩儿一定会为您洗清冤屈！

汝整了整衣冠，向明德殿走去。

祭酒大人……

是敌是友，汝要亲自去会一会！`,background:"academy_courtyard",nextNode:"ch_moru_003_n022"},{id:"ch_moru_003_n022",type:"narration",content:`明德殿。

汝再度踏入这座庄严肃穆的大殿。

上一次来这里，是为了选择辩题。

而这一次……

是为了探寻父亲死亡的真相。

殿中，祭酒大人正端坐于上首。

见汝进来，彼微微睁开双眼。

「哦？是你。」

祭酒大人的声音平静而深邃。

「论辩大会的冠军……有何贵干？」

汝深吸一口气，躬身行礼。

「晚辈孟轲，拜见祭酒大人。」

「有一事相求。」

祭酒大人微微一笑。

「说吧。」

汝直视着祭酒大人的双眼，缓缓道：

「晚辈想进入藏书阁密室。」

「查阅《观心论》。」`,background:"mingde_hall",nextNode:"ch_moru_003_n023"},{id:"ch_moru_003_n023",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`话音落下，大殿中一片寂静。

祭酒大人的目光，变得深邃难测。

良久，彼方才开口。

「《观心论》……」

「汝从哪里听来的这个名字？」

汝没有隐瞒。

「家父遗物中，有半卷残篇。」

「晚辈此生最大之愿，便是集齐完整之书，探寻令尊死因。」

祭酒大人闻言，神色微变。

「孟伯达……」

彼喃喃念着这个名字，语气中似有无限感慨。

「原来你是孟伯达之子……」

汝心头一震。

「祭酒大人……认识家父？」

祭酒大人沉默片刻，缓缓点头。

「岂止认识。」

「令尊当年，也是稷下弟子。」

「更是老夫……最得意的门生。」

汝瞪大了眼睛。

「什么？！」`,background:"mingde_hall",nextNode:"ch_moru_003_n024"},{id:"ch_moru_003_n024",type:"dialogue",speaker:"祭酒",emotion:"sad",content:`「令尊孟伯达，是老夫见过最出色的学生。」

祭酒大人的声音中，带着几分怀念。

「他的才智，冠绝当世；他的辩才，无人能及。」

「老夫曾以为，他会成为稷下学宫的下一任祭酒。」

「然而——」

祭酒大人的神色黯淡下去。

「然而他死了。」

「就在老夫眼皮底下，暴病而亡。」

「老夫……连凶手都没有找到。」

汝紧紧攥住双拳。

「所以……祭酒大人也不知道真凶是谁？」

祭酒大人摇头。

「不知。」

「但老夫一直在查。」

「三十年来，从未放弃。」

汝望着祭酒大人，心中泛起一丝复杂的感觉。

彼说的是真的吗？

还是……在演戏？

「那……」汝深吸一口气，「祭酒大人愿意让我进入密室吗？」

祭酒大人看向汝，目光深邃。

「可以。」

「但——」

「老夫要先考验你。」`,background:"mingde_hall",nextNode:"ch_moru_003_n025"},{id:"ch_moru_003_n025",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`「考验？」汝问道，「何种考验？」

祭酒大人起身，从案几上拿起一枚令牌。

「此乃稷下学宫的'明德令'。」

「持此令者，可进入学宫任何禁地。」

「包括藏书阁密室。」

汝的眼中闪过一丝希望。

祭酒大人话锋一转。

「但老夫要提醒汝——」

「密室之中，藏有学宫历代的秘密。」

「其中有些东西，一旦知晓，便再也无法回头。」

「汝可想清楚了？」

汝没有丝毫犹豫。

「晚辈心意已决。」

祭酒大人看着汝，沉默了片刻。

忽然，彼微微一笑。

「果然是孟伯达之子。」

「那股执拗劲，与令尊一模一样。」

言罢，祭酒大人将令牌抛向汝。

汝伸手接住。

「明德令……归汝了。」

「但——」

祭酒大人的目光忽然变得锐利：

「老夫要告诉汝一事。」

「关于令尊之死。」

「老夫近日有了新的发现。」`,background:"mingde_hall",choices:[{id:"ch_moru_003_n025_c1",text:"请祭酒大人明示",nextNode:"ch_moru_003_n026",effects:{stats:{charm:2}}},{id:"ch_moru_003_n025_c2",text:"先去密室再说",nextNode:"ch_moru_003_n027",effects:{stats:{courage:2,insight:2}}}]},{id:"ch_moru_003_n026",type:"dialogue",speaker:"祭酒",emotion:"serious",content:`汝心头一震。

「新的发现？请祭酒大人明示！」

祭酒大人沉吟片刻，缓缓道：

「三日前，老夫在整理旧档时，发现了一份尘封已久的文书。」

「那是三十年前，某位弟子偷偷写下的证词。」

「证词中提到——」

祭酒大人的声音低沉下去：

「令尊死前，曾与一人在明德殿中激烈争吵。」

「而那人……」

「是令尊的至交好友。」

汝瞪大了眼睛。

「至交好友？谁？」

祭酒大人摇头。

「证词被人撕去了一角，那人的名字已经看不清了。」

「但老夫可以肯定——」

「那人必是令尊遇害的关键人物。」

「令尊之死，绝非意外。」

「而是……谋杀。」

汝的双手微微颤抖。

「至交好友……背叛……」

汝想起了苏秦的话。

「凶手，就在稷下学宫之中。」

难道……就是那个至交好友？`,background:"mingde_hall",nextNode:"ch_moru_003_n028"},{id:"ch_moru_003_n027",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`「祭酒大人的发现固然重要，」汝沉声道，「但晚辈更想先进入密室。」

「或许密室中，有更直接的证据。」

祭酒大人闻言，微微点头。

「好。汝有主见，这很好。」

「明德令已在汝手，随时可去藏书阁密室。」

「但老夫要提醒汝——」

「密室之中，机关重重。」

「若有差池，恐有性命之忧。」

汝拱手道：「晚辈省得。」

祭酒大人挥了挥手。

「去吧。」

「愿汝能寻得真相。」

汝躬身行礼，转身离去。

就在汝即将踏出殿门时——

祭酒大人的声音再度响起：

「对了，还有一事。」

汝停下脚步。

「密室之中，有一处暗格。」

「那里藏着令尊留下的一样东西。」

汝心头剧震。

「父亲留下的……东西？」

「是。那是令尊临终前，托老夫转交于汝的。」

「但老夫一直寻不到汝。」

「如今……终于可以物归原主了。」`,background:"mingde_hall",nextNode:"ch_moru_003_n028"},{id:"ch_moru_003_n028",type:"narration",content:`汝立于殿门之内，心中翻涌不定。

父亲临终前留下的东西？

会是什么？

遗书？

还是……其他重要证物？

汝深吸一口气，转过身来。

「祭酒大人，那东西是……」

祭酒大人摇了摇头。

「老夫不知。」

「那是一封密封的信，上面写着'吾儿孟轲亲启'。」

「三十年来，老夫从未拆开过。」

「那是令尊的遗物，理应由汝亲自开启。」

汝的眼眶微微泛红。

父亲……

即使在生命的最后一刻，汝还惦记着吾……

汝深深一拜。

「晚辈这就去藏书阁密室。」

祭酒大人点头。

「去吧。」

「愿汝……能平安归来。」

汝转身，大步流星向殿外走去。

心中只有一个念头——

藏书阁密室！

父亲留下的东西！

《观心论》的真相！

一切，都在那里等着汝！`,background:"mingde_hall",nextNode:"ch_moru_003_n029"},{id:"ch_moru_003_n029",type:"narration",content:`藏书阁。

汝再度踏入这座古老的建筑。

与前两次不同，这一次，汝手中握着明德令。

汝径直走向藏书阁最深处。

那里有一面看似普通的墙壁。

汝将明德令贴在墙上的一处凹槽中。

嗡嗡嗡——

一阵低沉的轰鸣声响起。

墙壁缓缓向两侧移动，露出一条幽深的通道。

通道两侧，燃烧着长明灯。

那灯火不知燃了多少年，却从未熄灭。

汝深吸一口气，迈步走入通道。

通道尽头，是一扇石门。

石门上，刻着四个古朴的大字——

「明德至善」

汝伸手推开石门。

门后——

便是传说中的藏书阁密室！`,background:"secret_library",nextNode:"ch_moru_003_n030"},{id:"ch_moru_003_n030",type:"narration",content:`密室之中，弥漫着陈年的书香。

四周的架子上，整整齐齐地摆放着无数竹简与帛书。

这些都是学宫历代的珍藏。

其中不知有多少绝世秘籍。

然而，汝此刻无心细看。

汝径直走向密室中央的案几。

案几上，放着一只漆黑的木匣。

木匣上刻着一行小字——

「孟伯达 托付」

汝的心跳骤然加速。

这就是父亲留下的东西！

汝小心翼翼地打开木匣。

匣中——

是一封泛黄的信笺。

信封上，果然写着五个字——

「吾儿孟轲亲启」

汝的手微微颤抖。

三十年了。

这封信，等了整整三十年。

终于……到了汝的手中。

汝深吸一口气，缓缓拆开信封。`,background:"secret_library",nextNode:"ch_moru_003_n031"},{id:"ch_moru_003_n031",type:"narration",content:`信笺展开，熟悉的字迹映入眼帘。

那是父亲的笔迹！

汝一眼便认出。

小时候，父亲曾教汝识字习文。

那笔迹，汝永远也不会忘记。

信上写道：

「吾儿孟轲：

若汝读到此信，为父已不在人世。

为父一生，追求真理，探寻正道。

却不想，这追求害了汝，也害了为父自己。

《观心论》之秘密，实乃双刃之剑。

得之者，可洞察人心，立于不败。

失之者，将被其反噬，万劫不复。

为父当年太过天真，以为将此学公之于众，可造福天下。

殊不知，此学若为小人所得，必将祸害无穷。

为父悔之晚矣。

今为父将此信托付于祭酒大人，望有朝一日能转交于汝。

吾儿，若汝读到此信——

勿要为父报仇。

只需将此书之上半部，公之于众。

而下半部……

让它永远埋葬吧。

为父欠这天下一个真相。

但为父不想汝再卷入其中。

吾儿，珍重。

父 孟伯达 绝笔」`,background:"secret_library",emotion:"sad",choices:[{id:"ch_moru_003_n031_c1",text:"遵从父命，放下仇恨",nextNode:"ch_moru_003_n032",effects:{flags:{follow_father_wish:!0}}},{id:"ch_moru_003_n031_c2",text:"违背父命，誓要追查到底",nextNode:"ch_moru_003_n033",effects:{flags:{follow_father_wish:!1}}}]},{id:"ch_moru_003_n032",type:"narration",content:`汝读完信笺，泪流满面。

父亲……

彼到死都在保护吾……

彼不想让吾卷入这场漩涡……

彼想让我平安度过一生……

汝将信笺紧紧贴在胸口。

良久，汝缓缓将信笺收入怀中。

「父亲……」

汝低声呢喃。

「孩儿不孝。」

「恐怕不能遵从您的遗愿了。」

汝抬起头，目光坚定。

「因为孩儿知道——」

「真凶若不伏法，您便永无昭雪之日。」

「那害您之人，依旧会逍遥法外。」

「依旧会在暗处嘲笑。」

「孩儿……做不到袖手旁观。」

汝擦干眼泪，站起身来。

「父亲，请恕孩儿不孝。」

「这一条路，孩儿走定了。

即使前路荆棘，即使粉身碎骨——

孩儿也要为汝讨回公道！」`,background:"secret_library",nextNode:"ch_moru_003_n034"},{id:"ch_moru_003_n033",type:"narration",content:`汝读完信笺，沉默良久。

父亲的话，字字泣血。

彼说，不想让吾再卷入其中。

彼说，让吾放下仇恨。

汝也知道，父亲是为汝好。

但是——

汝怎能忘记？

那个雨夜，父亲躺在病榻上，气息如游丝。

汝跪在床边，听着父亲断断续续地说着「稷下」「困厄」。

汝那时还小，不解其意。

如今，汝终于明白了。

那是父亲的遗言。

那是父亲留给汝的谜题。

汝怎能就此放下？

汝怎能假装这一切从未发生？

「父亲……」

汝低声呢喃。

「孩儿明白您的苦心。」

「但这一条路，孩儿必须走。」

「不是为了复仇——」

「而是为了真相。」

「您这一生，追求真理，探寻正道。」

「孩儿不能让您死得不明不白。」

「不能让您的冤屈，永远埋葬。」

汝将信笺收入怀中，目光坚定。

「父亲，请看着吧。」

「孩儿一定会找到真凶。」

「一定会让《观心论》的真相大白于天下！」`,background:"secret_library",nextNode:"ch_moru_003_n034"},{id:"ch_moru_003_n034",type:"narration",content:`祭酒说得没错——密室最深处，果然有一处暗格。

汝小心翼翼地按下机关。

咔哒一声，暗格弹开。

里面躺着一卷竹简。

竹简的书脊上，赫然写着——

**「观心论·下」**

找到了！

汝将竹简捧在手中，手指微微发颤。

这就是父亲用生命守护的秘密？

这就是那场三十年前血案的线索？

汝深吸一口气，缓缓展开竹简。

然而——

看到竹简内容的瞬间，汝的心沉了下去。

竹简的后半部分，又是被人撕去的！

撕去的那几页，恰恰是《观心论》最核心的秘密！

是记载着当年那场阴谋真相的关键内容！

又是这样。

又是被撕去了关键几页。

汝紧紧攥住竹简，指节泛白。

是谁？到底是谁？！

为何每次汝接近真相，真相就被撕去一角？！`,background:"secret_library",nextNode:"ch_moru_003_n035"},{id:"ch_moru_003_n035",type:"narration",content:`汝强迫自己冷静下来。

虽然关键的几页被撕去了——

但竹简上还残留着一些内容。

汝定睛细读：

「……观心之道，在于知人心、识人欲、用人情……」

「……人心如水，水可载舟，亦可覆舟……」

「……欲成大事者，必先观心；欲观心者，必先正己……」

「……然此学若为不仁者所得，必将祸害天下……」

「……吾将此学一分为三：上篇明理，中篇喻法，下篇……」

下篇之后的内容，便被撕去了。

汝眉头紧锁。

「一分为三」？

上篇——汝手中那半卷残篇。

中篇——应该是稷下藏书阁中的这部分。

下篇——在鬼谷子手中。

三篇合一，方能窥见《观心论》的全貌。

而那被撕去的几页……

很可能记载着阴谋的真相！

汝将竹简收好，转身欲走。

忽然——

密室入口处，传来了脚步声！`,background:"secret_library",nextNode:"ch_moru_003_n036"},{id:"ch_moru_003_n036",type:"narration",content:`汝心头一紧，立刻躲入书架阴影之中。

脚步声越来越近。

一步，两步，三步……

来人的轻功不弱，几乎听不到声音。

若非汝自幼习武，感官敏锐，恐怕根本察觉不到。

一道身影出现在密室门口。

来人穿着斗篷，戴着面纱，看不清面容。

但从身形来看——

是一个男人。

那人进入密室后，径直走向汝方才查看的那个暗格。

似乎……在寻找什么。

「奇怪……」

那人低声自语。

「明明放在这里的……」

汝屏住呼吸，一动不动。

忽然——

那人转过头，目光如电，直直射向汝藏身的方向！

「出来吧。」

那人淡淡道。

「吾知道汝在这里。」`,background:"secret_library",choices:[{id:"ch_moru_003_n036_c1",text:"现身对峙",nextNode:"ch_moru_003_n037",effects:{stats:{courage:4}}},{id:"ch_moru_003_n036_c2",text:"继续躲藏，观察来人",nextNode:"ch_moru_003_n038",effects:{stats:{insight:4,wisdom:1}}}]},{id:"ch_moru_003_n037",type:"narration",content:`汝深吸一口气，从阴影中走出。

既然已被发现，躲藏便毫无意义。

「你是谁？」

汝直视着来人。

那人没有回答，只是静静地打量着汝。

良久，彼方才开口。

「果然是孟伯达之子。」

「那股气势，与令尊一模一样。」

汝心头一震。

「认识。」

那人冷笑一声。

「岂止认识。」

「吾与令尊，曾是同门。」

「也曾是……至交好友。」

汝瞪大了眼睛。

同门？至交好友？

难道……就是祭酒大人说的那个人？！

「汝是谁？」汝的声音微微颤抖，「吾父之死……与汝有关？」

那人没有回答。

只是缓缓摘下了面纱。

当汝看清那人的面容时——

如遭雷击。

那是一张汝曾在画像中见过的脸。

那是学宫墙壁上，悬挂了三十年的那张画像。

那张画像上的人——

是稷下学宫三十年前的名人。

是父亲生前最信任的同门。

是父亲口中的「吾兄」——

「秦冉！」`,background:"secret_library",nextNode:"ch_moru_003_n039"},{id:"ch_moru_003_n038",type:"narration",content:`汝按兵不动，继续躲在阴影之中。

来人似乎并未发现汝的具体位置。

彼在暗格前翻找着什么。

「不在……怎么会不在？」

那人低声咒骂。

「明明放在这里的……」

汝屏息凝神，仔细观察。

那人身形高大，步伐沉稳。

但汝注意到——

他的左腿，似乎有些不便。

走起路来，微微有些跛。

此外，汝还注意到一个细节——

那人的腰间，挂着一枚玉佩。

玉佩的形状……

汝心头一震。

那形状，与汝在父亲书房中见过的一枚玉佩一模一样！

父亲曾说，那是他与「吾兄」的信物。

难道……这人就是秦冉？！

父亲口中的那个「吾兄」？！

正当汝思索间——

那人忽然停下脚步。

「出来吧。」

彼淡淡道。

「汝的气息，令尊亦有之。」

「吾……不会认错的。」`,background:"secret_library",nextNode:"ch_moru_003_n037"},{id:"ch_moru_003_n039",type:"dialogue",speaker:"秦冉",emotion:"normal",content:`「秦冉……」汝的声音沙哑，「令尊口中的'吾兄'。」

秦冉微微点头。

「没想到，汝还记得吾。」

「吾曾无数次听令尊提起汝。」

汝的声音带着一丝颤抖。

「令尊说，汝是他在稷下最信任的人。」

「汝等曾立下誓言，要一起探究大道。」

「可后来……」

汝的目光变得锐利。

「汝却背叛了他！」

秦冉闻言，神色一黯。

「背叛？」

彼苦笑一声。

「汝可知，那一夜究竟发生了什么？」

汝紧紧攥住双拳。

「告诉我！」

秦冉沉默了片刻。

「那一夜，令尊发现了《观心论》的秘密。」

「他想要将此学公之于众。」

「但有人不希望此事发生。」

「谁？！」

秦冉直视着汝的双眼。

「汝真想知道？」

「是！」

「那好。」

秦冉深吸一口气。

「令尊之死……」

「与吾有关。」

「但——」

「吾不是凶手。」`,background:"secret_library",nextNode:"ch_moru_003_n040"},{id:"ch_moru_003_n040",type:"dialogue",speaker:"秦冉",emotion:"sad",content:`「与你有关，却不是凶手？」汝冷笑一声，「你以为我会信？」

秦冉叹息一声。

「令尊那一夜，约吾在明德殿相见。」

「他说，有要事相商。」

「吾去时，发现令尊已倒在血泊之中。」

秦冉的声音微微颤抖。

「凶手……是一个我们都认识的人。」

「是谁？！」汝追问。

秦冉沉默了。

「秦冉！」汝怒喝，「你还要包庇凶手到何时？！」

秦冉摇头。

「吾若说出此人，整个稷下学宫都将陷入动荡。」

「这三十年来，吾之所以隐忍不发……」

「就是为了保护一个人。」

「谁？！」

秦冉看向汝，目光复杂。

「保护……汝。」

「保护孟轲。」

汝愣住了。

「保护我？」

「是。」秦冉点头，「若凶手知道汝是孟伯达之子，汝……活不到今日。」`,background:"secret_library",nextNode:"ch_moru_003_n041"},{id:"ch_moru_003_n041",type:"dialogue",speaker:"秦冉",emotion:"normal",content:`汝死死盯着秦冉。

「你在骗我。」

「汝信也好，不信也罢。」

秦冉转身，向密室深处走去。

「汝既已来到此处，想必也想知道真相。」

「那好，吾给汝看一样东西。」

汝跟着秦冉来到密室最深处。

那里有一处暗格。

秦冉伸手，按下机关。

暗格打开，露出里面的东西——

是一叠泛黄的纸张。

纸上密密麻麻写满了字。

「这是……」

「这是令尊临终前，交给吾的东西。」

秦冉将纸张递给汝。

汝接过，一页页细看。

那是一份证词——

一份关于《观心论》秘密的证词！

「上面记载了《观心论》被撕去的那几页的内容。」

秦冉道。

「也记载了……当年那场阴谋的真相。」

汝的手微微颤抖。

「凶手……究竟是谁？」

秦冉深吸一口气。

「汝……真的想知道？」

「吾给你最后一次选择的机会。」

「若汝选择不知，吾便带汝离开这里。」

「若汝选择知道……」

秦冉的目光变得锐利：

「那汝便再无退路。」

「汝可想清楚了？」`,background:"secret_library",choices:[{id:"ch_moru_003_n041_c1",text:"我选择知道真相",nextNode:"ch_moru_003_n042",effects:{flags:{know_killer:!0}}},{id:"ch_moru_003_n041_c2",text:"让我再想想",nextNode:"ch_moru_003_n043",effects:{flags:{know_killer:!1}}}]},{id:"ch_moru_003_n042",type:"dialogue",speaker:"秦冉",emotion:"serious",content:`汝直视着秦冉的双眼。

「吾想知道。」

「即使前路荆棘，即使粉身碎骨——」

「吾也要知道真相。」

秦冉凝视着汝良久。

终于，彼长叹一声。

「好。」

「汝果然是孟伯达之子。」

「这股……执拗劲，与令尊一模一样。」

秦冉转过身，望向密室的墙壁。

「令尊之死……」

「与《观心论》的发现有关。」

「当年，令尊在藏书阁中发现了一处隐秘。」

「那里藏着《观心论》的原典。」

「令尊研读之后，大为震撼。」

「他认为，此学若能公之于众，可令天下人受益。」

「然而——」

秦冉的声音低沉下去。

「此学若为某些人所得，必将威胁到他们的地位。」

「所以……」

「所以他们杀了我父亲？」

秦冉缓缓点头。

「是。」

「凶手……就在稷下学宫之中。」

「而且——」

秦冉转过身，直视汝：

「此人……至今仍在。」

「仍是学宫之中，最德高望重的人之一。」

汝心头剧震。

「是谁？！」

秦冉深吸一口气。

「令尊临终前，留下了一个名字。」

「那个名字……」

秦冉的声音仿佛从牙缝中挤出：

「是……」`,background:"secret_library",nextNode:"ch_moru_003_ending"},{id:"ch_moru_003_n043",type:"narration",content:`汝沉默了。

真凶……就在稷下学宫之中。

仍是学宫中最德高望重的人之一。

若知道此人身份，汝便再无退路。

可若不知道……

汝又如何为父亲昭雪？

良久，汝抬起头。

「秦冉……」

「给我一点时间。」

秦冉点头。

「好。」

「但汝要记住——」

「时间不多了。」

「凶手已察觉到汝在追查此事。」

「汝……随时可能有危险。」

汝深吸一口气。

「吾明白。」

秦冉将那份证词递给汝。

「拿着它。」

「无论汝最终选择如何——」

「这份证词，汝都该拥有。」

汝接过证词，收入怀中。

「秦冉……」

「嗯？」

「汝与令尊……究竟是什么关系？」

秦冉沉默了片刻。

「吾与令尊，曾是同门。」

「也曾是……志同道合的挚友。」

「吾等曾约定，要一起探究大道，要一起匡扶天下。」

「然而——」

秦冉的声音低沉下去。

「那一切……都随着令尊的死，化为泡影。」

「这些年，吾一直在暗中调查。」

「一直在等待……能揭开真相的那一天。」

秦冉看向汝。

「如今……这一天终于来了。」`,background:"secret_library",nextNode:"ch_moru_003_n044"},{id:"ch_moru_003_n044",type:"narration",content:`「秦冉……」汝沉声道，「你方才说，真凶是学宫中最德高望重的人之一。」

秦冉点头。

「是。」

「是令尊的至交好友。」

「是……汝最信任的人之一。」

汝心头一震。

最信任的人？

汝在稷下学宫中最信任的人……

苏秦？

不对，苏秦是父亲的后辈，不是同辈。

那是……

汝忽然想到了一个可能。

「秦冉，」汝的声音微微颤抖，「那个人……难道是……」

秦冉摇头。

「吾不能直接告诉汝。」

「但汝可以自己想一想。」

「令尊在稷下时，与谁最为亲近？」

「除了吾之外，还有谁？」

汝陷入了沉思。

父亲最亲近的人……

除了秦冉，还有谁？

忽然——

一个念头闪过脑海。

祭酒大人！

父亲是祭酒大人最得意的门生！

父亲死在明德殿中，而祭酒大人在那里坐了三十年！

难道……

不可能！

祭酒大人对汝如此关照，怎会是杀害父亲的凶手？！

可若不是祭酒大人……

还能是谁？`,background:"secret_library",nextNode:"ch_moru_003_ending"},{id:"ch_moru_003_ending",type:"ending",speaker:"旁白",emotion:"normal",content:`【第三章·寻真 完】

---

密室之中，汝久久伫立。

秦冉已离去，只留下那句意味深长的话——

**「汝若想知真相，便去问祭酒吧。他……知道一切。」**

祭酒大人。

那个在汝入学时便对汝青眼有加的长者。

那个口口声声说令尊是他最得意门生的人。

那个在明德殿中与汝侃侃而谈的人。

会是杀害令尊的凶手吗？

汝望向殿外，夜色深沉。

三十年前的那场血案。

被撕去的《观心论》。

消失的关键几页。

一切的答案，都指向同一个方向——

**祭酒大人。**

---

【线索整理】

一、令尊孟伯达，是鬼谷子门下最出色的弟子

二、令尊发现了《观心论》的惊天秘密

三、令尊想将此学公之于众，却被人杀害

四、凶手是令尊的至交好友，至今仍在学宫

五、祭酒大人口中的"至交好友"，与秦冉之言吻合

六、祭酒大人……知道真相

---

【下一步】

去见祭酒。

去追问那个被掩盖了三十年的真相。

去揭开——

父亲之死的真正凶手。

---

【待续·第四章·真相】

---`,background:"secret_library"}],Hr=[{id:"ch_moru_004_n001",type:"narration",content:`【第四章·真相】

夜色深沉。

汝立于明德殿外，望着那扇紧闭的大门。

殿内灯火通明，祭酒大人的身影映在窗纸上。

三十年前，令尊死在这座殿中。

三十年后，汝站在同样的地方。

汝深吸一口气，迈步走入。

「祭酒大人。」

汝的声音平静，却带着不容回避的锋芒。

「汝……可知罪？」`,background:"mingde_hall",nextNode:"ch_moru_004_n002"},{id:"ch_moru_004_n002",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`祭酒大人端坐于案几之后，神色不变。

「知罪？」

彼放下手中竹简，抬眼看向汝。

「吾儿何出此言？」

汝直视着祭酒大人的双眼。

「令尊之死。」

「汝……可有话说？」

祭酒大人闻言，沉默了片刻。

殿中烛火摇曳，在墙上投下诡异的影子。

良久，彼方才开口。

「汝都知道了多少？」`,background:"mingde_hall",choices:[{id:"ch_moru_004_n002_c1",text:"说出秦冉透露的线索",nextNode:"ch_moru_004_n003",effects:{stats:{courage:2,insight:2}}},{id:"ch_moru_004_n002_c2",text:"让祭酒自己交代",nextNode:"ch_moru_004_n004",effects:{stats:{wisdom:3}}}]},{id:"ch_moru_004_n003",type:"dialogue",speaker:"汝",emotion:"angry",content:`「秦冉告诉吾——」

汝一字一顿：

「令尊死前，曾与一人在明德殿中激烈争吵。」

「那人……是令尊的至交好友。」

汝死死盯着祭酒大人。

「至交好友……至今仍在学宫之中。」

「依旧是最德高望重的人之一。」

祭酒大人的神色，终于有了变化。

烛光下，彼的眼眸深处，闪过一丝复杂的情绪。

「秦冉……」

彼喃喃道。

「彼果然还记得那夜之事。」`,background:"mingde_hall",nextNode:"ch_moru_004_n005"},{id:"ch_moru_004_n004",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`祭酒大人看着汝，神色复杂。

「汝今日来此，不是为了质问。」

「而是为了……确认。」

汝没有否认。

「汝想知道，吾是否是杀害令尊的凶手。」

祭酒大人缓缓起身。

「吾可以告诉汝——」

彼的目光，变得深邃难测。

「但汝听完之后，或许会更迷茫。」

「汝……还要听吗？」`,background:"mingde_hall",choices:[{id:"ch_moru_004_n004_c1",text:"吾要听！无论真相如何！",nextNode:"ch_moru_004_n005",effects:{flags:{truth_seeker:!0}}},{id:"ch_moru_004_n004_c2",text:"汝先告诉吾，令尊究竟是怎么死的",nextNode:"ch_moru_004_n006",effects:{stats:{courage:3}}}]},{id:"ch_moru_004_n005",type:"dialogue",speaker:"祭酒",emotion:"sad",content:`祭酒大人缓步走到窗前，望着夜空。

「三十年前的那个夜晚……」

彼的声音低沉。

「吾与令尊，在明德殿中发生了一场争执。」

汝心头一震。

「争执？为何？」

祭酒大人转过身，目光直视汝。

「为了《观心论》。」

「令尊想要将《观心论》公之于众。」

「而吾……」

彼沉默了片刻。

「吾反对。」`,background:"mingde_hall",nextNode:"ch_moru_004_n007"},{id:"ch_moru_004_n006",type:"dialogue",speaker:"祭酒",emotion:"sad",content:`「令尊……」

祭酒大人缓缓道。

「是被人杀害的。」

汝的拳头攥紧。

「谁？！」

祭酒大人摇头。

「彼时，吾也不知。」

「吾只知——」

彼的声音微微颤抖。

「吾赶到时，令尊已倒在血泊之中。」

「而凶手……」

「早已消失在夜色之中。」

汝死死盯着祭酒大人。

「那汝为何不让秦冉揭发？！」`,background:"mingde_hall",nextNode:"ch_moru_004_n008"},{id:"ch_moru_004_n007",type:"dialogue",speaker:"汝",emotion:"angry",content:`「汝反对？」

汝的声音微微颤抖。

「为何反对？」

祭酒大人叹息一声。

「因为吾知道——」

「《观心论》一旦公之于众，必将引发一场血雨腥风。」

「彼时的天下列国，皆在暗中争夺人才与典籍。」

「若此学为某一国所得，必将打破天下格局。」

汝沉默了片刻。

「所以汝选择了隐瞒？」

「选择了……沉默？」

祭酒大人点头。

「吾以为，只要吾不说，只要吾不究——」

「此事便会随时间湮灭。」

「然而——」

彼的声音低沉下去。

「吾错了。」`,background:"mingde_hall",nextNode:"ch_moru_004_n008"},{id:"ch_moru_004_n008",type:"dialogue",speaker:"祭酒",emotion:"sad",content:`「错了？」汝追问。

祭酒大人点头。

「令尊之死，吾始终耿耿于怀。」

「三十年来，吾一直在暗中追查。」

「却始终找不到真凶。」

汝冷笑一声。

「找不到？还是不想找？」

祭酒大人闻言，神色一黯。

「汝不信吾？」

汝直视着祭酒大人的双眼。

「汝口口声声说令尊是汝最得意的门生。」

「可令尊死后，汝却稳坐祭酒之位三十年。」

「若汝当真追查……」

汝的声音如刀：

「真凶……早该伏法了！」`,background:"mingde_hall",choices:[{id:"ch_moru_004_n008_c1",text:"继续逼问",nextNode:"ch_moru_004_n009",effects:{stats:{courage:3}}},{id:"ch_moru_004_n008_c2",text:"冷静下来，听祭酒解释",nextNode:"ch_moru_004_n010",effects:{stats:{wisdom:3}}}]},{id:"ch_moru_004_n009",type:"dialogue",speaker:"汝",emotion:"angry",content:`汝逼近一步。

「汝以为吾不知道？」

「汝与令尊争执之后，汝便离开了明德殿！」

「等汝再回来时——」

「令尊已死！」

汝的声音越来越高。

「汝怎知……那凶手不是汝？」

祭酒大人闻言，神色剧变。

殿中一片死寂。

烛火在汝等之间摇曳，气氛凝重到了极点。

良久——

祭酒大人长叹一声。

「汝说的没错。」

汝心头一震。

「汝承认了？」

「承认什么？」

祭酒大人直视汝。

「吾承认，吾与令尊发生过争执。」

「承认吾选择了沉默与隐瞒。」

「但——」

彼的声音骤然提高：

「凶手，不是我！」`,background:"mingde_hall",nextNode:"ch_moru_004_n010"},{id:"ch_moru_004_n010",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝强迫自己冷静下来。

「祭酒大人……」

汝的声音放缓。

「汝若当真不是凶手，为何三十年来不曾揭发？」

「为何任由真凶逍遥法外？」

祭酒大人闻言，神色复杂。

「因为……」

彼沉默了许久。

「因为凶手……不是吾能动的。」

汝眉头紧锁。

「何意？」

祭酒大人深吸一口气。

「汝可知，令尊死后，谁最得利？」

汝心头一沉。

「谁？」

祭酒大人缓缓吐出一个名字。

当汝听到那个名字时——

如遭雷击。

不可能……

怎会是……`,background:"mingde_hall",nextNode:"ch_moru_004_n012"},{id:"ch_moru_004_n011",type:"dialogue",speaker:"祭酒",emotion:"serious",content:`祭酒大人转身，从案几下取出一卷竹简。

「吾追查三十年，只找到一样东西。」

彼将竹简递给汝。

「这是令尊死前留下的。」

汝接过竹简，展开细看。

竹简上只有寥寥数语——

**「吾死于非命，凶手非一人之力所能为之。其身后必有大国之影。吾儿若寻真相，当往鬼谷一探。切记，切记。」**

汝的手微微发颤。

「大国之影……」

「令尊说的是……列国？」

祭酒大人点头。

「令尊之死，不仅是学宫之争。」

「而是牵涉到了整个天下的格局。」

汝死死盯着祭酒大人。

「汝既知此事，为何不早说？！」`,background:"mingde_hall",nextNode:"ch_moru_004_n013"},{id:"ch_moru_004_n012",type:"dialogue",speaker:"祭酒",emotion:"sad",content:`祭酒大人缓缓道出那个名字。

「令尊死前，与吾有过一段对话。」

「他说，他发现了一个惊天的秘密。」

「一个关乎天下格局的秘密。」

汝心头一震。

「什么秘密？」

祭酒大人沉默了片刻。

「令尊说，有一个组织，隐藏在天下列国之中。」

「这个组织，操控着列国的朝堂。」

「而组织背后之人……」

彼的声音低沉下去。

「是令尊最信任的人之一。」

汝瞪大了眼睛。

「最信任的人？」

祭酒大人点头。

「是。」

「是令尊曾经最信任的人。」

汝如坠冰窟。`,background:"mingde_hall",nextNode:"ch_moru_004_n013"},{id:"ch_moru_004_n013",type:"dialogue",speaker:"祭酒",emotion:"serious",content:`祭酒大人看着汝，神色凝重。

「汝以为，吾三十年稳坐祭酒之位，是贪恋权势？」

「不。」

「吾是在等。」

「等一个能揭开真相的人。」

汝冷笑一声。

「等？等什么？」

「等汝坐大？等汝掌握权力？」

祭酒大人摇头。

「吾在等……汝。」

汝一愣。

「汝是令尊之子。」

「汝有资格知道真相。」

「也有资格……去追寻那终极的答案。」

祭酒大人从袖中取出一枚令牌。

「这是鬼谷子的信物。」

「凭此，汝可入鬼谷，见鬼谷子。」

汝接过令牌，心中翻涌不定。

「汝……汝当真不是凶手？」

祭酒大人沉默片刻。

「吾与令尊之争，只在学术。」

「令尊之死……」

「非吾所为。」`,background:"mingde_hall",nextNode:"ch_moru_004_n015"},{id:"ch_moru_004_n015",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`祭酒大人缓步走向汝。

「汝不必急于下定论。」

「吾说的，或许只是真相的一面。」

汝抬头看向祭酒大人。

「汝的意思是……还有隐情？」

祭酒大人点头。

「令尊死前，留下了一封密信。」

「信中提到了一个名字。」

汝心头一震。

「谁？」

祭酒大人沉默了片刻。

「那封信……在鬼谷子手中。」

「汝若想知真相——」

彼直视汝的双眼。

「必须去鬼谷。」

「见鬼谷子。」

「当面问清楚。」`,background:"mingde_hall",choices:[{id:"ch_moru_004_n015_c1",text:"吾这就去鬼谷！",nextNode:"ch_moru_004_n016",effects:{flags:{go_to_guigu:!0}}},{id:"ch_moru_004_n015_c2",text:"让吾先理清思绪",nextNode:"ch_moru_004_n017",effects:{flags:{go_to_guigu:!1}}}]},{id:"ch_moru_004_n016",type:"narration",content:`「吾这就去鬼谷！」

汝转身便要离去。

「等等。」

祭酒大人叫住汝。

「鬼谷之行，凶险万分。」

「汝可想清楚了？」

汝停下脚步，回头看向祭酒大人。

「令尊之仇，不共戴天。」

「无论凶手是谁，吾都要亲自问清楚。」

祭酒大人点头。

「好。」

「汝有令尊之风骨。」

彼从案几下取出一卷地图。

「这是通往鬼谷的路线图。」

「汝且收好。」

汝接过地图，收入怀中。

「多谢祭酒大人。」

祭酒大人摇头。

「不必谢吾。」

「汝若能寻得真相……」

「便是对令尊最好的告慰。」`,background:"mingde_hall",nextNode:"ch_moru_004_n018"},{id:"ch_moru_004_n017",type:"narration",content:`汝立于殿中，心乱如麻。

若鬼谷子真是凶手……

汝该如何是好？

那是令尊的师父。

是天下闻名的世外高人。

汝一个后辈，如何能与彼对抗？

可若不去……

令尊的冤屈，将永远无法昭雪。

汝紧紧攥住那枚令牌。

良久——

汝抬起头，目光坚定。

「祭酒大人。」

「吾会去鬼谷。」

「但在那之前——」

汝直视祭酒大人。

「汝可否告诉吾，这三十年来，汝可曾做过什么？」

祭酒大人闻言，神色一黯。

「吾……」

彼沉默了许久。

「吾做过很多。」

「也……错过很多。」

「但吾从未忘记令尊。」

「从未忘记……那一夜的血。」`,background:"mingde_hall",nextNode:"ch_moru_004_n018"},{id:"ch_moru_004_n018",type:"narration",content:`祭酒大人缓步走到窗前。

月光透过窗棂，洒落在彼的身上。

「令尊死后，吾曾发誓要查明真相。」

「然而……」

彼的声音低沉下去。

「吾发现，凶手背后有一股庞大的势力。」

「那股势力，与列国朝堂有着千丝万缕的联系。」

「吾若贸然行动，不仅报不了仇——」

「整个稷下学宫，都将毁于一旦。」

汝沉默了。

「所以汝选择了隐忍？」

祭酒大人点头。

「吾隐忍了三十年。」

「看着凶手逍遥法外，看着真相被掩埋。」

「吾……对不起令尊。」

祭酒大人转过身，看向汝。

「但汝不同。」

「汝是令尊之子。」

「汝有汝的路要走。」

汝深吸一口气。

「吾……明白了。」`,background:"mingde_hall",nextNode:"ch_moru_004_n019"},{id:"ch_moru_004_n019",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`祭酒大人将那枚令牌郑重地放入汝掌中。

「此乃鬼谷子亲铸之令。」

「持此令者，可入鬼谷禁地，见鬼谷子本人。」

汝紧紧握住令牌。

「多谢祭酒大人。」

祭酒大人摇头。

「汝若要谢，便去寻真相吧。」

「令尊含冤三十年……」

「不该再这样沉默下去了。」

汝深深一拜。

「晚辈……告退。」

祭酒大人点头。

「去吧。」

「愿汝……能寻得那终极的真相。」

汝转身，大步流星向殿外走去。

夜风吹拂，汝立于殿阶之上。

鬼谷。

令尊的埋骨之地。

真相的最终归宿。

汝……来了！`,background:"mingde_hall",nextNode:"ch_moru_004_n020"},{id:"ch_moru_004_n020",type:"narration",content:`正当汝准备离去时——

身后传来祭酒大人的声音。

「汝。」

汝停下脚步，回头看向祭酒大人。

「还有一事。」

祭酒大人站在殿门阴影处，神色复杂。

「令尊死前，曾与吾有过一个约定。」

汝心头一动。

「什么约定？」

祭酒大人沉默了片刻。

「若有一日，汝能找到真相——」

「便将令尊毕生所学，传于汝。」

「吾一直保管着那些竹简。」

「如今……是时候交给汝了。」

言罢，祭酒大人从袖中取出一个布包。

「拿去吧。」

「那是令尊留给汝的。」

汝接过布包，手指微微发颤。

「这是……」

「是《观心论》的上部。」

汝瞪大了眼睛。`,background:"mingde_hall",nextNode:"ch_moru_004_n021"},{id:"ch_moru_004_n021",type:"narration",content:`《观心论》的上部？！

汝瞪大了眼睛。

「祭酒大人……这是……」

祭酒大人点头。

「令尊临终前，将此书托付于吾。」

「他说，若有一日汝能寻得真相，便将此书交于汝。」

汝小心翼翼地打开布包。

里面是几卷泛黄的竹简。

竹简上密密麻麻写满了字。

《观心论·上》。

令尊毕生心血。

汝紧紧攥住竹简，眼眶微微泛红。

「令尊……」

祭酒大人叹息一声。

「去吧，汝儿。」

「寻得真相，让令尊安息。」

汝深深一拜。

「晚辈……告退。」

言罢，汝转身离去。

夜风吹拂，汝立于明德殿前。

汝抬头望向远方。

鬼谷。

真相在那里等着汝。`,background:"mingde_hall",nextNode:"ch_moru_004_n022"},{id:"ch_moru_004_n022",type:"narration",content:`回到住处，汝彻夜难眠。

汝将《观心论·上》展开，借着烛光细读。

「观心之道，在于知人心、识人欲、用人情……」

「人心如水，水可载舟，亦可覆舟……」

「欲成大事者，必先观心；欲观心者，必先正己……」

汝越读越是心惊。

此书所载，竟是如此深奥之人性奥秘。

难怪令尊想要公之于众。

也难怪……有人不惜一切代价要阻止。

汝合上竹简，目光坚定。

令尊。

汝一定会找到真相。

一定会让《观心论》的真正价值，昭然于世！`,background:"academy_courtyard",nextNode:"ch_moru_004_n023"},{id:"ch_moru_004_n023",type:"narration",content:`翌日清晨，汝收拾行装，准备启程。

正当汝即将出门时——

一道熟悉的身影出现在院中。

「汝要走了？」

是苏秦。

汝点头。

「吾要去鬼谷。」

苏秦看着汝，神色复杂。

「汝……都知道了？」

汝沉默了片刻。

「祭酒大人说，凶手可能与鬼谷子有关。」

苏秦闻言，神色微变。

「汝……信吗？」

汝直视苏秦的双眼。

「吾不知。」

「但吾必须亲自去确认。」

苏秦沉默了良久。

终于，彼开口。

「吾与汝同行。」`,background:"academy_courtyard",choices:[{id:"ch_moru_004_n023_c1",text:"接受苏秦同行",nextNode:"ch_moru_004_n024",effects:{relationships:{纵横家:{affection:8,trust:6}}}},{id:"ch_moru_004_n023_c2",text:"婉拒，独自前行",nextNode:"ch_moru_004_n025",effects:{stats:{courage:3},relationships:{纵横家:{affection:-3,trust:0}}}}]},{id:"ch_moru_004_n024",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`「汝与吾同行？」

汝有些意外。

苏秦点头。

「鬼谷路途凶险，汝独自前往，恐有意外。」

「吾……也想亲眼见到师父。」

汝看着苏秦，沉默了片刻。

「汝之前说，汝与令尊走上了不同的道路。」

「汝……还认鬼谷子为师吗？」

苏秦神色一黯。

「师父……」

「是吾的师父。」

「但师兄的死，吾始终无法释怀。」

「若师父当真是凶手……」

苏秦的声音微微颤抖。

「吾……不知该如何面对。」

汝上前一步，握住苏秦的手。

「无论真相如何，吾等一起面对。」

苏秦看着汝，眼中闪过一丝感动。

「好。」

「吾等同行。」`,background:"academy_courtyard",nextNode:"ch_moru_004_n026"},{id:"ch_moru_004_n025",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝摇头。

「苏秦，汝不必同行。」

「此行凶险，汝不必为吾涉险。」

苏秦皱眉。

「汝……」

「吾心意已决。」

汝直视苏秦的双眼。

「令尊之仇，吾当亲自去了结。」

「汝有汝的路要走。」

苏秦沉默了良久。

终于，彼叹息一声。

「好。」

「汝既心意已决，吾不强求。」

「但汝要答应吾一件事。」

「何事？」

苏秦从怀中取出一枚玉佩。

「这是师父当年给吾的信物。」

「汝拿着它。」

「若汝在鬼谷遇到危险，凭此可保汝一命。」

汝接过玉佩，收入怀中。

「多谢。」

苏秦摇头。

「去吧。」

「愿汝……能寻得真相。」`,background:"academy_courtyard",nextNode:"ch_moru_004_n026"},{id:"ch_moru_004_n026",type:"narration",content:`汝告别苏秦，独自踏上了前往鬼谷的道路。

山高路远，林深雾重。

汝按照地图所示，一路向东。

三日后。

汝终于来到了传说中的鬼谷入口。

两山之间，一线天开。

入口处立着一块巨石，巨石上刻着两个古朴的大字——

**「鬼谷」**

汝深吸一口气，迈步走入。

山风呼啸，吹得汝衣袂猎猎作响。

汝的目光坚定。

令尊。

汝来了。

真相……近了！`,background:"mountain_path",nextNode:"ch_moru_004_n027"},{id:"ch_moru_004_n027",type:"narration",content:`鬼谷之中，云雾缭绕。

汝沿着蜿蜒的山路前行，四周静得可怕。

忽然——

一道身影出现在汝面前。

是一个白发苍苍的老者。

彼静静地站在路中央，仿佛早就在等待汝。

汝心头一震。

「汝是……」

老者微微一笑。

「吾已等候汝多时。」

「孟轲。」

汝瞪大了眼睛。

「汝……汝认识吾？」

老者点头。

「汝是伯达之子。」

「吾……自是认得。」

汝死死盯着老者。

「汝就是……鬼谷子？」

老者没有回答，只是转身向山谷深处走去。

「来吧。」

「汝不是要寻真相吗？」

「跟吾来。」`,background:"mountain_path",nextNode:"ch_moru_004_n028"},{id:"ch_moru_004_n028",type:"dialogue",speaker:"鬼谷子",emotion:"normal",content:`汝跟着鬼谷子，来到了山谷深处的一座草庐前。

草庐简陋，却透着一股出尘之气。

鬼谷子推门而入，汝紧随其后。

草庐之中，四壁萧然。

只有一张案几，案几上放着一卷竹简。

鬼谷子坐下，看向汝。

「汝来寻真相？」

汝点头。

「令尊之死，汝可知情？」

鬼谷子沉默了片刻。

「知情。」

汝心头一震。

「是汝所为吗？！」

鬼谷子摇头。

「非吾。」

汝紧紧追问。

「那凶手是谁？！」

鬼谷子看着汝，目光深邃。

「凶手……」

「是一个汝想不到的人。」`,background:"guigu_inner",choices:[{id:"ch_moru_004_n028_c1",text:"追问凶手身份",nextNode:"ch_moru_004_n029",effects:{stats:{courage:2,insight:2}}},{id:"ch_moru_004_n028_c2",text:"质问鬼谷子为何隐瞒",nextNode:"ch_moru_004_n030",effects:{stats:{courage:3}}}]},{id:"ch_moru_004_n029",type:"dialogue",speaker:"鬼谷子",emotion:"sad",content:`汝死死盯着鬼谷子。

「凶手是谁？！」

鬼谷子叹息一声。

「汝可知，令尊当年发现了什么？」

汝一愣。

「《观心论》的秘密？」

鬼谷子摇头。

「不只是《观心论》。」

「令尊还发现了另一件事。」

「另一件……足以撼动整个天下的秘密。」

汝心头一沉。

「什么秘密？」

鬼谷子沉默了许久。

终于，彼开口。

「令尊发现……」

「这天下列国之争，背后有一股隐秘的力量在操控。」

「那股力量，名为——」

鬼谷子的声音低沉下去。

「影。」

汝瞪大了眼睛。

「影？」

「是。」鬼谷子点头。「一个隐藏在暗处的组织。」

「他们操控着列国朝堂，影响着天下格局。」

「而令尊之死……」

鬼谷子直视汝。

「正是因为发现了他们的秘密。」`,background:"guigu_inner",nextNode:"ch_moru_004_n031"},{id:"ch_moru_004_n030",type:"dialogue",speaker:"鬼谷子",emotion:"sad",content:`「汝明知令尊是被人害死的！」

汝的声音带着压抑的怒火。

「为何不揭发？！」

「为何让凶手逍遥三十年？！」

鬼谷子闻言，神色一黯。

「因为……」

彼沉默了许久。

「因为凶手不是吾能动的。」

汝冷笑一声。

「汝堂堂鬼谷子，战国时期最神秘的存在——」

「竟说凶手动不得？」

鬼谷子摇头。

「汝不知。」

「凶手背后，有一股庞大的势力。」

「那股势力，与列国朝堂有着千丝万缕的联系。」

「吾纵然武功天下第一——」

「也无法与整个天下为敌。」

汝沉默了。

「那汝……打算怎么办？」

鬼谷子看着汝，目光深邃。

「这个问题，吾思索了三十年。」

「如今……」

「汝来了。」`,background:"guigu_inner",nextNode:"ch_moru_004_n031"},{id:"ch_moru_004_n031",type:"dialogue",speaker:"鬼谷子",emotion:"normal",content:`「吾？」

汝不解。

鬼谷子点头。

「令尊死后，吾一直在寻找一个人。」

「一个能继承令尊遗志，揭开'影'之秘密的人。」

「吾找了三十年……」

「终于等到了汝。」

鬼谷子起身，从案几上拿起那卷竹简。

「这是《观心论》的下部。」

「与令尊手中的上部合二为一——」

「便是完整的《观心论》。」

汝接过竹简，手指微微发颤。

「这是……」

「是令尊用性命换来的真相。」

鬼谷子看着汝，目光深邃。

「汝……愿意继承令尊的遗志吗？」

「愿意成为……'观心者'吗？」`,background:"guigu_inner",choices:[{id:"ch_moru_004_n031_c1",text:"吾愿意！",nextNode:"ch_moru_004_n032",effects:{flags:{become_guancan:!0}}},{id:"ch_moru_004_n031_c2",text:"容吾三思",nextNode:"ch_moru_004_n033",effects:{flags:{become_guancan:!1}}}]},{id:"ch_moru_004_n032",type:"narration",content:`汝没有丝毫犹豫。

「吾愿意！」

鬼谷子看着汝，眼中闪过一丝欣慰。

「好。」

「汝果然是伯达之子。」

「这股……明知山有虎，偏向虎山行的气魄——」

「与令尊一模一样。」

鬼谷子将竹简郑重地放入汝掌中。

「从今日起，汝便是新一代的'观心者'。」

「肩负着揭开'影'之秘密的使命。」

汝紧紧攥住竹简。

「前辈……」

「凶手……究竟是谁？」

鬼谷子沉默了片刻。

「汝……当真想知道？」

「是！」

鬼谷子深吸一口气。

「好。」

「那吾便告诉汝——」

「凶手的名字。」`,background:"guigu_inner",nextNode:"ch_moru_004_n034"},{id:"ch_moru_004_n033",type:"narration",content:`汝沉默了。

「观心者」……

这个身份，意味着什么？

意味着与「影」为敌。

意味着与整个天下为敌。

汝……能做到吗？

鬼谷子看着汝，神色平静。

「汝不必急于回答。」

「此乃关乎生死大事。」

「汝可仔细思量。」

汝深吸一口气。

「前辈……」

「吾想知道，在吾做决定之前——」

「凶手……究竟是谁？」

鬼谷子点头。

「好。」

「那吾便告诉汝——」

「凶手的名字。」`,background:"guigu_inner",nextNode:"ch_moru_004_n034"},{id:"ch_moru_004_n034",type:"dialogue",speaker:"鬼谷子",emotion:"serious",content:`鬼谷子深吸一口气。

「三十年前那个夜晚——」

「令尊在明德殿中发现了'影'的秘密。」

「他想要将这个秘密公之于众。」

「然而——」

鬼谷子的声音低沉下去。

「'影'的人，先一步得知了消息。」

「他们派人……将令尊灭口。」

汝死死盯着鬼谷子。

「'影'的人是谁？！」

鬼谷子直视汝的双眼。

「'影'的首领——」

「是一个汝想不到的人。」

「是……」

鬼谷子缓缓吐出一个名字。

「是当今天子。」

汝瞪大了眼睛。

「什么？！」

「不可能！」

鬼谷子摇头。

「汝以为，这天下列国之争，是偶然？」

「不。」

「一切……都在天子的掌控之中。」

「而令尊……」

「是唯一发现这个秘密的人。」`,background:"guigu_inner",nextNode:"ch_moru_004_n035"},{id:"ch_moru_004_n035",type:"narration",content:`汝立于原地，如遭雷击。

当今天子？！

令尊之死，竟与天子有关？！

这……这怎么可能？！

「不……」

汝的声音微微颤抖。

「这不可能……」

「天子乃天下共主……」

「怎会……」

鬼谷子叹息一声。

「正因天子是天下共主——」

「才要确保天下格局不变。」

「令尊若将'影'之秘密公之于众——」

「天下必将大乱。」

「天子……不会允许此事发生。」

汝死死攥住那卷竹简。

若真相真是如此……

汝……该如何是好？

那是天子。

是整个天下的主人。

汝……能对抗吗？`,background:"guigu_inner",nextNode:"ch_moru_004_n036"},{id:"ch_moru_004_n036",type:"dialogue",speaker:"鬼谷子",emotion:"normal",content:`鬼谷子看着汝，神色复杂。

「汝害怕了？」

汝沉默了片刻。

「吾……」

「不。」

汝抬起头，目光坚定。

「令尊为真相而死。」

「吾……不会退缩。」

鬼谷子眼中闪过一丝欣慰。

「好。」

「汝果然是伯达之子。」

「那股……虽千万人吾往矣的气魄——」

「与令尊一模一样。」

鬼谷子起身，走到汝面前。

「汝既已知真相——」

「接下来，汝打算怎么办？」`,background:"guigu_inner",choices:[{id:"ch_moru_004_n036_c1",text:"揭露天子的阴谋！",nextNode:"ch_moru_004_n037",effects:{stats:{courage:5,fame:3}}},{id:"ch_moru_004_n036_c2",text:"先寻得完整《观心论》",nextNode:"ch_moru_004_n038",effects:{stats:{wisdom:3,insight:2}}}]},{id:"ch_moru_004_n037",type:"dialogue",speaker:"鬼谷子",emotion:"serious",content:`「揭露天子的阴谋？！」

鬼谷子摇头。

「汝太天真了。」

「汝以为，凭汝一人之力，能对抗整个天下？」

汝咬牙。

「那吾该怎么办？」

「眼睁睁看着真相被埋葬？！」

鬼谷子叹息一声。

「不。」

「汝需要的，是力量。」

「而《观心论》——」

彼指向汝手中的竹简。

「便是汝的力量。」

「此书记载了洞察人心之法。」

「汝若能参透其中奥秘——」

「便能凝聚天下人心。」

「到那时——」

鬼谷子的目光变得锐利。

「真相，自会大白于天下。」

汝紧紧攥住竹简。

「吾……明白了。」`,background:"guigu_inner",nextNode:"ch_moru_004_n038"},{id:"ch_moru_004_n038",type:"narration",content:`「《观心论》……」

汝低头看着手中残缺的竹简。

上部在祭酒大人手中。

下部在此处。

可中篇……

「中篇呢？」汝抬头看向鬼谷子。

鬼谷子神色一黯。

「中篇……被人夺走了。」

汝心头一沉。

「谁？」

鬼谷子沉默了许久。

「是'影'的人。」

「他们夺走中篇后，将其中关键几页焚毁。」

「如今完整的《观心论》——」

「已不可能集齐。」

汝死死攥住竹简。

「那……该如何是好？」

鬼谷子叹息一声。

「只能靠汝自己了。」

「将上下两篇参透——」

「或能窥见中篇的蛛丝马迹。」

「这……便是汝的使命。」`,background:"guigu_inner",nextNode:"ch_moru_004_n039"},{id:"ch_moru_004_n039",type:"dialogue",speaker:"鬼谷子",emotion:"normal",content:`鬼谷子将《观心论·下》郑重地交予汝。

「此乃令尊毕生心血。」

「汝当珍而重之。」

汝双手接过，如捧千钧。

「前辈……」

「吾有一事不解。」

「何事？」

汝直视鬼谷子的双眼。

「汝明知'影'的存在——」

「为何不揭发？」

「为何任凭天子为非作歹？」

鬼谷子闻言，神色一黯。

「因为……」

彼沉默了许久。

「因为吾……也曾是'影'的一员。」

汝瞪大了眼睛。

「什么？！」

鬼谷子点头。

「年轻时，吾曾与天子共谋大事。」

「后来，吾发现'影'的真面目——」

「便退出了。」

「但令尊之死……」

鬼谷子的声音微微颤抖。

「吾……亦有责任。」`,background:"guigu_inner",nextNode:"ch_moru_004_n040"},{id:"ch_moru_004_n040",type:"dialogue",speaker:"汝",emotion:"angry",content:`汝死死盯着鬼谷子。

「汝……汝也曾是'影'的一员？」

「那令尊之死——」

汝的声音带着压抑的怒火。

「汝是帮凶？！」

鬼谷子摇头。

「不。」

「令尊死时，吾已退出'影'。」

「但吾……确实知情。」

「吾知道'影'要对令尊下手——」

「却未能及时阻止。」

汝的拳头攥紧。

「汝……为何不救令尊？！」

鬼谷子神色悲戚。

「吾……来不及。」

「等吾赶到时，一切都已太迟。」

「吾只来得及……将令尊的遗物藏起来。」

汝闭上眼睛，深吸一口气。

良久——

汝睁开眼，目光复杂。

「前辈……」

「吾需要时间……消化这一切。」`,background:"guigu_inner",nextNode:"ch_moru_004_n041"},{id:"ch_moru_004_n041",type:"narration",content:`鬼谷子点头。

「汝去吧。」

「好好想想。」

「无论汝作何决定——」

「吾都尊重。」

汝深深一拜，转身离去。

走出草庐，汝立于山谷之中。

山风呼啸，吹得汝衣袂猎猎作响。

汝抬头望向天空。

令尊。

汝终于知道了真相。

可这个真相……

比汝想象的更加沉重。

天子。

'影'。

三十年的阴谋。

这一切……

汝该如何面对？

汝紧紧攥住怀中的竹简。

良久——

汝的目光重新变得坚定。

不。

汝不能退缩。

令尊用生命守护的真相——

汝，要让它重见天日！`,background:"mountain_path",nextNode:"ch_moru_004_n042"},{id:"ch_moru_004_n042",type:"narration",content:`正当汝准备离开鬼谷时——

身后传来急促的脚步声。

「汝！留步！」

是苏秦。

汝回头，只见苏秦神色慌张地跑来。

「苏秦？汝怎么来了？」

苏秦喘着粗气。

「汝……汝快回去！」

「出事了！」

汝心头一沉。

「出什么事了？」

苏秦的脸色苍白。

「祭酒大人……」

「祭酒大人怎么了？！」

苏秦咬了咬牙。

「祭酒大人……被天子的人带走了！」

汝如遭雷击。

「什么？！」`,background:"mountain_path",nextNode:"ch_moru_004_n043"},{id:"ch_moru_004_n043",type:"narration",content:`汝瞪大了眼睛。

「天子的人？！」

「他们为何要带走祭酒大人？！」

苏秦神色焦急。

「吾也不知！」

「只知道——」

「数十黑衣人闯入明德殿，将祭酒大人强行带走！」

「临走时，他们还说——」

苏秦的声音微微颤抖。

「说祭酒大人……私藏禁书，图谋不轨。」

汝死死攥住拳头。

禁书……

《观心论》！

一定是天子得知了汝的行踪——

知道汝来鬼谷寻真相——

所以先下手为强！

「祭酒大人……」

汝咬紧牙关。

「吾不会让汝白白牺牲！」

「走！回稷下！」`,background:"mountain_path",nextNode:"ch_moru_004_n044"},{id:"ch_moru_004_n044",type:"narration",content:`汝与苏秦快马加鞭，日夜兼程。

三日后，汝终于回到了稷下学宫。

然而——

明德殿已被查封。

祭酒大人……不知去向。

汝立于殿前，心中一片冰凉。

「祭酒大人……」

汝低声呢喃。

「吾……来晚了。」

苏秦走到汝身边。

「汝……打算怎么办？」

汝沉默了许久。

终于，汝抬起头，目光如炬。

「祭酒大人为了守护真相，牺牲了一切。」

「吾……不能让他白死。」

汝紧紧攥住怀中的《观心论》。

「吾要让真相大白于天下。」

「让'影'的阴谋，昭然于世！」

「让天下人——」

「都知道天子的真面目！」

苏秦看着汝，眼中闪过一丝动容。

「汝……当真要走这条路？」

「这条路……可能没有回头。」

汝直视苏秦的双眼。

「吾……义无反顾。」`,background:"academy_courtyard",nextNode:"ch_moru_004_ending"},{id:"ch_moru_004_ending",type:"ending",speaker:"旁白",emotion:"normal",content:`【第四章·真相 完】

---

汝立于明德殿前，望着那扇紧闭的大门。

心中，无数念头翻涌。

令尊之死。

祭酒大人被捕。

天子的阴谋。

'影'的存在。

这一切……

都比汝想象的更加复杂。

更加危险。

但汝——

没有退路。

令尊用生命守护的真相。

祭酒大人用三十年守护的秘密。

汝……要继承他们的遗志。

将真相——

大白于天下！

---

【线索整理】

一、天子是'影'的首领

二、'影'操控着天下列国

三、令尊因发现'影'的秘密而被杀

四、祭酒大人因守护真相被捕

五、《观心论》是揭露真相的关键

六、完整《观心论》已不可能集齐

---

【下一步】

汝将何去何从？

是联络列国，揭露天子的阴谋？

还是苦修《观心论》，从长计议？

又或者……

还有第三条路？

---

【稷下学宫·问道百家】

【第四章·真相 终】

【敬请期待 第五章·抉择】

---`,background:"academy_courtyard"}],Qr=[{id:"ch_moru_005_n001",type:"narration",content:`【第五章·抉择】

祭酒被捕后的第七日。

黄昏时分，夕阳西沉，将天边染成一片血红。

汝独自立于学宫后山之上，望着远处连绵的群山。

手中，是《观心论》的上下两篇，汝攥得如此之紧，仿佛那不是竹简，而是令尊的遗志。

心中，是无尽的思绪，如乱麻般纠缠不清。

七日来，汝一直在思索——

该如何面对这一切？

揭露天子的阴谋？

凭汝一人之力，如何对抗整个天下？

苦修《观心论》？

可完整之书已不可得，汝能参透几分？

汝紧紧攥住竹简，目光坚定。

不。

汝不会退缩。

令尊之仇，必须报。

令尊之志，必须继。

那么——

汝该何去何从？`,background:"mountain_peak",nextNode:"ch_moru_005_n002"},{id:"ch_moru_005_n002",type:"narration",content:`山风拂过，吹动汝的衣袂。

汝闭上眼睛，深吸一口气。

脑海中，不断回放着过去发生的一切——

令尊临终前的嘱托。

鬼谷子揭示的惊天秘密。

"影"组织的存在。

天子的真面目。

还有——

祭酒大人被捕时的背影。

汝的拳头紧紧攥起。

为什么？

为什么令尊想要泽被苍生，却落得如此下场？

为什么真相被掩埋了三十年，却无人问津？

为什么——

好人总是受难，而恶人却能逍遥法外？

汝睁开眼睛，目光中燃烧着怒火。

不。

这种不公平，必须被改变。

哪怕为此付出一切代价！`,background:"mountain_peak",nextNode:"ch_moru_005_n003"},{id:"ch_moru_005_n003",type:"narration",content:`正当汝沉思之际——

身后传来轻轻的脚步声。

那脚步声很轻，轻得几乎被山风掩盖。

但汝还是听到了。

汝没有回头。

「汝来了。」

汝的声音平静，却带着一丝疲惫。

「汝怎么知道是吾？」

身后传来熟悉的声音——是苏秦。

汝微微侧头。

「这脚步声，吾听了十余年。」

「怎会认不出？」

苏秦走到汝身边，与汝并肩而立。

「汝……在这里站了多久？」

汝沉默了片刻。

「从午时到现在。」

苏秦眉头微皱。

「三个时辰？」

「汝在想什么？」`,background:"mountain_peak",nextNode:"ch_moru_005_n004"},{id:"ch_moru_005_n004",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝没有回答苏秦的问题。

相反，汝反问苏秦。

「苏秦——」

「吾想问你一件事。」

苏秦看向汝。

「何事？」

汝沉默了片刻，然后开口。

「若你明知前路是死——」

「你还会走下去吗？」

苏秦没有立刻回答。

山风呼啸，吹动二人的衣袂。

良久，苏秦方才开口。

「汝是在问吾——」

「还是在问你自己？」

汝没有说话。

苏秦叹息一声。

「汝知道的，吾不是那种会轻易放弃的人。」

「但——」

汝转头看向苏秦。

「但什么？」

苏秦直视汝的双眼。

「但吾也不会去做无谓的牺牲。」`,background:"mountain_peak",nextNode:"ch_moru_005_n005"},{id:"ch_moru_005_n005",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦转过身，望向远方的群山。

「孟轲——」

「吾知道汝在想什么。」

「汝在想，是揭露天子的阴谋，还是独自逃走。」

汝没有否认。

苏秦继续道。

「但汝有没有想过——」

「除了这两条路之外，还有第三条路？」

汝心头一动。

「第三条路？」

苏秦点头。

「当年，鬼谷子曾对吾说过——」

「天下之势，合久必分，分久必合。」

「当今天子以'影'操控列国，虽能暂保平衡——」

「却无法永远维持。」

「而汝手中的《观心论》——」

苏秦看向汝手中的竹简。

「正是改变这一切的关键。」`,background:"mountain_peak",nextNode:"ch_moru_005_n006"},{id:"ch_moru_005_n006",type:"narration",content:`汝顺着苏秦的目光，看向手中的竹简。

「《观心论》……」

汝喃喃道。

「令尊用生命守护的东西。」

「它究竟有何特别之处——」

「竟让天子不惜一切代价要将其销毁？」

苏秦沉默了片刻。

「汝……想知道吗？」

汝看向苏秦。

「你知道？」

苏秦点头。

「鬼谷子曾告诉过吾一些。」

「《观心论》共分三部——」

「上篇论心，中篇策略，下篇终极。」

「令尊当年得到的，是上篇和部分中篇。」

「而下篇……一直在鬼谷子手中。」

汝若有所思。

「所以鬼谷子给吾的——」

「便是《观心论》的下篇？」`,background:"mountain_peak",nextNode:"ch_moru_005_n007"},{id:"ch_moru_005_n007",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦点头。

「不错。」

「上下两篇合在一起——」

「虽非完整——」

「却已能窥见《观心论》的核心奥秘。」

汝深吸一口气。

「所以——」

「汝的意思是——」

「吾不必亲自揭露天子的阴谋——」

「只需将《观心论》传于天下？」

苏秦微微一笑。

「孺子可教。」

汝眉头紧锁。

「但这样做——」

「与令尊当年的做法有何不同？」

「令尊不正是因为想要公之于众，才招来杀身之祸吗？」

苏秦摇头。

「不同。」

「大大不同。」`,background:"mountain_peak",nextNode:"ch_moru_005_n008"},{id:"ch_moru_005_n008",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦转过身，直视汝的双眼。

「令尊当年，是想要独自承担这个责任。」

「他想要凭一己之力，改变整个天下。」

「这种做法——」

「看似悲壮——」

「实则……是以卵击石。」

汝沉默了。

苏秦继续道。

「而汝——」

「不必如此。」

「汝可以将《观心论》分散传播。」

「让不同的人，得到不同的部分。」

「让他们自己去参悟，去理解。」

「这样——」

「即使天子想要阻止——」

「也无法一一清除。」

汝若有所思。

「这……能行吗？」

苏秦微微一笑。

「汝觉得呢？」`,background:"mountain_peak",choices:[{id:"ch_moru_005_n008_c1",text:"值得一试",nextNode:"ch_moru_005_n009",effects:{flags:{strategy_spread:!0}}},{id:"ch_moru_005_n008_c2",text:"吾需要更多信息",nextNode:"ch_moru_005_n010",effects:{stats:{insight:3,wisdom:1}}},{id:"ch_moru_005_n008_c3",text:"这不是等于背叛令尊吗？",nextNode:"ch_moru_005_n011",effects:{flags:{strategy_spread:!1}}}]},{id:"ch_moru_005_n009",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉默了片刻。

「值得一试。」

苏秦眼中闪过一丝欣慰。

「汝愿意听吾的建议？」

汝点头。

「汝说得对。」

「令尊当年孤军奋战——」

「最终落得悲惨下场。」

「吾不能重蹈覆辙。」

汝抬起头，目光坚定。

「吾需要盟友。」

「需要更多人加入。」

「需要——」

「让天下人自己觉醒。」

苏秦点头。

「这才是正确的道路。」

「那么——」

「汝打算怎么做？」

汝看向苏秦。

「汝愿意与吾同行吗？」

苏秦微微一笑。

「吾等这一刻——」

「已经等了很久了。」`,background:"mountain_peak",nextNode:"ch_moru_005_n012"},{id:"ch_moru_005_n010",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝没有立刻答应。

「吾需要更多信息。」

「汝说得这些——」

「太过笼统。」

苏秦点头。

「汝想问什么？」

汝沉声道。

「如何传播？」

「传播给谁？」

「如何确保安全？」

「若天子的人追来——」

「汝我该如何应对？」

苏秦微微一笑。

「汝问得好。」

「这正是吾接下来要说的。」

苏秦走到一块山石旁，坐了下来。

「来，坐下。」

「此事说来话长——」

「汝且听吾细细道来。」`,background:"mountain_peak",nextNode:"ch_moru_005_n013"},{id:"ch_moru_005_n011",type:"dialogue",speaker:"汝",emotion:"angry",content:`「这不是等于背叛令尊吗？」

汝的声音带着一丝怒意。

「令尊用生命守护这个秘密——」

「汝让吾轻易示人？」

苏秦没有生气。

相反，彼只是静静地看着汝。

「汝觉得——」

「令尊想要的是什么？」

汝冷冷道。

「自然是让《观心论》泽被苍生。」

苏秦点头。

「正是。」

「那汝觉得——」

「若《观心论》永远尘封——」

「令尊的遗志，能实现吗？」

汝沉默了。

苏秦继续道。

「令尊之志，是让天下人受益。」

「而非让它永远不见天日。」

「汝若将它藏于暗处——」

「令尊的死，便毫无意义。」`,background:"mountain_peak",nextNode:"ch_moru_005_n014"},{id:"ch_moru_005_n012",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦站起身，神色变得严肃。

「不过——」

「在汝做决定之前——」

「吾需要汝明白一件事。」

汝看向苏秦。

「什么事？」

苏秦沉默了片刻。

「传播《观心论》——」

「并非没有风险。」

「天子若得知——」

「必会派'影'的人来追杀汝。」

「汝……准备好了吗？」

汝直视苏秦的双眼。

「汝觉得，吾会退缩吗？」

苏秦看着汝，忽然笑了。

「好。」

「汝果然是伯达之子。」

「那股……明知山有虎，偏向虎山行的气魄——」

「与汝父一模一样。」`,background:"mountain_peak",nextNode:"ch_moru_005_n015"},{id:"ch_moru_005_n013",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦开始向汝阐述计划。

「首先——」

「关于如何传播。」

「吾建议，将《观心论》分为三个部分。」

「上篇、中篇、下篇——」

「分别交给三个不同的人。」

汝若有所思。

「三个不同的人？」

苏秦点头。

「不错。」

「上篇交予儒家学者——」

「中篇交予法家学者——」

「下篇交予道家学者。」

「如此一来——」

「便能覆盖天下大部分的学派。」

汝皱眉。

「但如此分散——」

「岂不是很难整合？」

苏秦微微一笑。

「这正是关键所在。」

「《观心论》的真正奥秘——」

「不在于文字本身——」

「而在于对人心、人性的洞察。」

「文字只是载体——」

「真正的东西，需要自己去悟。」`,background:"mountain_peak",nextNode:"ch_moru_005_n016"},{id:"ch_moru_005_n014",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉默了良久。

苏秦的话，如同一把钥匙，打开了汝心中的一扇门。

是啊。

令尊之志，是让《观心论》泽被苍生。

而非让它永远尘封。

汝紧紧攥住竹简。

「吾……明白了。」

苏秦看着汝，目光中带着一丝欣慰。

「汝愿意听吾的建议了？」

汝点头。

「但吾还有一个条件。」

「什么条件？」

汝直视苏秦的双眼。

「吾要汝与吾同行。」

「汝……愿意吗？」

苏秦微微一笑。

「汝觉得呢？」`,background:"mountain_peak",nextNode:"ch_moru_005_n012"},{id:"ch_moru_005_n015",type:"narration",content:`正当汝与苏秦相谈甚欢之际——

山下忽然传来急促的脚步声。

「不好了！不好了！」

那声音越来越近，带着一丝惊恐。

汝与苏秦对视一眼。

「出什么事了？」

那是一个学宫弟子，满头大汗，神色慌张。

「孟……孟轲师兄！」

「大事不好了！」

汝心头一沉。

「何事如此惊慌？」

那弟子喘着粗气。

「外面……外面来了一队人马！」

「是……是天子的使者！」

汝与苏秦同时变色。

天子的使者？！

来得如此之快？！

「他们……他们来做什么？」汝追问。

那弟子摇头，脸色苍白。

「不知道……」

「但他们……指名要见汝！」`,background:"mountain_peak",nextNode:"ch_moru_005_n017"},{id:"ch_moru_005_n016",type:"dialogue",speaker:"苏秦",emotion:"serious",content:`苏秦神色凝重。

「看来——」

「天子的眼线，比吾想象的更多。」

汝深吸一口气。

「苏秦——」

「汝先回避。」

苏秦摇头。

「不。」

「吾与汝一起面对。」

汝看向苏秦。

「汝……」

苏秦微微一笑。

「汝我同为鬼谷门人。」

「这种时候——」

「怎能袖手旁观？」

汝心中一暖。

「多谢。」

苏秦拍了拍汝的肩膀。

「走吧。」

「让吾看看——」

「天子派来的是什么人。」

汝点头，与苏秦一同向山下走去。

心中，却是一片冰凉。

他们……终究还是找上门来了。`,background:"mountain_peak",nextNode:"ch_moru_005_n018"},{id:"ch_moru_005_n017",type:"narration",content:`汝与苏秦快步下山。

远远地，便看到学宫门外黑压压一片。

数十名黑甲士兵列阵而立，铠甲在夕阳下泛着冷光。

为首一人，身着华服，面容冷峻，目光如鹰。

汝心中一凛。

此人……不简单。

「站住。」

那特使抬手，拦住汝的去路。

「汝便是孟轲？」

汝直视那人的双眼，神色不变。

「正是。」

那特使上下打量汝，嘴角挂着一丝冷笑。

「很好。」

「吾乃天子特使——」

「奉命前来传旨。」

「汝——」

彼顿了顿，目光变得锐利。

「还不跪下接旨？」`,background:"academy_gate",nextNode:"ch_moru_005_n019"},{id:"ch_moru_005_n018",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝没有动。

相反，汝直视那特使的双眼。

「特使大人——」

「汝可知，此处是何地？」

那特使眉头一挑。

「何处？」

汝沉声道。

「稷下学宫——」

「百家争鸣之地。」

「吾等学者，只跪真理——」

「不跪权势。」

满场哗然。

周围的学子纷纷交头接耳。

「好大的胆子！」

「竟敢顶撞天子特使！」

「此人……不愧是论辩大会冠军！」

那特使脸色一沉。

「大胆！」

「汝竟敢抗旨不遵？！」

汝冷笑一声。

「抗旨？」

「不知吾何罪之有？」`,background:"academy_gate",nextNode:"ch_moru_005_n020"},{id:"ch_moru_005_n019",type:"dialogue",speaker:"特使",emotion:"angry",content:`那特使冷笑一声。

「何罪之有？」

「私自外出，离学宫数月不归——」

「此乃擅离职守！」

汝皱眉。

「吾何时成了天子的臣子了？」

「吾乃稷下学子——」

「非朝堂官员。」

「吾外出，是为求道——」

「何错之有？」

那特使脸色阴沉。

「求道？」

「汝去鬼谷——」

「那是求道？」

「汝分明是去见鬼谷子——」

「商议谋反之事！」

汝心头一震。

谋反？！

他们竟然给汝扣上了这个罪名？！

「汝血口喷人！」汝怒道。

那特使冷笑。

「是不是血口喷人——」

「汝自己心里清楚。」

「总之——」

「汝必须随吾入朝，面见天子！」`,background:"academy_gate",choices:[{id:"ch_moru_005_n019_c1",text:"誓死不从！",nextNode:"ch_moru_005_n021",effects:{flags:{resist_tianzi:!0}}},{id:"ch_moru_005_n019_c2",text:"假意顺从，暗中谋划",nextNode:"ch_moru_005_n022",effects:{flags:{resist_tianzi:!1}}},{id:"ch_moru_005_n019_c3",text:"要求给吾时间准备",nextNode:"ch_moru_005_n023",effects:{stats:{wisdom:3}}}]},{id:"ch_moru_005_n020",type:"dialogue",speaker:"特使",emotion:"normal",content:`那特使盯着汝看了许久。

忽然，彼冷笑一声。

「汝很勇敢。」

「但——」

「勇敢不代表正确。」

「汝若不从——」

「便是抗旨。」

「抗旨之罪——」

彼顿了顿。

「诛九族。」

汝紧紧攥住拳头。

诛九族？！

好狠毒的手段！

周围的人群骚动起来。

「这……」

「太可怕了……」

「孟轲师兄会怎么办？」

汝深吸一口气。

该怎么办？

拼死抵抗？

还是——

汝的脑海中飞速思考着对策。

忽然，汝注意到人群中有几个熟悉的身影。

是……颜回？

还有……几个稷下的学子？

他们正悄悄向汝靠近……`,background:"academy_gate",nextNode:"ch_moru_005_n021"},{id:"ch_moru_005_n021",type:"dialogue",speaker:"汝",emotion:"angry",content:`「誓死不从！」

汝的声音铿锵有力，响彻全场。

「吾孟轲，顶天立地！」

「宁为玉碎，不为瓦全！」

那特使脸色大变。

「大胆狂徒！来人——」

「拿下！」

黑甲士兵纷纷拔刀，向汝逼近。

汝紧握双拳，神色决然。

就在此时——

一道苍老的声音响起。

「住手！」

众人回头，只见一位白发苍苍的老者缓步走来。

是——无名老者！

「师叔！」汝心头一震。

那特使眉头一皱。

「汝是何人？」

无名老者冷冷道。

「老朽乃鬼谷门人。」

「汝等若敢动吾师侄一根汗毛——」

「老朽便让汝等有来无回！」

那特使脸色剧变。

鬼谷门人？！

气氛瞬间凝固。`,background:"academy_gate",nextNode:"ch_moru_005_n024"},{id:"ch_moru_005_n022",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝强压怒火，躬身行礼。

「特使大人息怒。」

「吾……愿随特使入朝。」

那特使冷哼一声。

「早知如此，何必当初。」

汝低着头，心中却在飞速思索。

入朝……未必是坏事。

若能在朝堂之上，当着天下人的面——

揭露天子的阴谋……

那将是何等壮举！

但时机未到。

汝需要等待。

需要寻找机会。

「不过——」

汝抬起头，神色平静。

「吾有一事相求。」

那特使眉头一皱。

「何事？」

「吾愿随特使入朝——」

「但请容吾……与故人道别。」

那特使沉吟片刻。

「准。」

「但汝须在一个时辰内归来。」

「否则——」

「休怪吾不客气！」`,background:"academy_gate",nextNode:"ch_moru_005_n025"},{id:"ch_moru_005_n023",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝深吸一口气。

「特使大人——」

「汝远道而来，舟车劳顿。」

「不如先在学宫歇息一晚——」

「明日，吾便随汝入朝。」

那特使冷笑。

「汝想拖延时间？」

汝摇头。

「非也。」

「吾只是想——」

「将学中之事交代一番。」

「免得明日走时，手忙脚乱。」

那特使沉吟片刻。

汝的话……似乎有几分道理。

「也罢。」

「本使便在城中客栈歇息一晚。」

「明日此时——」

「汝须在城门处等候。」

「若汝不来——」

彼目光阴冷。

「休怪本使不客气！」

言罢，那特使拂袖而去。

黑甲士兵紧随其后。

汝望着他们离去的背影，心中一片冰凉。`,background:"academy_gate",nextNode:"ch_moru_005_n026"},{id:"ch_moru_005_n024",type:"dialogue",speaker:"特使",emotion:"angry",content:`那特使咬紧牙关。

「汝敢与天子为敌？」

无名老者冷笑一声。

「天子？」

「老朽当年与鬼谷子并肩作战时——」

「彼还未曾出生！」

满场震惊。

这老者……竟然如此大的口气？！

那特使脸色铁青。

「好……好……」

「汝等鬼谷门人——」

「当真以为老夫不敢动手？」

彼一挥手。

「来人——」

数十名黑甲士兵同时拔刀。

气氛瞬间降到了冰点。

就在这时——

汝忽然开口。

「且慢！」

众人看向汝。

汝深吸一口气。

「特使大人——」

「汝想要的是吾。」

「与旁人无关。」

「吾……愿随汝入朝。」

那特使冷笑。

「汝想清楚了？」

汝点头。

「但吾有一个条件。」`,background:"academy_gate",nextNode:"ch_moru_005_n027"},{id:"ch_moru_005_n025",type:"narration",content:`一个时辰。

不多不少。

汝立于学宫后山之上，望着远方。

苏秦已按照汝的吩咐，连夜离开学宫。

带着《观心论》的抄本，前往列国传播。

而汝——

即将踏入那龙潭虎穴。

「汝准备好了？」

无名老者走到汝身边，神色复杂。

「准备好了。」

汝的目光坚定。

「令尊之仇，必须报。」

「令尊之志，必须继。」

「这条路——」

「吾走定了。」

无名老者叹息一声。

「汝……当真要入朝？」

汝点头。

「不入虎穴，焉得虎子。」

「吾倒要看看——」

「那天子，究竟是何等人物！」

老者看着汝，目光中带着一丝赞许。

「好。」

「那老朽便祝汝——」

「一路顺风。」`,background:"mountain_peak",nextNode:"ch_moru_005_n028"},{id:"ch_moru_005_n026",type:"narration",content:`汝回到住处，收拾行装。

其实也没什么好收拾的。

几件换洗衣物，几卷竹简——

还有那枚鬼谷子给的令牌。

汝坐在窗前，望着夜空中的明月。

明日……

一切都将揭晓。

是生，是死——

是揭露真相，还是被永远埋葬——

就看明日了。

「笃笃笃——」

门外传来轻轻的敲门声。

「谁？」

「是吾。」

是颜回的声音。

汝起身开门。

颜回站在门外，神色凝重。

「孟轲——」

「汝……真的要去？」

汝点头。

「吾别无选择。」

颜回沉默了片刻。

「那……汝保重。」

「吾会……等汝回来。」

汝看着颜回，心中一暖。

「多谢。」`,background:"academy_courtyard",nextNode:"ch_moru_005_n029"},{id:"ch_moru_005_n027",type:"dialogue",speaker:"特使",emotion:"normal",content:`那特使看着汝。

「什么条件？」

汝沉声道。

「让吾与师叔道别。」

那特使皱眉。

「就这个？」

汝点头。

「就这个。」

那特使沉默了片刻。

「……准。」

「但汝须在一个时辰内归来。」

「否则——」

「休怪本使不客气！」

汝点头。

「一言为定。」

言罢，汝转身走向无名老者。

「师叔——」

汝深深一拜。

「弟子……要远行了。」

无名老者看着汝，目光中带着几分慈爱。

「去吧。」

「记住——」

「无论发生什么——」

「都不要忘记自己的初心。」

汝点头。

「弟子……记住了。」`,background:"academy_gate",nextNode:"ch_moru_005_n028"},{id:"ch_moru_005_n028",type:"narration",content:`三日后。

汝随特使来到了咸阳。

秦国王都。

天下最强大的国家。

也是——天子所在之地。

汝立于马车之上，望着远处巍峨的城墙。

城墙之上，旌旗招展。

城门前，车水马龙。

这就是……天子的都城。

「下车。」

特使的声音打断了汝的思绪。

「入宫之前，汝需经过检查。」

汝点头，跳下马车。

城门之前，士兵林立。

每一个士兵，都身着黑甲，手持长戟。

杀气腾腾，令人胆寒。

汝深吸一口气，迈步向前。

来吧。

无论前方是什么——

汝都不会退缩！`,background:"capital_gates",nextNode:"ch_moru_005_n030"},{id:"ch_moru_005_n029",type:"narration",content:`颜回临走前，从袖中取出一卷竹简。

「这是……？」

颜回低声道。

「这是稷下学者们联名写的请愿书。」

「请求释放祭酒大人。」

汝看着颜回，心中感动。

「学长……」

颜回摇头。

「汝不必说什么。」

「汝只需知道——」

「汝不是一个人在战斗。」

「稷下的学子们——」

「都在等汝回来。」

汝紧紧攥住那卷竹简。

「吾……一定会回来。」

颜回点头。

「吾相信汝。」

言罢，颜回转身离去。

汝望着颜回的背影消失在夜色中。

稷下……

吾的家园……

吾一定会回来的！`,background:"academy_courtyard",nextNode:"ch_moru_005_n031"},{id:"ch_moru_005_n030",type:"narration",content:`宫殿之中，金碧辉煌。

汝跟随特使，穿过层层宫门，终于来到大殿之前。

大殿之上，坐着一人。

那人身着龙袍，头戴冠冕，面容威严。

这就是——

当今天子！

「陛下，孟轲带到。」

特使躬身禀报。

天子微微抬手。

「退下。」

特使躬身退下。

大殿之中，只剩汝与天子二人。

汝立于殿中，神色平静。

天子打量着汝，目光深邃。

「汝便是孟轲？」

「稷下学宫的论辩冠军？」

汝躬身行礼。

「正是。」

天子冷笑一声。

「汝可知，朕为何召汝入宫？」

汝直视天子的双眼。

「不知。」

天子缓缓起身，踱步走向汝。

「汝……不该去鬼谷。」`,background:"throne_room",nextNode:"ch_moru_005_n032"},{id:"ch_moru_005_n031",type:"narration",content:`夜深了。

汝独自坐于客房之中。

窗外，月光如水。

汝取出怀中的《观心论》，借着月光细读。

「观心之道，在于知人心……」

「人心如水，水可载舟，亦可覆舟……」

忽然——

窗外传来轻轻的叩击声。

汝心头一震，悄然走到窗边。

窗外，站着一个黑衣人。

「汝是……」

那黑衣人摘下面罩。

是——祭酒大人？！

「祭酒大人？！汝怎么……」

祭酒大人示意汝噤声。

「汝需要离开这里。」

「天子……要对汝下手了。」

汝心头一震。

「天子不是说要重用吾吗？」

祭酒大人冷笑一声。

「那不过是缓兵之计。」

「实际上——」

「天子已派人监视汝等。」

「一旦时机成熟——」

「便会将汝除掉。」`,background:"palace_guest_quarters",nextNode:"ch_moru_005_n033"},{id:"ch_moru_005_n032",type:"dialogue",speaker:"天子",emotion:"serious",content:`天子走到汝面前，居高临下地俯视汝。

「朕听说，汝在鬼谷见了鬼谷子。」

「还从他那里，得到了一样东西。」

汝强压心中的紧张。

「陛下指的是……」

天子冷笑一声。

「《观心论》。」

「汝以为，朕不知道？」

汝心头一震。

果然——

天子的眼线，无处不在。

「陛下既然知道——」

汝直视天子的双眼。

「那陛下打算如何处置吾？」

天子沉默了片刻。

忽然，天子笑了。

「朕不打算处置汝。」

汝一愣。

「陛下……」

天子转身，踱步回到王座之上。

「朕要的，是汝的忠诚。」

「汝若愿意为朕效力——」

「朕可以既往不咎。」

「甚至——」

天子看着汝，目光锐利。

「可以让汝一人之下，万人之上。」`,background:"throne_room",choices:[{id:"ch_moru_005_n032_c1",text:"假意答应，暗中谋划",nextNode:"ch_moru_005_n034",effects:{flags:{serve_tianzi:!0}}},{id:"ch_moru_005_n032_c2",text:"断然拒绝！",nextNode:"ch_moru_005_n035",effects:{flags:{serve_tianzi:!1}}}]},{id:"ch_moru_005_n033",type:"dialogue",speaker:"祭酒",emotion:"normal",content:`汝瞪大了眼睛。

「祭酒大人？！」

「汝怎么……」

祭酒大人低声道。

「天子以为吾只是一介书生——」

「对吾看守并不严密。」

「吾趁夜逃出，连夜赶来咸阳。」

汝心头一震。

「祭酒大人……」

祭酒大人看着汝，目光复杂。

「汝……是令尊的孩子。」

「吾不能让汝死在这里。」

汝的眼眶微微泛红。

「大人……」

祭酒大人从袖中取出一套衣服。

「换上。」

「这是秦国士兵的服装。」

汝接过衣服，迅速换上。

「走。」

「吾带汝离开。」

祭酒大人拉着汝，快步向宫外走去。

月色之下，两道身影消失在夜色之中。

逃出生天！`,background:"palace_guest_quarters",nextNode:"ch_moru_005_n036"},{id:"ch_moru_005_n034",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝躬身行礼。

「陛下厚爱，臣……感激不尽。」

天子满意地点头。

「善。」

「汝既已归顺——」

「朕便封汝为客卿，留在朝中。」

汝心中冷笑。

留在朝中？

正好。

正好借机调查——

「影」的真相！

「臣……领旨。」

汝再次行礼。

天子大笑。

「好！好！好！」

「朕果然没有看错汝！」

「来人——」

「带孟卿下去歇息。」

「明日，朕为汝设宴接风！」

汝退出大殿。

心中，却在飞速盘算。

苏秦说得对。

不必亲自揭露天子的阴谋。

只需——

借刀杀人。

借列国之手，削弱天子的力量。

待天子势弱之日——

便是真相大白之时！`,background:"throne_room",nextNode:"ch_moru_005_n037"},{id:"ch_moru_005_n035",type:"dialogue",speaker:"汝",emotion:"angry",content:`「断然拒绝？」

汝直视天子的双眼。

「陛下可知，吾父是如何死的？」

天子脸色一变。

「汝……」

「吾父孟伯达，三十年前死于非命。」

汝的声音越来越冷。

「凶手——便是陛下。」

大殿之中，一片死寂。

天子死死盯着汝。

「汝……知道了？」

「是。」汝毫不退缩。「吾都知道了。」

「'影'。」

「陛下操控列国的工具。」

「吾父因发现这个秘密而被杀。」

「祭酒大人因守护这个秘密被捕。」

汝紧紧攥住双拳。

「陛下以为——」

「吾会为仇人效力？！」

天子的脸色阴沉得可怕。

「大胆！」

「来人——」

「将此狂徒拿下！」

「打入死牢！」`,background:"throne_room",nextNode:"ch_moru_005_n038"},{id:"ch_moru_005_n036",type:"narration",content:`死牢之中，阴暗潮湿。

汝披头散发，手足戴着镣铐，静静坐于角落。

大牢之外，士兵林立。

汝……已被打入死牢。

但汝的心中，并无恐惧。

只有……坚定。

令尊。

汝不会屈服的。

即使身死——

汝也要将真相传于天下！

「砰！」

牢门被推开。

一个身影走了进来。

是——天子。

汝抬头看向天子，神色不变。

「陛下亲自来送吾？」

天子沉默了片刻。

「汝……当真不怕死？」

汝冷笑一声。

「怕？」

「吾若怕死，当年便不会追查令尊之死。」

天子叹息一声。

「汝……和汝父一样。」

「固执。」

「倔强。」

汝直视天子。

「陛下既已来此——」

「何不与吾一谈？」`,background:"dungeon",nextNode:"ch_moru_005_n039"},{id:"ch_moru_005_n037",type:"narration",content:`夜深了。

汝独自坐于客房之中。

窗外，月光如水。

汝取出怀中的《观心论》，借着月光细读。

「观心之道，在于知人心……」

「人心如水，水可载舟，亦可覆舟……」

忽然——

窗外传来轻轻的叩击声。

汝心头一震，悄然走到窗边。

窗外，站着一个熟悉的身影。

是——苏秦！

「苏秦？！」

汝又惊又喜。

「汝怎么来了？」

苏秦低声道。

「吾听闻汝被带入宫中——」

「特来探望。」

「汝……没事吧？」

汝点头。

「吾没事。」

「但——」

「汝来得正好。」

「吾有一个计划。」

苏秦眼中闪过一丝好奇。

「什么计划？」`,background:"palace_guest_quarters",nextNode:"ch_moru_005_n040"},{id:"ch_moru_005_n038",type:"dialogue",speaker:"天子",emotion:"serious",content:`天子示意狱卒退下。

大殿之中，只剩汝与天子二人。

天子走到汝面前，神色复杂。

「汝父……当年是朕的挚友。」

汝心头一震。

「陛下……」

天子叹息一声。

「朕当年，确实做错了。」

「朕不该杀汝父。」

「朕……后悔了三十年。」

汝死死盯着天子。

「陛下后悔？」

「令尊死了。」

「祭酒大人被捕。」

「他们的命运——」

「谁来负责？！」

天子沉默了。

良久，天子开口。

「朕……愿意补偿。」

汝冷笑一声。

「补偿？」

「如何补偿？」

「让令尊复生？」

「让祭酒大人归来？」

天子摇头。

「朕……做不到。」

「但朕可以——」

「告诉汝真相。」

「全部的真相。」

汝心头一动。

「什么真相？」`,background:"dungeon",nextNode:"ch_moru_005_n041"},{id:"ch_moru_005_n039",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝低声道。

「汝先别急。」

「吾在朝中已初步站稳脚跟。」

「天子封吾为客卿——」

「表面上是对吾信任。」

「实则是想监视吾。」

苏秦若有所思。

「汝的意思是——」

「借天子之手——」

「传播《观心论》？」

汝点头。

「正是。」

「朝中必有不满天子之人。」

「吾若能找到他们——」

「便能借他们之手——」

「将《观心论》的理念传播出去。」

苏秦眼中闪过一丝赞许。

「汝……比吾想象的更聪明。」

汝微微一笑。

「这都是跟汝学的。」

苏秦摇头。

「不。」

「这是汝自己的天赋。」

「好好利用它。」

汝点头。

「吾会的。」`,background:"palace_guest_quarters",nextNode:"ch_moru_005_n042"},{id:"ch_moru_005_n040",type:"dialogue",speaker:"天子",emotion:"sad",content:`天子深吸一口气。

「汝父当年……发现了一个惊天的秘密。」

「一个关于'影'的秘密。」

汝心头一震。

「'影'……」

天子点头。

「'影'……是朕一手创建的。」

「朕用它来操控列国——」

「维持天下的平衡。」

汝冷笑。

「维持平衡？」

「分明是想要称霸天下！」

天子摇头。

「汝不懂。」

「若非朕的操控——」

「天下早已大乱。」

「列国之间的战争——」

「比朕的操控更加残酷。」

汝沉默了。

天子继续道。

「汝父当年想要揭穿这一切——」

「朕……不得不除掉他。」

「这是朕一生——」

「最后悔的决定。」

汝紧紧攥住拳头。

「所以——」

「汝现在告诉吾这些——」

「是想让吾原谅汝？」`,background:"dungeon",nextNode:"ch_moru_005_n043"},{id:"ch_moru_005_n041",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦沉吟片刻。

「汝的计划——」

「吾可以配合。」

「但吾有一个建议。」

汝看向苏秦。

「什么建议？」

苏秦低声道。

「汝不能只在朝中活动。」

「汝还需要——」

「在民间建立势力。」

汝若有所思。

「民间？」

苏秦点头。

「《观心论》的真正力量——」

「不在朝堂——」

「而在民间。」

「若能得到百姓的拥护——」

「汝便能真正与天子抗衡。」

汝点头。

「汝说得对。」

「那——」

「汝有什么具体的想法吗？」

苏秦微微一笑。

「汝听说过——」

「农家吗？」`,background:"palace_guest_quarters",nextNode:"ch_moru_005_n044"},{id:"ch_moru_005_n042",type:"dialogue",speaker:"天子",emotion:"serious",content:`天子摇头。

「朕不是为了得到汝的原谅。」

「朕只是——」

「想让汝知道真相。」

汝冷笑。

「真相？」

「汝杀了吾父——」

「这就是汝所谓的真相？」

天子沉默了。

良久，天子开口。

「汝若想为汝父报仇——」

「朕……可以给汝一个机会。」

汝心头一震。

「什么意思？」

天子直视汝的双眼。

「与朕合作。」

「朕老了——」

「朕需要一个人——」

「来继承朕的意志。」

「而汝——」

「是最合适的人选。」

汝瞪大了眼睛。

让汝……继承天子的意志？！`,background:"dungeon",nextNode:"ch_moru_005_n045"},{id:"ch_moru_005_n043",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`汝若有所思。

「农家……」

苏秦点头。

「农家擅长农耕——」

「与百姓生活息息相关。」

「若能得农家相助——」

「便能广布《观心论》于民间。」

汝沉吟片刻。

「那——」

「汝认识农家的人吗？」

苏秦微微一笑。

「汝觉得呢？」

「吾游说列国多年——」

「自然认识不少朋友。」

汝心中一喜。

「那——」

「汝能帮吾联络农家吗？」

苏秦点头。

「自然可以。」

「不过——」

「在此之前——」

「汝需要先完成一件事。」

汝看向苏秦。

「什么事？」

苏秦神色变得严肃。

「汝需要——」

「在朝中站稳脚跟。」

「只有站稳了——」

「才能为农家提供庇护。」

汝点头。

「吾明白了。」`,background:"palace_guest_quarters",nextNode:"ch_moru_005_n046"},{id:"ch_moru_005_n044",type:"narration",content:`【第五章·抉择 中段】

翌日清晨。

汝在朝堂之上，被正式封为客卿。

这个职位不高不低——

刚好能让汝接触到朝中的核心人物。

又不会让汝太过引人注目。

「谢陛下隆恩。」

汝躬身行礼。

天子微微点头。

「孟卿——」

「今日朕为汝设宴接风。」

「汝可要好好表现。」

汝心中冷笑。

设宴？

分明是想要试探汝。

汝倒要看看——

这朝堂之上——

究竟有多少人是天子的走狗——

又有多少人……心怀异志。

宴席之上，觥筹交错。

满朝文武，对汝客客气气。

但汝知道——

这些人的笑容背后——

不知藏着多少刀光剑影。`,background:"throne_room",nextNode:"ch_moru_005_n047"},{id:"ch_moru_005_n045",type:"narration",content:`死牢之中。

汝已被关押了三日。

这三日来——

汝经历了无数次审讯。

被威胁，被利诱，被拷打——

但汝始终没有屈服。

「汝……当真不说？」

审问者是一个面容阴冷的中年人。

汝冷笑。

「吾孟轲——」

「堂堂男儿——」

「岂会向汝等屈服？！」

那审问者冷笑。

「好。」

「汝很有骨气。」

「但——」

「吾倒要看看——」

「汝能撑到什么时候！」

言罢，彼一挥手。

「继续用刑！」

汝紧紧攥住拳头。

不。

吾不能死在这里。

还有太多事情要做——

还有太多人等着吾——

汝强撑着，不让自己昏过去。

就在此时——

牢门外忽然传来一阵骚动。

「什么人？！」

「有刺客——」

「快来人啊！」`,background:"dungeon",nextNode:"ch_moru_005_n048"},{id:"ch_moru_005_n046",type:"narration",content:`宴席过半。

忽然，一人起身，向汝走来。

那人身着华服，面容儒雅。

「孟大人——」

彼举杯道。

「久闻大名，如雷贯耳。」

「在下姓李，名斯——」

「现为客卿。」

汝心头一震。

李斯？！

历史上赫赫有名的李斯？！

「原来是李大人——」

汝举杯回敬。

「久仰久仰。」

李斯微微一笑。

「孟大人年纪轻轻——」

「便已名动天下。」

「在下……佩服。」

汝看着李斯，心中思索。

此人……是敌是友？

李斯似乎看穿了汝的心思。

「孟大人——」

彼压低声音。

「宴后，可否一叙？」

汝沉吟片刻。

「……好。」`,background:"throne_room",nextNode:"ch_moru_005_n049"},{id:"ch_moru_005_n047",type:"narration",content:`牢门被撞开。

一道身影冲了进来。

「孟轲！」

是——祭酒大人！

「祭酒大人？！」

汝瞪大了眼睛。

「汝怎么——」

祭酒大人挥剑砍断汝身上的镣铐。

「快走！」

「没有时间解释了！」

汝踉跄着站起来。

「但汝——」

祭酒大人一把拉住汝。

「吾来断后！」

「汝先走！」

汝看着祭酒大人，心中百感交集。

「大人……」

祭酒大人微微一笑。

「去吧。」

「汝是令尊的孩子——」

「汝……必须活着。」

汝紧紧攥住祭酒大人的手。

「吾……不会忘记汝的恩情。」

言罢，汝转身逃去。

身后，传来祭酒大人与士兵战斗的声音。

汝强忍着泪水，拼命奔跑。

不能回头。

回头就输了。

必须……活着！`,background:"dungeon",nextNode:"ch_moru_005_n050"},{id:"ch_moru_005_n048",type:"dialogue",speaker:"李斯",emotion:"normal",content:`宴后。

汝与李斯在一处偏殿相见。

李斯看着汝，神色严肃。

「孟大人——」

「汝可知，汝现在的处境？」

汝点头。

「略知一二。」

李斯低声道。

「汝被封为客卿——」

「表面上是天子信任汝——」

「实际上——」

「天子是在监视汝。」

汝心头一震。

「李大人何出此言？」

李斯叹息。

「因为——」

「当年令尊孟伯达——」

「也是被天子如此对待的。」

汝瞪大了眼睛。

「汝……认识先父？」

李斯点头。

「令尊——」

「是吾的恩师。」

汝看着李斯，心中翻涌。

原来如此……

李斯竟是令尊的弟子？！

「李大人——」

汝沉声道。

「汝……愿意帮吾吗？」

李斯沉默了片刻。

「这要看——」

「汝想要吾帮汝做什么。」`,background:"throne_room",nextNode:"ch_moru_005_n051"},{id:"ch_moru_005_n049",type:"narration",content:`汝随祭酒大人逃出王宫，连夜出城。

一路上，汝等昼伏夜出，小心翼翼。

终于，在三日后——

汝等来到了边境。

「过了这道关——」

祭酒大人长舒一口气。

「便是安全之地。」

汝回头望向咸阳的方向。

那里，是天子的都城。

也是——「影」的大本营。

「祭酒大人——」

汝沉声道。

「吾……不会放弃的。」

祭酒大人看着汝，目光复杂。

「汝打算怎么办？」

汝紧紧攥住怀中的《观心论》。

「继续传播《观心论》。」

「让天下人自己觉醒。」

「总有一天——」

「'影'的阴谋，将大白于天下！」

祭酒大人点头。

「好。」

「那便……分头行动吧。」

汝与祭酒大人相拥而别。

「后会有期！」

「愿汝——」

「一路顺风。」`,background:"border_checkpoint",nextNode:"ch_moru_005_n052"},{id:"ch_moru_005_n050",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「吾想让汝——」

「帮吾联络农家。」

李斯眉头一挑。

「农家？」

汝点头。

「《观心论》若想传播——」

「必须深入民间。」

「而农家——」

「正是连接朝廷与百姓的桥梁。」

李斯沉吟片刻。

「汝说得有理。」

「但——」

「农家之人，多隐于山林。」

「汝如何能找到他们？」

汝微微一笑。

「这个——」

「汝不必担心。」

「吾自有办法。」

李斯看着汝，目光中带着几分欣赏。

「孟大人果然不凡。」

「好——」

「吾帮汝。」

汝心中一喜。

「多谢李大人！」

李斯摆手。

「不必谢吾。」

「吾这么做——」

「不仅是为了汝——」

「更是为了令尊的遗志。」`,background:"throne_room",nextNode:"ch_moru_005_n053"},{id:"ch_moru_005_n051",type:"narration",content:`汝与祭酒大人分头行动。

祭酒大人按照之前的约定，前往列国传播《观心论》。

而汝——

则踏上了返回稷下的道路。

一路上，汝风餐露宿，日夜兼程。

每到一处，汝都会停留数日——

向当地的学者传播《观心论》的理念。

渐渐地——

汝的名声越来越大。

越来越多的人知道了孟轲这个名字。

知道了《观心论》这本书。

知道了——

那个敢于对抗天子的勇士。

这一日——

汝终于来到了齐国边境。

再往前——

便是稷下学宫所在之地。

汝立于高山之巅，望着远方。

稷下——

吾回来了！`,background:"mountain_path",nextNode:"ch_moru_005_n054"},{id:"ch_moru_005_n052",type:"dialogue",speaker:"李斯",emotion:"normal",content:`李斯取出一封密信。

「这是吾写给农家的引荐信。」

「汝拿着它——」

「去找一个叫'许行'的人。」

汝接过密信。

「许行？」

李斯点头。

「他是农家的领袖。」

「为人正直——」

「与令尊也有几分交情。」

「若汝能找到他——」

「便能得到农家的支持。」

汝将密信收入怀中。

「多谢李大人。」

李斯摆手。

「不必言谢。」

「汝只需记住——」

「无论发生什么——」

「都不要忘记自己的初心。」

「《观心论》的真正价值——」

「在于泽被苍生。」

「而非用于争权夺利。」

汝点头。

「吾……记住了。」`,background:"throne_room",nextNode:"ch_moru_005_n055"},{id:"ch_moru_005_n053",type:"narration",content:`正当汝准备继续前行时——

身后忽然传来急促的马蹄声。

「孟轲！汝等等！」

汝回头——

只见数骑快马疾驰而来。

为首之人，竟是——颜回！

「颜回学长？！」

汝又惊又喜。

「汝怎么来了？」

颜回翻身下马，气喘吁吁。

「汝……汝可算回来了！」

「出大事了！」

汝心头一沉。

「什么事？」

颜回深吸一口气。

「祭酒大人——」

「被天子的人抓走了！」

汝如遭雷击。

「什么？！」

「他们……他们说——」

「祭酒大人私通外国——」

「图谋不轨！」

汝紧紧攥住拳头。

「怎么会……」

「祭酒大人明明——」

「明明已经逃出去了啊……」`,background:"mountain_path",nextNode:"ch_moru_005_n056"},{id:"ch_moru_005_n054",type:"narration",content:`汝愣住了。

「等等——」

「祭酒大人不是逃出去了吗？」

颜回摇头。

「汝不知道——」

「祭酒大人为了救汝——」

「主动回去自首了。」

汝瞪大了眼睛。

「什么？！」

「彼说——」

「若汝被押入死牢——」

「一切都完了。」

「唯有彼回去顶罪——」

「才能为汝争取时间。」

汝紧紧攥住拳头。

「所以——」

「祭酒大人是为了救吾——」

「才被……」

颜回点头。

「彼……被捕了。」

「被押送回咸阳。」

「若吾等不做些什么——」

「祭酒大人必死无疑！」

汝的眼眶微微泛红。

「祭酒大人……」

汝低声呢喃。

「汝为何要……」

「为何要为吾……」

「做到这个地步……」`,background:"mountain_path",nextNode:"ch_moru_005_n057"},{id:"ch_moru_005_n055",type:"dialogue",speaker:"颜回",emotion:"serious",content:`汝深吸一口气，压下心中的悲痛。

「颜回学长——」

「吾必须回去救祭酒大人。」

颜回摇头。

「汝疯了吗？」

「汝若回去——」

「便是自投罗网！」

汝看着颜回。

「那汝觉得——」

「吾该怎么办？」

「眼睁睁看着祭酒大人去死？」

「吾做不到！」

颜回沉默了。

良久，颜回开口。

「汝若执意要救——」

「吾……与汝同行。」

汝看着颜回。

「学长……」

颜回拍了拍汝的肩膀。

「祭酒大人——」

「也是吾的恩师。」

「汝以为——」

「吾会袖手旁观吗？」

汝紧紧握住颜回的手。

「多谢。」

颜回微微一笑。

「走吧。」

「时间不多了。」`,background:"mountain_path",nextNode:"ch_moru_005_n058"},{id:"ch_moru_005_n056",type:"narration",content:`正当汝准备动身时——

一道熟悉的身影出现在山道上。

是——苏秦！

「苏秦？！」

汝又惊又喜。

「汝怎么在这里？」

苏秦快步走来。

「吾收到消息——」

「祭酒大人被捕了。」

「特来与汝汇合。」

汝看向苏秦。

「苏秦——」

「吾想回去救祭酒大人。」

苏秦沉默了片刻。

「汝想好了？」

「想好了。」

「即使前面是龙潭虎穴——」

「吾也要去。」

苏秦看着汝，目光中带着几分赞许。

「好。」

「那吾便与汝同行。」

「不愧是伯达之子——」

「那股……明知山有虎，偏向虎山行的气魄——」

「果然与汝父一模一样。」`,background:"mountain_path",nextNode:"ch_moru_005_n059"},{id:"ch_moru_005_n057",type:"narration",content:`三人结伴，日夜兼程。

终于，在五日后——

汝等来到了咸阳城外。

「到了。」

汝望着远处的城墙，心中一片复杂。

上一次来这里——

汝是作为天子的座上宾。

而这一次——

汝却是来救人的。

「怎么办？」颜回低声道。

「强攻肯定不行——」

「我们三个人——」

「怎么可能打得过整个秦军？」

汝沉吟片刻。

「不需要强攻。」

「吾有一个办法。」

苏秦看向汝。

「什么办法？」

汝微微一笑。

「借力。」

「借力？」

「不错。」

「汝还记得——」

「李斯给吾的那封密信吗？」

苏秦眼前一亮。

「汝是说——」

「找农家帮忙？」

汝点头。

「农家在咸阳——」

「必有眼线。」

「若能借他们之力——」

「或可救出祭酒大人。」`,background:"capital_gates",nextNode:"ch_moru_005_n058"},{id:"ch_moru_005_n058",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝取出李斯给的密信。

「苏秦——」

「汝认识农家的人吗？」

苏秦接过密信，看了看。

「许行？」

「吾听说过此人。」

「据说是农家的领袖——」

「为人正直，在农家颇有威望。」

汝点头。

「那便好。」

「吾等需要找到他——」

「请他帮忙。」

苏秦沉吟片刻。

「许行此人——」

「不太好找。」

「他行踪不定——」

「常年在山林中隐居。」

汝皱眉。

「那该如何是好？」

苏秦微微一笑。

「吾虽找不到他——」

「但——」

「有人能找到。」

汝看向苏秦。

「谁？」

苏秦微微一笑。

「屈原。」`,background:"capital_gates",nextNode:"ch_moru_005_n059"},{id:"ch_moru_005_n059",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝眼前一亮。

「屈原？」

苏秦点头。

「不错。」

「屈原与许行——」

「有几分交情。」

「若能找到屈原——」

「便能通过他找到许行。」

汝若有所思。

「屈原……在哪里？」

苏秦沉吟片刻。

「据吾所知——」

「屈原如今被楚王疏远——」

「隐居于汨罗江畔。」

汝看向苏秦。

「那吾等——」

「是先去找屈原——」

「还是先想办法救祭酒大人？」

这是一个艰难的选择。

若先救祭酒大人——

时间紧迫，可能来不及。

若先找屈原——

或许能找到农家相助——

但又怕错过救人的时机。

汝陷入了沉思。`,background:"capital_gates",choices:[{id:"ch_moru_005_n059_c1",text:"先去找屈原，借农家之力",nextNode:"ch_moru_005_n060",effects:{flags:{save_strategy:"slow"}}},{id:"ch_moru_005_n059_c2",text:"先潜入咸阳，想办法救祭酒大人",nextNode:"ch_moru_005_n061",effects:{flags:{save_strategy:"fast"}}}]},{id:"ch_moru_005_n060",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦沉吟片刻。

「吾觉得——」

「先去找屈原更稳妥。」

「咸阳城防森严——」

「汝我三人贸然闯入——」

「无异于以卵击石。」

「若能找到农家相助——」

「便能大大增加胜算。」

颜回也点头赞同。

「吾同意苏秦的看法。」

「汝觉得呢？」

汝沉默了片刻。

苏秦和颜回说的都有道理。

但——

时间不等人。

祭酒大人每在牢中多待一刻——

便多一分危险。

「吾……」

汝陷入了两难。

是该冒险直接救人——

还是稳妥地去找帮手？`,background:"capital_gates",nextNode:"ch_moru_005_n061"},{id:"ch_moru_005_n061",type:"narration",content:`【第五章·抉择 完】

---

汝立于高山之巅，望着远方。

天下之大，汝该何去何从？

是联合列国，讨伐天子？

是传播《观心论》，唤醒人心？

还是……

汝紧紧攥住怀中的竹简。

无论前路如何——

汝都不会退缩。

令尊的遗志，汝将继承。

「影」的阴谋，汝将揭露。

《观心论》的真谛，汝将传于天下！

这是一个漫长的旅程。

也是一个……抉择的开始。

---

【线索整理】

一、天子是「影」的首领

二、祭酒大人已被救出（若选择答应路线）或被捕（若选择拒绝路线）

三、《观心论》已在列国传播

四、汝已踏上游说列国的道路

五、天子……或许并非不可动摇

六、农家许行或成为汝的盟友

七、屈原隐居于汨罗江畔

---

【下一步】

汝将前往哪一国？

齐国？楚国？农家？

每一国，每一个人——

都将带来不同的机遇与挑战。

而汝的选择——

将决定天下的未来。

---

【稷下学宫·问道百家】

【第五章·抉择 终】

【敬请期待 第六章·纵横】

---`,background:"mountain_peak",nextNode:"ending_ch_moru_005_default"},{id:"ending_ch_moru_005_default",type:"ending",content:`【存档点】游戏已自动保存

---

汝立于高山之巅，望着远方。

天下之大，汝该何去何从？

无论前路如何——汝都不会退缩。

这是一个漫长的旅程，也是一个……抉择的开始。`,background:"mountain_peak"}],Yr=[{id:"ch_moru_006_n001",type:"narration",content:`【第六章·纵横】

离开咸阳后的第三个月。

深秋时节，黄叶纷飞。

汝踏上了前往齐国的道路。

三个月来，汝走遍了三晋之地。

在赵国，汝与平原君论道三日。

平原君赞汝有「帝王之佐」之才，临别时赠汝玉璧一枚：「他日若有用赵之处，持此璧来见。」

在韩国，汝向韩非子请教法家精髓。

韩非子临别时赠汝一言：「法者，因时而变。治世不一道，便国不法古。」汝将这句话铭记于心。

在魏国，汝与信陵君畅谈天下大势。

信陵君叹道：「若早遇汝，吾何至于窃符救赵？若汝早来，吾之命运，或将不同。」

每一次论辩，汝都在传播《观心论》的理念。

每一次分别，汝都在各国埋下觉醒的种子。

而今日——

汝终于来到了齐国。

稷下学宫，就在眼前。

那是汝梦开始的地方。

也是——汝事业的新起点。

汝立于学宫门外，望着那熟悉的飞檐翘角。

心中，思绪万千。

上一次离开这里时，汝还是个初出茅庐的少年。

而今日归来——

汝已是背负血仇、胸怀大志之人。

汝深吸一口气。

回来了。

吾……回来了。

学宫的大门，依旧是那扇朱红色的大门。

门上的铜环，依旧是那对古朴的铜环。

一切都还是汝记忆中的模样。

只是——

门前的守卫，换了新人。

汝的衣袖，在秋风中轻轻飘动。

怀中的《观心论》，依旧是汝最珍贵的东西。`,background:"academy_gate_autumn",nextNode:"ch_moru_006_n002"},{id:"ch_moru_006_n002",type:"narration",content:`学宫的大门，依旧是那扇朱红色的大门。

门上的铜环，依旧是那对古朴的铜环。

只是——

门前的守卫，换了新人。

汝上前，递上令牌。

「在下孟轲，稷下学子，特来学宫报到。」

那守卫接过令牌，仔细端详。

忽然，彼神色一变。

「孟轲？！」

彼的声音有些尖锐，「汝……汝还敢回来？！」

汝眉头一皱。

「吾为何不敢回来？」

那守卫左右看了看，压低声音。

「汝不知道？汝被通缉了！」

「通缉？」汝心头一震，「谁通缉吾？」

「郑沩大人！新任祭酒大人！」

「彼说汝是'异端分子'，与鬼谷子有勾结！」

「还说什么……什么'散布邪说，蛊惑人心'！」

汝紧紧攥住拳头。

郑沩……

果然，吾来晚了一步。

汝面上不动声色。

「多谢告知。」

言罢，汝转身离去。

看来——

吾不能光明正大地进入学宫了。

汝走在街上，心中思绪万千。

郑沩把持了学宫。

太子被软禁。

汝的处境——

比汝想象的更加危险。

汝必须找个人帮忙。

颜回学长——

或许能帮汝。

汝记得，当年做学子时，颜回学长待汝如兄弟。

若彼还在学宫——

汝或许能找到彼。`,background:"academy_gate",choices:[{id:"ch_moru_006_n002_c1",text:"找颜回帮忙，从侧门潜入学宫",nextNode:"ch_moru_006_n003",effects:{flags:{entry_method:"secret"}}},{id:"ch_moru_006_n002_c2",text:"先在城外打听情况，了解学宫现状",nextNode:"ch_moru_006_n004",effects:{flags:{entry_method:"recon"}}},{id:"ch_moru_006_n002_c3",text:"直接去找太子建",nextNode:"ch_moru_006_n005",effects:{flags:{entry_method:"prince"}}}]},{id:"ch_moru_006_n003",type:"narration",content:`汝绕到学宫后山。

这里有一条小路，通往学宫后院。

是汝当年做学子时，与同窗们偷偷溜出去喝酒时发现的。

没想到，今日竟派上了用场。

汝沿着小路前行。

月色朦胧，树叶沙沙作响。

汝的脚步很轻，生怕被人发现。

忽然——

一道熟悉的声音在黑暗中响起。

「孟轲？」

汝心头一震。

这声音——

是颜回！

汝循声望去，只见一道身影从树后走出。

那人身着儒服，面容清癯，气质儒雅。

正是颜回！

「学长！」汝心头一喜。

颜回快步走来，上下打量汝。

「果然是汝！」

「吾听说汝被通缉了，还以为汝不会回来！」

汝苦笑。

「吾……不得不回来。」

颜回叹息一声，神色黯然。

「汝……来晚了。」

「祭酒大人被捕之后，学宫就变了天。」

「郑沩……那厮仗着天子的势，在学宫中作威作福。」

「与鬼谷子有往来者，或被逐出学宫，或被下狱问罪。」

汝心头一沉。

「太子建呢？彼可在学宫？」

颜回摇头，神色凝重。

「太子殿下……已被软禁于东宫。」

「郑沩那厮向齐王进谗言，说太子与汝勾结，图谋不轨。」

「齐王虽不信，却也不敢明着反对。」

汝紧紧攥住拳头。

郑沩……

汝欺人太甚！

「学长，」汝沉声道，「太子殿下现在如何？」

颜回看着汝，目光中带着几分担忧。

「太子殿下虽被软禁，但彼并未消沉。」

「彼一直在等待机会。」

「等待——汝的归来。」`,background:"academy_back_path_night",nextNode:"ch_moru_006_n006"},{id:"ch_moru_006_n004",type:"narration",content:`汝在城外找了一家客栈住下。

然后四处打听学宫的消息。

在茶馆里，汝听到了各种传言。

「听说了吗？郑沩大人下令，清查学宫中的'异端分子'！」

「什么是'异端分子'？」

「谁知道呢。大概是与鬼谷子有往来的人吧。」

「唉，祭酒大人被抓之后，学宫就变了天了……」

「还有，太子殿下也被软禁了！」

「什么？太子殿下？彼不是齐王的继承人吗？」

「谁知道呢。反正郑沩那厮权势滔天，谁敢得罪彼？」

汝听着这些议论，心中一片冰凉。

学宫变了天。

太子被软禁。

郑沩一手遮天。

汝……来晚了一步。

正当汝沉思之际——

一道身影在汝对面坐下。

汝抬头——

竟是颜回！

「学长！」汝心头一震，「汝怎么——」

颜回压低声音，神色紧张。

「汝怎么在这里？这里不安全！」

「郑沩的眼线遍布全城，汝若被发现——」

汝看着颜回。

「学长，吾必须见太子殿下。」

颜回沉吟片刻。

「太子殿下被软禁于东宫，外人难以接近。」

「但——」

颜回压低声音。

「吾可以帮汝。」

汝心头一震。

「学长——」

「吾找汝找得好苦。」

「太子殿下派人四处寻汝——」

「终于打听到汝在城外。」

「汝……快跟吾走！」`,background:"teahouse",nextNode:"ch_moru_006_n006"},{id:"ch_moru_006_n005",type:"narration",content:`汝决定直接去找太子建。

汝知道这是一步险棋。

但汝没有时间了。

汝悄悄来到东宫外。

东宫外，侍卫林立。

汝根本无法接近。

汝正发愁时——

忽然，一只手拍了拍汝的肩膀。

汝大惊，回头一看——

竟是颜回！

「学长！」汝又惊又喜。

颜回压低声音。

「汝怎么来这里了？这里危险！」

「郑沩的眼线遍布东宫四周，汝若被发现——」

汝看着颜回。

「学长，吾必须见太子殿下。」

颜回沉吟片刻。

「太子殿下被软禁，外人难以接近。」

「但——」

颜回看着汝，目光坚定。

「吾可以帮汝。」

「吾与东宫的侍卫长有旧。」

「汝跟吾来。」

汝心头一震。

「多谢学长！」

颜回摇头。

「不必谢吾。」

「太子殿下一直在等汝。」

「汝快跟吾来。」`,background:"prince_palace_exterior",nextNode:"ch_moru_006_n006"},{id:"ch_moru_006_n006",type:"dialogue",speaker:"颜回",emotion:"worried",content:`颜回拉着汝，匆匆离开茶馆。

在一处僻静的小巷中，颜回停下脚步。

「孟轲，汝可知学宫现在是什么情况？」

汝点头。

「吾听到了一些。」

「郑沩把持学宫，太子被软禁……」

颜回叹息一声，神色黯然。

「岂止如此。」

「郑沩到任之后，大肆清洗。」

「与鬼谷子有往来者，或被逐出学宫，或被下狱问罪。」

「学宫中的学子，人心惶惶。」

「许多人都跑了。」

汝心头一沉。

「那……学长为何还在此处？」

颜回苦笑。

「吾被列为'观察对象'。」

「他们没有证据，不好直接动手。」

「但吾知道——」

颜回看着汝，目光中带着担忧。

「他们一直在监视吾。」

汝沉吟片刻。

「太子殿下……如何了？」

颜回神色一亮。

「太子殿下虽被软禁，但彼并未放弃。」

「彼一直在等待机会。」

「等待——汝的归来。」

汝心头一震。

「太子殿下……在等吾？」

颜回点头。

「不错。」

「太子殿下说——」

「'孟轲此人，有勇有谋，必能成大事。'」

「'汝若见到彼，告诉彼——'」

「'本宫在东宫，等彼。'」

汝沉默了。

太子建……

汝与彼不过数面之缘。

彼竟对汝如此信任。

「学长，」汝沉声道，「吾想见太子殿下。」`,background:"alley",nextNode:"ch_moru_006_n007"},{id:"ch_moru_006_n007",type:"dialogue",speaker:"颜回",emotion:"normal",content:`颜回点头。

「吾正为此而来。」

「太子殿下料到汝会回来——」

「特意派吾来接汝。」

汝看着颜回。

「郑沩……不会轻易放过吾。」

「汝带吾去见太子——」

「不怕被郑沩发现？」

颜回微微一笑。

「汝以为，吾在学宫中这么多年——」

「会没有几个心腹？」

「东宫的侍卫长，是吾的同乡。」

「彼对郑沩早有不满。」

「吾已经打点好了一切。」

汝心头一暖。

「学长……还是那个学长。」

颜回拍了拍汝的肩膀。

「走吧。」

「太子殿下……等着汝呢。」

汝点头。

「多谢学长。」

颜回摇头。

「不必谢。」

「你我同窗多年——」

「这是吾应该做的。」

言罢，汝随颜回离去。

夜色中，汝与颜回穿街过巷。

终于来到一处隐蔽的侧门。

颜回敲了三下门。

门开了。

汝进去——

竟是东宫的后院！`,background:"alley",nextNode:"ch_moru_006_n008"},{id:"ch_moru_006_n008",type:"narration",content:`汝随颜回穿过小巷，七拐八弯。

终于来到一处隐蔽的侧门。

颜回敲了三下门。

门开了。

汝进去——

竟是东宫的后院！

「这边走。」

颜回带着汝，穿过回廊。

月光如水，洒在青石板路上。

一路上，汝看到许多侍卫。

但他们似乎都认识颜回，并未阻拦。

汝心中暗暗感激。

颜回学长——

在学宫中经营多年。

果然有些人脉。

终于——

颜回在一扇门前停下。

「到了。」

汝深吸一口气。

门开了。

里面坐着的，正是太子建。

彼年约二十许，眉宇间透着一股英气。

只是眉宇间，似乎多了几分憔悴。

太子建一见汝——

便站起身。

「孟轲！」

「汝终于来了！」

汝躬身行礼。

「太子殿下。」

太子建快步上前，扶住汝的手臂。

「免礼免礼！」

「此处只有吾与汝，不必多礼。」

汝起身，打量着太子建。

数月不见——

彼似乎瘦了些，也憔悴了些。

看来，这段日子——

彼过得并不好。

太子建拉着汝坐下。

「孟轲，汝可知道——」

「汝离开之后，发生了多少事？」`,background:"prince_chamber",nextNode:"ch_moru_006_n009"},{id:"ch_moru_006_n009",type:"dialogue",speaker:"太子建",emotion:"serious",content:`太子建看着汝，目光中带着几分期许。

「孟轲，汝此番回来——」

「可有什么打算？」

汝沉吟片刻。

「吾……想见齐王。」

太子建眉头一挑。

「见父王？」

「汝想说服父王——」

「让汝主持大局？」

汝点头。

「不错。」

「郑沩之所以如此嚣张——」

「是因为彼有天子撑腰。」

「若齐王能站在吾这一边——」

「郑沩便不足为惧。」

太子建沉默了片刻。

「汝想得……太简单了。」

汝心头一震。

「殿下的意思是——」

太子建叹息一声。

「父王……不是那么容易被说服的。」

「彼虽有雄心——」

「却也顾忌天子的势力。」

「若汝想说服彼——」

「必须拿出足够的筹码。」

汝紧紧攥住拳头。

筹码……

汝有什么筹码？`,background:"prince_chamber",nextNode:"ch_moru_006_n010"},{id:"ch_moru_006_n010",type:"dialogue",speaker:"太子建",emotion:"normal",content:`太子建看着汝，目光深邃。

「孟轲，汝有什么——」

「是郑沩没有的？」

汝沉思片刻。

「吾有《观心论》。」

太子建眼中闪过一丝光芒。

「《观心论》……」

「鬼谷子传给汝的那本书？」

汝点头。

「正是。」

太子建沉吟片刻。

「此书……有何特别之处？」

汝沉声道。

「此书蕴含洞察人心之奥秘。」

「若能广泛传播——」

「必能动摇天子的统治学识。」

太子建眼前一亮。

「汝的意思是——」

「用《观心论》——」

「说服父王？」

汝点头。

「正是。」

「齐王若是有志于反抗天子——」

「必会对《观心论》感兴趣。」

太子建沉默了。

良久——

彼开口了。

「好。」

「吾帮汝。」

「但——」

汝看着彼。

「但什么？」

太子建的目光变得锐利。

「汝必须答应吾一件事。」

「何事？」

「若汝说服了父王——」

「汝必须——」

「全力助吾！」`,background:"prince_chamber",choices:[{id:"ch_moru_006_n010_c1",text:"吾答应汝！",nextNode:"ch_moru_006_n011",effects:{flags:{alliance:"prince"}}},{id:"ch_moru_006_n010_c2",text:"吾需要先见齐王，再谈条件",nextNode:"ch_moru_006_n012",effects:{flags:{alliance:"conditional"}}}]},{id:"ch_moru_006_n011",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝直视太子建的双眼。

「吾答应汝！」

太子建脸上露出笑容。

「好！」

「汝果然是爽快人！」

彼起身，走到汝面前。

「本宫没看错汝！」

汝也站起身。

「太子殿下——」

「吾孟轲虽是一介布衣——」

「却也知道知恩图报。」

「殿下对吾有知遇之恩——」

「吾必当涌泉相报！」

太子建拍了拍汝的肩膀。

「好！」

「本宫信汝！」

「那便——」

「明日，本宫带汝入宫面圣！」

汝心头一震。

「明日？」

「这么快？」

太子建微微一笑。

「夜长梦多。」

「郑沩的眼线遍布全城——」

「若汝在城中待得太久——」

「迟早会被彼发现。」

汝点头。

「殿下说得是。」

「那便——」

「明日见！」

太子建点头。

「明日见！」

言罢，汝转身离去。

心中，却思绪万千。

明日——

将是决定命运的一天。`,background:"prince_chamber",nextNode:"ch_moru_006_n013"},{id:"ch_moru_006_n012",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉吟片刻。

「太子殿下——」

「吾需要先见齐王，再谈条件。」

太子建眉头一皱。

「汝这是何意？」

「汝不信任本宫？」

汝摇头。

「非也。」

「吾只是觉得——」

「此事事关重大，不可草率。」

「吾需要先了解齐王的态度——」

「再做决定。」

太子建沉默了。

良久——

彼叹息一声。

「也罢。」

「汝说得有道理。」

「此事确实不能草率。」

汝拱手。

「多谢殿下体谅。」

太子建摆手。

「本宫虽有些失望——」

「却也理解汝的顾虑。」

「好。」

「本宫帮汝安排。」

「但——」

汝看着彼。

「但什么？」

太子建的目光变得锐利。

「若汝说服了父王——」

「本宫希望汝——」

「不要忘记今日之言。」

汝点头。

「吾不会忘。」

太子建微微一笑。

「那便好。」

「明日——」

「本宫带汝入宫！」`,background:"prince_chamber",nextNode:"ch_moru_006_n013"},{id:"ch_moru_006_n013",type:"narration",content:`翌日。

清晨。

天边刚刚泛白。

太子建派人来接汝。

汝换了一身干净的儒服。

仔细整理了衣冠。

深吸一口气。

跟随侍从，进入王宫。

一路上，汝见到许多侍卫。

他们神色严肃，目光警觉。

铠甲在晨光中闪闪发亮。

城门、宫门、殿门——

一道道关卡，一次次盘查。

汝的神经紧绷。

终于——

汝被带到了御书房前。

「太子殿下在里面等汝。」

侍从低声道。

「大王也在。」

汝深吸一口气。

齐王……

汝即将面对的——

是整个齐国最有权势的人。

汝定了定神。

推门而入。

御书房中。

齐王田辟疆端坐于案几之后。

彼年约四旬，面容威严，气势沉稳。

虽不如天子那般高高在上——

却自有一股不怒自威的气势。

太子建站在一旁，向汝微微点头。

汝上前。

「臣孟轲——」

躬身行礼。

「叩见大王。」

齐王抬眼看向汝。

目光如炬。

似乎要将汝看穿。

良久——

彼开口了。

「孟轲——」

「汝可知罪？」

声音不大。

却如雷霆万钧。

压在汝心头。`,background:"throne_room",nextNode:"ch_moru_006_n014"},{id:"ch_moru_006_n014",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝心头一震。

知罪？

汝犯了什么罪？

汝面上不动声色。

「臣……不知大王所指何事。」

齐王冷笑一声。

「汝不知？」

「汝私自离开学宫，数月不归——」

「此乃违反学规之罪。」

「汝与鬼谷子有往来——」

「被郑沩列为'异端分子'——」

「此乃思想犯上之罪。」

「汝在咸阳当面质问天子——」

「此乃大不敬之罪。」

「三罪并罚——」

齐王的目光变得锐利。

「汝……该当何罪？」

御书房中，一片寂静。

太子建站在一旁，神色紧张。

汝沉默了。

汝知道——

这是齐王的下马威。

汝必须应对。

但——

该如何应对？

汝紧紧攥住拳头。

不。

汝不能退缩。

汝抬起头——

直视齐王的双眼。

「大王——」

「臣确有罪。」

齐王眉头一挑。

「哦？」

「但——」

汝的声音变得坚定。

「臣之罪——」

「不是死罪！」`,background:"throne_room",nextNode:"ch_moru_006_n015"},{id:"ch_moru_006_n015",type:"dialogue",speaker:"齐王",emotion:"interested",content:`齐王眉头一挑。

「哦？」

「汝之罪不是死罪？」

「那汝倒说说——」

「汝犯了何罪，却不是死罪？」

汝深吸一口气。

「臣犯了思想犯上之罪——」

「因臣所思想者，乃是天下苍生。」

「臣犯了私自外出之罪——」

「因臣外出，是为求道，不是为非作歹。」

「臣犯了当面质问天子之罪——」

「因臣质问者，乃是弑君之贼，不是天下共主！」

此言一出，满堂皆惊。

太子建神色微变。

齐王却不动声色。

「弑君之贼？」

「汝是说——」

「天子是弑君之贼？」

汝点头。

「不错！」

「三十年前——」

「先父孟伯达，揭露'影'的阴谋——」

「被天子以'谋反'之名处死！」

「然先父所揭露的——」

「乃是天子的滔天大罪！」

「天子弑君——」

「嫁祸于人——」

「建立'影'组织——」

「以之操控列国！」

汝从怀中取出《观心论》。

「大王——」

「这是先父用生命换来的真理。」

「臣——」

「愿将此书献给大王！」

汝双手捧起竹简。

呈到齐王面前。`,background:"throne_room",nextNode:"ch_moru_006_n016"},{id:"ch_moru_006_n016",type:"dialogue",speaker:"齐王",emotion:"interested",content:`齐王接过《观心论》，仔细端详。

「《观心论》……」

彼喃喃道。

「久闻此书之名。」

「据说其中蕴含洞察人心之奥秘。」

「今日一见——」

「果然……不凡。」

齐王翻开竹简，一字一句地读着。

御书房中，一片寂静。

汝注视着齐王的表情。

彼时而眉头紧锁——

时而微微点头——

时而又陷入沉思。

似乎——

被书中的内容所吸引。

汝心中暗暗松了口气。

有戏。

良久——

齐王合上竹简。

「孟轲——」

「汝父当年——」

「也是用此书来见朕的吗？」

汝心头一震。

「大王……认识先父？」

齐王点头，神色有些复杂。

「何止认识。」

「汝父——」

「是朕当年的同窗。」

「朕与汝父、屈原、秦冉——」

「并称'稷下四杰'。」

汝瞪大了眼睛。

「大王——」

「汝与先父是同窗？！」

齐王点头。

「不错。」

「汝父是朕最好的朋友。」

「可惜——」

齐王的神色黯淡下来。

「彼死得太早了。」

汝紧紧攥住拳头。

原来——

齐王与汝父——

竟有如此渊源！`,background:"throne_room",nextNode:"ch_moru_006_n017"},{id:"ch_moru_006_n017",type:"dialogue",speaker:"齐王",emotion:"sad",content:`齐王看着汝，目光中带着几分复杂。

「汝——」

「长得真像汝父。」

汝心头一震。

「大王……」

齐王叹息一声。

「汝父当年——」

「也是这般固执。」

「也是这般……不知变通。」

「朕曾劝彼——」

「不要去揭露天子的阴谋。」

「彼不听。」

「朕又劝彼——」

「不要去鬼谷子那里。」

「彼……还是不听。」

齐王的目光变得悠远。

「最后——」

「彼死在朕的眼前。」

「朕……什么都做不了。」

汝沉默了。

原来——

齐王与汝父的友谊——

是如此深厚。

「大王——」

汝沉声道。

「先父之死——」

「不是大王的错。」

「是天子——」

「是'影'——」

「是这世道——」

「逼死了先父！」

汝的目光变得坚定。

「但臣——」

「不会重蹈先父的覆辙！」

「臣会——」

「比先父更聪明——」

「更隐忍——」

「更有谋略！」`,background:"throne_room",nextNode:"ch_moru_006_n018"},{id:"ch_moru_006_n018",type:"dialogue",speaker:"齐王",emotion:"serious",content:`齐王看着汝，目光中多了几分欣赏。

「好。」

「汝比汝父——」

「多了几分沉稳。」

汝躬身。

「大王谬赞。」

齐王摆了摆手。

「朕不是谬赞。」

「朕是认真的。」

「汝父当年——」

「有勇无谋。」

「而汝——」

「有勇有谋。」

汝心头一震。

齐王继续道。

「朕这些年——」

「一直在等待一个机会。」

「一个——」

「能帮朕打破枷锁的机会。」

汝直视齐王。

「大王——」

「汝想要这个机会吗？」

齐王微微一笑。

「朕想知道——」

「汝能给朕什么？」

汝沉声道。

「臣能给大王的——」

「有三样东西。」

齐王眉头一挑。

「哦？」

「哪三样？」

汝伸出三根手指。

「第一——《观心论》。」

「此书可洞察人心，唤醒民众。」

「第二——臣在列国的关系。」

「赵国平原君、韩国韩非子、魏国信陵君——」

「皆是臣的至交。」

「第三——」

汝的目光变得锐利。

「臣的智慧与勇气！」`,background:"throne_room",nextNode:"ch_moru_006_n019"},{id:"ch_moru_006_n019",type:"dialogue",speaker:"齐王",emotion:"happy",content:`齐王放声大笑。

「好！」

「好一个'智慧与勇气'！」

彼起身，走到汝面前。

「孟轲——」

「汝果然是汝父之子！」

「有胆识！有谋略！」

「朕……喜欢！」

汝躬身。

「大王——」

「那臣的请求——」

齐王摆手打断汝。

「朕知道了。」

「汝想借齐国之力——」

「传播《观心论》——」

「揭露'影'的阴谋——」

「对抗天子！」

汝点头。

「正是。」

齐王沉默了片刻。

「汝可知——」

「这意味着什么？」

汝直视齐王。

「意味着——」

「与天子为敌。」

「意味着——」

「天下皆反。」

「但——」

汝的声音变得坚定。

「臣不怕。」

「先父用生命守护的真相——」

「臣必继承到底！」

齐王看着汝，目光深邃。

良久——

彼开口了。

「好。」

「朕——」

「答应汝！」`,background:"throne_room",nextNode:"ch_moru_006_n020"},{id:"ch_moru_006_n020",type:"narration",content:`汝心头狂喜。

成功了！

齐王——答应了！

汝想要跪下谢恩。

齐王却扶住汝的手臂。

「不必多礼。」

「朕答应汝——」

「自是因为朕也有私心。」

汝心头一震。

「大王的私心是——」

齐王冷笑一声。

「朕不甘心。」

「朕堂堂齐王——」

「却要受制于天子。」

「朕的先祖——」

「是太公望之后。」

「齐国——」

「曾是天下强国。」

「而如今——」

齐王的目光变得锐利。

「朕却要蜷缩在天子脚下——」

「做一个傀儡！」

「朕——」

「不甘心！」

汝紧紧攥住拳头。

原来——

齐王与汝——

是同一种人。

都不甘心——

被这世道所束缚！

「大王——」

汝沉声道。

「臣——」

「愿助大王一臂之力！」`,background:"throne_room",choices:[{id:"ch_moru_006_n020_c1",text:"询问齐王的具体计划",nextNode:"ch_moru_006_n021",effects:{flags:{qiwang_plan:"details"}}},{id:"ch_moru_006_n020_c2",text:"提出自己的合纵计划",nextNode:"ch_moru_006_n022",effects:{flags:{qiwang_plan:"own"}}}]},{id:"ch_moru_006_n021",type:"dialogue",speaker:"齐王",emotion:"normal",content:`汝沉声道。

「大王——」

「汝有何具体计划？」

齐王微微一笑。

「朕的计划——」

「分三步走。」

汝洗耳恭听。

「第一步：铲除郑沩。」

「郑沩是天子的人——」

「彼把持学宫，监视太子——」

「是朕的心腹大患。」

汝点头。

「第二步呢？」

「第二步：联络列国。」

齐王压低声音。

「楚国、秦国、赵国——」

「皆对天子不满。」

「若能联合这些国家——」

「便能对天子形成合围之势。」

汝若有所思。

「第三步？」

「第三步——」

齐王的目光变得锐利。

「便是——」

「推翻'影'的统治！」

「让天下——」

「重新回到诸侯手中！」

汝心头一震。

齐王的野心——

比汝想象的更大。

「大王——」

汝沉声道。

「臣有一言——」

「不知当讲不当讲。」

齐王摆手。

「讲。」

「臣以为——」

「欲成大事——」

「必须从长计议。」

「不可操之过急。」

齐王点头。

「汝说得对。」

「那汝有何建议？」`,background:"throne_room",nextNode:"ch_moru_006_n023"},{id:"ch_moru_006_n022",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「大王——」

「臣有一计划。」

齐王眉头一挑。

「哦？」

「说来听听。」

汝深吸一口气。

「臣的计划——」

「名为'合纵'。」

「合纵？」

「不错。」

「联合纵列之国——」

「共同对抗横强之秦——」

「以及——」

「'影'的势力。」

齐王若有所思。

「汝继续。」

「臣以为——」

「当务之急——」

「不是铲除郑沩——」

「而是——」

汝的目光变得锐利。

「跳出齐国——」

「在更大的舞台上发挥作用。」

「秦国内部不稳——」

「楚国与秦国有世仇——」

「若能联合这些国家——」

「大事可期！」

齐王沉默了。

良久——

彼点头。

「汝说得有理。」

「那汝打算——」

「先去哪里？」

汝早已想好。

「楚国。」

「屈原——」

「是臣父的同窗。」

「若能说服屈原——」

「便能打开楚国的局面。」`,background:"throne_room",nextNode:"ch_moru_006_n023"},{id:"ch_moru_006_n023",type:"dialogue",speaker:"齐王",emotion:"interested",content:`齐王点头。

「屈原……」

「朕听说过此人。」

「楚国的三闾大夫——」

「才高八斗，性情孤傲。」

「汝能说服彼？」

汝点头。

「臣——」

「有把握。」

齐王看着汝，目光中带着几分赞许。

「好。」

「那便去楚国。」

「朕——」

「会派人护送汝。」

汝躬身。

「多谢大王！」

齐王摆手。

「不必谢。」

「朕也有一事——」

「要汝去做。」

汝心头一震。

「何事？」

「朕要汝——」

齐王压低声音。

「在楚国——」

「为朕探听虚实。」

「楚王熊槐——」

「是否可信？」

「楚国朝堂——」

「是何情况？」

汝明白了。

齐王是要汝——

做齐国的耳目。

「大王放心。」

汝沉声道。

「臣——」

「定不辱使命！」`,background:"throne_room",nextNode:"ch_moru_006_n024"},{id:"ch_moru_006_n024",type:"narration",content:`御书房外。

汝走出。

太子建正在外面等候。

「如何？」

汝微微一笑。

「成了。」

太子建脸上露出笑容。

「好！」

「汝果然没让本宫失望！」

汝看着太子建。

「殿下——」

「臣即将前往楚国。」

「殿下有何嘱托？」

太子建沉吟片刻。

「楚国……路远。」

「汝一路小心。」

「还有——」

汝看着彼。

「还有什么？」

「屈原此人——」

太子建压低声音。

「与楚王有隙。」

「汝若能调和彼二人——」

「大事可成。」

汝心头一震。

「与楚王有隙？」

「为何？」

太子建叹息一声。

「屈原主张联齐抗秦——」

「而楚王——」

「倾向于联秦。」

「屈原多次进谏——」

「楚王不听——」

「便将彼贬为三闾大夫。」

汝眉头紧锁。

原来如此。

屈原——

竟与楚王不和。

这可如何是好？

太子建拍了拍汝的肩膀。

「汝——」

「好自为之。」

汝点头。

「臣——」

「知道了。」`,background:"palace_corridor",nextNode:"ch_moru_006_n025"},{id:"ch_moru_006_n025",type:"narration",content:`三日后。

城外。

晨曦初现。

汝即将启程。

颜回来送行。

「孟轲——」

彼握着汝的手，神色复杂。

「汝……一路保重。」

汝点头。

「学长——」

「汝也要保重。」

「郑沩那厮——」

「汝要小心。」

颜回苦笑。

「吾知道。」

「吾会小心的。」

汝看着颜回。

「若有机会——」

「汝也离开学宫吧。」

「郑沩那厮——」

「不会放过汝的。」

颜回沉默了片刻。

「吾……再想想。」

「学宫里还有许多学子——」

「吾不能丢下他们。」

汝心头一暖。

颜回——

还是那个颜回。

总是为他人着想。

「学长——」

汝紧紧握住彼的手。

「后会有期。」

颜回点头。

「后会有期。」

言罢，汝登车。

马车缓缓前行。

汝掀开车帘，回望临淄。

城墙巍峨，人流如织。

那是天下最繁华的城市。

也是——

汝梦开始的地方。

再见了——

吾的第二故乡。

下一次归来时——

吾会带着胜利！

马车渐行渐远。

汝放下车帘。

深吸一口气。

楚国——

吾来了。`,background:"city_gate_sunrise",nextNode:"ch_moru_006_n026"},{id:"ch_moru_006_n026",type:"narration",content:`【第六章·纵横 中段】

半个月后。

马车在官道上缓缓前行。

窗外，是连绵的群山。

齐鲁大地，渐渐远去。

前方，是漫漫的旅途。

汝坐于车中，望着窗外的风景。

心中，思绪万千。

齐王答应了。

太子建支持了。

下一步——

便是楚国。

屈原——

汝父的同窗。

楚王——

天下四大君主之一。

还有苏秦——

汝的挚友。

汝紧紧攥住怀中的《观心论》。

这一去——

不知会有多少凶险。

但——

汝不会退缩。

令尊的仇——

要报。

《观心论》的理念——

要传播。

"影"的阴谋——

要揭露。

这——

就是吾孟轲的使命！

正当汝沉思之际——

马车忽然停下。

「怎么了？」汝问道。

车夫的声音传来。

「公子——」

「前面有人拦路！」

汝心头一紧。

掀开车帘——

只见前方——

十余人骑马拦在路中。

为首者——

是一名黑衣人。

看不清面容。

但汝能感觉到——

彼的目光，正紧紧盯着汝。

「孟轲？」

黑衣人开口。

汝心头一震。

彼知道汝的名字！

「汝是何人？」汝沉声道。

那黑衣人冷笑一声。

「汝不必知道。」

「只需知道——」

「汝今日——」

「走不了了。」`,background:"mountain_path",nextNode:"ch_moru_006_n027"},{id:"ch_moru_006_n027",type:"narration",content:`汝紧紧攥住拳头。

是刺客！

"影"的人？

还是——

郑沩的人？

汝环顾四周。

随行的护卫，只有三人。

而对方——

有十余人。

寡不敌众。

汝深吸一口气。

「汝想要什么？」

那黑衣人冷笑。

「汝的命。」

汝心头一沉。

果然——

是来取汝性命的！

汝紧紧攥住怀中的《观心论》。

不——

汝不能死在这里！

汝的目光——

在四周快速搜索。

忽然——

汝注意到——

右侧有一片树林。

若能逃入林中——

或有一线生机！

但——

还有别的办法吗？

汝看着那十余名刺客。

心中快速盘算。

正面硬拼？

汝只有三人。

必死无疑。

逃跑？

对方有马。

跑不过。

谈判？

或许——

还有一线希望。

汝的脑海中——

快速闪过无数念头。`,background:"mountain_path",choices:[{id:"ch_moru_006_n027_c1",text:"拼死一战，杀出一条血路",nextNode:"ch_moru_006_n028",effects:{flags:{escape_route:"fight"}}},{id:"ch_moru_006_n027_c2",text:"趁乱逃入右侧树林",nextNode:"ch_moru_006_n029",effects:{flags:{escape_route:"forest"}}},{id:"ch_moru_006_n027_c3",text:"以《观心论》为筹码，与刺客谈判",nextNode:"ch_moru_006_n030",effects:{flags:{escape_route:"negotiate"}}}]},{id:"ch_moru_006_n028",type:"narration",content:`汝大喝一声。

「保护我！」

三名护卫立刻拔剑上前。

汝也从车中抽出长剑。

那黑衣人冷笑一声。

「找死！」

彼一挥手。

十余名刺客立刻冲上来。

刀光剑影。

鲜血飞溅。

护卫们拼死抵抗——

但寡不敌众。

很快，便有两人倒下。

只剩一人还在苦撑。

汝知道——

汝必须走！

汝转身——

向树林方向逃去。

「想跑？」

那黑衣人大喝一声。

汝不理——

只是一路狂奔。

树枝划破了汝的脸颊。

荆棘刺穿了汝的衣服。

但汝——

不敢停下。

身后——

马蹄声越来越近。

汝回头一看——

那黑衣人——

正策马追来！

汝拼命奔跑——

但两条腿——

跑不过四条腿！

很快——

那黑衣人便追上了汝。

「受死吧！」

彼举起长剑——

向汝劈来！

汝侧身一闪——

堪堪躲过！

但——

汝被逼到了悬崖边！

前方——

是万丈深渊！

后方——

是黑衣刺客！

汝——

无路可退！`,background:"cliff_edge",nextNode:"ch_moru_006_n031"},{id:"ch_moru_006_n029",type:"narration",content:`汝趁乱——

向右侧树林逃去。

「想跑？！」

那黑衣人大喝一声。

汝不理——

只是一路狂奔。

树枝划破了汝的脸颊。

荆棘刺穿了汝的衣服。

但汝——

不敢停下。

身后——

马蹄声越来越近。

汝回头一看——

那黑衣人——

正策马追来！

不！

汝咬紧牙关——

拼命奔跑。

终于——

汝看到前方有一条小溪。

汝毫不犹豫——

跳入溪水中！

冰冷刺骨的溪水——

瞬间将汝吞没。

汝顺流而下——

不知漂了多久。

终于——

汝被冲到了一处浅滩。

汝挣扎着爬起来——

大口大口地喘着气。

回头望去——

那黑衣人——

似乎没有追来。

汝松了口气——

瘫倒在地。

活……活下来了……

但——

这是哪里？

汝环顾四周。

只见四周都是山林。

不知方向。

汝必须找到出路。

汝挣扎着站起来。

向山下走去。

无论前方有多少艰险——

汝都要——

走到楚国！`,background:"forest_stream",nextNode:"ch_moru_006_n032"},{id:"ch_moru_006_n030",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝深吸一口气——

努力让自己冷静下来。

「且慢！」

汝大声道。

那黑衣人眉头一皱。

「汝想说什么？」

汝从怀中取出《观心论》。

「汝想要吾的命——」

「不过是想要此物。」

「对吗？」

那黑衣人目光一凝。

「汝怎么知道？」

汝冷笑一声。

「吾不知道。」

「但——」

汝举起《观心论》。

「此物——」

「是鬼谷子亲传。」

「天下仅此一份。」

「汝若杀了吾——」

「此物便成废物。」

「汝若放吾一条生路——」

「吾便将此物——」

「献给汝的主人。」

那黑衣人沉默了。

汝能感觉到——

彼在犹豫。

「汝有什么凭仗——」

「让吾相信汝？」

汝沉声道。

「凭仗？」

「吾孟轲——」

「从不食言。」

「吾说献——」

「便一定会献。」

那黑衣人沉默了良久。

终于——

彼开口了。

「好。」

「吾暂且信汝。」

「但——」

汝心头一松。

成了！`,background:"mountain_path",nextNode:"ch_moru_006_n033"},{id:"ch_moru_006_n031",type:"narration",content:`悬崖边。

汝无路可退。

那黑衣刺客步步紧逼。

「孟轲——」

彼冷笑。

「汝逃不了了。」

汝紧紧攥住长剑。

不——

汝不能死在这里！

汝的脑海中——

快速闪过无数画面。

令尊临终前的嘱托。

鬼谷子的教诲。

祭酒大人的期望。

还有——

《观心论》的使命。

不——

汝不能死！

汝大喝一声——

向那黑衣人冲去！

那黑衣人一惊——

似乎没想到汝会主动进攻。

汝的长剑——

直刺彼的面门！

那黑衣人侧身一闪——

躲过汝的攻击。

但——

汝的目标——

不是彼。

而是——

彼的马！

汝的剑——

狠狠刺入马腿！

马儿吃痛——

嘶鸣一声——

将那黑衣人甩下马背！

汝趁机——

向山下逃去！

「汝这奸贼！」

那黑衣人大怒。

但汝——

已经消失在山林之中！`,background:"mountain_forest",nextNode:"ch_moru_006_n034"},{id:"ch_moru_006_n032",type:"narration",content:`溪边。

汝瘫坐在地上。

浑身湿透。

狼狈不堪。

但——

汝活下来了。

汝低头看了看自己。

身上满是伤痕。

衣服也被树枝荆棘划破。

但怀中的《观心论》——

完好无损。

汝松了口气。

只要《观心论》还在——

汝就还有希望。

汝挣扎着站起来。

环顾四周。

这里——

似乎是一片荒野。

汝不知道自己在何处。

也不知道——

离楚国还有多远。

但——

汝不能停下。

汝必须继续前行。

汝深吸一口气。

迈开脚步——

向山下走去。

无论前方有多少艰险——

汝都要——

走到楚国！

走了不知多久——

汝看到了一座小屋。

汝上前敲门。

一位老农开了门。

「老人家——」

汝拱手，「吾是过路的行者，迷失了方向。」

「可否借宿一晚？」

老农看了看汝。

「进来吧。」

那夜——

汝在老农家中好好休息了一晚。

翌日——

汝辞别老农——

继续向郢都进发。`,background:"village",nextNode:"ch_moru_006_n035"},{id:"ch_moru_006_n033",type:"narration",content:`那黑衣人让汝走了。

但汝知道——

这不过是暂时的。

彼一定会去报告主人。

汝的行踪——

已经暴露。

汝必须——

加快脚步。

汝日夜兼程。

饿了——

吃些野果野菜。

渴了——

喝些溪水。

困了——

就在树下打个盹。

终于——

半个月后——

汝看到了郢都的城墙。

楚国——

汝终于到了。

但——

汝的衣着——

已经破烂不堪。

面容——

也憔悴了许多。

汝站在城门外——

望着那巍峨的城墙。

心中，思绪万千。

屈原——

汝的故人——

就在这座城里。

苏秦——

汝的挚友——

也在此处。

还有——

楚王——

天下四大君主之一。

这一战——

将决定许多事情。

汝深吸一口气。

走吧。

进城！`,background:"city_gate_chu",nextNode:"ch_moru_006_n036"},{id:"ch_moru_006_n034",type:"narration",content:`山林之中。

汝拼命奔跑。

身后——

那黑衣人的怒吼声渐渐远去。

但汝不敢停下。

汝知道——

那黑衣人一定会追来。

汝跑啊跑——

不知跑了多久。

终于——

汝看到前方有一条小路。

汝顺着小路走去。

走了不知多久——

汝看到了一座村庄。

汝走进村庄——

一位老农收留了汝。

「公子——」

老农看着汝。

「汝从哪里来？」

汝苦笑。

「吾从齐国来。」

「要去郢都。」

老农点头。

「郢都啊——」

「还有三四日的路程。」

汝心头一松。

还有三四日——

不算太远。

「老丈——」

汝沉声道。

「吾想借宿一晚——」

「明日便走。」

老农点头。

「公子请便。」

那夜——

汝在老农家中好好休息了一晚。

翌日——

汝辞别老农——

继续向郢都进发。

一路上——

汝风餐露宿。

日夜兼程。

终于——

汝看到了郢都的城墙。

楚国——

汝终于到了！`,background:"village",nextNode:"ch_moru_006_n036"},{id:"ch_moru_006_n035",type:"narration",content:`【第六章·纵横 后段】

半个月后。

楚国，郢都。

汝终于踏上了楚国的土地。

郢都——

楚国都城。

天下四大都市之一。

这里——

是汝此行的目的地。

也是——

汝命运的下一站。

入城之后——

汝打听屈原的下落。

却得知——

屈原已被楚王疏远——

贬为三闾大夫。

如今——

正隐居于汨罗江畔。

「汨罗江……」

汝沉吟片刻。

看来——

汝要见屈原——

还需一段路程。

正当汝准备出城时——

一道熟悉的身影出现在眼前。

那人身着布衣——

面容清瘦——

却目光炯炯。

「孟轲？」

汝心头一震。

那人转过身——

正是苏秦！

「苏秦！」

汝快步上前。

挚友重逢——

这是何等的喜悦！`,background:"city_ying",nextNode:"ch_moru_006_n037"},{id:"ch_moru_006_n036",type:"narration",content:`正当汝准备出城时——

一道身影出现在汝眼前。

「孟轲！」

汝心头一震。

那人转过身——

正是苏秦！

「苏秦！」

汝快步上前。

挚友重逢——

这是何等的喜悦！

「汝怎么在这里？」汝问道。

苏秦微微一笑。

「吾收到消息——」

「说汝要来楚国。」

「便在此等候。」

汝心头一暖。

「汝……等了多久？」

「三日。」

苏秦笑道。

「吾猜到汝会走这条路。」

汝紧紧握住苏秦的手。

「苏秦——」

「汝可好？」

苏秦神色一黯。

「说来话长。」

「这里不是说话的地方——」

「汝先跟吾来。」

汝点头。

苏秦带着汝——

穿过大街小巷。

来到一处僻静的院落。

「这是吾在郢都的住处。」

「安全。」

汝点头。

进屋后——

汝将一路上的经历——

告诉了苏秦。

包括齐王的承诺——

以及路上的刺杀。

苏秦听完——

神色凝重。

「汝这一路——」

「真是九死一生。」`,background:"suqin_residence",nextNode:"ch_moru_006_n038"},{id:"ch_moru_006_n037",type:"dialogue",speaker:"苏秦",emotion:"happy",content:`「苏秦！」

汝快步上前——

与苏秦紧紧相拥。

「汝怎么在这里？」

苏秦大笑。

「吾一直在等汝。」

「收到齐王的消息——」

「说汝要来楚国——」

「吾便提前赶到郢都。」

「在此等候。」

汝心头一暖。

挚友——

就是如此。

无论相隔多远——

无论相隔多久——

总会互相牵挂。

「苏秦——」

汝看着苏秦。

「汝这半年——」

「过得如何？」

苏秦神色一黯。

「一言难尽。」

「吾在列国传播《观心论》——」

「虽小有成效——」

「却也险象环生。」

「天子的眼线——」

「无处不在。」

汝点头。

「吾知道。」

「吾这一路——」

「也遇到了不少麻烦。」

苏秦看着汝。

「汝遇到什么事了？」

汝将路上的经历——

简单告诉了苏秦。

包括那场刺杀。

苏秦听完——

眉头紧锁。

「看来——」

「'影'的人——」

「已经盯上汝了。」`,background:"city_ying",nextNode:"ch_moru_006_n039"},{id:"ch_moru_006_n038",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦看着汝，目光中带着几分担忧。

「孟轲——」

「汝接下来打算怎么办？」

汝沉声道。

「吾要先见屈原。」

「屈原？」

苏秦眉头一挑。

「汝认识屈原？」

汝点头。

「屈原——」

「是吾父的同窗。」

苏秦恍然大悟。

「原来如此。」

「怪不得汝要来楚国。」

汝点头。

「屈原被贬至汨罗江畔。」

「吾想请彼出山——」

「共同对抗'影'。」

苏秦沉吟片刻。

「屈原此人——」

「才高八斗，性情孤傲。」

「寻常之物——」

「入不了彼的法眼。」

「但——」

苏秦看着汝。

「若汝能以诚相待——」

「或许能打动彼。」

汝点头。

「吾知道。」

「所以——」

「吾想请汝——」

「陪吾一起去。」

苏秦微微一笑。

「自然。」

「汝我同行——」

「是再好不过的了。」

汝心头一暖。

「多谢苏秦。」

苏秦摆手。

「不必客气。」

「你我是挚友——」

「何须言谢？」

汝与苏秦相视而笑。

第二日——

汝与苏秦结伴而行——

向汨罗江畔进发。`,background:"suqin_residence",nextNode:"ch_moru_006_n040"},{id:"ch_moru_006_n039",type:"dialogue",speaker:"苏秦",emotion:"serious",content:`汝与苏秦相对而坐。

苏秦为汝斟了一杯茶。

「孟轲——」

汝看着汝。

「汝想用《观心论》——」

「说服屈原？」

汝点头。

「正是。」

苏秦沉吟片刻。

「屈原此人——」

「才高八斗，性情孤傲。」

「寻常之物——」

「入不了彼的法眼。」

「但《观心论》——」

苏秦眼中闪过一丝光芒。

「或许能打动彼。」

汝点头。

「所以吾才来找汝。」

「汝与屈原——」

「有过一面之缘。」

「汝能帮吾引荐吗？」

苏秦点头。

「自然可以。」

「不过——」

汝心头一震。

「不过什么？」

苏秦叹息一声。

「屈原——」

「与楚王不和。」

汝早有耳闻。

「吾知道。」

苏秦看着汝。

「汝知道——」

「为何不和吗？」

汝摇头。

「还请赐教。」

苏秦沉声道。

「屈原主张联齐抗秦。」

「而楚王——」

「倾向于联秦。」

「二人政见不合——」

「便渐行渐远。」

汝眉头紧锁。

这可如何是好？

苏秦拍了拍汝的肩膀。

「汝——」

「若能调和彼二人——」

「大事可成。」

汝沉默了。

调和屈原与楚王——

这是比说服屈原更难的事。

但——

汝不会退缩！`,background:"suqin_residence",nextNode:"ch_moru_006_n040"},{id:"ch_moru_006_n040",type:"narration",content:`翌日。

汝与苏秦结伴而行。

出郢都——

向东南方向——

一路前行。

路上——

汝与苏秦畅谈天下大势。

「苏秦——」

「汝觉得——」

「当今天下——」

「是何形势？」

苏秦沉吟片刻。

「天下——」

「群雄割据。」

「秦为西方强国——」

「欲吞并六国。」

「而六国——」

「各自为战。」

「若不能联合——」

「终将被秦所灭。」

汝点头。

「所以——」

「合纵——」

「是唯一的出路。」

苏秦看着汝。

「汝想联合六国——」

「共同抗秦？」

汝点头。

「这只是第一步。」

「更重要的是——」

「揭露'影'的阴谋——」

「让天下——」

「重新回到诸侯手中。」

苏秦点头。

「汝之志——」

「比吾想象的更大。」

汝苦笑。

「吾之志——」

「不过是继承先父遗志罢了。」

苏秦沉默了。

良久——

彼开口了。

「孟轲——」

「吾支持汝。」

汝心头一暖。

「苏秦——」

「多谢。」

苏秦摆手。

「不必谢。」

「你我——」

「是同路人。」`,background:"country_road",nextNode:"ch_moru_006_n041"},{id:"ch_moru_006_n041",type:"narration",content:`三日后。

汝与苏秦终于来到了汨罗江畔。

江畔之上——

芦苇丛生。

烟波浩渺。

一位白衣老者——

正独自垂钓于江边。

彼虽衣衫简陋——

却自有一股出尘之气。

汝与苏秦对视一眼。

这便是——

屈原了。

汝上前——

躬身行礼。

「晚辈孟轲——」

「见过屈老先生。」

那老者转过身。

面容清癯——

目光深邃。

正是屈原！

「汝是——」

屈原看着汝。

「孟轲？」

汝心头一震。

「老先生认识吾？」

屈原微微一笑。

「汝——」

「长得真像汝父。」

汝瞪大了眼睛。

「老先生——」

「认识先父？」

屈原点头。

神色有些黯然。

「何止认识。」

「老夫与汝父——」

「曾是同窗。」

「当年在稷下——」

「老夫与汝父、齐王、秦冉——」

「并称'稷下四杰'。」

汝心头一震。

原来——

屈原与汝父——

竟有如此深厚的渊源！

「老夫——」

屈原看着汝。

「等汝——」

「等了很久了。」`,background:"miluo_river",nextNode:"ch_moru_006_n042"},{id:"ch_moru_006_n042",type:"dialogue",speaker:"屈原",emotion:"sad",content:`屈原放下鱼竿。

「汝父——」

彼的声音有些哽咽。

「是个好人。」

「也是个——」

「傻子。」

汝心头一震。

「傻子？」

屈原苦笑。

「明知不可为——」

「却偏要为之。」

「天子的势力——」

「遍及天下。」

「彼却要去揭露——」

「这不是傻子是什么？」

汝紧紧攥住拳头。

「先父——」

「不是傻子。」

「先父是——」

「英雄。」

屈原看着汝。

良久——

彼叹息一声。

「汝说得对。」

「汝父——」

「是英雄。」

「而老夫——」

屈原的目光黯淡下来。

「是个懦夫。」

「老夫——」

「逃离稷下——」

「隐居于此——」

「三十年——」

「不敢面对——」

「那血淋淋的真相。」

汝沉默了。

每个人——

都有自己的苦衷。

屈原——

也不例外。`,background:"miluo_river",nextNode:"ch_moru_006_n043"},{id:"ch_moru_006_n043",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝从怀中取出《观心论》。

「屈老先生——」

「这是先父留下的《观心论》。」

「吾想让先生看看。」

屈原接过竹简。

「《观心论》……」

彼喃喃道。

「老夫——」

「久闻此书之名。」

「当年汝父——」

「就是为此书而死。」

屈原展开竹简。

一字一句——

仔细地读着。

江风拂过——

吹动屈原的白发。

汝注视着屈原的表情。

彼时而眉头紧锁——

时而微微点头——

时而又陷入沉思。

似乎——

被书中的内容深深吸引。

良久——

屈原合上竹简。

「妙哉——」

「妙哉——」

彼长叹一声。

「老夫——」

「白活了这些年。」

「竟不知——」

「人心可以如此洞察。」

汝心头一震。

「先生的意思是——」

屈原看着汝。

目光中——

多了几分光芒。

「此书——」

「若能流传——」

「必能泽被苍生！」

「老夫——」

屈原深吸一口气。

「愿意出山！」`,background:"miluo_river",nextNode:"ch_moru_006_n044"},{id:"ch_moru_006_n044",type:"dialogue",speaker:"苏秦",emotion:"happy",content:`苏秦在一旁听着。

脸上露出笑容。

「屈老先生——」

彼上前行礼。

「您终于愿意出山了。」

屈原看着苏秦。

「苏秦——」

「汝这些年在列国传播《观心论》——」

「老夫有所耳闻。」

「汝——」

「做得很好。」

苏秦躬身。

「老先生谬赞。」

「若无《观心论》——」

「吾也传播不了什么。」

屈原点头。

看向汝。

「孟轲——」

「汝来请老夫出山——」

「老夫愿意。」

汝心头狂喜。

「先生——」

屈原摆手打断汝。

「但老夫有一个条件。」

汝心头一震。

「什么条件？」

屈原的目光变得锐利。

「老夫要汝——」

「去见一个人。」

汝问道。

「谁？」

屈原缓缓吐出两个字。

「楚王。」

汝与苏秦对视一眼。

楚王——

果然——

还是要见楚王。`,background:"miluo_river",nextNode:"ch_moru_006_n045"},{id:"ch_moru_006_n045",type:"dialogue",speaker:"屈原",emotion:"serious",content:`屈原看着汝。

目光深邃。

「孟轲——」

「老夫知道汝的来意。」

汝心头一震。

「汝想联合楚国——」

「共同对抗'影'。」

「对吗？」

汝点头。

「正是。」

屈原叹息一声。

「汝可知——」

「老夫为何会被贬至此地？」

汝摇头。

「因为老夫——」

屈原的目光黯淡下来。

「主张联齐抗秦。」

「而楚王——」

「倾向于联秦。」

「老夫多次进谏——」

「楚王不听——」

「便将老夫贬为三闾大夫。」

汝沉默了。

原来——

屈原与楚王——

竟有如此深的裂痕。

「若汝能说服楚王——」

屈原看着汝。

「老夫便——」

「全力助汝。」

汝深吸一口气。

「先生放心。」

「吾——」

「必不辱使命！」`,background:"miluo_river",nextNode:"ch_moru_006_n046"},{id:"ch_moru_006_n046",type:"narration",content:`汨罗江畔。

汝与屈原、苏秦相对而坐。

夕阳西下——

将江面染成一片金红。

「楚王……」

汝喃喃道。

「那是一位怎样的君王？」

屈原叹息一声。

「楚王熊槐——」

「表面上看——」

「是一位守成之君。」

「但实际上——」

屈原的目光变得深邃。

「彼心中——」

「也有一团火。」

「与齐王田辟疆一样——」

「彼也不甘心——」

「受制于天子。」

汝心头一震。

「先生的意思是——」

「楚王——」

「也有反抗之心？」

屈原点头。

「只是——」

「彼一直被秦国的威胁所困扰。」

「彼认为——」

「联秦——」

「才能保全楚国。」

汝紧紧攥住拳头。

「那——」

「该如何说服他？」

屈原看着汝。

「汝——」

「不是已有《观心论》吗？」

「此书——」

「便是汝最好的武器。」`,background:"miluo_river",nextNode:"ch_moru_006_n047"},{id:"ch_moru_006_n047",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「屈老先生——」

「吾该如何见到楚王？」

屈原沉吟片刻。

「汝若贸然求见——」

「楚王不会见汝。」

「但——」

屈原微微一笑。

「老夫可以帮汝。」

汝心头一震。

「先生——」

「愿意帮吾引荐？」

屈原点头。

「老夫虽被贬谪——」

「但在三闾大夫——」

「还有一些旧交。」

「汝若不嫌弃——」

「老夫愿修书一封——」

「引汝入宫。」

汝躬身。

「多谢先生！」

屈原扶起汝。

「不必谢。」

「老夫等这一天——」

「已经等了三十年。」

屈原的目光变得深邃。

「当年汝父——」

「死在老夫眼前。」

「老夫——」

「什么都做不了。」

「这一次——」

屈原紧紧握住汝的手。

「老夫不会再退缩了！」

汝心头一震。

紧紧回握。

「先生——」

「吾等——」

「是同路人！」`,background:"miluo_river",nextNode:"ch_moru_006_n048"},{id:"ch_moru_006_n048",type:"narration",content:`【第六章·纵横 完】

---

汨罗江畔。

夜色降临。

汝与屈原、苏秦围坐于江边。

三人望着滔滔江水——

心中，各有所思。

「楚王……」

汝喃喃道。

「明日——」

「吾便要去见楚王了。」

屈原点头。

「汝——」

「要小心。」

「楚王——」

「不是那么好说服的。」

汝点头。

「吾知道。」

苏秦拍了拍汝的肩膀。

「孟轲——」

「汝一路走来——」

「经历了多少风雨——」

「都过来了。」

「这一次——」

「也不会例外。」

汝心头一暖。

是啊。

一路走来——

汝经历了太多。

有失去——

有得到——

有绝望——

也有希望。

但——

汝从未放弃。

这一次——

汝也不会放弃！

「屈原先生——」

汝看向屈原。

「苏秦——」

汝又看向苏秦。

「吾孟轲——」

「多谢二位！」

屈原与苏秦相视一笑。

「不必客气。」

「你我——」

「是同路人！」`,background:"miluo_river",nextNode:"ch_moru_006_n049"},{id:"ch_moru_006_n049",type:"narration",content:`翌日。

清晨。

汝告别屈原与苏秦。

独自——

向郢都进发。

屈原修书一封——

引汝入宫。

汝凭此书——

顺利进入王宫。

楚王熊槐——

端坐于大殿之上。

彼年约五旬——

面容威严——

目光深邃。

「你就是孟轲？」

楚王开口。

「齐王派来的使者？」

汝躬身行礼。

「大王——」

「臣孟轲——」

「拜见大王。」

楚王看着汝。

「汝来楚国——」

「所为何事？」

汝深吸一口气。

「大王——」

「臣为合纵之事而来。」

楚王眉头一挑。

「合纵？」

「汝说来听听。」

汝沉声道。

「大王——」

「秦国——」

「虎狼之国也。」

「彼蚕食列国——」

「野心勃勃。」

「若列国不能联合——」

「终将被秦所灭。」

「臣此番前来——」

「是想请大王——」

「与齐国联手——」

「共同抗秦！」

楚王沉默了。

良久——

彼开口了。

「汝说得有理。」

「但——」

汝心头一震。

「但什么？」

「但老夫——」

楚王的目光变得锐利。

「凭什么相信汝？」`,background:"chu_throne_room",nextNode:"ch_moru_006_n050"},{id:"ch_moru_006_n050",type:"narration",content:`汝从怀中取出《观心论》。

「大王——」

「这是鬼谷子亲传的《观心论》。」

「天下仅此一份。」

「臣愿将此书——」

「献给大王！」

楚王接过竹简。

展开一看——

目光渐渐变得深邃。

「《观心论》……」

彼喃喃道。

「老夫久闻此书之名。」

「今日一见——」

「果然不凡。」

楚王合上竹简。

看向汝。

「孟轲——」

「汝有何所求？」

汝沉声道。

「臣无所求。」

「臣只求——」

「天下太平。」

「苍生安宁。」

楚王沉默了。

良久——

彼开口了。

「好。」

「老夫答应汝。」

「合纵之事——」

「老夫愿意参与。」

汝心头狂喜。

成功了！

楚王——

答应了！

「大王——」

汝躬身行礼。

「臣——」

「多谢大王！」`,background:"chu_throne_room",nextNode:"ch_moru_006_n051"},{id:"ch_moru_006_n051",type:"narration",content:`楚王宫外。

汝走出大殿。

心中，思绪万千。

成功了！

楚王——答应了！

合纵联盟——迈出了第一步！

正当汝沉思之际——

一人从旁走出。

正是屈原！

「孟轲——」

屈原看着汝，目光中带着几分赞许。

「汝成功了。」

汝拱手。

「多谢先生引荐。」

屈原摇头。

「老夫不过是牵线搭桥。」

「真正说服楚王的——」

「是汝自己。」

汝心头一震。

「先生——」

「楚王为何会答应？」

屈原叹息一声。

「因为汝——」

「给了楚王一个理由。」

「一个——」

「对抗天子的理由。」

汝沉默了。

是啊。

楚王并非心甘情愿地加入联盟。

彼只是——

看到了利益。

「不过——」

屈原看着汝。

「这只是第一步。」

「汝若想真正联合楚国——」

「还需——」

「做更多的事。」

汝问道。

「何事？」

屈原的目光变得深邃。

「调和老夫与楚王的关系。」

「说服楚王——」

「真正信任老夫。」

「否则——」

屈原叹息一声。

「合纵——」

「终究只是一纸空文。」`,background:"chu_palace_garden",nextNode:"ch_moru_006_n052"},{id:"ch_moru_006_n052",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「先生——」

「吾该如何做？」

屈原沉吟片刻。

「楚王熊槐——」

「表面上是联秦派。」

「但实际上——」

「彼心中也有一团火。」

「只是——」

「彼被秦国吓怕了。」

汝心头一震。

「吓怕了？」

屈原点头。

「当年——」

「秦国大败楚国于丹阳。」

「楚国损失惨重。」

「自那以后——」

「楚王便对秦国心存畏惧。」

「彼认为——」

「联秦——」

「才能保全楚国。」

汝紧紧攥住拳头。

「所以——」

「吾必须让楚王看到——」

「秦国并非不可战胜？」

屈原点头。

「正是。」

「汝若能让楚王看到希望——」

「彼便会——」

「站在汝这一边。」

汝深吸一口气。

「吾明白了。」

屈原看着汝。

「汝——」

「打算怎么做？」`,background:"chu_palace_garden",nextNode:"ch_moru_006_n053"},{id:"ch_moru_006_n053",type:"narration",content:`汝沉思片刻。

「吾打算——」

「从两个方面入手。」

屈原眉头一挑。

「哪两个方面？」

汝伸出两根手指。

「第一——」

「让楚王看到秦国的弱点。」

「第二——」

「让楚王看到反抗的希望。」

屈原若有所思。

「汝继续。」

汝沉声道。

「秦国外强中干。」

「彼虽表面强大——」

「但内部并不稳定。」

「秦王年迈——」

「储位之争日趋激烈。」

「若能抓住这个机会——」

「便能让楚国看到希望。」

屈原眼前一亮。

「汝说得有理。」

「但——」

「汝该如何让楚王相信——」

「秦国内部不稳？」

汝微微一笑。

「吾已有计划。」

「吾在秦国——」

「有一些……朋友。」

屈原心头一震。

「朋友？」

汝点头。

「正是。」

「他们会帮吾——」

「传递一些消息。」

屈原看着汝。

目光中——

多了几分赞许。

「孟轲——」

「汝果然——」

「比汝父——」

「更胜一筹。」`,background:"chu_palace_garden",nextNode:"ch_moru_006_n054"},{id:"ch_moru_006_n054",type:"narration",content:`正当汝与屈原相谈甚欢之际——

一人匆匆走来。

汝定睛一看——

竟是苏秦！

「孟轲——」

苏秦神色慌张。

「出事了！」

汝心头一紧。

「何事？」

苏秦压低声音。

「'影'的人——」

「派人来了！」

汝与屈原对视一眼。

屈原神色一凝。

「'影'？」

汝沉声道。

「'影'——」

「是天子建立的秘密组织。」

「遍布天下——」

「无处不在。」

屈原眉头紧锁。

「老夫听说过。」

「没想到——」

「他们竟然来了楚国。」

苏秦看着汝。

「汝打算怎么办？」

汝紧紧攥住拳头。

「'影'——」

「来得正好。」

「吾正愁没有机会——」

「向楚王证明——」

「天子的威胁——」

「是真实存在的。」

汝的目光变得锐利。

「这一次——」

「吾要让楚王看到——」

「'影'的真面目！」`,background:"chu_palace_garden",nextNode:"ch_moru_006_n055"},{id:"ch_moru_006_n055",type:"narration",content:`翌日。

郢都城内。

一家客栈之中。

汝与苏秦相对而坐。

「消息确切吗？」

汝沉声问道。

苏秦点头。

「吾的人在城中发现了他们的踪迹。」

「'影'的人——」

「已经潜入郢都。」

汝眉头紧锁。

「他们有多少人？」

「尚不清楚。」

苏秦神色凝重。

「但可以确定——」

「他们是为汝来的。」

汝心头一沉。

果然——

汝的行踪——

已经暴露。

「汝打算怎么办？」

苏秦问道。

汝沉思片刻。

「吾需要——」

「设一个局。」

苏秦眉头一挑。

「设局？」

汝点头。

「'影'的人——」

「既然来了——」

「便不能让他们轻易离开。」

「吾要让楚王看到——」

「'影'的阴谋。」

汝的目光变得锐利。

「从而——」

「让楚王下定决心——」

「与吾真正合作！」`,background:"teahouse_ying",nextNode:"ch_moru_006_n056"},{id:"ch_moru_006_n056",type:"dialogue",speaker:"苏秦",emotion:"normal",content:`苏秦看着汝。

「汝有何计划？」

汝沉声道。

「吾需要汝——」

「帮吾做一件事。」

苏秦点头。

「什么事？」

汝压低声音。

「汝去打听——」

「'影'的人住在何处。」

「还有——」

「他们的目的是什么。」

苏秦眉头一皱。

「汝想——」

「先发制人？」

汝摇头。

「不。」

「吾想让楚王——」

「亲眼看到'影'的阴谋。」

「只有这样——」

「楚王才会真正相信——」

「天子的威胁——」

「是真实存在的。」

苏秦沉吟片刻。

「汝想让楚王——」

「看一出戏？」

汝点头。

「正是。」

苏秦微微一笑。

「汝——」

「比汝父更狡猾了。」

汝苦笑。

「这也是——」

「被逼出来的。」`,background:"teahouse_ying",nextNode:"ch_moru_006_n057"},{id:"ch_moru_006_n057",type:"narration",content:`三日后。

苏秦带来了消息。

「查清楚了。」

苏秦压低声音。

「'影'的人——」

「住在城南的客栈。」

「为首者——」

「是一个叫'黑鸦'的人。」

汝心头一震。

「黑鸦？」

苏秦点头。

「据说是'影'中的高手。」

「武功高强——」

「心狠手辣。」

汝紧紧攥住拳头。

「他们的目的是什么？」

「行刺。」

苏秦神色凝重。

「目标有两个——」

「一是汝。」

「二是——」

「屈原。」

汝心头一沉。

果然——

'影'不会坐视合纵成功。

「还有吗？」

苏秦点头。

「吾还打听到——」

「'影'的人——」

「已经联系了楚国内部的一些人。」

「他们打算——」

「在合纵大会召开时——」

「发动政变。」

汝瞪大了眼睛。

「政变？」

苏秦点头。

「废黜楚王——」

「另立新君。」

「而那个新君——」

「是亲秦派的。」

汝心头一震。

好大的阴谋！

「汝打算怎么办？」

苏秦问道。

汝沉默了片刻。

「吾需要——」

「将计就计。」`,background:"suqin_residence",nextNode:"ch_moru_006_n058"},{id:"ch_moru_006_n058",type:"dialogue",speaker:"汝",emotion:"normal",content:`苏秦眉头一挑。

「将计就计？」

汝点头。

「'影'既然要来——」

「吾便让他们来。」

「楚王不是不相信——」

「天子的威胁是真实存在的吗？」

「那吾便——」

「让楚王亲眼看到。」

苏秦明白了。

「汝想让楚王——」

「看到'影'的刺杀行动？」

汝点头。

「正是。」

「吾会在合纵大会召开时——」

「故意暴露行踪。」

「引'影'的人上钩。」

「而楚王——」

「会在暗处观看。」

「让彼亲眼看到——」

「'影'的阴谋——」

「是何等可怕。」

苏秦沉默了片刻。

「这很危险。」

汝点头。

「吾知道。」

「但——」

汝的目光变得坚定。

「不入虎穴——」

「焉得虎子。」

「若吾连这点风险都不敢承担——」

「何谈——」

「拯救天下苍生？」`,background:"suqin_residence",nextNode:"ch_moru_006_n059"},{id:"ch_moru_006_n059",type:"narration",content:`苏秦看着汝。

良久——

彼开口了。

「汝决定了？」

汝点头。

「决定了。」

苏秦叹息一声。

「好。」

「那吾——」

「陪汝。」

汝心头一暖。

「苏秦——」

「不必——」

苏秦打断汝。

「你我是挚友。」

「无论生死——」

「吾都与汝同在。」

汝紧紧握住苏秦的手。

「多谢。」

苏秦微微一笑。

「不必谢。」

「走吧。」

「我们——」

「该去见楚王了。」

汝点头。

二人——

向王宫走去。

夕阳西下。

将二人的影子——

拉得很长很长。

这一战——

将决定——

合纵的成败。

也将决定——

汝——

能否为父报仇。

能否——

继承先父的遗志。

汝紧紧攥住拳头。

无论前方有多少艰险——

吾都不会退缩！`,background:"chu_street_sunset",nextNode:"ch_moru_006_n060"},{id:"ch_moru_006_n060",type:"narration",content:`王宫。

御书房。

汝与苏秦跪在楚王面前。

「大王——」

汝沉声道。

「臣有要事禀报。」

楚王看着汝。

「何事？」

汝深吸一口气。

「'影'的人——」

「已经潜入郢都。」

楚王神色一变。

「什么？」

「他们来此——」

「是为了刺杀臣与屈原先生。」

「更是——」

「为了破坏合纵。」

汝将苏秦打探到的消息——

一一禀报给楚王。

包括'影'的刺杀计划——

以及政变的阴谋。

楚王的脸色——

越来越难看。

「政变？」

楚王的声音有些颤抖。

「他们想废黜老夫？」

汝点头。

「正是。」

「'影'的人——」

「已经联系了楚国内部的亲秦派。」

「他们打算——」

「在合纵大会召开时——」

「发动政变。」

楚王紧紧攥住扶手。

「这些——」

「是真的吗？」

汝从怀中取出一封信。

「大王——」

「这是'影'的人——」

「与亲秦派联络的信件。」

「臣的人——」

「截获的。」

楚王接过信件。

展开一看——

脸色大变。

「好——」

彼咬牙切齿。

「好一个'影'！」

「好一个天子！」

「他们——」

「欺人太甚！」`,background:"chu_throne_room",nextNode:"ch_moru_006_n061"},{id:"ch_moru_006_n061",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「大王——」

「'影'的人——」

「就在城中。」

「他们——」

「随时可能动手。」

楚王看着汝。

「汝有何建议？」

汝深吸一口气。

「臣建议——」

「将计就计。」

楚王眉头一挑。

「将计就计？」

汝点头。

「'影'的人——」

「打算在合纵大会召开时——」

「发动刺杀。」

「臣愿意——」

「作为诱饵——」

「引'影'的人上钩。」

「而大王——」

汝的目光变得锐利。

「可以在暗处观看。」

「让彼亲眼看到——」

「'影'的刺杀行动——」

「是何等可怕。」

「从而——」

「下定决心——」

「与'影'——」

「决一死战！」

楚王沉默了。

良久——

彼开口了。

「汝——」

「愿意以身犯险？」

汝点头。

「为了合纵——」

「为了天下苍生——」

「臣——」

「万死不辞！」`,background:"chu_throne_room",nextNode:"ch_moru_006_n062"},{id:"ch_moru_006_n062",type:"dialogue",speaker:"楚王",emotion:"serious",content:`楚王看着汝。

目光中——

多了几分敬意。

「好。」

彼沉声道。

「老夫——」

「答应汝。」

「合纵大会召开之日——」

「老夫会在暗处观看。」

「若汝所言属实——」

「老夫——」

「绝不会放过'影'！」

汝心头一震。

躬身行礼。

「多谢大王！」

楚王摆手。

「不必谢。」

「汝——」

「是真正的勇士。」

「老夫——」

「欠汝一个人情。」

汝摇头。

「大王言重了。」

「臣——」

「只是做了该做的事。」

楚王微微一笑。

「好。」

「那便——」

「三日后。」

「合纵大会。」

「汝——」

「准备好了吗？」

汝深吸一口气。

「臣——」

「准备好了。」

楚王点头。

「好。」

「那便——」

「三日后见！」`,background:"chu_throne_room",nextNode:"ch_moru_006_n063"},{id:"ch_moru_006_n063",type:"narration",content:`【三日后】

郢都。

明德殿。

合纵大会。

大殿之上——

灯火辉煌。

各国使节——

分列两侧。

赵国、燕国、韩国——

皆派来了使者。

楚王熊槐——

端坐于王座之上。

面色——

威严而期待。

汝立于大殿中央——

手持《观心论》——

深吸一口气——

朗声道。

「诸位——」

汝的声音——

在大殿中回荡。

「当今之天下——」

「群雄割据——」

「战乱不断。」

「百姓——」

「生灵涂炭——」

「苦不堪言。」

「而这一切——」

「皆因——」

「'影'的阴谋！」

话音刚落——

大殿四周——

忽然冲出十余名黑衣人！

他们如同——

从黑暗中涌出的——

幽灵——

无声无息——

却杀气腾腾！

「护驾——」

侍卫大喊。

但——

已经来不及了！

那为首的刺客——

身形如电——

一剑——

直刺汝的咽喉！

快——

太快了！

汝甚至——

来不及拔剑！

就在那千钧一发之际——

汝的身体——

本能地向后仰去——

剑尖——

擦着汝的脖颈——

划过一道血痕！

好险！

差之毫厘——

汝便要——

命丧当场！`,background:"mingde_hall_chu",nextNode:"ch_moru_006_n064"},{id:"ch_moru_006_n064",type:"narration",content:`汝就地一滚——

拔出长剑——

站稳身形。

「苏秦——」

「保护楚王！」

汝大喝。

苏秦从暗处冲出——

拔剑挡在楚王面前。

而屈原——

也冲了出来。

三人——

背靠背——

迎战十余名刺客！

「孟轲——」

苏秦一边战斗——

一边说道。

「他们是'影'的人——」

「黑鸦——」

「亲自带队！」

汝心头一震。

黑鸦——

"影"中的顶尖杀手！

难怪——

剑法如此凌厉！

汝侧身躲过一剑——

顺势一剑——

刺入那刺客的手腕！

刺客吃痛——

长剑落地。

汝顺势一脚——

将那刺客——

踢飞出去！

但——

又有三名刺客——

围了上来！

汝的剑——

如银蛇般——

上下飞舞——

一一挡住——

刺客的攻击。

但——

他们人太多了！

汝的身上——

已添了数道伤口——

鲜血——

染红了汝的衣袍。

「撑住——」

汝咬牙道。

「楚王——」

「在看着！」

汝的余光——

瞥向楚王的方向。

彼——

正紧紧盯着——

这一切。

彼的脸色——

越来越阴沉。

越来越愤怒。

而在大殿的角落——

还有另一双眼睛——

在注视着——

这一切。

那是——

昌平君——

赢扶苏。

彼的目光——

复杂而深沉。

不知在想什么。`,background:"mingde_hall_chu",nextNode:"ch_moru_006_n065"},{id:"ch_moru_006_n065",type:"narration",content:`激战——

持续了——

一炷香的时间。

汝——

浑身是血——

不知是敌人的——

还是自己的。

但——

汝的剑——

依然——

没有停下。

「孟轲——」

屈原一边战斗——

一边说道。

「老夫——」

「去支援——」

「汝——」

「保护好自己！」

言罢——

屈原——

向汝的方向——

冲来。

汝心头一暖。

屈老夫子——

是在担心汝！

但——

就在此时——

黑鸦——

动了。

彼的身形——

如鬼魅般——

瞬间——

出现在汝的背后！

「小心——」

屈原大喊。

但——

已经——

来不及了！

黑鸦的剑——

直刺——

汝的后心！

汝——

感觉到了——

背后的杀意——

但——

已经——

躲不开了！

就在那千钧一发之际——

一道身影——

挡在了汝的面前！

「噗——」

剑刺入身体的声音。

汝瞪大了眼睛。

那人为汝——

挡了一剑！

剑——

从屈原的——

胸口——

贯穿而出。

鲜血——

染红了——

屈原的衣袍。

也染红了——

汝的眼睛。

「屈原先生！」

汝的声音——

带着颤抖。

屈原——

面色苍白——

却还是——

微微一笑。

「孟轲——」

彼的声音——

微弱却坚定。

「老夫——」

「不会让汝——」

「再失去一个——」

「亲人了……」

「汝父——」

「是老夫的——」

「挚友。」

「老夫——」

「怎能——」

「眼睁睁——」

「看汝——」

「步其后尘……」

屈原的目光——

变得悠远。

「当年——」

「老夫——」

「没能——」

「救下汝父——」

「是老夫——」

「一生的遗憾——」

「今日——」

「老夫——」

「不会再——」

「遗憾了——」

言罢——

屈原——

缓缓——

倒下。

「先生——」

汝大喊——

声音——

撕心裂肺。

汝伸手——

想要接住——

屈原的——

身体。

但——

汝的手——

只抓住——

了一片——

虚无。

汝跪倒在——

屈原的遗体旁。

汝的眼眶——

湿润了。

但——

汝知道——

这不是——

悲伤的时候。

因为——

黑鸦——

还没有死。

战斗——

还在继续！

汝站起身——

紧紧攥住——

长剑。

汝的目光——

如刀——

盯着黑鸦。

「黑鸦——」

汝的声音——

冰冷如寒铁。

「今日——」

「汝——」

「必须——」

「死！」`,background:"mingde_hall_chu",nextNode:"ch_moru_006_n066"},{id:"ch_moru_006_n066",type:"narration",content:`「啊——」

汝大喝一声——

怒火中烧。

汝放下屈原的遗体——

站起身——

提起长剑——

向'影'的刺客冲去！

那为首的黑衣人——

正是'黑鸦'。

彼见汝冲来——

冷笑一声。

「找死！」

二人——

激战在一起。

剑光闪烁。

刀锋交错。

汝的剑法——

越来越凌厉。

心中——

是无比的悲痛。

和——

滔天的怒火！

忽然——

汝一剑刺出——

直取'黑鸦'的咽喉！

'黑鸦'大惊——

侧身闪避。

但——

汝的真正目标——

不是彼。

而是——

彼手中的剑！

汝的剑——

刺入'黑鸦'的手腕——

长剑飞出！

汝顺势一剑——

刺入'黑鸦'的胸口！

「你——」

'黑鸦'瞪大了眼睛。

「不可能——」

汝冷冷道。

「世上——」

「没有什么不可能。」

言罢——

汝抽出长剑。

'黑鸦'——

缓缓倒下。

其余刺客——

见首领已死——

纷纷逃散。

战斗——

终于结束了。`,background:"mingde_hall_chu",nextNode:"ch_moru_006_n067"},{id:"ch_moru_006_n067",type:"narration",content:`大殿之上。

一片狼藉。

汝立于尸体之中。

浑身是血。

有敌人的——

也有自己的。

但汝——

依然挺立。

楚王从暗处走出。

彼的脸色——

阴沉得可怕。

「这就是——」

彼咬牙切齿。

「'影'的真面目！」

楚王看向汝。

目光中——

多了几分敬意。

「孟轲——」

「汝——」

「是真正的英雄！」

汝躬身。

「大王——」

「屈原先生——」

「为护臣而死——」

「臣——」

「请大王——」

「为先生——」

「厚葬。」

楚王点头。

「这是自然的。」

「屈原——」

「是楚国的忠臣。」

「老夫——」

「绝不会忘记——」

「彼的功绩。」

楚王的目光变得锐利。

「孟轲——」

「老夫决定了。」

「合纵——」

「老夫参加！」

「'影'——」

「老夫——」

「必灭之！」`,background:"mingde_hall_chu",nextNode:"ch_moru_006_n068"},{id:"ch_moru_006_n068",type:"narration",content:`【线索整理】

一、汝获得齐王的支持，被派往楚国

二、路上遭遇刺客刺杀，九死一生

三、苏秦与汝在郢都重逢

四、屈原是汝父的同窗，"稷下四杰"之一

五、屈原与楚王不和，主张联齐抗秦

六、屈原答应出山，条件是汝要面见楚王

七、汝成功说服楚王，加入合纵联盟

八、'影'派人刺杀汝，被汝挫败

九、屈原为救汝而死，楚王震怒

十、楚王决心与'影'决一死战，合纵终成

---

【下一步】

合纵联盟已经形成。

但'影'不会善罢甘休。

汝将如何——

带领合纵联盟——

对抗强大的天子？

屈原的死——

又将如何影响汝？

---

【稷下学宫·问道百家】

【第六章·纵横 终】

【敬请期待 第七章·合纵】`,background:"miluo_river",nextNode:"ending_ch_moru_006_default"},{id:"ending_ch_moru_006_default",type:"ending",content:`【存档点】游戏已自动保存

---

合纵联盟已经形成。

屈原的死，又将如何影响汝？

---

【敬请期待 第七章·合纵】`,background:"miluo_river"}],Gr=[{id:"ch_moru_007_n001",type:"narration",content:`【第七章·合纵】

屈原的葬礼。

汨罗江畔。

细雨绵绵，如泣如诉。

汝立于屈原墓前。

手中，是一束白菊。

身旁，是苏秦。

「屈大夫——」

汝将白菊放在墓前。

汝的声音——

在雨中——

回荡。

「汝一生——」

「主张联齐抗秦——」

「合纵连横——」

「虽九死——」

「而未悔。」

「今日——」

「吾来告诉汝——」

「楚王已答应加入合纵——」

「汝的遗愿——」

「吾——」

「必继承之。」

雨打湿了汝的脸颊。

分不清是雨水，还是泪水。

汝从怀中——

取出一样东西。

那是一卷——

竹简。

上面写着——

「橘颂」二字。

「'后皇嘉树，橘徕服兮……'」

汝轻声诵读。

「这是屈大夫最后教吾的诗——」

「吾一直——」

「带在身边。」

苏秦在一旁默默站着。

良久——

彼开口了。

「孟轲——」

「楚王已经答应加入合纵。」

「接下来——」

「我们该怎么办？」

汝站起身。

目光如炬。

「合纵联盟——」

「已有齐、楚两国。」

「还差——」

「燕、赵、韩、魏。」

「吾要去——」

「说服这四国。」`,background:"miluo_funeral_rain",nextNode:"ch_moru_007_n002"},{id:"ch_moru_007_n002",type:"narration",content:`苏秦看着汝。

「四国——」

「可不是那么容易说服的。」

汝点头。

「吾知道。」

「燕国偏安一隅——」

「赵国与秦国接壤——」

「韩国夹缝中求生存——」

「魏国……」

汝沉吟片刻。

「魏国与秦国关系复杂。」

「但——」

汝的目光变得坚定。

「吾必须去。」

苏秦点头。

「那吾——」

「陪汝一起去。」

汝摇头。

「不。」

「汝留在楚国——」

「帮吾稳住楚王。」

苏秦眉头一皱。

「汝一人——」

「太危险了。」

汝微微一笑。

「吾走的是——」

「鬼谷子的旧路。」

「当年——」

「先父走通了。」

「吾——」

「也能走通。」`,background:"miluo_river",choices:[{id:"ch_moru_007_n002_c1",text:"先去燕国",nextNode:"ch_moru_007_n003",effects:{flags:{first_country:"yan"}}},{id:"ch_moru_007_n002_c2",text:"先去赵国",nextNode:"ch_moru_007_n004",effects:{flags:{first_country:"zhao"}}},{id:"ch_moru_007_n002_c3",text:"先去韩国",nextNode:"ch_moru_007_n005",effects:{flags:{first_country:"han"}}},{id:"ch_moru_007_n002_c4",text:"先去魏国",nextNode:"ch_moru_007_n006",effects:{flags:{first_country:"wei"}}}]},{id:"ch_moru_007_n003",type:"narration",content:`【燕国】

蓟城。

燕国都城。

汝一路北上——

历经半月——

终于抵达燕国。

蓟城——

不如临淄繁华——

也不如郢都雄伟。

但却有一股——

沉稳内敛之气。

燕国——

老姬姓诸侯。

自召公以来——

传承数百年。

燕人——

淳朴务实——

不善言辞——

却重信义。

汝走进城中。

心中盘算着——

该如何说服燕王。`,background:"ji_city",nextNode:"ch_moru_007_n007"},{id:"ch_moru_007_n004",type:"narration",content:`【赵国】

邯郸。

赵国都城。

汝一路向西——

历经十日——

终于抵达邯郸。

邯郸——

天下重镇。

北通燕代——

西接秦晋——

南连韩魏——

东临齐鲁。

赵人——

勇武豪迈——

与北方游牧接壤——

民风彪悍。

当年——

赵武灵王胡服骑射——

赵国曾盛极一时。

如今——

虽不复当年——

却仍是——

抗秦的中坚力量。

汝走进城中。

心中盘算着——

该如何说服赵王。`,background:"handan_city",nextNode:"ch_moru_007_n007"},{id:"ch_moru_007_n005",type:"narration",content:`【韩国】

新郑。

韩国都城。

汝一路向西——

历经八日——

终于抵达新郑。

新郑——

天下之中。

夹在秦、楚、魏之间——

四面受敌。

韩国——

七雄中最弱。

土地最少——

人口最寡——

兵力最弱。

但——

韩国却有一宝。

法家——

韩非子——

正是韩国人。

汝走进城中。

心中盘算着——

该如何说服韩王。`,background:"xinzheng_city",nextNode:"ch_moru_007_n007"},{id:"ch_moru_007_n006",type:"narration",content:`【魏国】

大梁。

魏国都城。

汝一路向东——

历经九日——

终于抵达大梁。

大梁——

天下繁华之城。

魏国——

曾为中原霸主。

当年——

魏惠王迁都大梁——

魏国盛极一时。

可惜——

马陵之战后——

魏国一蹶不振。

如今——

魏王——

是个什么样的人？

汝走进城中。

心中盘算着——

该如何说服魏王。`,background:"daliang_city",nextNode:"ch_moru_007_n007"},{id:"ch_moru_007_n007",type:"narration",content:`无论汝先去哪国——

汝都需要先找到——

能引荐汝的人。

汝知道——

在各国——

都有汝的"朋友"。

当年游学之时——

汝结识了不少人。

平原君、韩非子、信陵君——

皆与汝有旧。

但——

该如何接触他们？

汝在城中漫步。

忽然——

一人拦住了汝。

「汝是——」

「孟轲？」

汝抬头——

只见一青年男子——

身着华服——

气度不凡。

「在下——」

「燕国太子——」

「姬职。」

汝心头一震。

太子职？

燕国太子！

「久仰孟轲大名——」

「汝来燕国——」

「所为何事？」`,background:"city_street",nextNode:"ch_moru_007_n008"},{id:"ch_moru_007_n008",type:"narration",content:`汝心头一转。

太子职亲自来找汝——

这是天赐良机！

但——

汝该如何应对？

直接说明来意？

还是——

先试探太子的态度？

汝看着太子职。

彼目光中——

带着几分好奇。

似乎——

对汝颇感兴趣。

汝该如何回应？`,background:"city_street",choices:[{id:"ch_moru_007_n008_c1",text:"直接说明来意：合纵抗秦",nextNode:"ch_moru_007_n009",effects:{flags:{yan_approach:"direct"}}},{id:"ch_moru_007_n008_c2",text:"先试探太子的态度和立场",nextNode:"ch_moru_007_n010",effects:{flags:{yan_approach:"试探"}}}]},{id:"ch_moru_007_n009",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「太子殿下——」

「吾来燕国——」

「是为合纵之事。」

太子职眉头一挑。

「合纵？」

汝点头。

「合纵——」

「联合列国——」

「共同抗秦。」

「齐国、楚国——」

「已答应加入。」

「吾来——」

「是想请燕国——」

「也加入合纵。」

太子职沉默了。

良久——

彼开口了。

「汝可知——」

「燕国与秦国——」

「相隔甚远？」

「秦国欲攻燕国——」

「必须跨越韩、赵、魏三国。」

「燕国——」

「并不急于抗秦。」

汝心头一沉。

太子职说得有道理。

但——

汝该如何反驳？`,background:"city_street",nextNode:"ch_moru_007_n011"},{id:"ch_moru_007_n010",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝微微一笑。

「太子殿下——」

「汝如何知道吾？」

太子职笑了。

「孟轲——」

「汝在稷下学宫的论辩——」

「早已传遍天下。」

「'有帝王之佐'——」

「平原君如此评价汝。」

汝心头一震。

平原君——

竟如此看重汝。

「太子殿下——」

汝沉声道。

「汝对秦国——」

「是何态度？」

太子职沉吟片刻。

「秦国——」

「虎狼之国也。」

「彼蚕食列国——」

「野心勃勃。」

「燕国虽远——」

「却也不能坐视不理。」

汝眼前一亮。

太子职——

似乎有意抗秦！`,background:"city_street",nextNode:"ch_moru_007_n011"},{id:"ch_moru_007_n011",type:"dialogue",speaker:"太子职",emotion:"normal",content:`太子职看着汝。

「孟轲——」

「汝有《观心论》——」

「可知人心。」

「吾想问问汝——」

「汝觉得——」

「燕国该如何自处？」

汝心头一震。

这是太子职——

在考验汝！

汝该如何回答？`,background:"city_street",choices:[{id:"ch_moru_007_n011_c1",text:"联合抗秦，保全燕国",nextNode:"ch_moru_007_n012",effects:{flags:{yan_strategy:"alliance"}}},{id:"ch_moru_007_n011_c2",text:"静观其变，独善其身",nextNode:"ch_moru_007_n013",effects:{flags:{yan_strategy:"neutral"}}},{id:"ch_moru_007_n011_c3",text:"趁秦与列国交战，渔翁得利",nextNode:"ch_moru_007_n014",effects:{flags:{yan_strategy:"opportunist"}}}]},{id:"ch_moru_007_n012",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「太子殿下——」

「燕国若想长存——」

「唯有联合抗秦。」

太子职眉头一挑。

「哦？」

汝继续道。

「秦国——」

「蚕食列国——」

「并非只为扩张土地。」

「彼意在——」

「一统天下。」

「燕国虽远——」

「终有一天——」

「会被秦国盯上。」

「到那时——」

「燕国孤立无援——」

「唯有覆灭。」

太子职沉默了。

汝的话——

正中彼的要害。

「但若燕国加入合纵——」

汝继续道。

「便能与列国——」

「共御秦军。」

「秦国——」

「纵然强大——」

「也难以——」

「同时击败六国联军。」`,background:"city_street",nextNode:"ch_moru_007_n015"},{id:"ch_moru_007_n013",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉吟片刻。

「太子殿下——」

「依吾之见——」

「燕国或可——」

「暂观其变。」

太子职眉头一挑。

「哦？」

「汝且说来听听。」

汝沉声道。

「秦国与列国——」

「早晚必有一战。」

「燕国远离战场——」

「可趁此时——」

「整军经武——」

「增强国力。」

「待列国与秦国——」

「两败俱伤之时——」

「燕国再出手——」

「便可渔翁得利。」

太子职眼中闪过一丝光芒。

「渔翁得利——」

「汝所言——」

「不无道理。」

「但——」

太子职看着汝。

「此计——」

「需要等待太久。」

「燕王——」

「未必有耐心——」

「等下去。」`,background:"city_street",nextNode:"ch_moru_007_n015"},{id:"ch_moru_007_n014",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝微微一笑。

「太子殿下——」

「吾有一策——」

「可使燕国——」

「坐收渔翁之利。」

太子职来了兴趣。

「汝且说来听听。」

汝沉声道。

「秦国——」

「虽强——」

「却有内患。」

「秦王年迈——」

「储位之争——」

「日趋激烈。」

「若燕国能——」

「趁此机会——」

「与列国联手——」

「逼迫秦国——」

「签订盟约——」

「燕国便可不战——」

「而获大利。」

太子职眼前一亮。

「此计——」

「妙哉！」

「但——」

太子职看着汝。

「汝想要什么？」`,background:"city_street",nextNode:"ch_moru_007_n015"},{id:"ch_moru_007_n015",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「吾想要——」

「燕国加入合纵。」

太子职沉默了。

良久——

彼开口了。

「孟轲——」

「汝之言——」

「吾会转达父王。」

「但——」

「能否成功——」

「吾不敢保证。」

汝拱手。

「多谢太子殿下。」

太子职微微一笑。

「汝先在驿馆住下——」

「待吾禀报父王——」

「再做定夺。」

汝点头。

「多谢殿下。」

言罢——

汝随太子职——

前往驿馆。

心中——

却思绪万千。

燕王——

会答应吗？`,background:"city_street",nextNode:"ch_moru_007_n016"},{id:"ch_moru_007_n016",type:"narration",content:`三日后。

驿馆中。

汝正在读书——

忽然——

一人匆匆跑来。

「孟轲公子——」

「燕王——」

「召见汝！」

汝心头一震。

来了！

燕王——

要见汝了！

汝整理衣冠——

跟随使者——

向王宫走去。

心中——

却平静如水。

这些年的历练——

早已让汝——

宠辱不惊。

无论燕王——

是何种态度——

汝都会——

尽全力说服彼。`,background:"yan_palace",nextNode:"ch_moru_007_n017"},{id:"ch_moru_007_n017",type:"narration",content:`燕王宫。

大殿之上。

汝见到了燕王。

燕王——

年约五旬——

面容威严——

目光深沉。

「汝就是孟轲？」

燕王开口。

「正是臣。」汝躬身行礼。

燕王打量着汝。

「汝来燕国——」

「所为何事？」

汝沉声道。

「大王——」

「臣为合纵之事而来。」

燕王冷笑一声。

「合纵？」

「汝想联合列国——」

「共同抗秦？」

汝点头。

「正是。」

燕王沉默了。

良久——

彼开口了。

「孟轲——」

「汝可知——」

「燕国与秦国——」

「相隔甚远？」

「秦国欲攻燕国——」

「必先过韩、赵、魏。」

「燕国——」

「何必趟这浑水？」

汝早有准备。

「大王——」

「臣有一言——」

「不知当讲不当讲。」`,background:"yan_throne_room",nextNode:"ch_moru_007_n018"},{id:"ch_moru_007_n018",type:"dialogue",speaker:"燕王",emotion:"normal",content:`燕王看着汝。

「讲。」

汝深吸一口气。

「大王——」

「秦国虽远——」

「却是燕国的心腹大患。」

燕王眉头一皱。

「此话怎讲？」

汝沉声道。

「秦国——」

「蚕食六国——」

「意在一统天下。」

「今日不取韩魏——」

「明日必取赵燕。」

「唇亡齿寒——」

「古有明训。」

「若列国被秦各个击破——」

「燕国岂能独善其身？」

燕王沉默了。

汝继续道。

「且秦国——」

「狼子野心——」

「早有吞燕之意。」

「大王可知——」

「秦将李牧——」

「已陈兵边境？」

燕王神色一变。

「什么？」

「李牧——」

「已至边境？」

汝点头。

「千真万确。」

「秦国虎视眈眈——」

「燕国危在旦夕。」

「大王——」

「不可不察。」`,background:"yan_throne_room",nextNode:"ch_moru_007_n019"},{id:"ch_moru_007_n019",type:"dialogue",speaker:"燕王",emotion:"interested",content:`燕王神色凝重。

「李牧陈兵边境——」

「此事——」

「当真？」

汝点头。

「臣岂敢欺瞒大王。」

「秦国的野心——」

「不止于韩魏——」

「而是整个天下。」

燕王沉默了。

良久——

彼开口了。

「孟轲——」

「汝想要燕国——」

「如何做？」

汝沉声道。

「臣希望——」

「燕国加入合纵——」

「与齐、楚、赵、韩、魏——」

「六国联手——」

「共抗秦国。」

燕王沉吟片刻。

「六国——」

「能打败秦国吗？」

汝目光坚定。

「能。」

「秦国虽强——」

「却有内患。」

「秦王年迈——」

「储位之争——」

「日趋激烈。」

「若六国联手——」

「必能逼迫秦国——」

「签订盟约——」

「保天下太平。」`,background:"yan_throne_room",choices:[{id:"ch_moru_007_n019_c1",text:"向燕王展示《观心论》",nextNode:"ch_moru_007_n020",effects:{flags:{yan说服:"观心论"}}},{id:"ch_moru_007_n019_c2",text:"以燕国利益为核心说服",nextNode:"ch_moru_007_n021",effects:{flags:{yan说服:"利益"}}},{id:"ch_moru_007_n019_c3",text:"以大义名分说服",nextNode:"ch_moru_007_n022",effects:{flags:{yan说服:"大义"}}}]},{id:"ch_moru_007_n020",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝从怀中取出《观心论》。

「大王——」

「此乃鬼谷子亲传之书。」

「天下仅此一份。」

燕王眼前一亮。

「《观心论》——」

「久闻其名。」

「今日得见——」

「实乃幸事。」

汝将竹简呈上。

「臣愿将此书——」

「献予大王。」

燕王接过——

仔细端详。

展开一看——

便被其中的内容——

深深吸引。

良久——

燕王合上竹简。

「妙哉——」

「此书——」

「果真不凡。」

燕王看向汝。

「孟轲——」

「汝愿将此书——」

「献予燕国？」

汝点头。

「正是。」

「臣希望——」

「大王能加入合纵——」

「共抗秦国。」`,background:"yan_throne_room",nextNode:"ch_moru_007_n023"},{id:"ch_moru_007_n021",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「大王——」

「臣知燕国——」

「向来不喜征战。」

「但——」

「此番合纵——」

「对燕国——」

「大有裨益。」

燕王眉头一挑。

「哦？」

「汝说来听听。」

汝沉声道。

「其一——」

「合纵若成——」

「燕国可获安全保障。」

「其二——」

「合纵成功后——」

「列国瓜分秦国之地——」

「燕国可分得——」

「北方大片领土。」

「其三——」

「燕国可借此机会——」

「与列国——」

「建立友好关系。」

「为日后——」

「奠定基础。」

燕王眼中闪过光芒。

「汝所言——」

「不无道理。」`,background:"yan_throne_room",nextNode:"ch_moru_007_n023"},{id:"ch_moru_007_n022",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「大王——」

「天下纷争——」

「已有数百年。」

「百姓——」

「生灵涂炭——」

「苦不堪言。」

「秦国穷兵黩武——」

「欲一统天下——」

「然——」

「天道无常——」

「物极必反。」

「若任秦肆虐——」

「天下——」

「将永无宁日。」

汝目光坚定。

「大王——」

「燕国——」

「自召公以来——」

「传承数百年。」

「燕人——」

「重信义——」

「讲仁德。」

「若大王能加入合纵——」

「共抗暴秦——」

「此乃——」

「顺应天道——」

「拯救苍生——」

「之大义也！」`,background:"yan_throne_room",nextNode:"ch_moru_007_n023"},{id:"ch_moru_007_n023",type:"narration",content:`燕王沉默了。

良久——

彼开口了。

「孟轲——」

「汝之言——」

「朕听进去了。」

「但——」

燕王看着汝。

「此事——」

「朕需要——」

「与群臣商议。」

汝拱手。

「臣——」

「静候佳音。」

燕王点头。

「汝先退下吧。」

汝躬身行礼。

转身离去。

心中——

却并不轻松。

燕王——

会答应吗？

三日后——

消息传来。

「燕王——」

「答应加入合纵了！」

汝心头狂喜。

成了！

燕国——

加入了合纵！

合纵联盟——

又添一国！`,background:"yan_throne_room",nextNode:"ch_moru_007_n024"},{id:"ch_moru_007_n024",type:"narration",content:`【赵国】

邯郸。

汝离开燕国——

一路向南——

来到赵国。

赵国——

北方强国。

当年——

赵武灵王胡服骑射——

赵军战力大增。

如今——

赵国仍是——

抗秦的中坚力量。

平原君赵胜——

是汝的故交。

汝此行——

正是要见平原君。

汝来到平原君府上。

「在下孟轲——」

「求见平原君。」

门房进去通报。

不多时——

平原君亲自出来迎接。

「孟轲——」

「汝怎么来了？」

汝拱手。

「君上——」

「吾为合纵之事——」

「而来。」`,background:"handan_city",nextNode:"ch_moru_007_n025"},{id:"ch_moru_007_n025",type:"dialogue",speaker:"平原君",emotion:"happy",content:`平原君将汝迎入府中。

「合纵之事——」

彼神色凝重。

「吾早有耳闻。」

「齐、楚、燕——」

「皆已加入。」

「汝来——」

「是想让赵国——」

「也加入？」

汝点头。

「正是。」

平原君沉吟片刻。

「赵国——」

「与秦国——」

「接壤最深。」

「秦若攻赵——」

「赵必首当其冲。」

「吾——」

「自然希望合纵成功。」

「但——」

平原君看着汝。

「赵王——」

「未必会答应。」

汝心头一震。

「为何？」

平原君叹息一声。

「赵王——」

「对秦国——」

「心存畏惧。」

「当年——」

「长平之战——」

「赵国损失四十万大军。」

「此战之后——」

「赵人——」

「谈秦色变。」`,background:"pingyuan_residence",nextNode:"ch_moru_007_n026"},{id:"ch_moru_007_n026",type:"narration",content:`汝沉默了。

长平之战——

那是赵国的噩梦。

四十五万赵军——

被秦将白起坑杀。

赵国——

从此一蹶不振。

「君上——」

汝沉声道。

「正因如此——」

「赵国才更应该——」

「加入合纵。」

平原君看着汝。

「汝有何高见？」

汝沉声道。

「长平之败——」

「非赵军之过——」

「而是——」

「赵括之过。」

「赵括——」

「纸上谈兵——」

「不知变通——」

「以致大败。」

平原君点头。

「此言——」

「不无道理。」

汝继续道。

「如今——」

「赵国有李牧——」

「名将也。」

「若合纵成功——」

「李牧便可——」

「率赵军——」

「一雪前耻！」`,background:"pingyuan_residence",nextNode:"ch_moru_007_n027"},{id:"ch_moru_007_n027",type:"dialogue",speaker:"平原君",emotion:"interested",content:`平原君眼中闪过光芒。

「李牧——」

「确是名将。」

「但——」

彼叹息一声。

「李牧与赵王——」

「关系不和。」

汝心头一震。

「为何？」

平原君沉声道。

「李牧——」

「主张抗秦。」

「而赵王——」

「宠信郭开——」

「郭开——」

「是亲秦派。」

「二人——」

「势同水火。」

汝眉头紧锁。

赵国内部——

竟然也有亲秦派！

「君上——」

汝沉声道。

「能否——」

「安排吾见赵王？」

平原君沉吟片刻。

「可以。」

「但——」

「汝要小心。」

「郭开——」

「在赵王面前——」

「说了汝不少坏话。」

汝心头一沉。

看来——

说服赵王——

不会那么容易。`,background:"pingyuan_residence",nextNode:"ch_moru_007_n028"},{id:"ch_moru_007_n028",type:"narration",content:`翌日。

赵王宫。

汝随平原君——

进入大殿。

赵王——

端坐于王座之上。

彼年约四旬——

面容阴沉——

目光中带着几分畏惧。

果然——

是一个怯战之人。

在赵王身旁——

站着一名大臣。

此人——

尖嘴猴腮——

眼神闪烁。

想必——

就是郭开了。

「参见赵王。」

汝躬身行礼。

赵王看了汝一眼。

「汝就是孟轲？」

「正是臣。」

赵王冷笑一声。

「汝来赵国——」

「是想让赵国——」

「加入汝那个合纵？」

汝点头。

「正是。」

赵王正要开口——

郭开忽然插嘴。

「大王——」

「臣有话说。」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n029"},{id:"ch_moru_007_n029",type:"dialogue",speaker:"郭开",emotion:"normal",content:`郭开阴恻恻道。

「大王——」

「臣以为——」

「此事万万不可。」

赵王眉头一皱。

「哦？」

「汝且说来听听。」

郭开道。

「合纵——」

「劳民伤财。」

「且秦国强大——」

「六国联手——」

「也未必能胜。」

「若合纵失败——」

「赵国——」

「首当其冲。」

「不如——」

「与秦国修好——」

「保我赵国——」

「平安。」

汝心头一沉。

郭开——

果然是亲秦派。

汝该如何反驳？`,background:"zhao_throne_room",choices:[{id:"ch_moru_007_n029_c1",text:"揭露郭开受贿的事实",nextNode:"ch_moru_007_n030",effects:{flags:{zhao_strategy:"expose"}}},{id:"ch_moru_007_n029_c2",text:"以唇亡齿寒之理说服",nextNode:"ch_moru_007_n031",effects:{flags:{zhao_strategy:"reasoning"}}},{id:"ch_moru_007_n029_c3",text:"请求李牧出面支持",nextNode:"ch_moru_007_n032",effects:{flags:{zhao_strategy:"li_mu"}}}]},{id:"ch_moru_007_n030",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝冷笑一声。

「郭大人——」

「汝说与秦国修好——」

「可保赵国平安？」

郭开眉头一皱。

「正是。」

汝沉声道。

「那吾问汝——」

「秦国为何要给赵国——」

「如此多的黄金——」

「作为岁币？」

郭开脸色一变。

「汝——」

「汝在胡说八道！」

汝冷笑。

「吾胡说？」

「郭大人——」

「汝收受秦国黄金——」

「共三万两——」

「以为吾不知？」

郭开脸色大变。

「血口喷人！」

赵王神色微变。

看向郭开。

「郭开——」

「汝——」

「可有此事？」

郭开慌了。

「大——大王——」

「臣——」

「臣没有——」

汝冷笑。

「证据——」

「就在这里。」

汝从怀中取出一封信。

「这是——」

「秦国丞相——」

「给汝的密信。」

「汝与秦国——」

「勾结多年——」

「出卖赵国——」

「证据确凿！」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n033"},{id:"ch_moru_007_n031",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「郭大人——」

「汝说与秦国修好——」

「可保赵国平安？」

郭开冷笑。

「自然。」

汝摇头。

「非也。」

「汝可知——」

「当年——」

「韩国也曾与秦国修好？」

郭开脸色一变。

「结果如何？」

「韩国——」

「被秦国——」

「一点一点蚕食——」

「直至灭亡。」

「赵国若与秦国修好——」

「不过是——」

「砧板上的鱼肉——」

「任人宰割！」

郭开脸色铁青。

「汝——」

汝继续道。

「唇亡齿寒——」

「古有明训。」

「若列国被秦各个击破——」

「赵国岂能独存？」

「到那时——」

「赵王——」

「将何以自处？」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n034"},{id:"ch_moru_007_n032",type:"narration",content:`汝深吸一口气。

「大王——」

「臣有一请。」

赵王眉头一挑。

「讲。」

「臣希望——」

「能让李牧将军——」

「也来大殿——」

「听听臣的意见。」

赵王沉默了。

郭开急忙道。

「大王——」

「此事万万不可——」

「李牧——」

「与大王——」

「素有嫌隙——」

「若让彼来——」

「恐怕——」

赵王抬手打断郭开。

「够了。」

赵王看向汝。

「好。」

「朕——」

「准了。」

不多时——

李牧走进大殿。

彼身披铠甲——

气势威武——

目光如电。

「臣李牧——」

「参见大王。」

赵王点头。

「李将军——」

「这位是孟轲——」

「有话要对你说。」

李牧看向汝。

目光锐利。

「孟轲？」

「久仰大名。」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n035"},{id:"ch_moru_007_n033",type:"narration",content:`赵王看完密信——

脸色铁青。

「郭开——」

「汝——」

「还有何话说？」

郭开扑通一声跪下。

「大——大王——」

「臣——」

「臣是被冤枉的——」

赵王冷笑。

「冤枉？」

「这密信上的私印——」

「难道也是假的？」

郭开——

瘫倒在地。

再也说不出话。

赵王一挥手。

「来人——」

「将郭开——」

「打入死牢！」

两名侍卫上前——

将郭开拖走。

郭开的惨叫声——

渐渐远去。

赵王看向汝。

「孟轲——」

「朕——」

「错怪了汝。」

汝拱手。

「大王圣明。」

赵王沉吟片刻。

「合纵之事——」

「朕——」

「答应了！」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n036"},{id:"ch_moru_007_n034",type:"narration",content:`赵王听完汝的话——

沉默良久。

「孟轲——」

汝拱手。

「大王。」

赵王叹息一声。

「汝说得有理。」

「但——」

赵王看向李牧。

「朕——」

「需要有人——」

「能给朕信心。」

李牧上前一步。

「大王——」

「臣愿以性命担保——」

「合纵必胜！」

「臣——」

「愿率赵军——」

「与秦军——」

「决一死战！」

赵王看着李牧。

眼中闪过光芒。

「李将军——」

「朕——」

「信汝。」

赵王看向汝。

「孟轲——」

「合纵之事——」

「朕——」

「答应了！」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n036"},{id:"ch_moru_007_n035",type:"narration",content:`汝看向李牧。

「李将军——」

「汝可愿——」

「支持合纵？」

李牧目光如炬。

「合纵抗秦——」

「李牧——」

「求之不得！」

「当年长平之战——」

「赵国损失四十万儿郎——」

「此仇——」

「李牧——」

「没齿难忘！」

汝沉声道。

「若合纵成功——」

「李将军——」

「可愿率军——」

「一雪前耻？」

李牧眼中闪过光芒。

「只要合纵成——」

「老夫——」

「愿做先锋！」

李牧转向赵王。

「大王——」

「臣请——」

「率军加入合纵——」

「共抗秦国！」

赵王看着李牧。

良久——

彼开口了。

「好。」

「合纵之事——」

「朕——」

「答应了！」`,background:"zhao_throne_room",nextNode:"ch_moru_007_n036"},{id:"ch_moru_007_n036",type:"narration",content:`汝心头狂喜。

赵国——

加入了合纵！

合纵联盟——

已有四国！

齐、楚、燕、赵——

加上之前的努力——

还差韩国和魏国！

但——

时间紧迫。

天子的眼线——

无处不在。

"影"——

随时可能出手。

汝必须——

尽快完成合纵！

正当汝准备离开赵国时——

平原君匆匆赶来。

「孟轲——」

「出事了！」

汝心头一紧。

「何事？」

平原君神色慌张。

「'影'的人——」

「在邯郸——」

「刺杀了——」

「一名合纵使臣！」

汝瞪大了眼睛。

「什么？」

「刺杀？」

「是哪国的使臣？」

平原君沉声道。

「韩国使臣——」

「郑朱。」`,background:"handan_city",nextNode:"ch_moru_007_n037"},{id:"ch_moru_007_n037",type:"narration",content:`汝心头一震。

韩国使臣——

被刺杀了！

这——

是"影"的阴谋！

他们想——

破坏合纵！

「郑朱——」

汝沉声道。

「是来——」

「参加合纵大会的？」

平原君点头。

「正是。」

「彼代表韩国——」

「来与各国——」

「商讨合纵之事。」

「没想到——」

「刚到邯郸——」

「就被刺杀了。」

汝紧紧攥住拳头。

"影"——

这是要——

杀一儆百！

「平原君——」

汝沉声道。

「汝觉得——」

「韩国会——」

「如何反应？」

平原君叹息一声。

「韩国——」

「本就弱小。」

「使臣被刺杀——」

「韩王必定——」

「震怒——」

「但也——」

「可能——」

「畏惧——」

「而退出合纵。」

汝心头一沉。

必须——

阻止这件事！`,background:"handan_city",choices:[{id:"ch_moru_007_n037_c1",text:"立刻赶往韩国，稳住韩王",nextNode:"ch_moru_007_n038",effects:{flags:{han_crisis:"direct"}}},{id:"ch_moru_007_n037_c2",text:"先在邯郸调查刺杀真相",nextNode:"ch_moru_007_n039",effects:{flags:{han_crisis:"investigate"}}},{id:"ch_moru_007_n037_c3",text:"请求平原君出面安抚韩国",nextNode:"ch_moru_007_n040",effects:{flags:{han_crisis:"pingyuan"}}}]},{id:"ch_moru_007_n038",type:"narration",content:`汝决定——

立刻赶往韩国！

时间紧迫——

不容有失。

汝辞别平原君——

快马加鞭——

向新郑进发。

一路上——

汝日夜兼程——

不敢有片刻停歇。

三日后——

汝终于抵达新郑。

韩国都城——

气氛紧张。

汝能感觉到——

整座城市——

都笼罩在恐惧之中。

郑朱之死——

给韩国——

带来了巨大的冲击。

汝来到王宫——

请求觐见韩王。

「在下孟轲——」

「求见韩王——」

「有要事相商。」`,background:"xinzheng_city",nextNode:"ch_moru_007_n041"},{id:"ch_moru_007_n039",type:"narration",content:`汝决定——

先调查真相。

汝来到刺杀现场——

仔细勘察。

郑朱——

死在驿馆之中。

彼身中三剑——

一剑——

刺穿心脏——

一击毙命。

凶手——

手法老练——

显然是——

训练有素的刺客。

汝在现场——

发现了一枚令牌。

令牌上——

刻着一只——

展翅的黑鸦。

汝心头一震。

黑鸦——

"影"的刺客！

这果然——

是"影"的阴谋！

但——

汝该如何——

将这个证据——

公之于众？`,background:"yiguan_gaozheng",nextNode:"ch_moru_007_n041"},{id:"ch_moru_007_n040",type:"narration",content:`汝找到平原君。

「君上——」

「吾有一请。」

平原君看着汝。

「汝想——」

「让吾出面——」

「安抚韩国？」

汝点头。

「正是。」

「郑朱之死——」

「让韩国——」

「人心惶惶。」

「若无人出面安抚——」

「韩国——」

「可能退出合纵。」

平原君沉吟片刻。

「好。」

「吾去。」

「但——」

平原君看着汝。

「汝要去——」

「做另一件事。」

汝心头一震。

「何事？」

「找到——」

平原君沉声道。

「刺杀的证据。」

「只有证据——」

「才能——」

「堵住——」

「所有人的嘴。」

汝点头。

「吾明白。」`,background:"handan_city",nextNode:"ch_moru_007_n041"},{id:"ch_moru_007_n041",type:"narration",content:`无论汝选择哪条路——

汝都必须——

去见韩王。

韩王——

年约五旬——

面容憔悴——

目光中带着恐惧。

郑朱之死——

显然给彼——

带来了巨大的打击。

「你就是孟轲？」

韩王开口。

「正是臣。」

韩王冷笑。

「你来——」

「是想让韩国——」

「继续合纵？」

汝点头。

「正是。」

韩王一拍扶手。

「合纵！」

「合纵！」

「你们就知道合纵！」

「郑朱——」

「死在邯郸——」

「就是因为合纵！」

「韩国——」

「本就弱小——」

「经不起——」

「这样的牺牲！」

汝该如何——

说服韩王？`,background:"han_throne_room",choices:[{id:"ch_moru_007_n041_c1",text:'揭露"影"才是真凶',nextNode:"ch_moru_007_n042",effects:{flags:{han_strategy:"expose_shadow"}}},{id:"ch_moru_007_n041_c2",text:"以韩国利益说服",nextNode:"ch_moru_007_n043",effects:{flags:{han_strategy:"interest"}}},{id:"ch_moru_007_n041_c3",text:"请求韩非子出面帮助",nextNode:"ch_moru_007_n044",effects:{flags:{han_strategy:"hanfeizi"}}}]},{id:"ch_moru_007_n042",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「大王——」

「郑朱之死——」

「不是合纵之过——」

「而是——」

「'影'的阴谋！」

韩王眉头一皱。

「'影'？」

汝点头。

「'影'——」

「是天子建立的——」

「秘密组织。」

「彼等——」

「遍布天下——」

「无处不在。」

「郑朱——」

「就是被'影'刺杀的！」

汝取出那枚令牌。

「这是——」

「在现场找到的——」

「'影'的令牌。」

韩王接过令牌——

脸色大变。

「这——」

「这是——」

「天子的——」

「暗卫？」

汝点头。

「正是。」

「天子——」

「不愿看到合纵成功——」

「所以——」

「派人刺杀郑朱——」

「想以此——」

「吓退韩国。」`,background:"han_throne_room",nextNode:"ch_moru_007_n045"},{id:"ch_moru_007_n043",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「大王——」

「韩国——」

「虽小——」

「却是天下之中。」

「秦若灭韩——」

「便能——」

「切断——」

「南北联络。」

「到那时——」

「楚国、燕国——」

「皆成孤岛。」

「唇亡齿寒——」

「大王——」

「不可不察。」

韩王沉默了。

汝继续道。

「且——」

「合纵若成——」

「韩国——」

「可得——」

「数重保障。」

「其一——」

「六国联军——」

「共守韩国——」

「秦不敢轻犯。」

「其二——」

「合纵成功后——」

「列国瓜分秦国之地——」

「韩国可分得——」

「宜阳——」

「等富饶之地。」

韩王眼中闪过光芒。

「汝所言——」

「当真？」`,background:"han_throne_room",nextNode:"ch_moru_007_n045"},{id:"ch_moru_007_n044",type:"narration",content:`汝沉声道。

「大王——」

「臣请——」

「召韩非子先生——」

「前来议事。」

韩王眉头一皱。

「韩非？」

「汝认识彼？」

汝点头。

「韩非子——」

「是臣的故交。」

「当年——」

「臣在稷下学宫——」

「曾与彼——」

「论道多日。」

韩王沉吟片刻。

「好。」

「来人——」

「召韩非子。」

不多时——

韩非子走进大殿。

彼身着儒服——

面容清癯——

目光深邃。

「韩非——」

「参见大王。」

韩王点头。

「韩非——」

「这位是孟轲——」

「汝认识？」

韩非子看向汝——

眼中闪过一丝惊喜。

「孟轲——」

「汝怎么来了？」`,background:"han_throne_room",nextNode:"ch_moru_007_n045"},{id:"ch_moru_007_n045",type:"narration",content:`汝拱手。

「韩非兄——」

「别来无恙。」

韩非子微微一笑。

「无恙。」

「倒是汝——」

「消瘦了许多。」

汝苦笑。

「这些年——」

「奔波劳碌——」

「难免消瘦。」

韩非子看向韩王。

「大王——」

「孟轲来此——」

「是为合纵之事？」

韩王点头。

「正是。」

韩非子沉吟片刻。

「大王——」

「臣以为——」

「合纵——」

「可行。」

韩王眉头一挑。

「哦？」

「汝说来听听。」

韩非子沉声道。

「韩国——」

「夹在秦、楚、魏之间——」

「四面受敌。」

「若不联合列国——」

「迟早——」

「被秦所灭。」

「不如——」

「趁此机会——」

「加入合纵——」

「借列国之力——」

「保全韩国。」`,background:"han_throne_room",nextNode:"ch_moru_007_n046"},{id:"ch_moru_007_n046",type:"narration",content:`韩王沉默了。

良久——

彼开口了。

「韩非——」

「汝当真觉得——」

「合纵能成？」

韩非子点头。

「能。」

「秦国——」

「虽强——」

「却有内患。」

「秦王年迈——」

「储位之争——」

「日趋激烈。」

「若六国联手——」

「必能——」

「逼迫秦国——」

「签订盟约。」

韩王叹息一声。

「罢了。」

「既然韩非——」

「也这么说——」

「那朕——」

「便再信一次。」

韩王看向汝。

「孟轲——」

「韩国——」

「加入合纵。」

汝心头狂喜。

韩国——

加入了合纵！

合纵联盟——

已有五国！

只差——

魏国！`,background:"han_throne_room",nextNode:"ch_moru_007_n047"},{id:"ch_moru_007_n047",type:"narration",content:`【魏国】

大梁。

汝离开韩国——

一路向东——

来到魏国。

魏国——

当年中原霸主。

如今——

虽不复当年——

却仍是——

天下重要的国家。

魏王——

是个什么样的人？

汝心中盘算着。

魏国——

与秦国——

关系复杂。

当年——

秦魏交战——

魏国损失惨重。

但——

魏国朝堂——

也有亲秦派。

汝该如何——

说服魏王？`,background:"daliang_city",nextNode:"ch_moru_007_n048"},{id:"ch_moru_007_n048",type:"narration",content:`正当汝思考时——

一人匆匆走来。

汝抬头——

竟是信陵君！

「孟轲！」

信陵君快步上前。

「汝怎么来了？」

汝心头一喜。

「信陵君——」

「吾正要找汝。」

信陵君拉住汝。

「此处不是说话的地方——」

「汝先跟吾来。」

汝跟随信陵君——

来到一处僻静的院落。

信陵君关上门——

神色凝重。

「孟轲——」

「汝来魏国——」

「是为了合纵？」

汝点头。

「正是。」

信陵君叹息一声。

「汝来得——」

「不巧。」

汝心头一沉。

「何出此言？」

信陵君沉声道。

「魏王——」

「对合纵——」

「态度暧昧。」

「朝中——」

「亲秦派——」

「势力很大。」

汝心头一沉。

果然——

魏国是最难说服的。`,background:"xinling_residence",nextNode:"ch_moru_007_n049"},{id:"ch_moru_007_n049",type:"dialogue",speaker:"信陵君",emotion:"normal",content:`汝问道。

「信陵君——」

「魏王——」

「是何态度？」

信陵君沉吟片刻。

「魏王——」

「表面中立——」

「实则——」

「偏向秦国。」

「当年——」

「吾窃符救赵——」

「得罪了魏王。」

「魏王——」

「至今耿耿于怀。」

汝心头一沉。

信陵君与魏王——

关系不和。

这——

对汝很不利。

「信陵君——」

汝沉声道。

「汝可有——」

「办法——」

「说服魏王？」

信陵君苦笑。

「魏王——」

「刚愎自用——」

「不易说服。」

「但——」

信陵君看着汝。

「有一个人——」

「或许能帮汝。」

汝心头一震。

「谁？」

「范雎——」

信陵君沉声道。

「魏国宰相——」

「虽是亲秦派——」

「却心系魏国——」

「并非——」

「全然不顾大局。」`,background:"xinling_residence",nextNode:"ch_moru_007_n050"},{id:"ch_moru_007_n050",type:"narration",content:`汝心头一转。

范雎——

魏国宰相——

亲秦派——

但心系魏国。

或许——

可以通过范雎——

说服魏王？

「信陵君——」

汝沉声道。

「汝能否——」

「安排吾——」

「见一见范雎？」

信陵君沉吟片刻。

「可以。」

「但——」

信陵君看着汝。

「汝要小心。」

「范雎——」

「老谋深算——」

「不好对付。」

汝点头。

「吾明白。」

信陵君叹息一声。

「那便——」

「明日前往——」

「相府拜访。」

汝拱手。

「多谢信陵君。」

信陵君摆手。

「不必谢。」

「你我——」

「是故交。」

「汝——」

「加油。」`,background:"xinling_residence",nextNode:"ch_moru_007_n051"},{id:"ch_moru_007_n051",type:"narration",content:`翌日。

相府。

汝随信陵君——

来到范雎府上。

范雎——

年约六旬——

白发苍苍——

却目光如炬。

「信陵君——」

范雎看向汝二人。

「今日——」

「来此何事？」

信陵君拱手。

「范相——」

「这位是孟轲——」

「稷下学宫学子——」

「来见——」

「魏王——」

「为合纵之事。」

范雎冷笑。

「合纵？」

「又是合纵。」

「汝等——」

「还想合纵？」

汝上前一步。

「范相——」

「汝认为——」

「魏国——」

「该当如何？」

范雎看着汝。

目光深邃。

「魏国——」

「当务之急——」

「是——」

「保全自己——」

「而非——」

「与秦国——」

「为敌。」`,background:"wei_prime_minister_residence",nextNode:"ch_moru_007_n052"},{id:"ch_moru_007_n052",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「范相——」

「保全魏国——」

「唯有合纵。」

范雎冷笑。

「合纵？」

「汝可知——」

「当年——」

「五国伐齐——」

「齐国——」

「险些亡国？」

「合纵——」

「未必可靠。」

汝摇头。

「范相——」

「此一时——」

「彼一时也。」

「当年——」

「齐国被合纵攻伐——」

「是因为齐国——」

「灭了宋国——」

「引起众怒。」

「但——」

「魏国不同。」

「魏国——」

「若加入合纵——」

「不是攻伐——」

「而是——」

「防守。」

范雎眉头一挑。

「继续。」

汝沉声道。

「秦国——」

「虎狼之国——」

「欲吞并天下。」

「魏国——」

「首当其冲。」

「若不合纵——」

「魏国——」

「迟早被秦——」

「所灭。」`,background:"wei_prime_minister_residence",nextNode:"ch_moru_007_n053"},{id:"ch_moru_007_n053",type:"dialogue",speaker:"范雎",emotion:"normal",content:`范雎沉默了。

良久——

彼开口了。

「孟轲——」

「汝说得有理。」

「但——」

范雎看着汝。

「魏王——」

「未必听得进去。」

「汝要想——」

「说服魏王——」

「必须——」

「拿出——」

「足够的筹码。」

汝心头一震。

范雎——

似乎愿意帮忙？

「范相——」

汝沉声道。

「汝想要——」

「什么筹码？」

范雎沉吟片刻。

「汝若能让——」

「秦军——」

「在函谷关——」

「受阻——」

「三月以上——」

「老夫——」

「便说服魏王——」

「加入合纵。」

汝心头一转。

函谷关——

秦国的门户——

要塞之地。

若能让秦军——

在函谷关——

受阻三月——

那便能证明——

合纵的力量！`,background:"wei_prime_minister_residence",nextNode:"ch_moru_007_n054"},{id:"ch_moru_007_n054",type:"narration",content:`但——

汝该如何——

让秦军——

在函谷关——

受阻三月？

这——

几乎是不可能的任务。

函谷关——

地势险要——

一夫当关——

万夫莫开。

秦军——

若死守不出——

六国联军——

也难以攻破。

除非——

有内应。

或者——

有别的办法。

汝该如何应对？`,background:"wei_prime_minister_residence",choices:[{id:"ch_moru_007_n054_c1",text:"答应范雎的条件",nextNode:"ch_moru_007_n055",effects:{flags:{wei_condition:"accept"}}},{id:"ch_moru_007_n054_c2",text:"向范雎说明魏国独善其身不可行",nextNode:"ch_moru_007_n056",effects:{flags:{wei_condition:"reasoning"}}},{id:"ch_moru_007_n054_c3",text:"请求信陵君帮忙",nextNode:"ch_moru_007_n057",effects:{flags:{wei_condition:"xinling"}}}]},{id:"ch_moru_007_n055",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「好。」

「范相——」

「一言为定。」

「三月之内——」

「吾必让秦军——」

「在函谷关——」

「受阻。」

范雎眉头一挑。

「汝——」

「当真有把握？」

汝点头。

「吾——」

「必不食言。」

范雎看着汝。

良久——

彼开口了。

「好。」

「老夫——」

「等汝的好消息。」

汝拱手。

「多谢范相。」

言罢——

汝转身离去。

心中——

却思绪万千。

函谷关——

三月——

汝该如何——

做到？`,background:"wei_prime_minister_residence",nextNode:"ch_moru_007_n058"},{id:"ch_moru_007_n056",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「范相——」

「汝以为——」

「魏国——」

「独善其身——」

「便能——」

「保全自己？」

范雎眉头一皱。

「此话何意？」

汝沉声道。

「秦国——」

「虎狼之国——」

「贪得无厌。」

「今日不取——」

「韩魏——」

「明日必取——」

「赵燕。」

「魏国——」

「若不合纵——」

「待列国——」

「逐一被灭——」

「魏国——」

「岂能独存？」

范雎沉默了。

汝继续道。

「范相——」

「汝是魏国人——」

「汝心系魏国——」

「吾理解。」

「但——」

「唯有合纵——」

「才能——」

「真正保全魏国。」`,background:"wei_prime_minister_residence",nextNode:"ch_moru_007_n058"},{id:"ch_moru_007_n057",type:"narration",content:`汝看向信陵君。

「信陵君——」

「汝可有——」

「办法——」

「对付函谷关？」

信陵君沉吟片刻。

「函谷关——」

「地势险要——」

「强攻——」

「几乎不可能。」

「但——」

信陵君目光一亮。

「若能从内部——」

「瓦解秦军——」

「或有一线希望。」

汝心头一震。

「内部？」

信陵君点头。

「吾在秦国——」

「有一些……朋友。」

「他们——」

「或许能帮忙。」

汝问道。

「什么朋友？」

信陵君压低声音。

「秦国丞相——」

「赢摎——」

「与吾有旧。」

「彼——」

「对秦王——」

「早有不满。」

汝心头狂喜。

秦国丞相——

愿意帮忙！

这——

或许能成！`,background:"xinling_residence",nextNode:"ch_moru_007_n058"},{id:"ch_moru_007_n058",type:"narration",content:`【一个月后】

函谷关。

六国联军——

陈兵关外。

汝立于军前——

望着函谷关——

心中思绪万千。

这一战——

将决定——

合纵的成败。

信陵君的话——

还在汝耳边回响。

「赢摎——」

「答应帮忙。」

「彼会让秦军——」

「在函谷关——」

「按兵不动——」

「三月。」

但——

这——

是真的吗？

汝——

该相信赢摎吗？

正当汝沉思之际——

一名探子来报。

「报——」

「秦军——」

「开关出战！」

汝心头一震。

秦军——

出来了！

这一战——

将决定一切！`,background:"hangu_pass",nextNode:"ch_moru_007_n059"},{id:"ch_moru_007_n059",type:"narration",content:`函谷关前——

晨雾弥漫。

六国联军——

连营数十里——

旗幡招展——

遮天蔽日。

汝立于——

中军大帐之外——

望着函谷关。

函谷关——

依山而建——

悬崖峭壁——

如刀削斧劈。

关墙高耸——

易守难攻。

难怪——

古人云——

「一夫当关——」

「万夫莫开。」

此言——

果然不虚。

「孟统帅——」

李牧走到汝身旁。

「函谷关——」

「地势险要——」

「强攻——」

「必损失惨重。」

汝点头。

「李将军——」

「汝有何建议？」

李牧沉吟片刻。

「老夫——」

「有一计。」

「可让——」

「秦军——」

「不战自乱。」

汝眼前一亮。

「计将安出？」

李牧沉声道。

「围而不攻——」

「断其粮道。」

「函谷关——」

「虽险——」

「但秦军——」

「补给困难。」

「若吾等——」

「切断秦军的粮道——」

「不出三月——」

「秦军——」

「必乱。」`,background:"hangu_pass",nextNode:"ch_moru_007_n059b"},{id:"ch_moru_007_n059b",type:"narration",content:`汝沉吟片刻。

「围而不攻——」

「三月太久。」

「吾等——」

「必须——」

「速战速决。」

李牧眉头一皱。

「孟统帅——」

「函谷关——」

「强攻——」

「代价太大。」

汝摇头。

「吾有——」

「另一计。」

汝指向地图。

「函谷关——」

「地势险要——」

「但——」

「并非——」

「无懈可击。」

众人围上来。

「函谷关——」

「东侧——」

「有一小路——」

「名为——」

「崤道。」

「此道——」

「狭窄难行——」

「但——」

「可绕至——」

「函谷关——」

「背后。」

李牧眼前一亮。

「孟统帅——」

「是想——」

「暗度陈仓？」

汝点头。

「正是。」

「吾等——」

「在此处——」

「大张旗鼓——」

「吸引秦军注意。」

「而另一支——」

「精锐——」

「从崤道——」

「绕行——」

「直插——」

「函谷关——」

「背后。」

「前后夹击——」

「函谷关——」

「必破！」`,background:"hangu_pass",nextNode:"ch_moru_007_n059c"},{id:"ch_moru_007_n059c",type:"narration",content:`众人眼前一亮。

「此计——」

「妙哉！」

田单抚掌。

「暗度陈仓——」

「韩信当年——」

「就是这么——」

「打败魏国的。」

汝点头。

「正是。」

「不过——」

汝的目光——

变得凝重。

「崤道——」

「狭窄难行——」

「只能——」

「小股部队——」

「通过。」

「这支部队——」

「必须——」

「精锐中的——」

「精锐。」

李牧上前一步。

「老夫——」

「愿率三千——」

「精骑——」

「走崤道——」

「直捣黄龙！」

汝看着李牧。

「李将军——」

「此去——」

「凶多吉少。」

「汝——」

「当真——」

「愿意？」

李牧大笑。

「老夫——」

「年过六旬——」

「黄土埋了半截——」

「还能——」

「为天下——」

「做点事——」

「此生——」

「无憾！」

汝紧紧握住——

李牧的手。

「李将军——」

「保重。」

「吾——」

「在此——」

「等汝——」

「凯旋！」

---

【三日后】

函谷关前。

朝阳初升。

金万道。

汝立于——

中军大旗之下。

望着函谷关——

心中——

默默祈祷。

「李牧——」

「汝可——」

「到了？」

忽然——

远处——

传来——

震天的喊杀声！

「报——」

一名斥候——

飞奔而来。

「孟统帅——」

「李将军——」

「已到函谷关背后！」

「秦军——」

「大乱！」

汝心头狂喜。

「好——」

「传令——」

「全军——」

「进攻！」

战鼓擂响——

震天动地！

六国联军——

如同潮水——

向函谷关——

涌去！

「冲啊——」

「杀——」

喊杀声——

直冲云霄！

而另一边——

函谷关背后——

浓烟滚滚——

火光冲天。

那是——

李牧的——

奇兵！

汝的脸上——

露出笑容。

「李将军——」

「果然——」

「没有——」

「让吾失望！」`,background:"hangu_pass",nextNode:"ch_moru_007_n060"},{id:"ch_moru_007_n060",type:"narration",content:`王翦冷笑。

「鱼死网破？」

「汝想多了。」

「函谷关——」

「一夫当关——」

「万夫莫开。」

「六国联军——」

「纵有百万——」

「也攻不破——」

「函谷关！」

汝微微一笑。

「将军——」

「汝身后——」

「可有——」

「十足的把握？」

王翦眉头一皱。

「何意？」

汝沉声道。

「吾听说——」

「秦王——」

「对将军——」

「颇有猜忌。」

「将军——」

「在外作战——」

「后方——」

「可有保障？」

王翦脸色一变。

「汝——」

「在威胁老夫？」

汝摇头。

「吾只是——」

「提醒将军。」

「若将军——」

「一意孤行——」

「两败俱伤——」

「对将军——」

「并无好处。」`,background:"hangu_pass",choices:[{id:"ch_moru_007_n060_c1",text:"以秦国内部矛盾威胁王翦",nextNode:"ch_moru_007_n061",effects:{flags:{hangu_strategy:"threat"}}},{id:"ch_moru_007_n060_c2",text:"提出与秦国谈判的条件",nextNode:"ch_moru_007_n062",effects:{flags:{hangu_strategy:"negotiate"}}},{id:"ch_moru_007_n060_c3",text:"下令联军进攻",nextNode:"ch_moru_007_n063",effects:{flags:{hangu_strategy:"attack"}}}]},{id:"ch_moru_007_n061",type:"narration",content:`汝沉声道。

「将军——」

「吾有消息——」

「秦王——」

「已派——」

「昌平君——」

「前往军中——」

「监视将军。」

王翦脸色大变。

昌平君——

秦王嫡子——

彼来——

是为了——

夺王翦的兵权！

「汝——」

王翦咬牙。

「从何得知？」

汝微微一笑。

「将军——」

「不必多问。」

「汝只需知道——」

「这一战——」

「对将军——」

「并无好处。」

「若将军——」

「愿与吾——」

「谈判——」

「或许——」

「对双方——」

「都有好处。」

王翦沉默了。

良久——

彼开口了。

「汝——」

「想要什么？」`,background:"hangu_pass",nextNode:"ch_moru_007_n064"},{id:"ch_moru_007_n062",type:"narration",content:`汝沉声道。

「吾想要——」

「函谷关——」

「三月——」

「不开关出战。」

王翦眉头一挑。

「为何？」

汝微微一笑。

「这样——」

「吾便能——」

「回去——」

「说服魏王——」

「加入合纵。」

「而将军——」

「也能——」

「保住——」

「兵权。」

王翦沉默了。

良久——

彼开口了。

「汝——」

「当真——」

「只需三月？」

汝点头。

「三月足矣。」

王翦沉吟片刻。

「好。」

「老夫——」

「答应汝。」

「三月之内——」

「秦军——」

「不出关。」

汝心头狂喜。

成了！

函谷关——

保住了！`,background:"hangu_pass",nextNode:"ch_moru_007_n064"},{id:"ch_moru_007_n063",type:"narration",content:`汝高举长剑。

「传令——」

「进攻！」

号角响起。

六国联军——

向函谷关——

发起冲锋！

喊杀声——

震天动地。

秦军——

严阵以待。

王翦——

指挥若定。

战斗——

异常惨烈。

联军——

虽然人数众多——

却攻不破——

函谷关的天险。

激战一日——

双方——

损失惨重。

天色渐暗——

汝下令——

收兵。

这一战——

未能攻破函谷关。

但——

也未能——

让秦军——

在三月内——

不出关。

范雎的条件——

能达到吗？`,background:"hangu_pass",nextNode:"ch_moru_007_n065"},{id:"ch_moru_007_n064",type:"narration",content:`【一个月后】

魏国。大梁。

汝回到魏国。

范雎——

亲自来迎。

「孟轲——」

「汝回来了。」

「函谷关——」

「情况如何？」

汝沉声道。

「秦军——」

「答应——」

「三月内——」

「不出关。」

范雎眼中闪过光芒。

「当真？」

汝点头。

「千真万确。」

范雎脸上露出笑容。

「好！」

「既然如此——」

「老夫——」

「便去——」

「说服魏王。」

汝拱手。

「多谢范相。」

范雎摆手。

「不必谢。」

「老夫——」

「也是为了魏国。」

「汝——」

「且等好消息。」

言罢——

范雎——

转身离去。

三日后——

消息传来。

「魏王——」

「答应加入合纵了！」

汝心头狂喜。

成了！

魏国——

加入了合纵！

合纵联盟——

六国齐全！`,background:"daliang_city",nextNode:"ch_moru_007_n066"},{id:"ch_moru_007_n065",type:"narration",content:`【一个月后】

魏国。大梁。

汝再次见到范雎。

「范相——」

「函谷关一战——」

「虽未攻克——」

「但秦军——」

「损失惨重。」

「吾——」

「需要更多时间。」

范雎沉吟片刻。

「汝要多久？」

汝沉声道。

「再给吾——」

「两个月。」

范雎点头。

「好。」

「老夫——」

「再等两个月。」

两个月后——

函谷关外——

传来消息。

秦军——

内乱！

昌平君——

叛逃！

秦王——

大怒——

召回王翦！

函谷关——

群龙无首！

汝心头狂喜。

天赐良机！

这是——

攻破函谷关——

的最佳时机！`,background:"hangu_pass",nextNode:"ch_moru_007_n066"},{id:"ch_moru_007_n066",type:"narration",content:`汝立刻——

率领联军——

向函谷关——

发起总攻！

秦军——

群龙无首——

节节败退。

联军——

势如破竹——

攻入函谷关！

函谷关——

破了！

汝立于关前——

心中——

感慨万千。

函谷关——

破了——

秦国的门户——

被打开了！

合纵——

迈出了——

最关键的一步！

消息传到各国——

举国欢腾！

合纵——

终于——

看到了希望！`,background:"hangu_pass_victory",nextNode:"ch_moru_007_n067"},{id:"ch_moru_007_n067",type:"narration",content:`【合纵联盟成立】

消息传到魏国。

范雎亲自来见汝。

「孟轲——」

「汝做到了。」

「函谷关——」

「被攻破——」

「这是——」

「天大的功劳。」

汝拱手。

「全赖——」

「各国支持。」

范雎点头。

「魏王——」

「已经答应——」

「加入合纵。」

汝心头狂喜。

成了！

魏国——

加入了合纵！

六国——

齐聚一堂——

合纵联盟——

正式成立！

「孟轲——」

范雎看着汝。

「汝——」

「是天下的功臣。」`,background:"daliang_city",nextNode:"ch_moru_007_n068"},{id:"ch_moru_007_n068",type:"narration",content:`【第七章·合纵 终】

---

合纵联盟——

正式成立。

齐、楚、燕、赵、韩、魏——

六国——

联手抗秦。

"影"的阴谋——

被挫败。

天子的野心——

被遏制。

天下——

迎来了——

久违的和平。

但——

汝知道——

这——

不是终点。

而是——

新的起点。

"影"——

还在暗处。

天子——

还在谋划。

这场——

关乎天下——

命运的战斗——

才刚刚开始。

---

【线索整理】

一、汝成功说服燕国加入合纵

二、汝成功说服赵国加入合纵

三、韩国使臣被刺杀，汝稳住韩国

四、魏国提出苛刻条件，汝攻破函谷关

五、合纵联盟——六国齐全！

六、下一步：六国联军——伐秦！

---

【下一步】

合纵联盟已经成立。

但——

伐秦之战——

将如何进行？

天子的"影"——

又会有何动作？

最终——

鹿死谁手？

---

【敬请期待 第八章·终章】

---`,background:"hangu_pass_victory",nextNode:"ending_ch_moru_007_default"},{id:"ending_ch_moru_007_default",type:"ending",content:`【存档点】游戏已自动保存

---

合纵联盟已经成立。

但伐秦之战，将如何进行？

天子的"影"，又会有何动作？

---

【敬请期待 第八章·终章】`,background:"hangu_pass_victory"}],Jr=[{id:"ch_moru_008_n001",type:"narration",content:`【第八章·终章】

咸阳。

秦王宫。

深夜。

万籁俱寂。

只有烛火——

在风中摇曳。

天子——

嬴荡——

独自立于窗前。

彼年约七旬——

白发苍苍——

却目光如炬——

不怒自威。

"影"的首领——

天下最有权势的人——

此刻——

正看着一封密信。

密信上——

只有四个字——

「函谷关——」

「破了。」

彼的手——

微微颤抖。

这是——

三十年来——

从未有过的。

「孟轲……」

天子喃喃道。

彼的目光——

变得深邃。

「孟伯达之子……」

「果然——」

「有其父之风。」`,background:"qin_palace_night",nextNode:"ch_moru_008_n002"},{id:"ch_moru_008_n002",type:"narration",content:`天子缓缓——

走回案几旁。

案几上——

摆着一幅画像。

画像上——

是三个年轻人——

意气风发——

指点江山。

那是——

三十年前的——

稷下学宫。

画像上的人——

左边是天子——

彼时还是——

秦国的公子荡。

中间是汝父——

孟伯达。

右边是——

屈原。

「伯达……」

天子轻声道。

「汝可知道——」

「朕——」

「为何要建立'影'？」

彼的目光——

变得复杂。

「朕——」

「想一统天下——」

「让天下——」

「永无战乱——」

「像汝一样的——」

「有识之士——」

「都能——」

「施展抱负。」

「但——」

天子握紧拳头。

「汝——」

「为何——」

「不肯——」

「站在朕这边？」`,background:"qin_palace_night",nextNode:"ch_moru_008_n003"},{id:"ch_moru_008_n003",type:"narration",content:`一名黑衣人——

匆匆走进大殿。

「陛下——」

彼跪伏于地。

「紧急情报。」

天子转过身。

「讲。」

「六国联军——」

「已过崤山——」

「直奔咸阳而来！」

「统兵者——」

「正是——」

「孟轲。」

天子沉默了。

良久——

彼开口。

「孟轲……」

「孟伯达之子。」

「彼——」

「现在何处？」

「回陛下——」

「已至——」

「戏水之畔。」

「距咸阳——」

「不足百里。」

天子的眼中——

闪过一丝——

复杂的光芒。

「传令——」

彼沉声道。

「朕要——」

「御驾亲征。」

黑衣人抬头。

「陛下——」

「这——」

天子抬手。

「三十年前——」

「朕未能——」

「与伯达——」

「一决胜负。」

「今日——」

「朕要——」

「与彼之子——」

「了结——」

「这段因果。」`,background:"qin_palace",nextNode:"ch_moru_008_n004"},{id:"ch_moru_008_n004",type:"narration",content:`【六国联军大营】

戏水之畔。

六国联军——

连营百里。

灯火通明——

如同白昼。

汝立于中军大帐。

帐中——

悬挂着一幅巨大的——

天下舆图。

地图上——

咸阳——

近在咫尺。

这一战——

将是——

决定天下命运的一战。

汝的眼中——

闪烁着复杂的光芒。

汝想起——

屈原临终前的话。

「孟轲——」

「汝——」

「比汝父——」

「更有可能——」

「成功……」

汝紧紧攥住拳头。

「屈大夫——」

「吾——」

「不会——」

「让您失望。」

帐帘掀开——

苏秦走进来。

彼的面色——

凝重。

「孟轲——」

「出事了。」

汝心头一紧。

「何事？」

「秦军——」

「已从函谷关——」

「撤退。」

「天子——」

「亲自——」

「率军——」

「迎战。」`,background:"allied_camp_night",nextNode:"ch_moru_008_n005"},{id:"ch_moru_008_n005",type:"dialogue",speaker:"汝",emotion:"worried",content:`汝心头一震。

「天子——」

「御驾亲征？」

苏秦点头。

「据探子回报——」

「秦军——」

「约三十万——」

「由天子亲自率领——」

「正向戏水——」

「推进。」

汝沉默了。

天子——

嬴荡——

终于——

亲自出手了。

「孟轲——」

苏秦看着汝。

「汝——」

「害怕吗？」

汝摇头。

「不怕。」

「只是——」

汝的目光——

变得深邃。

「有些——」

「感慨。」

「天子——」

「是吾父的同窗。」

「三十年前——」

「他们——」

「曾一起——」

「在稷下——」

「指点江山。」

「三十年后——」

「吾——」

「要与彼——」

「一决胜负。」

汝深吸一口气。

「这是——」

「命运的——」

「安排。」`,background:"allied_camp",nextNode:"ch_moru_008_n006"},{id:"ch_moru_008_n006",type:"narration",content:`苏秦沉默了。

良久——

彼开口。

「孟轲——」

「无论——」

「胜负如何——」

「吾——」

「都站在汝这边。」

汝心头一暖。

「多谢。」

帐帘再次掀开。

各国将领——

鱼贯而入。

齐将——

田单。

楚将——

昭阳。

燕将——

乐毅。

赵将——

李牧。

韩将——

暴鸢。

魏将——

魏无忌。

六国名将——

齐聚一堂。

「孟统帅——」

田单拱手。

「天子亲征——」

「我等——」

「该如何应对？」

所有人的目光——

都落在汝身上。

这一战——

汝是统帅。

汝的决策——

将决定——

天下的未来。`,background:"allied_camp",choices:[{id:"ch_moru_008_n006_c1",text:"正面迎战，与天子决一死战",nextNode:"ch_moru_008_n007",effects:{flags:{final_strategy:"head_on"}}},{id:"ch_moru_008_n006_c2",text:"坚守不出，消耗秦军士气",nextNode:"ch_moru_008_n008",effects:{flags:{final_strategy:"defend"}}},{id:"ch_moru_008_n006_c3",text:"派人议和，试探天子底线",nextNode:"ch_moru_008_n009",effects:{flags:{final_strategy:"negotiate"}}}]},{id:"ch_moru_008_n007",type:"dialogue",speaker:"汝",emotion:"determined",content:`汝环视众人。

沉声道。

「诸位——」

「天子虽强——」

「但吾等——」

「六国联手——」

「兵力超过五十万——」

「是秦军的两倍。」

「正面一战——」

「未必不能胜。」

田单眉头一皱。

「孟统帅——」

「秦军虽少——」

「但皆精锐——」

「且有王翦——」

「这等名将——」

「不可小觑。」

汝点头。

「田将军说得有理。」

「但——」

汝的目光——

变得锐利。

「退一万步讲——」

「就算此战——」

「吾等不胜——」

「也要让天下——」

「看到——」

「合纵的决心。」

「让'影'——」

「从此——」

「成为过街老鼠——」

「人人喊打。」

众人沉默了。

良久——

李牧上前一步。

「孟统帅——」

「老夫——」

「愿做先锋！」`,background:"allied_camp",nextNode:"ch_moru_008_n010"},{id:"ch_moru_008_n008",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「吾意——」

「坚守不出。」

众人面面相觑。

「坚守？」

田单眉头一皱。

「孟统帅——」

「秦军远道而来——」

「补给线长——」

「若吾等坚守不出——」

「秦军——」

「必被拖垮。」

汝点头。

「田将军说得有理。」

「但——」

汝的目光——

变得深邃。

「吾等的——」

「真正目标——」

「不是打败秦军——」

「而是——」

「瓦解'影'。」

「'影'——」

「是天子建立——」

「若天子一死——」

「'影'——」

「必然大乱。」

「到那时——」

「天下——」

「才能——」

「真正和平。」

众人眼前一亮。

「孟统帅——」

「高见！」

汝点头。

「所以——」

「吾等——」

「坚守——」

「等待——」

「时机。」`,background:"allied_camp",nextNode:"ch_moru_008_n010"},{id:"ch_moru_008_n009",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉吟片刻。

「吾想——」

「派人——」

「与天子——」

「谈判。」

众人一愣。

「谈判？」

田单眉头一皱。

「天子——」

「会接受吗？」

汝摇头。

「不知道。」

「但——」

汝的目光——

变得深邃。

「吾想——」

「亲自——」

「见一见——」

「天子。」

众人皆惊。

「孟统帅——」

「万万不可！」

苏秦急忙道。

「汝若去——」

「岂不是——」

「羊入虎口？」

汝摇头。

「吾——」

「必须去。」

「天子——」

「是吾父的同窗。」

「吾想——」

「亲耳听一听——」

「彼——」

「怎么说。」

汝深吸一口气。

「或许——」

「能找到——」

「瓦解'影'——」

「的办法。」

众人沉默了。

良久——

苏秦开口。

「孟轲——」

「汝——」

「决定了？」

汝点头。

「决定了。」`,background:"allied_camp",nextNode:"ch_moru_008_n010"},{id:"ch_moru_008_n010",type:"narration",content:`【翌日】

戏水。

河畔。

汝单骑——

来到两军之间。

对面——

秦军——

严阵以待。

汝立于河畔——

眺望对岸。

忽然——

一人——

从秦军中——

缓缓走出。

白袍——

白发——

目光如炬。

是天子——

嬴荡！

汝深吸一口气——

迎上前去。

天子也——

缓步走来。

二人在河畔——

相距十步——

停下。

这是——

两代人——

第一次——

正式见面。

「孟轲——」

天子开口。

「汝——」

「长得很像汝父。」

汝心头一震。

「陛下——」

「认识先父？」

天子微微一笑。

「何止认识。」

「汝父——」

「是朕——」

「此生——」

「唯一的——」

「对手。」`,background:"xishui_riverside",nextNode:"ch_moru_008_n011"},{id:"ch_moru_008_n011",type:"dialogue",speaker:"汝",emotion:"normal",content:`汝沉声道。

「陛下——」

「先父——」

「死于汝手。」

「吾——」

「此来——」

「是为复仇。」

天子摇头。

「非也。」

「汝父——」

「不是死于朕手——」

「而是——」

「死于——」

「朕的——」

「理想。」

汝眉头一皱。

「何意？」

天子叹息。

「汝父——」

「发现了一个——」

「惊天的秘密。」

「这个秘密——」

「若公布——」

「天下——」

「必将大乱。」

「汝父——」

「要朕——」

「公布于众。」

「朕——」

「不愿意。」

「所以——」

「朕——」

「不得不——」

「让汝父——」

「永远——」

「闭嘴。」

汝紧紧攥住拳头。

「什么秘密？」

天子看着汝。

「汝——」

「真的——」

「想知道吗？」`,background:"xishui_riverside",choices:[{id:"ch_moru_008_n011_c1",text:"吾要知道真相！",nextNode:"ch_moru_008_n012",effects:{flags:{want_truth:!0}}},{id:"ch_moru_008_n011_c2",text:"不管什么秘密，汝必须退位！",nextNode:"ch_moru_008_n013",effects:{flags:{want_truth:!1}}}]},{id:"ch_moru_008_n012",type:"dialogue",speaker:"天子",emotion:"serious",content:`汝沉声道。

「吾要知道。」

天子沉默了。

良久——

彼开口。

「汝可知道——」

「这天下——」

「是如何来的？」

汝眉头一皱。

「何意？」

天子叹息。

「三百年前——」

「周天子——」

「分封天下。」

「但——」

「在那之前——」

「还有一个——」

「更古老的——」

「王朝。」

汝心头一震。

「什么王朝？」

天子看着汝。

「'影'——」

「的王朝。」

「这个王朝——」

「统治天下——」

「近千年。」

「而后——」

「被周朝——」

「取代。」

「但'影'——」

「并未消失——」

「而是——」

「转入地下——」

「一直——」

「延续至今。」

「朕——」

「不过是——」

「'影'——」

「推出来的——」

「傀儡。」`,background:"xishui_riverside",nextNode:"ch_moru_008_n014"},{id:"ch_moru_008_n013",type:"dialogue",speaker:"汝",emotion:"angry",content:`汝大声道。

「吾不管——」

「什么秘密！」

「汝——」

「鱼肉百姓——」

「建立'影'——」

「操控列国——」

「罪大恶极——」

「必须退位！」

天子摇头。

「退位？」

「汝以为——」

「朕——」

「想当这个天子？」

汝一愣。

天子叹息。

「朕——」

「不过是——」

「'影'——」

「推出来的——」

「傀儡。」

「'影'——」

「才是——」

「真正的——」

「统治者。」

汝心头一震。

「什么意思？」

天子看着汝。

「汝以为——」

「朕——」

「想杀人？」

「朕——」

「不得不——」

「杀人。」

「因为——」

「'影'——」

「不允许——」

「任何人——」

「威胁——」

「他们的——」

「统治。」`,background:"xishui_riverside",nextNode:"ch_moru_008_n014"},{id:"ch_moru_008_n014",type:"narration",content:`汝——

心头——

掀起惊涛骇浪。

什么？

'影'——

不是天子建立的——

而是——

比天子更古老的——

存在？

「陛下——」

汝沉声道。

「汝说的——」

「是真的？」

天子苦笑。

「朕——」

「骗汝——」

「作甚？」

「汝以为——」

「朕——」

「愿意——」

「背负——」

「千古骂名？」

「汝父——」

「发现的——」

「就是这个秘密。」

「彼想——」

「公布天下——」

「让世人——」

「看清'影'——」

「的真面目。」

「但——」

「朕——」

「不能让——」

「汝父——」

「这么做。」

「因为——」

「若汝父——」

「公布了——」

「天下——」

「必将——」

「大乱。」

汝沉默了。

良久——

汝开口。

「那——」

「陛下——」

「打算——」

「怎么办？」`,background:"xishui_riverside",nextNode:"ch_moru_008_n015"},{id:"ch_moru_008_n015",type:"dialogue",speaker:"天子",emotion:"sad",content:`天子沉默了。

良久——

彼开口。

「朕——」

「已经——」

「老了。」

「'影'——」

「控制朕——」

「三十年。」

「朕——」

「受够了。」

天子看着汝。

目光中——

第一次——

流露出——

疲惫。

「孟轲——」

「汝父——」

「是朕——」

「此生——」

「唯一的——」

「知己。」

「彼——」

「理解朕的——」

「理想。」

「只是——」

「彼——」

「不同意——」

「朕的——」

「做法。」

天子深吸一口气。

「朕——」

「本想——」

「用'影'——」

「一统天下——」

「结束——」

「战乱。」

「但——」

「朕——」

「失败了。」

「汝——」

「比朕——」

「更有——」

「智慧。」

「汝若——」

「能打败朕——」

「那就——」

「去——」

「打败'影'——」

「吧。」`,background:"xishui_riverside",nextNode:"ch_moru_008_n016"},{id:"ch_moru_008_n016",type:"narration",content:`汝——

心头——

掀起惊涛骇浪。

这是——

什么意思？

天子——

要汝——

打败'影'？

「陛下——」

汝沉声道。

「汝——」

「是在——」

「跟吾——」

「交易？」

天子摇头。

「不是交易。」

「是——」

「托付。」

汝愣住了。

天子看着汝。

「汝父——」

「是朕——」

「最尊敬的——」

「人。」

「朕——」

「欠彼——」

「一条命。」

「今日——」

「朕——」

「把这——」

「还给汝。」

天子从怀中——

取出一样东西。

那是一枚——

玉佩。

「这是——」

「汝父的——」

「遗物。」

「当年——」

「朕——」

「从汝父——」

「手中——」

「取走的。」

「今日——」

「物归——」

「原主。」

汝接过玉佩——

双手——

微微颤抖。

这是——

父亲的——

遗物！`,background:"xishui_riverside",nextNode:"ch_moru_008_n017"},{id:"ch_moru_008_n017",type:"narration",content:`汝紧紧攥住——

那枚玉佩。

心中——

是无比的——

悲痛与激动。

「父亲……」

汝轻声道。

眼眶——

微微泛红。

天子看着汝。

目光中——

闪过一丝——

复杂的——

光芒。

「孟轲——」

「朕——」

「最后——」

「有一事——」

「相求。」

汝抬头。

「陛下——」

「请说。」

天子沉声道。

「明日——」

「决战。」

「朕——」

「会全力——」

「迎战。」

「但——」

「若朕——」

「输了——」

「汝要——」

「答应朕——」

「一件事。」

汝心头一震。

「何事？」

天子沉声道。

「明日——」

「决战。」

「朕——」

「会全力——」

「迎战。」

「但——」

「若朕——」

「输了——」

「汝要——」

「答应朕——」

「一件事。」

汝心头一震。

「何事？」

天子深吸一口气。

「放过——」

「咸阳——」

「的百姓。」

「他们——」

「只是——」

「被'影'——」

「操控的——」

「无辜之人。」

汝沉默了。

良久——

汝点头。

「吾——」

「答应汝。」

天子微微一笑。

这是——

汝第一次——

看到天子——

露出笑容。

「好。」

「那——」

「明日——」

「决战。」`,background:"xishui_riverside",nextNode:"ch_moru_008_n017_route"},{id:"ch_moru_008_n017_route",type:"choice",content:"决战之日——",background:"xishui_riverside",choices:[{id:"ch_moru_008_n017_route_a",text:"（正面迎战）",nextNode:"ch_moru_008_n018b",conditions:[{type:"flag",target:"final_strategy",operator:"eq",value:"head_on"}],disabledReason:"此路非汝所选。",effects:{}},{id:"ch_moru_008_n017_route_b",text:"（坚守不出）",nextNode:"ch_moru_008_n018c",conditions:[{type:"flag",target:"final_strategy",operator:"eq",value:"defend"}],disabledReason:"此路非汝所选。",effects:{}},{id:"ch_moru_008_n017_route_c",text:"（议和谈判）",nextNode:"ch_moru_008_n018d",conditions:[{type:"flag",target:"final_strategy",operator:"eq",value:"negotiate"}],disabledReason:"此路非汝所选。",effects:{}}]},{id:"ch_moru_008_n018b",type:"narration",content:`【正面迎战路线】

翌日。

戏水之畔。

旭日东升——

金光万道。

六国联军——

五十万——

列阵以待。

汝立于——

战车之上——

望着对面的——

秦军大阵。

秦军——

三十万——

严阵以待。

铁甲——

在阳光下——

闪闪发光。

如同——

一座——

不可撼动的——

钢铁长城。

而最前方——

一面大旗——

高高飘扬。

「秦」。

天子——

嬴荡——

立于秦军——

最高处——

俯视战场。

彼的目光——

如同——

两把——

利剑。

直刺——

汝的心。

「擂鼓——」

汝高声道。

「进攻！」

战鼓擂响——

震天动地！

五十万联军——

如同海啸——

向秦军——

涌去！

这是——

人类历史上——

规模最大的——

会战之一。

也是——

决定天下——

命运的一战！

战场之上——

喊杀声——

震耳欲聋。

刀光剑影——

血肉横飞。

每一秒——

都有——

数十人——

死去。

汝站在——

战车之上——

俯瞰整个战场。

只见——

联军的浪潮——

一波又一波——

冲击着——

秦军的——

防线。

而秦军——

如同——

礁石——

岿然不动。

王翦——

立于军前——

指挥若定。

「放箭——」

万箭齐发——

遮天蔽日！

联军的——

冲锋——

顿时——

一滞。

「盾兵——」

「上前——」

「掩护——」

「步兵——」

「继续——」

「冲锋——」

汝——

冷静指挥。

联军的——

攻势——

再次——

凶猛起来。

但——

秦军——

实在——

太顽强了。

他们——

用生命——

筑起——

一道——

又一道——

血肉——

长城。

时间——

一分一秒——

过去。

战斗——

从清晨——

到正午——

到黄昏。

双方——

都已——

精疲力竭。

但——

谁也不肯——

后退一步。

就在这时——

一名斥候——

飞奔而来。

「报——」

「昌平君——」

「阵前倒戈——」

「秦军——」

「大乱！」

汝心头狂喜。

「好——」

「全军——」

「总攻！」

号角响起——

联军——

发起——

最后的——

冲锋！`,background:"battle_field_dawn",nextNode:"ch_moru_008_n022"},{id:"ch_moru_008_n018c",type:"narration",content:`【坚守路线】

翌日。

戏水之畔。

秦军——

在关外——

列阵挑战。

但——

汝——

按兵不动。

「孟轲——」

苏秦在一旁——

焦急道。

「秦军——」

「在挑战——」

「汝——」

「为何——」

「不出战？」

汝微微一笑。

「急什么。」

「让秦军——」

「先晒晒太阳。」

「他们——」

「远道而来——」

「补给困难。」

「吾等——」

「以逸待劳——」

「不战——」

「屈人之兵。」

一炷香——

过去。

又一炷香——

过去。

秦军——

在烈日下——

暴晒。

士兵们——

汗流浃背——

士气——

渐渐低落。

而联军——

在营中——

养精蓄锐。

「擂鼓——」

汝终于——

下达命令。

「出击！」

联军——

如同猛虎——

下山！

而秦军——

已疲惫不堪——

哪里——

是对手！

「杀——」

联军——

势如破竹——

将秦军——

杀得——

节节败退！

就在这时——

一名斥候——

飞奔而来。

「报——」

「昌平君——」

「阵前倒戈——」

「秦军——」

「大乱！」

汝脸上——

露出——

笑容。

「好——」

「一举——」

「拿下——」

「咸阳！」`,background:"battle_field",nextNode:"ch_moru_008_n022"},{id:"ch_moru_008_n018d",type:"narration",content:`【谈判路线】

翌日。

戏水之畔。

汝再次——

单骑——

来到两军之间。

天子——

也来了。

「孟轲——」

天子开口。

「汝——」

「想好了？」

汝点头。

「吾想好了。」

「吾——」

「愿与陛下——」

「谈判。」

天子沉默了。

良久——

彼开口。

「汝——」

「想要什么？」

汝沉声道。

「吾想要——」

「'影'——」

「的名单。」

天子眉头一皱。

「名单？」

汝点头。

「是的。」

「'影'——」

「遍布天下。」

「若不——」

「将名单——」

「公之于众——」

「这些人——」

「日后——」

「必成——」

「大患。」

天子沉默了。

良久——

彼从怀中——

取出一卷——

竹简。

「这是——」

「'影'——」

「三百年的——」

「所有成员。」

「朕——」

「交给汝了。」

汝接过竹简——

展开一看——

心头——

一震。

三百年的——

'影'——

名单——

竟有——

万人之多！

「陛下——」

汝抬头——

「汝——」

「当真——」

「愿意——」

「交出——」

「这一切？」

天子苦笑。

「朕——」

「已是——」

「穷途末路。」

「与其——」

「让'影'——」

「继续——」

「为祸天下——」

「不如——」

「交给汝——」

「了结——」

「这一切。」

汝沉默了。

良久——

汝开口。

「陛下——」

「汝——」

「可还有什么——」

「遗愿？」

天子看着——

远方的——

咸阳城。

「朕——」

「希望——」

「汝能——」

「善待——」

「秦国的——」

「百姓。」

「他们——」

「是无辜的。」

汝点头。

「吾——」

「答应汝。」

天子微微一笑。

「那——」

「朕——」

「就放心了。」

言罢——

天子——

拔剑——

自刎于——

汝的——

面前。

鲜血——

染红了——

大地。

也染红了——

汝的——

眼睛。

汝跪倒在——

天子的——

遗体旁。

良久——

无言。

这一战——

汝赢了。

但——

汝却——

没有——

胜利的——

喜悦。

因为——

汝失去的——

太多太多。`,background:"xishui_riverside_sunset",nextNode:"ch_moru_008_n025"},{id:"ch_moru_008_n019",type:"narration",content:`【决战】

翌日。

戏水之畔。

旭日东升——

金光万道。

六国联军——

与秦军——

隔河相望。

汝立于——

战车之上——

望着对面的——

秦军大阵。

天子——

立于秦军——

最高处——

俯视战场。

这一战——

将决定——

天下的——

命运。

「擂鼓——」

汝高声道。

「进攻！」

战鼓擂响——

震天动地！

联军——

如同潮水——

向秦军——

涌去！

秦军——

严阵以待——

不动如山。

王翦——

立于军前——

指挥若定。

「放箭——」

万箭齐发——

遮天蔽日！

联军——

冲锋——

丝毫不惧——

前赴后继！

这是一场——

决定天下的——

大决战！`,background:"battle_field_dawn",nextNode:"ch_moru_008_n020"},{id:"ch_moru_008_n020",type:"narration",content:`激战——

从清晨——

到正午。

联军——

虽然人数众多——

但秦军——

悍不畏死——

拼死抵抗。

战场上——

尸横遍野——

血流成河。

汝立于——

战场中央——

指挥作战。

忽然——

一名斥候——

匆匆来报。

「孟统帅——」

「秦军——」

「分兵——」

「绕道——」

「偷袭——」

「联军——」

「后营！」

汝心头一震。

「后营？」

「那是一」

「粮草——」

「辎重——」

「所在！」

若粮草被烧——

联军——

必败！

「李牧——」

汝大声道。

「汝——」

「率一万骑兵——」

「前去——」

「救援！」

李牧拱手。

「得令！」

彼率军——

疾驰而去。

汝继续指挥——

正面作战。

但心中——

却隐隐不安。

天子——

究竟——

还有多少——

后手？`,background:"battle_field",nextNode:"ch_moru_008_n021"},{id:"ch_moru_008_n021",type:"narration",content:`【转折】

激战正酣。

忽然——

秦军——

阵脚大乱！

一骑——

从秦军后方——

疾驰而来。

「秦军败了——」

「秦军败了——」

汝心头一震。

发生了什么？

不多时——

苏秦——

匆匆赶来。

「孟轲——」

彼满脸喜色。

「成了！」

「成了！」

汝一愣。

「什么成了？」

苏秦大声道。

「昌平君——」

「赢扶苏——」

「阵前倒戈！」

「彼——」

「率三万秦军——」

「阵前起义！」

汝瞪大了眼睛。

「什么？」

苏秦点头。

「昌平君——」

「一直——」

「不满'影'——」

「的统治。」

「彼——」

「早已——」

「与吾等——」

「暗通款曲。」

「今日——」

「趁秦军——」

「空虚——」

「阵前起义！」

「秦军——」

「大乱！」`,background:"battle_field",nextNode:"ch_moru_008_n022"},{id:"ch_moru_008_n022",type:"narration",content:`战场上——

局势——

瞬间逆转！

昌平君——

率三万秦军——

阵前倒戈！

秦军——

腹背受敌——

顿时大乱！

王翦——

大惊失色。

「保护陛下——」

「撤退！」

但——

为时已晚。

联军——

趁势掩杀——

秦军——

节节败退！

汝立于——

战场之上——

望着秦军——

溃败的方向。

「追——」

「活捉天子！」

联军——

蜂拥而上——

直扑——

秦王宫！

咸阳城——

破在旦夕！

忽然——

一名斥候——

匆匆来报。

「报——」

「天子——」

「单骑——」

「向汝——」

「方向——」

「而来！」

汝心头一震。

「什么？」`,background:"battle_field_victory",nextNode:"ch_moru_008_n023"},{id:"ch_moru_008_n023",type:"narration",content:`汝抬头——

只见远处——

一骑——

正向汝——

疾驰而来。

白袍——

白发——

正是天子！

「孟轲——」

苏秦大喊。

「危险——」

「快退——」

汝却——

一动不动。

汝望着——

那疾驰而来的——

身影。

心中——

是复杂的——

情感。

这是——

汝父的——

同窗。

也是——

汝的——

宿敌。

更是——

一个——

被命运——

捉弄的——

悲剧人物。

那骑——

在汝面前——

停下。

天子——

翻身下马。

彼——

满身是血——

狼狈不堪——

却目光——

依旧——

如炬。

「孟轲——」

彼开口。

「朕——」

「来——」

「赴死。」`,background:"battle_field_single",nextNode:"ch_moru_008_n024"},{id:"ch_moru_008_n024",type:"dialogue",speaker:"汝",emotion:"sad",content:`汝望着——

眼前——

狼狈不堪的——

天子。

心中——

是说不出的——

滋味。

「陛下——」

汝开口。

「汝——」

「为何——」

「要来赴死？」

天子苦笑。

「朕——」

「已是——」

「穷途末路。」

「'影'——」

「控制了朕——」

「三十年。」

「今日——」

「朕——」

「终于——」

「能——」

「自己做一次——」

「选择。」

天子看着汝。

「孟轲——」

「朕——」

「把天下——」

「交给汝了。」

「希望——」

「汝能——」

「做到——」

「朕——」

「做不到的——」

「事。」

汝沉默了。

良久——

汝开口。

「陛下——」

「汝——」

「可有什么——」

「遗言？」`,background:"battle_field_single",nextNode:"ch_moru_008_n025"},{id:"ch_moru_008_n025",type:"dialogue",speaker:"天子",emotion:"peaceful",content:`天子——

微微一笑。

「遗言？」

「朕——」

「只有一句话。」

汝问道。

「请陛下——」

「示下。」

天子看着——

远方的——

咸阳城。

「替朕——」

「告诉——」

「'影'——」

「朕——」

「赢了。」

汝一愣。

「赢了？」

天子点头。

「朕——」

「用三十年的——」

「时间——」

「证明——」

「一统天下——」

「是——」

「不可能的。」

「'影'——」

「不会成功——」

「任何人——」

「都不会成功。」

「天下——」

「只能——」

「百家——」

「共治。」

天子看着汝。

目光中——

第一次——

流露出——

平和。

「去吧——」

「孟轲——」

「汝——」

「会做得——」

「比朕——」

「更好。」

言罢——

天子——

拔出佩剑——

横于颈上。

「陛下——」

汝大喊。

但——

已经——

来不及了。

剑光闪过。

鲜血——

染红了——

大地。

天子——

嬴荡——

就这样——

死在了——

汝的——

面前。`,background:"battle_field_blood",nextNode:"ch_moru_008_n026"},{id:"ch_moru_008_n026",type:"narration",content:`汝——

望着——

天子的遗体。

心中——

是说不出的——

滋味。

恨？

不。

更多的是——

悲悯。

这是一个——

被命运——

捉弄的——

悲剧人物。

「陛下——」

汝轻声道。

「汝——」

「走好。」

联军——

已经——

攻入——

咸阳城。

'影'——

群龙无首——

土崩瓦解。

三十年的——

黑暗——

终于——

结束了。

汝抬头——

望着——

远方的——

天空。

天边——

泛起了——

鱼肚白。

新的一天——

开始了。

---

【终章·尾声】

汝立于——

函谷关——

关隘之上。

望着——

关外的——

大好河山。

心中——

思绪万千。

这一路——

走来——

太不容易。

从稷下学宫——

到列国游说——

从合纵联盟——

到伐秦之战——

汝——

经历了——

太多太多。

失去——

得到——

绝望——

希望。

但——

汝从未——

后悔。

因为——

汝知道——

自己在——

做什么。

为天下——

求太平。

为苍生——

谋幸福。

这就是——

吾孟轲——

的道！

---

【尾声·十年后】

十年后。

稷下学宫。

汝已不再是——

当年那个——

意气风发的少年。

而是——

名满天下的——

大学者。

汝站在学宫门口——

望着那熟悉的飞檐翘角。

三十年了。

从稷下学宫出发——

经历无数风雨——

终于又回到了——

起点。

但一切——

都已不同。

「先生——」

一名学子跑来。

「有新学子——」

「求见先生。」

汝微微一笑。

「让他们进来。」

不多时——

几名年轻学子——

走进大殿。

在汝的身后——

有一棵橘树——

枝繁叶茂——

郁郁葱葱。

那是多年前——

汝亲手栽种的。

「后皇嘉树，橘徕服兮——」

汝常在此处——

诵读屈原的诗句。

以纪念——

那位投江而死的——

诗人。

汝看着他们——

仿佛看到了——

三十年前的自己。

「诸位——」

汝开口道。

「欢迎来到——」

「稷下学宫。」

「在这里——」

「你们将学习——」

「诸子百家的——」

「学问。」

「但更重要的是——」

汝的目光——

变得深邃。

「你们要学会——」

「独立——」

「思考。」

「不被——」

「任何权威——」

「所束缚。」

「这——」

「就是——」

「稷下精神。」

---

【稷下学宫·问道百家】

【第八章·终章】

【完】

---`,background:"hangu_pass_sunset",nextNode:"ch_moru_008_finale_way"},{id:"ch_moru_008_finale_way",type:"choice",content:`汝转身，望向函谷关外，苍茫暮色。

三十年前那一战，此刻又浮上心头。`,background:"hangu_pass_sunset",choices:[{id:"ch_moru_008_finale_head_on",text:"（忆起当年，正面迎战之志）",nextNode:"ending_ch_moru_008_default",conditions:[{type:"flag",target:"final_strategy",operator:"eq",value:"head_on"}],disabledReason:"当年汝未曾选此路，此刻忆不起这般豪情。",effects:{stats:{courage:3,fame:2}}},{id:"ch_moru_008_finale_defend",text:"（忆起当年，坚守不出之谋）",nextNode:"ending_ch_moru_008_default",conditions:[{type:"flag",target:"final_strategy",operator:"eq",value:"defend"}],disabledReason:"当年汝未曾选此路，此刻忆不起这般筹谋。",effects:{stats:{wisdom:3,fame:2}}},{id:"ch_moru_008_finale_negotiate",text:"（忆起当年，议和试探之智）",nextNode:"ending_ch_moru_008_default",conditions:[{type:"flag",target:"final_strategy",operator:"eq",value:"negotiate"}],disabledReason:"当年汝未曾选此路，此刻忆不起这般周旋。",effects:{stats:{charm:3,fame:2}}}]},{id:"ending_ch_moru_008_default",type:"ending",content:`【存档点】游戏已自动保存

---

三十年了。

从稷下学宫出发，经历无数风雨，终于又回到了起点。

但一切——都已不同。

「这——就是——稷下精神。」

---

【稷下学宫·问道百家】

【完】

---`,background:"hangu_pass_sunset"}],Xr=[{id:"case_sc_n001",type:"narration",content:`【外篇·稷下窃典案】

秋分。天将明未明。

学宫的晨钟比往日早了半刻。

汝披衣而出，见藏书阁前已围了一圈人。灯笼举得很高，照见阁门上一道新裂的木痕。

《墨经》残卷——学宫所藏唯一的孤本——不见了。

而墨家弟子禽厘，被当场拿获在阁中。`,background:"library_exterior",nextNode:"case_sc_n002"},{id:"case_sc_n002",type:"dialogue",speaker:"苏秦",emotion:"serious",content:`「人赃并获，还有什么可议的。」

苏秦立在阶上，袖手而言，语气平得像在陈述天气。

「当值记录写得明白：子时三刻，禽厘独入藏书阁，无人同行。卷佚失于此时。」`,background:"library_exterior",nextNode:"case_sc_n003"},{id:"case_sc_n003",type:"dialogue",speaker:"墨家弟子",emotion:"worried",content:`禽厘跪在阶下，衣袖上还沾着夜露。

「我入阁，是为抄录《备城门》一篇。抄至半途，灯忽灭了。」

「我去取火折，回来时——卷佚已不在案上。」

他抬起头，看向汝。

「我没有拿。请先生察实。」`,background:"library_exterior",nextNode:"case_sc_n004"},{id:"case_sc_n004",type:"narration",content:`祭酒将此案交予汝。

「三日之内，定谳。」

三日。

汝站在阁前，晨光正一寸寸爬上门槛。

从哪里着手，是汝此刻要定的第一件事。`,background:"library_exterior",nextNode:"case_sc_choice1"},{id:"case_sc_choice1",type:"choice",content:`三日之期已启。

汝要如何着手？`,background:"library_exterior",choices:[{id:"case_sc_c1_investigate",text:"亲验现场（入阁察看门窗、案几、灯烛）",nextNode:"case_sc_inv_01",effects:{flags:{case_stance:"investigate"},stats:{insight:3}}},{id:"case_sc_c1_testimony",text:"遍询证言（逐一问过当夜在场之人）",nextNode:"case_sc_tes_01",effects:{flags:{case_stance:"testimony"},stats:{charm:3}}},{id:"case_sc_c1_accept",text:"径信记录（当值记录既已分明，不必多事）",nextNode:"case_sc_acc_01",effects:{flags:{case_stance:"accept"},relationships:{墨家:{affection:-15,trust:-10}}}}]},{id:"case_sc_inv_01",type:"narration",content:`汝执灯入阁。

案几上，抄录《备城门》的纸还摊着，墨迹断在"城门有五"四字之后——

正如禽厘所言，是骤然中断的。

灯台里的烛，只余一截残根。汝以指试之，烛泪尚温。`,background:"library_interior",nextNode:"case_sc_inv_02"},{id:"case_sc_inv_02",type:"narration",content:`汝转向北窗。

窗闩是从里面扣着的——若有人自外破窗而入，闩上必留划痕。

汝举灯细看。

闩内侧光洁如新，一道痕也没有。

但窗框的外沿，积尘被抹去了一片，宽约三指。

——有人自外推过这扇窗，却没有硬撬。

也就是说：那人有钥，或者，阁中另有接应。`,background:"library_interior",effects:{flags:{case_clue_window:!0},stats:{insight:5}},nextNode:"case_sc_inv_03"},{id:"case_sc_inv_03",type:"dialogue",speaker:"庄周",emotion:"peaceful",content:`阁角的阴影里，有人懒懒开口。

「看见了？」

庄周不知何时已在那里，倚着书架，手中把玩一枚空的酒葫芦。

「窗上无痕，闩内无伤。此非破门之盗，乃开门之盗。」

他笑了笑。

「难的不是查出是谁。难的是——查出来之后，汝还敢不敢说。」`,background:"library_interior",nextNode:"case_sc_mid"},{id:"case_sc_tes_01",type:"narration",content:`汝没有入阁，而是先去了值夜房。

当夜共三人当值：一名执灯的杂役，两名巡夜的学子。

汝逐一问过，问得很细——细到每个人几时经过阁前、灯举在左手还是右手。`,background:"case_corridor_day",nextNode:"case_sc_tes_02"},{id:"case_sc_tes_02",type:"narration",content:`三份证词，两份吻合，一份不对。

执灯杂役说：子时三刻，他见禽厘独自入阁，之后再未见人出入。

可巡夜学子说：子时四刻，他在阁后小径上，与一人擦肩而过——那人执灯而行，灯罩是学宫公用的样式。

若杂役所言为真，此时阁前无人出入；那么小径上那盏灯，是从何而来？

汝把这句话记下了。`,background:"case_corridor_day",effects:{flags:{case_clue_alibi:!0},stats:{insight:4,charm:2}},nextNode:"case_sc_tes_03"},{id:"case_sc_tes_03",type:"dialogue",speaker:"庄周",emotion:"thinking",content:`庄周蹲在廊下喂一只三花猫，头也不抬。

「三人之言，两同一异。」

「世人多以为，异者为伪。」

他把最后一点鱼干丢给猫。

「可有时候，同的那两个，才是商量过的。」`,background:"case_corridor_day",nextNode:"case_sc_mid"},{id:"case_sc_acc_01",type:"narration",content:`汝取来当值记录，从头至尾看了一遍。

字迹工整，时刻分明，签押俱在。

子时三刻，禽厘独入。此后再无人出入之记。

记录如此，还有什么可查的？

汝合上册子。

——阁门未曾再开，汝也未曾再问。`,background:"case_corridor_day",effects:{relationships:{墨家:{affection:-10,trust:-10}}},nextNode:"case_sc_acc_02"},{id:"case_sc_acc_02",type:"dialogue",speaker:"庄周",emotion:"sad",content:`庄周从廊柱后转出来，看了汝一眼。

那眼神里没有责备，只有一点说不清的怅然。

「记录是人写的。」

「人会写错，也会——写他想让汝看见的。」

他没有再说下去，转身走了。`,background:"case_corridor_day",nextNode:"case_sc_mid"},{id:"case_sc_mid",type:"narration",content:`是夜。

苏秦遣人来请。

案上温着酒，他先斟了一盏推过来。

「明日定谳，先生心中，可有成算？」`,background:"case_academy_night",nextNode:"case_sc_choice2"},{id:"case_sc_choice2",type:"choice",content:`酒气浮在盏面上，久久不散。

苏秦在等一个答复。`,background:"case_academy_night",choices:[{id:"case_sc_c2_truth",text:"据实以告（我所见者如此，明日照直说）",nextNode:"case_sc_pre_01",effects:{flags:{case_pressure:"truth"},stats:{courage:5},relationships:{纵横家:{affection:-10,trust:5}}}},{id:"case_sc_c2_comply",text:"佯为附和（记录既明，何必生事）",nextNode:"case_sc_pre_02",effects:{flags:{case_pressure:"comply"},stats:{charm:3,courage:-3},relationships:{纵横家:{affection:10,trust:5}}}},{id:"case_sc_c2_delay",text:"托词拖延（尚需一夜思量）",nextNode:"case_sc_pre_03",effects:{flags:{case_pressure:"delay"},stats:{wisdom:3}}}]},{id:"case_sc_pre_01",type:"dialogue",speaker:"苏秦",emotion:"serious",content:`苏秦把玩着酒盏，良久，笑了。

「先生倒是直。」

「只是——直木先伐，甘井先竭。先生可想过，明日堂上，站在汝对面的是谁？」

他没有再劝，也没有再斟第二盏。`,background:"case_academy_night",nextNode:"case_sc_trial"},{id:"case_sc_pre_02",type:"dialogue",speaker:"苏秦",emotion:"happy",content:`苏秦大悦，亲自为汝斟满。

「先生通达。」

「墨家近来风头太盛，学宫上下，早有微词。此案一了，风头自敛——于先生，亦非无益。」

酒是好酒。

只是这一盏，汝喝得比方才慢了许多。`,background:"case_academy_night",effects:{flags:{case_complicit:!0}},nextNode:"case_sc_trial"},{id:"case_sc_pre_03",type:"dialogue",speaker:"苏秦",emotion:"thinking",content:`苏秦看了汝一眼，眼神里有一丝了然。

「思量是好事。」

「只是三日之期已过其二。明日堂上，先生总要说些什么的。」

他起身送客，一路无话。`,background:"case_academy_night",nextNode:"case_sc_trial"},{id:"case_sc_trial",type:"narration",content:`第三日。明德堂。

祭酒居中而坐，两庑坐满了各家学子。禽厘被带上堂，跪在阶前。

苏秦立于左首，袖手不言。

祭酒的目光落到汝身上。

「察实三日。先生，可有定谳？」

堂上静得能听见廊外的风。`,background:"mingde_hall",nextNode:"case_sc_choice3"},{id:"case_sc_choice3",type:"choice",content:"汝要说的这句话，将决定阶前那个人的一生。",background:"mingde_hall",choices:[{id:"case_sc_c3_exonerate",text:"陈证以雪其冤（以窗闩之痕为凭）",nextNode:"case_sc_end_exonerate_01",conditions:[{type:"flag",target:"case_clue_window",operator:"exists",value:!0}],disabledReason:"汝未曾查验现场——空口无凭，说不出这句话。",effects:{stats:{courage:5,fame:5},relationships:{墨家:{affection:25,trust:20}}}},{id:"case_sc_c3_exonerate_alt",text:"陈证以雪其冤（以证言之矛盾为凭）",nextNode:"case_sc_end_exonerate_01",conditions:[{type:"flag",target:"case_clue_alibi",operator:"exists",value:!0}],disabledReason:"汝未曾询问当夜之人——空口无凭，说不出这句话。",effects:{stats:{courage:5,fame:5},relationships:{墨家:{affection:25,trust:20}}}},{id:"case_sc_c3_doubt",text:"以疑存之，请缓决",nextNode:"case_sc_end_exile_01",effects:{stats:{wisdom:4},relationships:{墨家:{affection:-5,trust:5}}}},{id:"case_sc_c3_convict",text:"依当值记录论罪",nextNode:"case_sc_end_wrongful_01",effects:{relationships:{墨家:{affection:-30,trust:-25},纵横家:{affection:10}}}}]},{id:"case_sc_end_exonerate_01",type:"narration",content:`汝将所察一一陈于堂上。

窗闩内侧无痕，而窗外积尘有抹——此非破门之盗。

当值记录称阁前无人出入，而小径上却有执灯之人——记录与人言，必有一伪。

「据此，禽厘之罪，不能成立。」

堂上先是静，继而哗然。`,background:"mingde_hall",nextNode:"case_sc_end_exonerate_02"},{id:"case_sc_end_exonerate_02",type:"dialogue",speaker:"苏秦",emotion:"serious",content:`苏秦终于开口，声音不高。

「先生今日为一墨者，开罪了半个学宫。」

他看着汝，忽然拱了拱手。

「——但先生说的是实话。这一点，苏秦记下了。」`,background:"mingde_hall",nextNode:"case_sc_end_exonerate_03"},{id:"case_sc_end_exonerate_03",type:"ending",content:`【结局·洗冤】

禽厘获释。《墨经》残卷于三月后，在司徒府的书箧中被寻见。

那是后话了。

汝走出明德堂时，秋阳正好。

禽厘在阶下等汝，深深一揖，什么也没说。

有些话说出来是要担干系的。

汝担了。

——外篇终`,background:"academy_court",effects:{flags:{case_ending:"exonerate",case_resolved:!0},stats:{fame:10,insight:5}}},{id:"case_sc_end_exile_01",type:"narration",content:`「此案疑点尚存，实据未足。」

汝顿了顿。

「然卷佚确失于其当值之时。臣请：罪疑从轻，逐出学宫，不加刑。」

祭酒沉吟良久，颔首。

「准。」`,background:"mingde_hall",nextNode:"case_sc_end_exile_02"},{id:"case_sc_end_exile_02",type:"ending",content:`【结局·逐出】

禽厘被除籍，当日出宫。

他没有辩，也没有谢。走到宫门口时回过头，望了藏书阁一眼——

那一眼很长。

汝保住了他的命，却断了他的学脉。

一个墨者，此生不能再入稷下。

多年以后汝仍会想起那一眼，并且始终不能确定：

那日堂上，若汝再多查一日，会不会是另一种结果。

——外篇终`,background:"case_gate_autumn",effects:{flags:{case_ending:"exile",case_resolved:!0},stats:{wisdom:8}}},{id:"case_sc_end_wrongful_01",type:"narration",content:`「当值记录分明，人赃并获。」

汝听见自己的声音，平稳得有些陌生。

「禽厘窃典，罪证确凿。」

祭酒落笔。

阶前那个人没有喊冤。他只是抬起头，看了汝一眼——

那眼神里没有恨，只有一种很深的、来不及说出口的困惑。`,background:"mingde_hall",nextNode:"case_sc_end_wrongful_02"},{id:"case_sc_end_wrongful_02",type:"ending",content:`【结局·错斩】

禽厘伏法于当月。

三月之后，《墨经》残卷在司徒府的书箧中被人寻出。

卷上还夹着一张字条，是那夜小径上执灯之人所留——记的是接头的时辰。

案子重翻了。祭酒罢职，司徒下狱。

而阶前那个人，回不来了。

墨家自此不再遣弟子入稷下。

汝仍记得他最后看汝的那一眼。

不是恨。

是困惑——他到死都不明白，为什么没有人肯去查一查那扇窗。

——外篇终`,background:"case_court_night",effects:{flags:{case_ending:"wrongful",case_resolved:!0},stats:{insight:-3},relationships:{墨家:{affection:-50,trust:-50}}}}],Zr=[{id:"sq_old_man_start",type:"dialogue",speaker:"白发老者",emotion:"worried",content:`「这位小友，请留步！」

一位白发苍苍的老者从人群中小跑而来，手中紧攥着一块破旧的木牌。

「老夫从宋国远道而来，怀中却少了两样要紧之物——一卷族谱，半块玉珏。方才入城时还在，如今……如今竟不见了！」

老者眼含恳切，声音发颤：「小友若能相助，老夫必当厚报。」`,background:"city_gate",choices:[{id:"sq_old_man_help",text:"✋ 相助：「老人家莫急，我陪您一同寻找。」",effects:{stats:{charm:1},relationships:{registration_official:{affection:1,trust:1}},flags:{sq_old_man_helped:!0}},nextNode:"sq_old_man_search"},{id:"sq_old_man_ignore",text:"🚶 婉拒：「晚辈赶时间入学，恐怕帮不上忙。」",effects:{stats:{insight:1},flags:{sq_old_man_ignored:!0}},nextNode:"sq_old_man_end_ignore"}]},{id:"sq_old_man_search",type:"narration",content:`汝随老者折返城门，在人潮缝隙中仔细搜寻。

地上散落着文书、包袱、粮袋，却独不见族谱与玉珏。一旁卖炊饼的妇人低声道：「方才有个瘦高个儿撞了这老先生一下，往东边巷子跑了。」`,background:"city_gate",choices:[{id:"sq_old_man_chase",text:"🏃 追上去",effects:{stats:{courage:1}},nextNode:"sq_old_man_alley"},{id:"sq_old_man_report",text:"📜 报官",effects:{stats:{wisdom:1}},nextNode:"sq_old_man_guard"}]},{id:"sq_old_man_alley",type:"dialogue",speaker:"瘦高个儿",emotion:"scared",content:`巷中那人被汝堵了个正着，怀中木盒掉落在地，族谱与玉珏散落出来。

「别、别报官！我也是迫不得已……家中老母病重，才出此下策！」`,background:"alley",choices:[{id:"sq_old_man_forgive",text:"💬 宽恕：「把东西还了，去医馆寻份活计吧。」",effects:{stats:{charm:1,fame:1},flags:{sq_old_man_forgave_thief:!0}},nextNode:"sq_old_man_end_good"},{id:"sq_old_man_arrest",text:"⚖️ 送官：「偷窃就是偷窃，岂能因一句苦衷便饶你？」",effects:{stats:{courage:1},flags:{sq_old_man_thief_arrested:!0}},nextNode:"sq_old_man_end_arrest"}]},{id:"sq_old_man_guard",type:"dialogue",speaker:"城门卫兵",emotion:"serious",content:`「宋国老者失物？确有此事，我等已截下一人。」

卫兵将木盒呈上，族谱、玉珏俱在。

「小友热心相助，学宫当有嘉许。」`,background:"city_gate",nextNode:"sq_old_man_end_good"},{id:"sq_old_man_end_good",type:"dialogue",speaker:"白发老者",emotion:"happy",content:`「多谢小友！此乃老夫祖传玉珏，万万不可有失。」

老者郑重将玉珏收入怀中，又从袖中取出一枚青铜小印。

「这是稷下学宫早年颁发的'察微印'，赠与小友。他日若遇疑难，或可凭此印求见一位故人。」`,background:"city_gate",effects:{flags:{sq_old_man_completed:!0,has_chawei_seal:!0},relationships:{mysterious_old_man:{affection:2,trust:3}}},nextNode:"prolog_0_2"},{id:"sq_old_man_end_arrest",type:"dialogue",speaker:"白发老者",emotion:"normal",content:`「物归原主，老夫已甚欣慰。只是那窃贼……也罢，法度如此。」

老者取回玉珏，微微颔首。

「小友明辨是非，将来必成大器。」`,background:"city_gate",effects:{flags:{sq_old_man_completed:!0},stats:{fame:1},relationships:{mysterious_old_man:{affection:1,trust:2}}},nextNode:"prolog_0_2"},{id:"sq_old_man_end_ignore",type:"narration",content:`汝拱手告辞，汇入人潮。

身后老者的叹息被晨钟掩盖，那枚玉珏的去向，再无人知晓。`,background:"city_gate",effects:{flags:{sq_old_man_missed:!0}},nextNode:"prolog_0_2"}],ei=[{id:"sq_mohist_doubt_start",type:"dialogue",speaker:"墨家学徒",emotion:"worried",content:`「这位同窗，你也是新生吧？」

一名身着褐衣的少年拦住汝，眉宇间尽是迷茫。

「我随师父修习墨家三年，近日却困惑不已。兼爱非攻，说来容易；可若强敌犯境，我等究竟是该守城御敌，还是束手就擒？」`,background:"academy_corridor",choices:[{id:"sq_mohist_guide",text:"💡 开导：「非攻不是不战，而是以守止战。墨家机关，本为保护弱者而生。」",effects:{stats:{wisdom:1},relationships:{mohist_disciple:{affection:2,trust:3}},flags:{sq_mohist_guided:!0}},nextNode:"sq_mohist_doubt_end_guide"},{id:"sq_mohist_challenge",text:"⚔️ 反问：「若敌人屠城，你还能谈非攻吗？」",effects:{stats:{courage:1},relationships:{mohist_disciple:{affection:-1,trust:1}},flags:{sq_mohist_challenged:!0}},nextNode:"sq_mohist_doubt_end_doubt"},{id:"sq_mohist_avoid",text:"🙏 不便置喙：「各家有各家的道理，我初入稷下，不敢妄言。」",effects:{stats:{insight:1},flags:{sq_mohist_avoided:!0}},nextNode:"sq_mohist_doubt_end_neutral"}]},{id:"sq_mohist_doubt_end_guide",type:"dialogue",speaker:"墨家学徒",emotion:"determined",content:`少年眼中迷茫渐散，取而代之的是一股坚定。

「以守止战……说得是！我墨家机关术，正是为此而生！」

他向汝郑重一揖：「多谢同窗点醒，他日若有需我墨门之处，尽管开口。」`,background:"academy_corridor",effects:{flags:{sq_mohist_doubt_completed:!0},relationships:{mohist_disciple:{affection:1,trust:1}}},nextNode:"prolog_0_3"},{id:"sq_mohist_doubt_end_doubt",type:"dialogue",speaker:"墨家学徒",emotion:"sad",content:`少年低下头，沉默良久。

「也许……我根本不适合墨家。」

他转身离去，背影透着前所未有的孤独。`,background:"academy_corridor",effects:{flags:{sq_mohist_doubt_completed:!0,sq_mohist_shaken:!0},relationships:{mohist_disciple:{affection:-2,trust:-1}}},nextNode:"prolog_0_3"},{id:"sq_mohist_doubt_end_neutral",type:"narration",content:`少年略显失望，却也不再追问。

「罢了，各家道理，终究要自己走过才知。」`,background:"academy_corridor",effects:{flags:{sq_mohist_doubt_missed:!0}},nextNode:"prolog_0_3"}],ti=[{id:"sq_lost_letter_start",type:"narration",content:`前往登记处的廊下，汝瞥见石缝中夹着一封素白信笺。

信封上没有署名，只画着一朵墨色的莲花。`,background:"academy_corridor",choices:[{id:"sq_lost_letter_read",text:"📖 拾起查看",effects:{stats:{insight:1},flags:{sq_lost_letter_picked:!0}},nextNode:"sq_lost_letter_content"},{id:"sq_lost_letter_leave",text:"🚫 置之不理",effects:{stats:{courage:1},flags:{sq_lost_letter_ignored:!0}},nextNode:"sq_lost_letter_end_ignore"}]},{id:"sq_lost_letter_content",type:"narration",content:`信笺上的字迹潦草而急促：

「三日后，子时，藏书阁东窗。携《稷下旧志》一册，可换伯达旧案真相。」

伯达——正是汝父孟伯达之名。`,background:"academy_corridor",choices:[{id:"sq_lost_letter_keep",text:"🤐 藏入怀中，独自赴约",effects:{stats:{courage:1},flags:{sq_lost_letter_kept:!0}},nextNode:"sq_lost_letter_end_keep"},{id:"sq_lost_letter_report",text:"📜 交给学宫执律",effects:{stats:{wisdom:1},flags:{sq_lost_letter_reported:!0}},nextNode:"sq_lost_letter_end_report"}]},{id:"sq_lost_letter_end_keep",type:"narration",content:`汝将信笺收入怀中，心跳如鼓。

父亲旧案的真相，或许就藏在这封神秘邀约之后。`,background:"academy_corridor",effects:{flags:{sq_lost_letter_completed:!0,knows_father_case_clue:!0}},nextNode:"prolog_0_3"},{id:"sq_lost_letter_end_report",type:"dialogue",speaker:"学宫执律",emotion:"serious",content:`「墨莲标记……此事非同小可。」

执律将信笺收入袖中，低声道：「汝且当作从未见过。三日后，自有定论。」`,background:"academy_corridor",effects:{flags:{sq_lost_letter_completed:!0,sq_lost_letter_reported:!0},relationships:{registration_official:{trust:2}}},nextNode:"prolog_0_3"},{id:"sq_lost_letter_end_ignore",type:"narration",content:`汝收回目光，继续前行。

那朵墨色莲花被风卷起，飘入廊下的阴影中，再无踪迹。`,background:"academy_corridor",effects:{flags:{sq_lost_letter_missed:!0}},nextNode:"prolog_0_3"}],ni=[{id:"sq_old_man",title:"城门遗珏",description:"稷下城门前，一位老者遗失了祖传玉珏与族谱。",chapterId:"prolog_0",unlockConditions:[{type:"chapter",target:"prolog_0",operator:"eq",value:0}],startNodeId:"sq_old_man_start",endNodeIds:["sq_old_man_end_good","sq_old_man_end_arrest"],failNodeIds:["sq_old_man_end_ignore"],rewards:{flags:{has_chawei_seal:!0},relationships:{mysterious_old_man:{affection:2,trust:3}}},characterId:"mysterious_old_man",isButterfly:!1,hint:"在城门前可能遇到求助之人。"},{id:"sq_mohist_doubt",title:"墨徒之惑",description:"一名墨家学徒对兼爱非攻产生了动摇。",chapterId:"prolog_0",unlockConditions:[{type:"chapter",target:"prolog_0",operator:"eq",value:0}],startNodeId:"sq_mohist_doubt_start",endNodeIds:["sq_mohist_doubt_end_guide","sq_mohist_doubt_end_doubt","sq_mohist_doubt_end_neutral"],failNodeIds:[],rewards:{relationships:{mohist_disciple:{affection:2,trust:3}}},characterId:"mohist_disciple",isButterfly:!0,hint:"学宫走廊中偶见迷茫的墨家学徒。"},{id:"sq_lost_letter",title:"墨莲密信",description:"廊下发现一封画有墨色莲花的神秘信笺，似乎与父亲旧案有关。",chapterId:"prolog_0",unlockConditions:[{type:"chapter",target:"prolog_0",operator:"eq",value:0}],startNodeId:"sq_lost_letter_start",endNodeIds:["sq_lost_letter_end_keep","sq_lost_letter_end_report"],failNodeIds:["sq_lost_letter_end_ignore"],rewards:{flags:{knows_father_case_clue:!0}},characterId:"mysterious_old_man",isButterfly:!0,hint:"登记处附近的石缝中似乎夹着什么。"}],oi=[{id:"bf_father_secret",title:"家父之秘",description:"在梦境中追问父亲往事，激起了孟舆追查真相的决心。",nodeId:"prolog_0_0_choice",choiceId:"ask_father",impactChapterIds:["ch_moru_002","ch_moru_004"],hintText:"此选择将影响孟舆追查父亲真相的决心。"},{id:"bf_initial_path",title:"求学初衷",description:"入学时的志向选择，将决定孟舆在学宫中最初的行事风格。",nodeId:"prolog_0_2",choiceId:"choice_courage",impactChapterIds:["ch_moru_001","ch_moru_003"],hintText:"此选择将影响孟舆的天赋倾向和部分对话选项。"},{id:"bf_lost_letter",title:"遗失信笺",description:"城门前拾得的那封密信，牵出学宫内外一股暗流。",nodeId:"sq_lost_letter_choice",choiceId:"sq_lost_letter_read",impactChapterIds:["ch_moru_001","ch_moru_002"],hintText:"此支线将揭示学宫内隐藏的一股势力。"},{id:"bf_old_scholar",title:"墨徒歧途",description:"对墨家学徒的劝诫或漠视，将改变他对兼爱之路的信念。",nodeId:"sq_mohist_doubt_choice",choiceId:"sq_mohist_guide",impactChapterIds:["ch_moru_001","ch_moru_003"],hintText:"此支线将影响墨家相关人物对孟舆的态度。"}],ri=[{id:"prolog_0",title:"序章",subtitle:"稷下之梦",order:0,startNodeId:"prolog_0_0",endingNodeIds:["prolog_0_ending"],summary:"孟舆初入稷下，梦境得遇神秘老者，揭开命运序幕。"},{id:"ch_moru_001",title:"第一章",subtitle:"初试论场",order:1,startNodeId:"ch_moru_001_n001",endingNodeIds:["ch_moru_001_ending"],requiredParentChapterIds:["prolog_0"],summary:"墨儒联合试辩，孟舆第一次站上稷下论场。"},{id:"ch_moru_002",title:"第二章",subtitle:"暗流涌动",order:2,startNodeId:"ch_moru_002_n001",endingNodeIds:["ch_moru_002_ending"],requiredParentChapterIds:["ch_moru_001"],summary:"学宫内外风波渐起，各家势力开始关注这名新生。"},{id:"ch_moru_003",title:"第三章",subtitle:"寻真",order:3,startNodeId:"ch_moru_003_n001",endingNodeIds:["ch_moru_003_ending"],requiredParentChapterIds:["ch_moru_002"],summary:"汝潜入藏书阁密室，秦冉揭露父亲死因与《观心论》原典有关，线索直指学宫中最受敬重之人。"},{id:"ch_moru_004",title:"第四章",subtitle:"真相",order:4,startNodeId:"ch_moru_004_n001",endingNodeIds:["ch_moru_004_ending"],requiredParentChapterIds:["ch_moru_003"],summary:"汝直面祭酒大人问罪三十年前旧案，随后远赴鬼谷，探寻《观心论》与天子之秘的关联。"},{id:"ch_moru_005",title:"第五章",subtitle:"抉择",order:5,startNodeId:"ch_moru_005_n001",endingNodeIds:["ending_ch_moru_005_default"],requiredParentChapterIds:["ch_moru_004"],summary:"苏秦献策分散传播《观心论》以避天子耳目；天子特使随后逼迫汝入朝，去留两难。"},{id:"ch_moru_006",title:"第六章",subtitle:"纵横",order:6,startNodeId:"ch_moru_006_n001",endingNodeIds:["ending_ch_moru_006_default"],requiredParentChapterIds:["ch_moru_005"],summary:"汝周旋于纵横捭阖之局，屈原之死为合纵联盟蒙上阴影，天下大势渐趋分明。"},{id:"ch_moru_007",title:"第七章",subtitle:"合纵",order:7,startNodeId:"ch_moru_007_n001",endingNodeIds:["ending_ch_moru_007_default"],requiredParentChapterIds:["ch_moru_006"],summary:"汝奔走燕、赵、韩、魏四国，游说合纵抗秦，各国朝堂暗流与秦国刺客接踵而至。"},{id:"ch_moru_008",title:"第八章",subtitle:"终章",order:8,startNodeId:"ch_moru_008_n001",endingNodeIds:["ending_ch_moru_008_default"],requiredParentChapterIds:["ch_moru_007"],summary:"咸阳深宫，旧友重逢，天下大势将定。"}],er=[{id:"meng_yu",name:"孟舆",title:"主角",faction:"稷下新生",avatar:"assets/story/chars/meng_yu.png",defaultAffection:0,defaultTrust:0,bio:"怀揣父亲遗命踏入稷下学宫的青年，身负孟家未竟之业。"},{id:"registration_official",name:"登记官",title:"稷下学宫登记官",faction:"稷下",avatar:"assets/story/chars/registration_official.png",defaultAffection:0,defaultTrust:0,bio:"掌管新生入学的学宫官员，眼光老辣，善于识人。"},{id:"mysterious_old_man",name:"神秘老者",title:"梦中引路人",faction:"未知",avatar:"assets/story/chars/school_master.png",defaultAffection:0,defaultTrust:0,bio:"出现在孟舆梦境中的白发老者，似乎与孟舆之父有旧。",unlockChapterId:"prolog_0"},{id:"mohist_disciple",name:"墨家弟子",title:"墨门学徒",faction:"墨家",avatar:"assets/story/chars/mohist_disciple.png",defaultAffection:0,defaultTrust:0,bio:"崇尚兼爱非攻的墨家门徒，行事果敢，重实践轻空谈。",unlockChapterId:"prolog_0"},{id:"suqin",name:"苏秦",title:"纵横弟子",faction:"纵横家",avatar:"assets/story/chars/suqin.png",defaultAffection:0,defaultTrust:0,bio:"锋芒内敛的纵横门人，善于察言观色，游走于各家之间。",unlockChapterId:"ch_moru_001"},{id:"zhuangzhou",name:"庄周",title:"逍遥门人",faction:"道家",avatar:"assets/story/chars/zhuangzhou.png",defaultAffection:0,defaultTrust:0,bio:"言语飘渺的道家门徒，常以寓言点破世局。",unlockChapterId:"ch_moru_002"}],Lo=er.reduce((w,s)=>({...w,[s.id]:s.name}),{});var tr={exports:{}};(function(w,s){((_,u)=>{w.exports=u()})($o,function(){var _=function(e,t){return(_=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(n,o){n.__proto__=o}:function(n,o){for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(n[r]=o[r])}))(e,t)},u=function(){return(u=Object.assign||function(e){for(var t,n=1,o=arguments.length;n<o;n++)for(var r in t=arguments[n])Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e}).apply(this,arguments)};function N(e,t,n){for(var o,r=0,i=t.length;r<i;r++)!o&&r in t||((o=o||Array.prototype.slice.call(t,0,r))[r]=t[r]);return e.concat(o||Array.prototype.slice.call(t))}var j=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:$o,E=Object.keys,A=Array.isArray;function z(e,t){return typeof t=="object"&&E(t).forEach(function(n){e[n]=t[n]}),e}typeof Promise>"u"||j.Promise||(j.Promise=Promise);var W=Object.getPrototypeOf,F={}.hasOwnProperty;function Q(e,t){return F.call(e,t)}function oe(e,t){typeof t=="function"&&(t=t(W(e))),(typeof Reflect>"u"?E:Reflect.ownKeys)(t).forEach(function(n){Z(e,n,t[n])})}var te=Object.defineProperty;function Z(e,t,n,o){te(e,t,z(n&&Q(n,"get")&&typeof n.get=="function"?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},o))}function Y(e){return{from:function(t){return e.prototype=Object.create(t.prototype),Z(e.prototype,"constructor",e),{extend:oe.bind(null,e.prototype)}}}}var ee=Object.getOwnPropertyDescriptor,Oe=[].slice;function xe(e,t,n){return Oe.call(e,t,n)}function $e(e,t){return t(e)}function Ee(e){if(!e)throw new Error("Assertion Failed")}function Dt(e){j.setImmediate?setImmediate(e):setTimeout(e,0)}function Ce(e,t){if(typeof t=="string"&&Q(e,t))return e[t];if(!t)return e;if(typeof t!="string"){for(var n=[],o=0,r=t.length;o<r;++o){var i=Ce(e,t[o]);n.push(i)}return n}var a,c=t.indexOf(".");return c===-1||(a=e[t.substr(0,c)])==null?void 0:Ce(a,t.substr(c+1))}function fe(e,t,n){if(e&&t!==void 0&&!("isFrozen"in Object&&Object.isFrozen(e)))if(typeof t!="string"&&"length"in t){Ee(typeof n!="string"&&"length"in n);for(var o=0,r=t.length;o<r;++o)fe(e,t[o],n[o])}else{var i,a,c=t.indexOf(".");c!==-1?(i=t.substr(0,c),(c=t.substr(c+1))===""?n===void 0?A(e)&&!isNaN(parseInt(i))?e.splice(i,1):delete e[i]:e[i]=n:fe(a=(a=e[i])&&Q(e,i)?a:e[i]={},c,n)):n===void 0?A(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}function bt(e){var t,n={};for(t in e)Q(e,t)&&(n[t]=e[t]);return n}var zt=[].concat;function Kt(e){return zt.apply([],e)}var le="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Kt([8,16,32,64].map(function(e){return["Int","Uint","Float"].map(function(t){return t+e+"Array"})}))).filter(function(e){return j[e]}),Bt=new Set(le.map(function(e){return j[e]})),Le=null;function re(e){return Le=new WeakMap,e=function t(n){if(!n||typeof n!="object")return n;var o=Le.get(n);if(o)return o;if(A(n)){o=[],Le.set(n,o);for(var r=0,i=n.length;r<i;++r)o.push(t(n[r]))}else if(Bt.has(n.constructor))o=n;else{var a,c=W(n);for(a in o=c===Object.prototype?{}:Object.create(c),Le.set(n,o),n)Q(n,a)&&(o[a]=t(n[a]))}return o}(e),Le=null,e}var xt={}.toString;function ct(e){return xt.call(e).slice(8,-1)}var Ae=typeof Symbol<"u"?Symbol.iterator:"@@iterator",kt=typeof Ae=="symbol"?function(e){var t;return e!=null&&(t=e[Ae])&&t.apply(e)}:function(){return null};function Me(e,t){t=e.indexOf(t),0<=t&&e.splice(t,1)}var De={};function U(e){var t,n,o,r;if(arguments.length===1){if(A(e))return e.slice();if(this===De&&typeof e=="string")return[e];if(r=kt(e))for(n=[];!(o=r.next()).done;)n.push(o.value);else{if(e==null)return[e];if(typeof(t=e.length)!="number")return[e];for(n=new Array(t);t--;)n[t]=e[t]}}else for(t=arguments.length,n=new Array(t);t--;)n[t]=arguments[t];return n}var ke=typeof Symbol<"u"?function(e){return e[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},le=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],we=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"].concat(le),Ge={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function Ie(e,t){this.name=e,this.message=t}function he(e,t){return e+". Errors: "+Object.keys(t).map(function(n){return t[n].toString()}).filter(function(n,o,r){return r.indexOf(n)===o}).join(`
`)}function ze(e,t,n,o){this.failures=t,this.failedKeys=o,this.successCount=n,this.message=he(e,t)}function qe(e,t){this.name="BulkError",this.failures=Object.keys(t).map(function(n){return t[n]}),this.failuresByPos=t,this.message=he(e,this.failures)}Y(Ie).from(Error).extend({toString:function(){return this.name+": "+this.message}}),Y(ze).from(Ie),Y(qe).from(Ie);var _t=we.reduce(function(e,t){return e[t]=t+"Error",e},{}),or=Ie,B=we.reduce(function(e,t){var n=t+"Error";function o(r,i){this.name=n,r?typeof r=="string"?(this.message="".concat(r).concat(i?`
 `+i:""),this.inner=i||null):typeof r=="object"&&(this.message="".concat(r.name," ").concat(r.message),this.inner=r):(this.message=Ge[t]||n,this.inner=null)}return Y(o).from(or),e[t]=o,e},{}),io=(B.Syntax=SyntaxError,B.Type=TypeError,B.Range=RangeError,le.reduce(function(e,t){return e[t+"Error"]=B[t],e},{}));le=we.reduce(function(e,t){return["Syntax","Type","Range"].indexOf(t)===-1&&(e[t+"Error"]=B[t]),e},{});function ie(){}function vt(e){return e}function rr(e,t){return e==null||e===vt?t:function(n){return t(e(n))}}function Je(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function ir(e,t){return e===ie?t:function(){var n=e.apply(this,arguments),o=(n!==void 0&&(arguments[0]=n),this.onsuccess),r=this.onerror,i=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return o&&(this.onsuccess=this.onsuccess?Je(o,this.onsuccess):o),r&&(this.onerror=this.onerror?Je(r,this.onerror):r),i!==void 0?i:n}}function ar(e,t){return e===ie?t:function(){e.apply(this,arguments);var n=this.onsuccess,o=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?Je(n,this.onsuccess):n),o&&(this.onerror=this.onerror?Je(o,this.onerror):o)}}function sr(e,t){return e===ie?t:function(r){var o=e.apply(this,arguments),r=(z(r,o),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return r&&(this.onsuccess=this.onsuccess?Je(r,this.onsuccess):r),i&&(this.onerror=this.onerror?Je(i,this.onerror):i),o===void 0?a===void 0?void 0:a:z(o,a)}}function cr(e,t){return e===ie?t:function(){return t.apply(this,arguments)!==!1&&e.apply(this,arguments)}}function yn(e,t){return e===ie?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then=="function"){for(var o=this,r=arguments.length,i=new Array(r);r--;)i[r]=arguments[r];return n.then(function(){return t.apply(o,i)})}return t.apply(this,arguments)}}le.ModifyError=ze,le.DexieError=Ie,le.BulkError=qe;var Re=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function ao(e){Re=e}var Nt={},so=100,wt=typeof Promise>"u"?[]:(we=Promise.resolve(),typeof crypto<"u"&&crypto.subtle?[wt=crypto.subtle.digest("SHA-512",new Uint8Array([0])),W(wt),we]:[we,W(we),we]),we=wt[0],ft=wt[1],ft=ft&&ft.then,Xe=we&&we.constructor,bn=!!wt[2],St=function(e,t){jt.push([e,t]),Ft&&(queueMicrotask(ur),Ft=!1)},xn=!0,Ft=!0,Ze=[],$t=[],kn=vt,Ke={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:ie,pgp:!1,env:{},finalize:ie},K=Ke,jt=[],et=0,Lt=[];function T(e){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var t=this._PSD=K;if(typeof e!="function"){if(e!==Nt)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Nn(this,this._value)}else this._state=null,this._value=null,++t.ref,function n(o,r){try{r(function(i){if(o._state===null){if(i===o)throw new TypeError("A promise cannot be resolved with itself.");var a=o._lib&&ut();i&&typeof i.then=="function"?n(o,function(c,l){i instanceof T?i._then(c,l):i.then(c,l)}):(o._state=!0,o._value=i,_o(o)),a&&dt()}},Nn.bind(null,o))}catch(i){Nn(o,i)}}(this,e)}var vn={get:function(){var e=K,t=Ht;function n(o,r){var i=this,a=!e.global&&(e!==K||t!==Ht),c=a&&!Ue(),l=new T(function(b,p){wn(i,new co(lo(o,e,a,c),lo(r,e,a,c),b,p,e))});return this._consoleTask&&(l._consoleTask=this._consoleTask),l}return n.prototype=Nt,n},set:function(e){Z(this,"then",e&&e.prototype===Nt?vn:{get:function(){return e},set:vn.set})}};function co(e,t,n,o,r){this.onFulfilled=typeof e=="function"?e:null,this.onRejected=typeof t=="function"?t:null,this.resolve=n,this.reject=o,this.psd=r}function Nn(e,t){var n,o;$t.push(t),e._state===null&&(n=e._lib&&ut(),t=kn(t),e._state=!1,e._value=t,o=e,Ze.some(function(r){return r._value===o._value})||Ze.push(o),_o(e),n)&&dt()}function _o(e){var t=e._listeners;e._listeners=[];for(var n=0,o=t.length;n<o;++n)wn(e,t[n]);var r=e._PSD;--r.ref||r.finalize(),et===0&&(++et,St(function(){--et==0&&Sn()},[]))}function wn(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++et,St(_r,[n,e,t])}}function _r(e,t,n){try{var o,r=t._value;!t._state&&$t.length&&($t=[]),o=Re&&t._consoleTask?t._consoleTask.run(function(){return e(r)}):e(r),t._state||$t.indexOf(r)!==-1||(i=>{for(var a=Ze.length;a;)if(Ze[--a]._value===i._value)return Ze.splice(a,1)})(t),n.resolve(o)}catch(i){n.reject(i)}finally{--et==0&&Sn(),--n.psd.ref||n.psd.finalize()}}function ur(){tt(Ke,function(){ut()&&dt()})}function ut(){var e=xn;return Ft=xn=!1,e}function dt(){var e,t,n;do for(;0<jt.length;)for(e=jt,jt=[],n=e.length,t=0;t<n;++t){var o=e[t];o[0].apply(null,o[1])}while(0<jt.length);Ft=xn=!0}function Sn(){for(var e=Ze,t=(Ze=[],e.forEach(function(o){o._PSD.onunhandled.call(null,o._value,o)}),Lt.slice(0)),n=t.length;n;)t[--n]()}function Wt(e){return new T(Nt,!1,e)}function _e(e,t){var n=K;return function(){var o=ut(),r=K;try{return Ve(n,!0),e.apply(this,arguments)}catch(i){t&&t(i)}finally{Ve(r,!1),o&&dt()}}}oe(T.prototype,{then:vn,_then:function(e,t){wn(this,new co(null,null,e,t,K))},catch:function(e){var t,n;return arguments.length===1?this.then(null,e):(t=e,n=arguments[1],typeof t=="function"?this.then(null,function(o){return(o instanceof t?n:Wt)(o)}):this.then(null,function(o){return(o&&o.name===t?n:Wt)(o)}))},finally:function(e){return this.then(function(t){return T.resolve(e()).then(function(){return t})},function(t){return T.resolve(e()).then(function(){return Wt(t)})})},timeout:function(e,t){var n=this;return e<1/0?new T(function(o,r){var i=setTimeout(function(){return r(new B.Timeout(t))},e);n.then(o,r).finally(clearTimeout.bind(null,i))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&Z(T.prototype,Symbol.toStringTag,"Dexie.Promise"),Ke.env=uo(),oe(T,{all:function(){var e=U.apply(null,arguments).map(Qt);return new T(function(t,n){e.length===0&&t([]);var o=e.length;e.forEach(function(r,i){return T.resolve(r).then(function(a){e[i]=a,--o||t(e)},n)})})},resolve:function(e){return e instanceof T?e:e&&typeof e.then=="function"?new T(function(t,n){e.then(t,n)}):new T(Nt,!0,e)},reject:Wt,race:function(){var e=U.apply(null,arguments).map(Qt);return new T(function(t,n){e.map(function(o){return T.resolve(o).then(t,n)})})},PSD:{get:function(){return K},set:function(e){return K=e}},totalEchoes:{get:function(){return Ht}},newPSD:We,usePSD:tt,scheduler:{get:function(){return St},set:function(e){St=e}},rejectionMapper:{get:function(){return kn},set:function(e){kn=e}},follow:function(e,t){return new T(function(n,o){return We(function(r,i){var a=K;a.unhandleds=[],a.onunhandled=i,a.finalize=Je(function(){var c,l=this;c=function(){l.unhandleds.length===0?r():i(l.unhandleds[0])},Lt.push(function b(){c(),Lt.splice(Lt.indexOf(b),1)}),++et,St(function(){--et==0&&Sn()},[])},a.finalize),e()},t,n,o)})}}),Xe&&(Xe.allSettled&&Z(T,"allSettled",function(){var e=U.apply(null,arguments).map(Qt);return new T(function(t){e.length===0&&t([]);var n=e.length,o=new Array(n);e.forEach(function(r,i){return T.resolve(r).then(function(a){return o[i]={status:"fulfilled",value:a}},function(a){return o[i]={status:"rejected",reason:a}}).then(function(){return--n||t(o)})})})}),Xe.any&&typeof AggregateError<"u"&&Z(T,"any",function(){var e=U.apply(null,arguments).map(Qt);return new T(function(t,n){e.length===0&&n(new AggregateError([]));var o=e.length,r=new Array(o);e.forEach(function(i,a){return T.resolve(i).then(function(c){return t(c)},function(c){r[a]=c,--o||n(new AggregateError(r))})})})}),Xe.withResolvers)&&(T.withResolvers=Xe.withResolvers);var pe={awaits:0,echoes:0,id:0},dr=0,Ut=[],Vt=0,Ht=0,lr=0;function We(e,a,n,o){var r=K,i=Object.create(r),a=(i.parent=r,i.ref=0,i.global=!1,i.id=++lr,Ke.env,i.env=bn?{Promise:T,PromiseProp:{value:T,configurable:!0,writable:!0},all:T.all,race:T.race,allSettled:T.allSettled,any:T.any,resolve:T.resolve,reject:T.reject}:{},a&&z(i,a),++r.ref,i.finalize=function(){--this.parent.ref||this.parent.finalize()},tt(i,e,n,o));return i.ref===0&&i.finalize(),a}function lt(){return pe.id||(pe.id=++dr),++pe.awaits,pe.echoes+=so,pe.id}function Ue(){return!!pe.awaits&&(--pe.awaits==0&&(pe.id=0),pe.echoes=pe.awaits*so,!0)}function Qt(e){return pe.echoes&&e&&e.constructor===Xe?(lt(),e.then(function(t){return Ue(),t},function(t){return Ue(),ue(t)})):e}function hr(){var e=Ut[Ut.length-1];Ut.pop(),Ve(e,!1)}function Ve(e,t){var n,o,r=K;(t?!pe.echoes||Vt++&&e===K:!Vt||--Vt&&e===K)||queueMicrotask(t?(function(i){++Ht,pe.echoes&&--pe.echoes!=0||(pe.echoes=pe.awaits=pe.id=0),Ut.push(K),Ve(i,!0)}).bind(null,e):hr),e!==K&&(K=e,r===Ke&&(Ke.env=uo()),bn)&&(n=Ke.env.Promise,o=e.env,r.global||e.global)&&(Object.defineProperty(j,"Promise",o.PromiseProp),n.all=o.all,n.race=o.race,n.resolve=o.resolve,n.reject=o.reject,o.allSettled&&(n.allSettled=o.allSettled),o.any)&&(n.any=o.any)}function uo(){var e=j.Promise;return bn?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(j,"Promise"),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function tt(e,t,n,o,r){var i=K;try{return Ve(e,!0),t(n,o,r)}finally{Ve(i,!1)}}function lo(e,t,n,o){return typeof e!="function"?e:function(){var r=K;n&&lt(),Ve(t,!0);try{return e.apply(this,arguments)}finally{Ve(r,!1),o&&queueMicrotask(Ue)}}}function jn(e){Promise===Xe&&pe.echoes===0?Vt===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}(""+ft).indexOf("[native code]")===-1&&(lt=Ue=ie);var ue=T.reject,nt="￿",Be="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",ho="String expected.",Yt="__dbnames",Cn="readonly",In="readwrite";function ot(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var po={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Gt(e){return typeof e!="string"||/\./.test(e)?function(t){return t}:function(t){return t[e]===void 0&&e in t&&delete(t=re(t))[e],t}}function mo(){throw B.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function X(e,t){try{var n=fo(e),o=fo(t);if(n!==o)return n==="Array"?1:o==="Array"?-1:n==="binary"?1:o==="binary"?-1:n==="string"?1:o==="string"?-1:n==="Date"?1:o!=="Date"?NaN:-1;switch(n){case"number":case"Date":case"string":return t<e?1:e<t?-1:0;case"binary":for(var r=go(e),i=go(t),a=r.length,c=i.length,l=a<c?a:c,b=0;b<l;++b)if(r[b]!==i[b])return r[b]<i[b]?-1:1;return a===c?0:a<c?-1:1;case"Array":for(var p=e,d=t,h=p.length,y=d.length,m=h<y?h:y,f=0;f<m;++f){var g=X(p[f],d[f]);if(g!==0)return g}return h===y?0:h<y?-1:1}}catch{}return NaN}function fo(e){var t=typeof e;return t=="object"&&(ArrayBuffer.isView(e)||(t=ct(e))==="ArrayBuffer")?"binary":t}function go(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function Jt(e,t,n){var o=e.schema.yProps;return o?(t&&0<n.numFailures&&(t=t.filter(function(r,i){return!n.failures[i]})),Promise.all(o.map(function(r){return r=r.updatesTable,t?e.db.table(r).where("k").anyOf(t).delete():e.db.table(r).clear()})).then(function(){return n})):n}yo.prototype.execute=function(e){var t=this["@@propmod"];if(t.add!==void 0){var n=t.add;if(A(n))return N(N([],A(e)?e:[],!0),n).sort();if(typeof n=="number")return(Number(e)||0)+n;if(typeof n=="bigint")try{return BigInt(e)+n}catch{return BigInt(0)+n}throw new TypeError("Invalid term ".concat(n))}if(t.remove!==void 0){var o=t.remove;if(A(o))return A(e)?e.filter(function(r){return!o.includes(r)}).sort():[];if(typeof o=="number")return Number(e)-o;if(typeof o=="bigint")try{return BigInt(e)-o}catch{return BigInt(0)-o}throw new TypeError("Invalid subtrahend ".concat(o))}return n=(n=t.replacePrefix)==null?void 0:n[0],n&&typeof e=="string"&&e.startsWith(n)?t.replacePrefix[1]+e.substring(n.length):e};var Ct=yo;function yo(e){this["@@propmod"]=e}function bo(e,t){for(var n=E(t),o=n.length,r=!1,i=0;i<o;++i){var a=n[i],c=t[a],l=Ce(e,a);c instanceof Ct?(fe(e,a,c.execute(l)),r=!0):l!==c&&(fe(e,a,c),r=!0)}return r}se.prototype._trans=function(e,t,n){var o=this._tx||K.trans,r=this.name,i=Re&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(e==="readonly"?"read":"write"," ").concat(this.name));function a(b,p,d){if(d.schema[r])return t(d.idbtrans,d);throw new B.NotFound("Table "+r+" not part of transaction")}var c=ut();try{var l=o&&o.db._novip===this.db._novip?o===K.trans?o._promise(e,a,n):We(function(){return o._promise(e,a,n)},{trans:o,transless:K.transless||K}):function b(p,d,h,y){if(p.idbdb&&(p._state.openComplete||K.letThrough||p._vip)){var m=p._createTransaction(d,h,p._dbSchema);try{m.create(),p._state.PR1398_maxLoop=3}catch(f){return f.name===_t.InvalidState&&p.isOpen()&&0<--p._state.PR1398_maxLoop?(console.warn("Dexie: Need to reopen db"),p.close({disableAutoOpen:!1}),p.open().then(function(){return b(p,d,h,y)})):ue(f)}return m._promise(d,function(f,g){return We(function(){return K.trans=m,y(f,g,m)})}).then(function(f){if(d==="readwrite")try{m.idbtrans.commit()}catch{}return d==="readonly"?f:m._completion.then(function(){return f})})}if(p._state.openComplete)return ue(new B.DatabaseClosed(p._state.dbOpenError));if(!p._state.isBeingOpened){if(!p._state.autoOpen)return ue(new B.DatabaseClosed);p.open().catch(ie)}return p._state.dbReadyPromise.then(function(){return b(p,d,h,y)})}(this.db,e,[this.name],a);return i&&(l._consoleTask=i,l=l.catch(function(b){return console.trace(b),ue(b)})),l}finally{c&&dt()}},se.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?ue(new B.Type("Invalid argument to Table.get()")):this._trans("readonly",function(o){return n.core.get({trans:o,key:e}).then(function(r){return n.hook.reading.fire(r)})}).then(t)},se.prototype.where=function(e){if(typeof e=="string")return new this.db.WhereClause(this,e);if(A(e))return new this.db.WhereClause(this,"[".concat(e.join("+"),"]"));var t=E(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(c){if(c.compound&&t.every(function(b){return 0<=c.keyPath.indexOf(b)})){for(var l=0;l<t.length;++l)if(t.indexOf(c.keyPath[l])===-1)return!1;return!0}return!1}).sort(function(c,l){return c.keyPath.length-l.keyPath.length})[0];if(n&&this.db._maxKey!==nt)return a=n.keyPath.slice(0,t.length),this.where(a).equals(a.map(function(c){return e[c]}));!n&&Re&&console.warn("The query ".concat(JSON.stringify(e)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(t.join("+"),"]"));var o=this.schema.idxByName;function r(c,l){return X(c,l)===0}var a=t.reduce(function(p,l){var b=p[0],p=p[1],d=o[l],h=e[l];return[b||d,b||!d?ot(p,d&&d.multi?function(y){return y=Ce(y,l),A(y)&&y.some(function(m){return r(h,m)})}:function(y){return r(h,Ce(y,l))}):p]},[null,null]),i=a[0],a=a[1];return i?this.where(i.name).equals(e[i.keyPath]).filter(a):n?this.filter(a):this.where(t).equals("")},se.prototype.filter=function(e){return this.toCollection().and(e)},se.prototype.count=function(e){return this.toCollection().count(e)},se.prototype.offset=function(e){return this.toCollection().offset(e)},se.prototype.limit=function(e){return this.toCollection().limit(e)},se.prototype.each=function(e){return this.toCollection().each(e)},se.prototype.toArray=function(e){return this.toCollection().toArray(e)},se.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},se.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,A(e)?"[".concat(e.join("+"),"]"):e))},se.prototype.reverse=function(){return this.toCollection().reverse()},se.prototype.mapToClass=function(e){for(var t=this.db,n=this.name,o=((this.schema.mappedClass=e).prototype instanceof mo&&(e=(a=>{var c=p,l=a;if(typeof l!="function"&&l!==null)throw new TypeError("Class extends value "+String(l)+" is not a constructor or null");function b(){this.constructor=c}function p(){return a!==null&&a.apply(this,arguments)||this}return _(c,l),c.prototype=l===null?Object.create(l):(b.prototype=l.prototype,new b),Object.defineProperty(p.prototype,"db",{get:function(){return t},enumerable:!1,configurable:!0}),p.prototype.table=function(){return n},p})(e)),new Set),r=e.prototype;r;r=W(r))Object.getOwnPropertyNames(r).forEach(function(a){return o.add(a)});function i(a){if(!a)return a;var c,l=Object.create(e.prototype);for(c in a)if(!o.has(c))try{l[c]=a[c]}catch{}return l}return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=i,this.hook("reading",i),e},se.prototype.defineClass=function(){return this.mapToClass(function(e){z(this,e)})},se.prototype.add=function(e,t){var n=this,o=this.schema.primKey,r=o.auto,i=o.keyPath,a=e;return i&&r&&(a=Gt(i)(e)),this._trans("readwrite",function(c){return n.core.mutate({trans:c,type:"add",keys:t!=null?[t]:null,values:[a]})}).then(function(c){return c.numFailures?T.reject(c.failures[0]):c.lastResult}).then(function(c){if(i)try{fe(e,i,c)}catch{}return c})},se.prototype.upsert=function(e,t){var n=this,o=this.schema.primKey.keyPath;return this._trans("readwrite",function(r){return n.core.get({trans:r,key:e}).then(function(i){var a=i??{};return bo(a,t),o&&fe(a,o,e),n.core.mutate({trans:r,type:"put",values:[a],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(c){return c.numFailures?T.reject(c.failures[0]):!!i})})})},se.prototype.update=function(e,t){return typeof e!="object"||A(e)?this.where(":id").equals(e).modify(t):(e=Ce(e,this.schema.primKey.keyPath))===void 0?ue(new B.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(e).modify(t)},se.prototype.put=function(e,t){var n=this,o=this.schema.primKey,r=o.auto,i=o.keyPath,a=e;return i&&r&&(a=Gt(i)(e)),this._trans("readwrite",function(c){return n.core.mutate({trans:c,type:"put",values:[a],keys:t!=null?[t]:null})}).then(function(c){return c.numFailures?T.reject(c.failures[0]):c.lastResult}).then(function(c){if(i)try{fe(e,i,c)}catch{}return c})},se.prototype.delete=function(e){var t=this;return this._trans("readwrite",function(n){return t.core.mutate({trans:n,type:"delete",keys:[e]}).then(function(o){return Jt(t,[e],o)}).then(function(o){return o.numFailures?T.reject(o.failures[0]):void 0})})},se.prototype.clear=function(){var e=this;return this._trans("readwrite",function(t){return e.core.mutate({trans:t,type:"deleteRange",range:po}).then(function(n){return Jt(e,null,n)})}).then(function(t){return t.numFailures?T.reject(t.failures[0]):void 0})},se.prototype.bulkGet=function(e){var t=this;return this._trans("readonly",function(n){return t.core.getMany({keys:e,trans:n}).then(function(o){return o.map(function(r){return t.hook.reading.fire(r)})})})},se.prototype.bulkAdd=function(e,t,n){var o=this,r=Array.isArray(t)?t:void 0,i=(n=n||(r?void 0:t))?n.allKeys:void 0;return this._trans("readwrite",function(a){var c=o.schema.primKey,b=c.auto,c=c.keyPath;if(c&&r)throw new B.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(r&&r.length!==e.length)throw new B.InvalidArgument("Arguments objects and keys must have the same length");var l=e.length,b=c&&b?e.map(Gt(c)):e;return o.core.mutate({trans:a,type:"add",keys:r,values:b,wantResults:i}).then(function(p){var d=p.numFailures,h=p.failures;if(d===0)return i?p.results:p.lastResult;throw new qe("".concat(o.name,".bulkAdd(): ").concat(d," of ").concat(l," operations failed"),h)})})},se.prototype.bulkPut=function(e,t,n){var o=this,r=Array.isArray(t)?t:void 0,i=(n=n||(r?void 0:t))?n.allKeys:void 0;return this._trans("readwrite",function(a){var c=o.schema.primKey,b=c.auto,c=c.keyPath;if(c&&r)throw new B.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(r&&r.length!==e.length)throw new B.InvalidArgument("Arguments objects and keys must have the same length");var l=e.length,b=c&&b?e.map(Gt(c)):e;return o.core.mutate({trans:a,type:"put",keys:r,values:b,wantResults:i}).then(function(p){var d=p.numFailures,h=p.failures;if(d===0)return i?p.results:p.lastResult;throw new qe("".concat(o.name,".bulkPut(): ").concat(d," of ").concat(l," operations failed"),h)})})},se.prototype.bulkUpdate=function(e){var t=this,n=this.core,o=e.map(function(a){return a.key}),r=e.map(function(a){return a.changes}),i=[];return this._trans("readwrite",function(a){return n.getMany({trans:a,keys:o,cache:"clone"}).then(function(c){var l=[],b=[],p=(e.forEach(function(d,h){var y=d.key,m=d.changes,f=c[h];if(f){for(var g=0,v=Object.keys(m);g<v.length;g++){var k=v[g],S=m[k];if(k===t.schema.primKey.keyPath){if(X(S,y)!==0)throw new B.Constraint("Cannot update primary key in bulkUpdate()")}else fe(f,k,S)}i.push(h),l.push(y),b.push(f)}}),l.length);return n.mutate({trans:a,type:"put",keys:l,values:b,updates:{keys:o,changeSpecs:r}}).then(function(d){var h=d.numFailures,y=d.failures;if(h===0)return p;for(var m=0,f=Object.keys(y);m<f.length;m++){var g,v=f[m],k=i[Number(v)];k!=null&&(g=y[v],delete y[v],y[k]=g)}throw new qe("".concat(t.name,".bulkUpdate(): ").concat(h," of ").concat(p," operations failed"),y)})})})},se.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans("readwrite",function(o){return t.core.mutate({trans:o,type:"delete",keys:e}).then(function(r){return Jt(t,e,r)})}).then(function(o){var r=o.numFailures,i=o.failures;if(r===0)return o.lastResult;throw new qe("".concat(t.name,".bulkDelete(): ").concat(r," of ").concat(n," operations failed"),i)})};var xo=se;function se(){}function It(e){function t(a,c){if(c){for(var l=arguments.length,b=new Array(l-1);--l;)b[l-1]=arguments[l];return n[a].subscribe.apply(null,b),e}if(typeof a=="string")return n[a]}var n={};t.addEventType=i;for(var o=1,r=arguments.length;o<r;++o)i(arguments[o]);return t;function i(a,c,l){var b,p;if(typeof a!="object")return c=c||cr,p={subscribers:[],fire:l=l||ie,subscribe:function(d){p.subscribers.indexOf(d)===-1&&(p.subscribers.push(d),p.fire=c(p.fire,d))},unsubscribe:function(d){p.subscribers=p.subscribers.filter(function(h){return h!==d}),p.fire=p.subscribers.reduce(c,l)}},n[a]=t[a]=p;E(b=a).forEach(function(d){var h=b[d];if(A(h))i(d,b[d][0],b[d][1]);else{if(h!=="asap")throw new B.InvalidArgument("Invalid event config");var y=i(d,vt,function(){for(var m=arguments.length,f=new Array(m);m--;)f[m]=arguments[m];y.subscribers.forEach(function(g){Dt(function(){g.apply(null,f)})})})}})}}function Ot(e,t){return Y(t).from({prototype:e}),t}function ht(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function On(e,t){e.filter=ot(e.filter,t)}function En(e,t,n){var o=e.replayFilter;e.replayFilter=o?function(){return ot(o(),t())}:t,e.justLimit=n&&!o}function Xt(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(n)return n;throw new B.Schema("KeyPath "+e.index+" on object store "+t.name+" is not indexed")}function ko(e,t,n){var o=Xt(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir==="prev",unique:!!e.unique,query:{index:o,range:e.range}})}function Zt(e,t,n,o){var r,i,a=e.replayFilter?ot(e.filter,e.replayFilter()):e.filter;return e.or?(r={},i=function(c,l,b){var p,d;a&&!a(l,b,function(h){return l.stop(h)},function(h){return l.fail(h)})||((d=""+(p=l.primaryKey))=="[object ArrayBuffer]"&&(d=""+new Uint8Array(p)),Q(r,d))||(r[d]=!0,t(c,l,b))},Promise.all([e.or._iterate(i,n),vo(ko(e,o,n),e.algorithm,i,!e.keysOnly&&e.valueMapper)])):vo(ko(e,o,n),ot(e.algorithm,a),t,!e.keysOnly&&e.valueMapper)}function vo(e,t,n,o){var r=_e(o?function(i,a,c){return n(o(i),a,c)}:n);return e.then(function(i){if(i)return i.start(function(){var a=function(){return i.continue()};t&&!t(i,function(c){return a=c},function(c){i.stop(c),a=ie},function(c){i.fail(c),a=ie})||r(i.value,i,function(c){return a=c}),a()})})}ne.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,ue.bind(null,n.error)):n.table._trans("readonly",e).then(t)},ne.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,ue.bind(null,t.error)):t.table._trans("readwrite",e,"locked")},ne.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=ot(t.algorithm,e)},ne.prototype._iterate=function(e,t){return Zt(this._ctx,e,t,this._ctx.table.core)},ne.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&z(n,e),t._ctx=n,t},ne.prototype.raw=function(){return this._ctx.valueMapper=null,this},ne.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return Zt(t,e,n,t.table.core)})},ne.prototype.count=function(e){var t=this;return this._read(function(n){var o,r=t._ctx,i=r.table.core;return ht(r,!0)?i.count({trans:n,query:{index:Xt(r,i.schema),range:r.range}}).then(function(a){return Math.min(a,r.limit)}):(o=0,Zt(r,function(){return++o,!1},n,i).then(function(){return o}))}).then(e)},ne.prototype.sortBy=function(e,t){var n=e.split(".").reverse(),o=n[0],r=n.length-1;function i(l,b){return b?i(l[n[b]],b-1):l[o]}var a=this._ctx.dir==="next"?1:-1;function c(l,b){return X(i(l,r),i(b,r))*a}return this.toArray(function(l){return l.sort(c)}).then(t)},ne.prototype.toArray=function(e){var t=this;return this._read(function(n){var o,r,i,a=t._ctx;return ht(a,!0)&&0<a.limit?(o=a.valueMapper,r=Xt(a,a.table.core.schema),a.table.core.query({trans:n,limit:a.limit,values:!0,direction:a.dir==="prev"?"prev":void 0,query:{index:r,range:a.range}}).then(function(c){return c=c.result,o?c.map(o):c})):(i=[],Zt(a,function(c){return i.push(c)},n,a.table.core).then(function(){return i}))},e)},ne.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,ht(t)?En(t,function(){var n=e;return function(o,r){return n===0||(n===1?--n:r(function(){o.advance(n),n=0}),!1)}}):En(t,function(){var n=e;return function(){return--n<0}})),this},ne.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),En(this._ctx,function(){var t=e;return function(n,o,r){return--t<=0&&o(r),0<=t}},!0),this},ne.prototype.until=function(e,t){return On(this._ctx,function(n,o,r){return!e(n.value)||(o(r),t)}),this},ne.prototype.first=function(e){return this.limit(1).toArray(function(t){return t[0]}).then(e)},ne.prototype.last=function(e){return this.reverse().first(e)},ne.prototype.filter=function(e){var t;return On(this._ctx,function(n){return e(n.value)}),(t=this._ctx).isMatch=ot(t.isMatch,e),this},ne.prototype.and=function(e){return this.filter(e)},ne.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},ne.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},ne.prototype.desc=function(){return this.reverse()},ne.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(n,o){e(o.key,o)})},ne.prototype.eachUniqueKey=function(e){return this._ctx.unique="unique",this.eachKey(e)},ne.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(n,o){e(o.primaryKey,o)})},ne.prototype.keys=function(e){var t=this._ctx,n=(t.keysOnly=!t.isMatch,[]);return this.each(function(o,r){n.push(r.key)}).then(function(){return n}).then(e)},ne.prototype.primaryKeys=function(e){var t=this._ctx;if(ht(t,!0)&&0<t.limit)return this._read(function(o){var r=Xt(t,t.table.core.schema);return t.table.core.query({trans:o,values:!1,limit:t.limit,direction:t.dir==="prev"?"prev":void 0,query:{index:r,range:t.range}})}).then(function(o){return o.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(o,r){n.push(r.primaryKey)}).then(function(){return n}).then(e)},ne.prototype.uniqueKeys=function(e){return this._ctx.unique="unique",this.keys(e)},ne.prototype.firstKey=function(e){return this.limit(1).keys(function(t){return t[0]}).then(e)},ne.prototype.lastKey=function(e){return this.reverse().firstKey(e)},ne.prototype.distinct=function(){var e,t=this._ctx,t=t.index&&t.table.schema.idxByName[t.index];return t&&t.multi&&(e={},On(this._ctx,function(o){var o=o.primaryKey.toString(),r=Q(e,o);return e[o]=!0,!r})),this},ne.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(o){function r(f,g){var v=g.failures;h+=f-g.numFailures;for(var k=0,S=E(v);k<S.length;k++){var C=S[k];d.push(v[C])}}var i=typeof e=="function"?e:function(f){return bo(f,e)},a=n.table.core,p=a.schema.primaryKey,c=p.outbound,l=p.extractKey,b=200,p=t.db._options.modifyChunkSize,d=(p&&(b=typeof p=="object"?p[a.name]||p["*"]||200:p),[]),h=0,y=[],m=e===No;return t.clone().primaryKeys().then(function(f){function g(k){var S=Math.min(b,f.length-k),C=f.slice(k,k+S);return(m?Promise.resolve([]):a.getMany({trans:o,keys:C,cache:"immutable"})).then(function(O){var R=[],q=[],M=c?[]:null,P=m?C:[];if(!m)for(var D=0;D<S;++D){var I=O[D],$={value:re(I),primKey:f[k+D]};i.call($,$.value,$)!==!1&&($.value==null?P.push(f[k+D]):c||X(l(I),l($.value))===0?(q.push($.value),c&&M.push(f[k+D])):(P.push(f[k+D]),R.push($.value)))}return Promise.resolve(0<R.length&&a.mutate({trans:o,type:"add",values:R}).then(function(L){for(var H in L.failures)P.splice(parseInt(H),1);r(R.length,L)})).then(function(){return(0<q.length||v&&typeof e=="object")&&a.mutate({trans:o,type:"put",keys:M,values:q,criteria:v,changeSpec:typeof e!="function"&&e,isAdditionalChunk:0<k}).then(function(L){return r(q.length,L)})}).then(function(){return(0<P.length||v&&m)&&a.mutate({trans:o,type:"delete",keys:P,criteria:v,isAdditionalChunk:0<k}).then(function(L){return Jt(n.table,P,L)}).then(function(L){return r(P.length,L)})}).then(function(){return f.length>k+S&&g(k+b)})})}var v=ht(n)&&n.limit===1/0&&(typeof e!="function"||m)&&{index:n.index,range:n.range};return g(0).then(function(){if(0<d.length)throw new ze("Error modifying one or more objects",d,h,y);return f.length})})})},ne.prototype.delete=function(){var e=this._ctx,t=e.range;return!ht(e)||e.table.schema.yProps||!e.isPrimKey&&t.type!==3?this.modify(No):this._write(function(n){var o=e.table.core.schema.primaryKey,r=t;return e.table.core.count({trans:n,query:{index:o,range:r}}).then(function(i){return e.table.core.mutate({trans:n,type:"deleteRange",range:r}).then(function(l){var c=l.failures,l=l.numFailures;if(l)throw new ze("Could not delete some values",Object.keys(c).map(function(b){return c[b]}),i-l);return i-l})})})};var pr=ne;function ne(){}var No=function(e,t){return t.value=null};function mr(e,t){return e<t?-1:e===t?0:1}function fr(e,t){return t<e?-1:e===t?0:1}function Se(e,t,n){return e=e instanceof So?new e.Collection(e):e,e._ctx.error=new(n||TypeError)(t),e}function pt(e){return new e.Collection(e,function(){return wo("")}).limit(0)}function en(y,t,n,o){var r,i,a,c,l,b,p,d=n.length;if(!n.every(function(f){return typeof f=="string"}))return Se(y,ho);function h(f){r=f==="next"?function(v){return v.toUpperCase()}:function(v){return v.toLowerCase()},i=f==="next"?function(v){return v.toLowerCase()}:function(v){return v.toUpperCase()},a=f==="next"?mr:fr;var g=n.map(function(v){return{lower:i(v),upper:r(v)}}).sort(function(v,k){return a(v.lower,k.lower)});c=g.map(function(v){return v.upper}),l=g.map(function(v){return v.lower}),p=(b=f)==="next"?"":o}h("next");var y=new y.Collection(y,function(){return He(c[0],l[d-1]+o)}),m=(y._ondirectionchange=function(f){h(f)},0);return y._addAlgorithm(function(f,g,v){var k=f.key;if(typeof k=="string"){var S=i(k);if(t(S,l,m))return!0;for(var C=null,O=m;O<d;++O){var R=((q,M,P,D,I,$)=>{for(var L=Math.min(q.length,D.length),H=-1,J=0;J<L;++J){var je=M[J];if(je!==D[J])return I(q[J],P[J])<0?q.substr(0,J)+P[J]+P.substr(J+1):I(q[J],D[J])<0?q.substr(0,J)+D[J]+P.substr(J+1):0<=H?q.substr(0,H)+M[H]+P.substr(H+1):null;I(q[J],je)<0&&(H=J)}return L<D.length&&$==="next"?q+P.substr(q.length):L<q.length&&$==="prev"?q.substr(0,P.length):H<0?null:q.substr(0,H)+D[H]+P.substr(H+1)})(k,S,c[O],l[O],a,b);R===null&&C===null?m=O+1:(C===null||0<a(C,R))&&(C=R)}g(C!==null?function(){f.continue(C+p)}:v)}return!1}),y}function He(e,t,n,o){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:o}}function wo(e){return{type:1,lower:e,upper:e}}Object.defineProperty(me.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),me.prototype.between=function(e,t,n,o){n=n!==!1,o=o===!0;try{return 0<this._cmp(e,t)||this._cmp(e,t)===0&&(n||o)&&(!n||!o)?pt(this):new this.Collection(this,function(){return He(e,t,!n,!o)})}catch{return Se(this,Be)}},me.prototype.equals=function(e){return e==null?Se(this,Be):new this.Collection(this,function(){return wo(e)})},me.prototype.above=function(e){return e==null?Se(this,Be):new this.Collection(this,function(){return He(e,void 0,!0)})},me.prototype.aboveOrEqual=function(e){return e==null?Se(this,Be):new this.Collection(this,function(){return He(e,void 0,!1)})},me.prototype.below=function(e){return e==null?Se(this,Be):new this.Collection(this,function(){return He(void 0,e,!1,!0)})},me.prototype.belowOrEqual=function(e){return e==null?Se(this,Be):new this.Collection(this,function(){return He(void 0,e)})},me.prototype.startsWith=function(e){return typeof e!="string"?Se(this,ho):this.between(e,e+nt,!0,!0)},me.prototype.startsWithIgnoreCase=function(e){return e===""?this.startsWith(e):en(this,function(t,n){return t.indexOf(n[0])===0},[e],nt)},me.prototype.equalsIgnoreCase=function(e){return en(this,function(t,n){return t===n[0]},[e],"")},me.prototype.anyOfIgnoreCase=function(){var e=U.apply(De,arguments);return e.length===0?pt(this):en(this,function(t,n){return n.indexOf(t)!==-1},e,"")},me.prototype.startsWithAnyOfIgnoreCase=function(){var e=U.apply(De,arguments);return e.length===0?pt(this):en(this,function(t,n){return n.some(function(o){return t.indexOf(o)===0})},e,nt)},me.prototype.anyOf=function(){var e,t,n=this,o=U.apply(De,arguments),r=this._cmp;try{o.sort(r)}catch{return Se(this,Be)}return o.length===0?pt(this):((e=new this.Collection(this,function(){return He(o[0],o[o.length-1])}))._ondirectionchange=function(i){r=i==="next"?n._ascending:n._descending,o.sort(r)},t=0,e._addAlgorithm(function(i,a,c){for(var l=i.key;0<r(l,o[t]);)if(++t===o.length)return a(c),!1;return r(l,o[t])===0||(a(function(){i.continue(o[t])}),!1)}),e)},me.prototype.notEqual=function(e){return this.inAnyRange([[-1/0,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},me.prototype.noneOf=function(){var e=U.apply(De,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return Se(this,Be)}var t=e.reduce(function(n,o){return n?n.concat([[n[n.length-1][1],o]]):[[-1/0,o]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},me.prototype.inAnyRange=function(e,v){var n=this,o=this._cmp,r=this._ascending,i=this._descending,a=this._min,c=this._max;if(e.length===0)return pt(this);if(!e.every(function(k){return k[0]!==void 0&&k[1]!==void 0&&r(k[0],k[1])<=0}))return Se(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",B.InvalidArgument);var l=!v||v.includeLowers!==!1,b=v&&v.includeUppers===!0,p,d=r;function h(k,S){return d(k[0],S[0])}try{(p=e.reduce(function(k,S){for(var C=0,O=k.length;C<O;++C){var R=k[C];if(o(S[0],R[1])<0&&0<o(S[1],R[0])){R[0]=a(R[0],S[0]),R[1]=c(R[1],S[1]);break}}return C===O&&k.push(S),k},[])).sort(h)}catch{return Se(this,Be)}var y=0,m=b?function(k){return 0<r(k,p[y][1])}:function(k){return 0<=r(k,p[y][1])},f=l?function(k){return 0<i(k,p[y][0])}:function(k){return 0<=i(k,p[y][0])},g=m,v=new this.Collection(this,function(){return He(p[0][0],p[p.length-1][1],!l,!b)});return v._ondirectionchange=function(k){d=k==="next"?(g=m,r):(g=f,i),p.sort(h)},v._addAlgorithm(function(k,S,C){for(var O,R=k.key;g(R);)if(++y===p.length)return S(C),!1;return!m(O=R)&&!f(O)||(n._cmp(R,p[y][1])===0||n._cmp(R,p[y][0])===0||S(function(){d===r?k.continue(p[y][0]):k.continue(p[y][1])}),!1)}),v},me.prototype.startsWithAnyOf=function(){var e=U.apply(De,arguments);return e.every(function(t){return typeof t=="string"})?e.length===0?pt(this):this.inAnyRange(e.map(function(t){return[t,t+nt]})):Se(this,"startsWithAnyOf() only works with strings")};var So=me;function me(){}function Pe(e){return _e(function(t){return Et(t),e(t.target.error),!1})}function Et(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var qt="storagemutated",qn="x-storagemutated-1",Qe=It(null,qt),gr=(Te.prototype._lock=function(){return Ee(!K.global),++this._reculock,this._reculock!==1||K.global||(K.lockOwnerFor=this),this},Te.prototype._unlock=function(){if(Ee(!K.global),--this._reculock==0)for(K.global||(K.lockOwnerFor=null);0<this._blockedFuncs.length&&!this._locked();){var e=this._blockedFuncs.shift();try{tt(e[1],e[0])}catch{}}return this},Te.prototype._locked=function(){return this._reculock&&K.lockOwnerFor!==this},Te.prototype.create=function(e){var t=this;if(this.mode){var n=this.db.idbdb,o=this.db._state.dbOpenError;if(Ee(!this.idbtrans),!e&&!n)switch(o&&o.name){case"DatabaseClosedError":throw new B.DatabaseClosed(o);case"MissingAPIError":throw new B.MissingAPI(o.message,o);default:throw new B.OpenFailed(o)}if(!this.active)throw new B.TransactionInactive;Ee(this._completion._state===null),(e=this.idbtrans=e||(this.db.core||n).transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})).onerror=_e(function(r){Et(r),t._reject(e.error)}),e.onabort=_e(function(r){Et(r),t.active&&t._reject(new B.Abort(e.error)),t.active=!1,t.on("abort").fire(r)}),e.oncomplete=_e(function(){t.active=!1,t._resolve(),"mutatedParts"in e&&Qe.storagemutated.fire(e.mutatedParts)})}return this},Te.prototype._promise=function(e,t,n){var o,r=this;return e==="readwrite"&&this.mode!=="readwrite"?ue(new B.ReadOnly("Transaction is readonly")):this.active?this._locked()?new T(function(i,a){r._blockedFuncs.push([function(){r._promise(e,t,n).then(i,a)},K])}):n?We(function(){var i=new T(function(a,c){r._lock();var l=t(a,c,r);l&&l.then&&l.then(a,c)});return i.finally(function(){return r._unlock()}),i._lib=!0,i}):((o=new T(function(i,a){var c=t(i,a,r);c&&c.then&&c.then(i,a)}))._lib=!0,o):ue(new B.TransactionInactive)},Te.prototype._root=function(){return this.parent?this.parent._root():this},Te.prototype.waitFor=function(e){var t,n=this._root(),o=T.resolve(e),r=(n._waitingFor?n._waitingFor=n._waitingFor.then(function(){return o}):(n._waitingFor=o,n._waitingQueue=[],t=n.idbtrans.objectStore(n.storeNames[0]),function i(){for(++n._spinCount;n._waitingQueue.length;)n._waitingQueue.shift()();n._waitingFor&&(t.get(-1/0).onsuccess=i)}()),n._waitingFor);return new T(function(i,a){o.then(function(c){return n._waitingQueue.push(_e(i.bind(null,c)))},function(c){return n._waitingQueue.push(_e(a.bind(null,c)))}).finally(function(){n._waitingFor===r&&(n._waitingFor=null)})})},Te.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new B.Abort))},Te.prototype.table=function(e){var t=this._memoizedTables||(this._memoizedTables={});if(Q(t,e))return t[e];var n=this.schema[e];if(n)return(n=new this.db.Table(e,n,this)).core=this.db.core.table(e),t[e]=n;throw new B.NotFound("Table "+e+" not part of transaction")},Te);function Te(){}function Pn(e,t,n,o,r,i,a,c){return{name:e,keyPath:t,unique:n,multi:o,auto:r,compound:i,src:(n&&!a?"&":"")+(o?"*":"")+(r?"++":"")+jo(t),type:c}}function jo(e){return typeof e=="string"?e:e?"["+[].join.call(e,"+")+"]":""}function An(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:(o=function(r){return[r.name,r]},n.reduce(function(r,i,a){return i=o(i,a),i&&(r[i[0]]=i[1]),r},{}))};var o}var Pt=function(e){try{return e.only([[]]),Pt=function(){return[[]]},[[]]}catch{return Pt=function(){return nt},nt}};function Rn(e){return e==null?function(){}:typeof e=="string"?(t=e).split(".").length===1?function(n){return n[t]}:function(n){return Ce(n,t)}:function(n){return Ce(n,e)};var t}function Co(e){return[].slice.call(e)}var yr=0;function At(e){return e==null?":id":typeof e=="string"?e:"[".concat(e.join("+"),"]")}function br(e,t,a){function o(g){if(g.type===3)return null;if(g.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var y=g.lower,m=g.upper,f=g.lowerOpen,g=g.upperOpen;return y===void 0?m===void 0?null:t.upperBound(m,!!g):m===void 0?t.lowerBound(y,!!f):t.bound(y,m,!!f,!!g)}function r(h){var y,m,f=h.name;return{name:f,schema:h,mutate:function(g){var v=g.trans,k=g.type,S=g.keys,C=g.values,O=g.range;return new Promise(function(R,q){R=_e(R);var M=v.objectStore(f),P=M.keyPath==null,D=k==="put"||k==="add";if(!D&&k!=="delete"&&k!=="deleteRange")throw new Error("Invalid operation type: "+k);var I,$=(S||C||{length:1}).length;if(S&&C&&S.length!==C.length)throw new Error("Given keys array must have same length as given values array.");if($===0)return R({numFailures:0,failures:{},results:[],lastResult:void 0});function L(ve){++je,Et(ve)}var H=[],J=[],je=0;if(k==="deleteRange"){if(O.type===4)return R({numFailures:je,failures:J,results:[],lastResult:void 0});O.type===3?H.push(I=M.clear()):H.push(I=M.delete(o(O)))}else{var P=D?P?[C,S]:[C,null]:[S,null],V=P[0],ye=P[1];if(D)for(var be=0;be<$;++be)H.push(I=ye&&ye[be]!==void 0?M[k](V[be],ye[be]):M[k](V[be])),I.onerror=L;else for(be=0;be<$;++be)H.push(I=M[k](V[be])),I.onerror=L}function hn(ve){ve=ve.target.result,H.forEach(function(at,Xn){return at.error!=null&&(J[Xn]=at.error)}),R({numFailures:je,failures:J,results:k==="delete"?S:H.map(function(at){return at.result}),lastResult:ve})}I.onerror=function(ve){L(ve),hn(ve)},I.onsuccess=hn})},getMany:function(g){var v=g.trans,k=g.keys;return new Promise(function(S,C){S=_e(S);for(var O,R=v.objectStore(f),q=k.length,M=new Array(q),P=0,D=0,I=function(H){H=H.target,M[H._pos]=H.result,++D===P&&S(M)},$=Pe(C),L=0;L<q;++L)k[L]!=null&&((O=R.get(k[L]))._pos=L,O.onsuccess=I,O.onerror=$,++P);P===0&&S(M)})},get:function(g){var v=g.trans,k=g.key;return new Promise(function(S,C){S=_e(S);var O=v.objectStore(f).get(k);O.onsuccess=function(R){return S(R.target.result)},O.onerror=Pe(C)})},query:(y=l,m=b,function(g){return new Promise(function(v,k){v=_e(v);var S,C,O,R,$=g.trans,q=g.values,M=g.limit,I=g.query,P=(P=g.direction)!=null?P:"next",D=M===1/0?void 0:M,L=I.index,I=I.range,$=$.objectStore(f),$=L.isPrimaryKey?$:$.index(L.name),L=o(I);if(M===0)return v({result:[]});m?(I={query:L,count:D,direction:P},(S=q?$.getAll(I):$.getAllKeys(I)).onsuccess=function(H){return v({result:H.target.result})},S.onerror=Pe(k)):y&&P==="next"?((S=q?$.getAll(L,D):$.getAllKeys(L,D)).onsuccess=function(H){return v({result:H.target.result})},S.onerror=Pe(k)):(C=0,O=!q&&"openKeyCursor"in $?$.openKeyCursor(L,P):$.openCursor(L,P),R=[],O.onsuccess=function(){var H=O.result;return!H||(R.push(q?H.value:H.primaryKey),++C===M)?v({result:R}):void H.continue()},O.onerror=Pe(k))})}),openCursor:function(g){var v=g.trans,k=g.values,S=g.query,C=g.reverse,O=g.unique;return new Promise(function(R,q){R=_e(R);var D=S.index,M=S.range,P=v.objectStore(f),P=D.isPrimaryKey?P:P.index(D.name),D=C?O?"prevunique":"prev":O?"nextunique":"next",I=!k&&"openKeyCursor"in P?P.openKeyCursor(o(M),D):P.openCursor(o(M),D);I.onerror=Pe(q),I.onsuccess=_e(function($){var L,H,J,je,V=I.result;V?(V.___id=++yr,V.done=!1,L=V.continue.bind(V),H=(H=V.continuePrimaryKey)&&H.bind(V),J=V.advance.bind(V),je=function(){throw new Error("Cursor not stopped")},V.trans=v,V.stop=V.continue=V.continuePrimaryKey=V.advance=function(){throw new Error("Cursor not started")},V.fail=_e(q),V.next=function(){var ye=this,be=1;return this.start(function(){return be--?ye.continue():ye.stop()}).then(function(){return ye})},V.start=function(ye){function be(){if(I.result)try{ye()}catch(ve){V.fail(ve)}else V.done=!0,V.start=function(){throw new Error("Cursor behind last entry")},V.stop()}var hn=new Promise(function(ve,at){ve=_e(ve),I.onerror=Pe(at),V.fail=at,V.stop=function(Xn){V.stop=V.continue=V.continuePrimaryKey=V.advance=je,ve(Xn)}});return I.onsuccess=_e(function(ve){I.onsuccess=be,be()}),V.continue=L,V.continuePrimaryKey=H,V.advance=J,be(),hn},R(V)):R(null)},q)})},count:function(g){var v=g.query,k=g.trans,S=v.index,C=v.range;return new Promise(function(O,R){var q=k.objectStore(f),q=S.isPrimaryKey?q:q.index(S.name),M=o(C),M=M?q.count(M):q.count();M.onsuccess=_e(function(P){return O(P.target.result)}),M.onerror=Pe(R)})}}}i=a,c=Co((a=e).objectStoreNames),p=0<c.length?i.objectStore(c[0]):{};var i,a={schema:{name:a.name,tables:c.map(function(h){return i.objectStore(h)}).map(function(h){var y=h.keyPath,m=h.autoIncrement,g=A(y),f={},g={name:h.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:y==null,compound:g,keyPath:y,autoIncrement:m,unique:!0,extractKey:Rn(y)},indexes:Co(h.indexNames).map(function(v){return h.index(v)}).map(function(C){var O=C.name,k=C.unique,S=C.multiEntry,C=C.keyPath,O={name:O,compound:A(C),keyPath:C,unique:k,multiEntry:S,extractKey:Rn(C)};return f[At(C)]=O}),getIndexByKeyPath:function(v){return f[At(v)]}};return f[":id"]=g.primaryKey,y!=null&&(f[At(y)]=g.primaryKey),g})},hasGetAll:0<c.length&&"getAll"in p&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in p},c=a.schema,l=a.hasGetAll,b=a.hasIdb3Features,p=c.tables.map(r),d={};return p.forEach(function(h){return d[h.name]=h}),{stack:"dbcore",transaction:e.transaction.bind(e),table:function(h){if(d[h])return d[h];throw new Error("Table '".concat(h,"' not found"))},MIN_KEY:-1/0,MAX_KEY:Pt(t),schema:c}}function xr(e,t,n,o){return n=n.IDBKeyRange,t=br(t,n,o),{dbcore:e.dbcore.reduce(function(r,i){return i=i.create,u(u({},r),i(r))},t)}}function tn(e,t){var n=t.db,n=xr(e._middlewares,n,e._deps,t);e.core=n.dbcore,e.tables.forEach(function(o){var r=o.name;e.core.schema.tables.some(function(i){return i.name===r})&&(o.core=e.core.table(r),e[r]instanceof e.Table)&&(e[r].core=o.core)})}function nn(e,t,n,o){n.forEach(function(r){var i=o[r];t.forEach(function(a){var c=function l(b,p){return ee(b,p)||(b=W(b))&&l(b,p)}(a,r);(!c||"value"in c&&c.value===void 0)&&(a===e.Transaction.prototype||a instanceof e.Transaction?Z(a,r,{get:function(){return this.table(r)},set:function(l){te(this,r,{value:l,writable:!0,configurable:!0,enumerable:!0})}}):a[r]=new e.Table(r,i))})})}function Tn(e,t){t.forEach(function(n){for(var o in n)n[o]instanceof e.Table&&delete n[o]})}function kr(e,t){return e._cfg.version-t._cfg.version}function vr(e,t,n,o){var r=e._dbSchema,i=(n.objectStoreNames.contains("$meta")&&!r.$meta&&(r.$meta=An("$meta",Oo("")[0],[]),e._storeNames.push("$meta")),e._createTransaction("readwrite",e._storeNames,r)),a=(i.create(n),i._completion.catch(o),i._reject.bind(i)),c=K.transless||K;We(function(){if(K.trans=i,K.transless=c,t!==0)return tn(e,n),b=t,((l=i).storeNames.includes("$meta")?l.table("$meta").get("version").then(function(p){return p??b}):T.resolve(b)).then(function(g){var d=e,h=g,y=i,m=n,f=[],g=d._versions,v=d._dbSchema=rn(0,d.idbdb,m);return(g=g.filter(function(k){return k._cfg.version>=h})).length===0?T.resolve():(g.forEach(function(k){f.push(function(){var S,C,O,R=v,q=k._cfg.dbschema,M=(an(d,R,m),an(d,q,m),v=d._dbSchema=q,Mn(R,q)),P=(M.add.forEach(function(D){Dn(m,D[0],D[1].primKey,D[1].indexes)}),M.change.forEach(function(D){if(D.recreate)throw new B.Upgrade("Not yet support for changing primary key");var I=m.objectStore(D.name);D.add.forEach(function($){return on(I,$)}),D.change.forEach(function($){I.deleteIndex($.name),on(I,$)}),D.del.forEach(function($){return I.deleteIndex($)})}),k._cfg.contentUpgrade);if(P&&k._cfg.version>h)return tn(d,m),y._memoizedTables={},S=bt(q),M.del.forEach(function(D){S[D]=R[D]}),Tn(d,[d.Transaction.prototype]),nn(d,[d.Transaction.prototype],E(S),S),y.schema=S,(C=ke(P))&&lt(),q=T.follow(function(){var D;(O=P(y))&&C&&(D=Ue.bind(null,null),O.then(D,D))}),O&&typeof O.then=="function"?T.resolve(O):q.then(function(){return O})}),f.push(function(S){var C,O,R=k._cfg.dbschema;C=R,O=S,[].slice.call(O.db.objectStoreNames).forEach(function(q){return C[q]==null&&O.db.deleteObjectStore(q)}),Tn(d,[d.Transaction.prototype]),nn(d,[d.Transaction.prototype],d._storeNames,d._dbSchema),y.schema=d._dbSchema}),f.push(function(S){d.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(d.idbdb.version/10)===k._cfg.version?(d.idbdb.deleteObjectStore("$meta"),delete d._dbSchema.$meta,d._storeNames=d._storeNames.filter(function(C){return C!=="$meta"})):S.objectStore("$meta").put(k._cfg.version,"version"))})}),function k(){return f.length?T.resolve(f.shift()(y.idbtrans)).then(k):T.resolve()}().then(function(){Io(v,m)}))}).catch(a);var l,b;E(r).forEach(function(p){Dn(n,p,r[p].primKey,r[p].indexes)}),tn(e,n),T.follow(function(){return e.on.populate.fire(i)}).catch(a)})}function Nr(e,t){Io(e._dbSchema,t),t.db.version%10!=0||t.objectStoreNames.contains("$meta")||t.db.createObjectStore("$meta").add(Math.ceil(t.db.version/10-1),"version");var n=rn(0,e.idbdb,t);an(e,e._dbSchema,t);for(var o=0,r=Mn(n,e._dbSchema).change;o<r.length;o++){var i=(a=>{if(a.change.length||a.recreate)return console.warn("Unable to patch indexes of table ".concat(a.name," because it has changes on the type of index or primary key.")),{value:void 0};var c=t.objectStore(a.name);a.add.forEach(function(l){Re&&console.debug("Dexie upgrade patch: Creating missing index ".concat(a.name,".").concat(l.src)),on(c,l)})})(r[o]);if(typeof i=="object")return i.value}}function Mn(e,t){var n,o={del:[],add:[],change:[]};for(n in e)t[n]||o.del.push(n);for(n in t){var r=e[n],i=t[n];if(r){var a={name:n,def:i,recreate:!1,del:[],add:[],change:[]};if(""+(r.primKey.keyPath||"")!=""+(i.primKey.keyPath||"")||r.primKey.auto!==i.primKey.auto)a.recreate=!0,o.change.push(a);else{var c=r.idxByName,l=i.idxByName,b=void 0;for(b in c)l[b]||a.del.push(b);for(b in l){var p=c[b],d=l[b];p?p.src!==d.src&&a.change.push(d):a.add.push(d)}(0<a.del.length||0<a.add.length||0<a.change.length)&&o.change.push(a)}}else o.add.push([n,i])}return o}function Dn(e,t,n,o){var r=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});o.forEach(function(i){return on(r,i)})}function Io(e,t){E(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(Re&&console.debug("Dexie: Creating missing table",n),Dn(t,n,e[n].primKey,e[n].indexes))})}function on(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function rn(e,t,n){var o={};return xe(t.objectStoreNames,0).forEach(function(r){for(var i=n.objectStore(r),a=Pn(jo(b=i.keyPath),b||"",!0,!1,!!i.autoIncrement,b&&typeof b!="string",!0),c=[],l=0;l<i.indexNames.length;++l){var p=i.index(i.indexNames[l]),b=p.keyPath,p=Pn(p.name,b,!!p.unique,!!p.multiEntry,!1,b&&typeof b!="string",!1);c.push(p)}o[r]=An(r,a,c)}),o}function an(e,t,n){for(var o=n.db.objectStoreNames,r=0;r<o.length;++r){var i=o[r],a=n.objectStore(i);e._hasGetAll="getAll"in a;for(var c=0;c<a.indexNames.length;++c){var l,b=a.indexNames[c],p=a.index(b).keyPath,p=typeof p=="string"?p:"["+xe(p).join("+")+"]";t[i]&&(l=t[i].idxByName[p])&&(l.name=b,delete t[i].idxByName[p],t[i].idxByName[b]=l)}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&j.WorkerGlobalScope&&j instanceof j.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function Oo(e){return e.split(",").map(function(t,n){var r=t.split(":"),o=(o=r[1])==null?void 0:o.trim(),r=(t=r[0].trim()).replace(/([&*]|\+\+)/g,""),i=/^\[/.test(r)?r.match(/^\[(.*)\]$/)[1].split("+"):r;return Pn(r,i||null,/\&/.test(t),/\*/.test(t),/\+\+/.test(t),A(i),n===0,o)})}mt.prototype._createTableSchema=An,mt.prototype._parseIndexSyntax=Oo,mt.prototype._parseStoresSpec=function(e,t){var n=this;E(e).forEach(function(o){if(e[o]!==null){var r=n._parseIndexSyntax(e[o]),i=r.shift();if(!i)throw new B.Schema("Invalid schema for table "+o+": "+e[o]);if(i.unique=!0,i.multi)throw new B.Schema("Primary key cannot be multiEntry*");r.forEach(function(a){if(a.auto)throw new B.Schema("Only primary key can be marked as autoIncrement (++)");if(!a.keyPath)throw new B.Schema("Index must have a name and cannot be an empty string")}),i=n._createTableSchema(o,i,r),t[o]=i}})},mt.prototype.stores=function(n){var t=this.db,n=(this._cfg.storesSource=this._cfg.storesSource?z(this._cfg.storesSource,n):n,t._versions),o={},r={};return n.forEach(function(i){z(o,i._cfg.storesSource),r=i._cfg.dbschema={},i._parseStoresSpec(o,r)}),t._dbSchema=r,Tn(t,[t._allTables,t,t.Transaction.prototype]),nn(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],E(r),r),t._storeNames=E(r),this},mt.prototype.upgrade=function(e){return this._cfg.contentUpgrade=yn(this._cfg.contentUpgrade||ie,e),this};var wr=mt;function mt(){}var Rt=(()=>{var e,t,n;return typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"?(e=new Set,t=new FinalizationRegistry(function(o){e.delete(o)}),{toArray:function(){return Array.from(e).map(function(o){return o.deref()}).filter(function(o){return o!==void 0})},add:function(o){var r=new WeakRef(o._novip);e.add(r),t.register(o._novip,r,r),e.size>o._options.maxConnections&&(r=e.values().next().value,e.delete(r),t.unregister(r))},remove:function(o){if(o)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===o._novip)return e.delete(a),void t.unregister(a);i=r.next()}}}):(n=[],{toArray:function(){return n},add:function(o){n.push(o._novip)},remove:function(o){o&&(o=n.indexOf(o._novip))!==-1&&n.splice(o,1)}})})();function zn(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new Fe(Yt,{addons:[],indexedDB:e,IDBKeyRange:t})).version(1).stores({dbnames:"name"}),n.table("dbnames")}function Kn(e){return e&&typeof e.databases=="function"}function Bn(e){return We(function(){return K.letThrough=!0,e()})}function Fn(e){return!("from"in e)}var ge=function(e,t){var n;if(!this)return n=new ge,e&&"d"in e&&z(n,e),n;z(this,arguments.length?{d:1,from:e,to:1<arguments.length?t:e}:{d:0})};function Tt(e,t,n){var o=X(t,n);if(!isNaN(o)){if(0<o)throw RangeError();if(Fn(e))return z(e,{from:t,to:n,d:1});var o=e.l,r=e.r;if(X(n,e.from)<0)return o?Tt(o,t,n):e.l={from:t,to:n,d:1,l:null,r:null},qo(e);if(0<X(t,e.to))return r?Tt(r,t,n):e.r={from:t,to:n,d:1,l:null,r:null},qo(e);X(t,e.from)<0&&(e.from=t,e.l=null,e.d=r?r.d+1:1),0<X(n,e.to)&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1),t=!e.r,o&&!e.l&&Mt(e,o),r&&t&&Mt(e,r)}}function Mt(e,t){Fn(t)||function n(o,r){var i=r.from,a=r.l,c=r.r;Tt(o,i,r.to),a&&n(o,a),c&&n(o,c)}(e,t)}function Eo(e,t){var n=sn(t),o=n.next();if(!o.done)for(var r=o.value,i=sn(e),a=i.next(r.from),c=a.value;!o.done&&!a.done;){if(X(c.from,r.to)<=0&&0<=X(c.to,r.from))return!0;X(r.from,c.from)<0?r=(o=n.next(c.from)).value:c=(a=i.next(r.from)).value}return!1}function sn(e){var t=Fn(e)?null:{s:0,n:e};return{next:function(n){for(var o=0<arguments.length;t;)switch(t.s){case 0:if(t.s=1,o)for(;t.n.l&&X(n,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!o||X(n,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function qo(e){var t,n,o,r=(((r=e.r)==null?void 0:r.d)||0)-(((r=e.l)==null?void 0:r.d)||0),r=1<r?"r":r<-1?"l":"";r&&(t=r=="r"?"l":"r",n=u({},e),o=e[r],e.from=o.from,e.to=o.to,e[r]=o[r],n[r]=o[t],(e[t]=n).d=Po(n)),e.d=Po(e)}function Po(n){var t=n.r,n=n.l;return(t?n?Math.max(t.d,n.d):t.d:n?n.d:0)+1}function cn(e,t){return E(t).forEach(function(n){e[n]?Mt(e[n],t[n]):e[n]=function o(r){var i,a,c={};for(i in r)Q(r,i)&&(a=r[i],c[i]=!a||typeof a!="object"||Bt.has(a.constructor)?a:o(a));return c}(t[n])}),e}function $n(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&Eo(t[n],e[n])})}oe(ge.prototype,((we={add:function(e){return Mt(this,e),this},addKey:function(e){return Tt(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(n){return Tt(t,n,n)}),this},hasKey:function(e){var t=sn(this).next(e).value;return t&&X(t.from,e)<=0&&0<=X(t.to,e)}})[Ae]=function(){return sn(this)},we));var rt={},Ln={},Wn=!1;function _n(e){cn(Ln,e),Wn||(Wn=!0,setTimeout(function(){Wn=!1,Un(Ln,!(Ln={}))},0))}function Un(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var o=0,r=Object.values(rt);o<r.length;o++)Ao(c=r[o],e,n,t);else for(var i in e){var a,c,i=/^idb\:\/\/(.*)\/(.*)\//.exec(i);i&&(a=i[1],i=i[2],c=rt["idb://".concat(a,"/").concat(i)])&&Ao(c,e,n,t)}n.forEach(function(l){return l()})}function Ao(e,t,n,o){for(var r=[],i=0,a=Object.entries(e.queries.query);i<a.length;i++){for(var c=a[i],l=c[0],b=[],p=0,d=c[1];p<d.length;p++){var h=d[p];$n(t,h.obsSet)?h.subscribers.forEach(function(g){return n.add(g)}):o&&b.push(h)}o&&r.push([l,b])}if(o)for(var y=0,m=r;y<m.length;y++){var f=m[y],l=f[0],b=f[1];e.queries.query[l]=b}}function Sr(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?ue(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var o=t.openCanceller,r=Math.round(10*e.verno),i=!1;function a(){if(t.openCanceller!==o)throw new B.DatabaseClosed("db.open() was cancelled")}function c(){return new T(function(h,y){if(a(),!n)throw new B.MissingAPI;var m=e.name,f=t.autoSchema||!r?n.open(m):n.open(m,r);if(!f)throw new B.MissingAPI;f.onerror=Pe(y),f.onblocked=_e(e._fireOnBlocked),f.onupgradeneeded=_e(function(g){var v;p=f.transaction,t.autoSchema&&!e._options.allowEmptyDB?(f.onerror=Et,p.abort(),f.result.close(),(v=n.deleteDatabase(m)).onsuccess=v.onerror=_e(function(){y(new B.NoSuchDatabase("Database ".concat(m," doesnt exist")))})):(p.onerror=Pe(y),v=g.oldVersion>Math.pow(2,62)?0:g.oldVersion,d=v<1,e.idbdb=f.result,i&&Nr(e,p),vr(e,v/10,p,y))},y),f.onsuccess=_e(function(){p=null;var g,v,k,S,C,O,R=e.idbdb=f.result,q=xe(R.objectStoreNames);if(0<q.length)try{var M=R.transaction((C=q).length===1?C[0]:C,"readonly");if(t.autoSchema)O=R,S=M,(k=e).verno=O.version/10,S=k._dbSchema=rn(0,O,S),k._storeNames=xe(O.objectStoreNames,0),nn(k,[k._allTables],E(S),S);else if(an(e,e._dbSchema,M),v=M,((v=Mn(rn(0,(g=e).idbdb,v),g._dbSchema)).add.length||v.change.some(function(P){return P.add.length||P.change.length}))&&!i)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),R.close(),r=R.version+1,i=!0,h(c());tn(e,M)}catch{}Rt.add(e),R.onversionchange=_e(function(P){t.vcFired=!0,e.on("versionchange").fire(P)}),R.onclose=_e(function(){e.close({disableAutoOpen:!1})}),d&&(q=e._deps,C=m,Kn(O=q.indexedDB)||C===Yt||zn(O,q.IDBKeyRange).put({name:C}).catch(ie)),h()},y)}).catch(function(h){switch(h==null?void 0:h.name){case"UnknownError":if(0<t.PR1398_maxLoop)return t.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),c();break;case"VersionError":if(0<r)return r=0,c()}return T.reject(h)})}var l,b=t.dbReadyResolve,p=null,d=!1;return T.race([o,(typeof navigator>"u"?T.resolve():!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent)&&indexedDB.databases?new Promise(function(h){function y(){return indexedDB.databases().finally(h)}l=setInterval(y,100),y()}).finally(function(){return clearInterval(l)}):Promise.resolve()).then(c)]).then(function(){return a(),t.onReadyBeingFired=[],T.resolve(Bn(function(){return e.on.ready.fire(e.vip)})).then(function h(){var y;if(0<t.onReadyBeingFired.length)return y=t.onReadyBeingFired.reduce(yn,ie),t.onReadyBeingFired=[],T.resolve(Bn(function(){return y(e.vip)})).then(h)})}).finally(function(){t.openCanceller===o&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(h){t.dbOpenError=h;try{p&&p.abort()}catch{}return o===t.openCanceller&&e._close(),ue(h)}).finally(function(){t.openComplete=!0,b()}).then(function(){var h;return d&&(h={},e.tables.forEach(function(y){y.schema.indexes.forEach(function(m){m.name&&(h["idb://".concat(e.name,"/").concat(y.name,"/").concat(m.name)]=new ge(-1/0,[[[]]]))}),h["idb://".concat(e.name,"/").concat(y.name,"/")]=h["idb://".concat(e.name,"/").concat(y.name,"/:dels")]=new ge(-1/0,[[[]]])}),Qe(qt).fire(h),Un(h,!0)),e})}function Vn(e){function t(i){return e.next(i)}var n=r(t),o=r(function(i){return e.throw(i)});function r(i){return function(c){var c=i(c),l=c.value;return c.done?l:l&&typeof l.then=="function"?l.then(n,o):A(l)?Promise.all(l).then(n,o):n(l)}}return r(t)()}function un(e,t,n){for(var o=A(e)?e.slice():[e],r=0;r<n;++r)o.push(t);return o}var jr={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:function(e){return u(u({},e),{table:function(o){var n=e.table(o),o=n.schema,r={},i=[];function a(h,y,m){var k=At(h),f=r[k]=r[k]||[],g=h==null?0:typeof h=="string"?1:h.length,v=0<y,k=u(u({},m),{name:v?"".concat(k,"(virtual-from:").concat(m.name,")"):m.name,lowLevelIndex:m,isVirtual:v,keyTail:y,keyLength:g,extractKey:Rn(h),unique:!v&&m.unique});return f.push(k),k.isPrimaryKey||i.push(k),1<g&&a(g===2?h[0]:h.slice(0,g-1),y+1,m),f.sort(function(S,C){return S.keyTail-C.keyTail}),k}var c=a(o.primaryKey.keyPath,0,o.primaryKey);r[":id"]=[c];for(var l=0,b=o.indexes;l<b.length;l++){var p=b[l];a(p.keyPath,0,p)}function d(h){var y,m=h.query.index;return m.isVirtual?u(u({},h),{query:{index:m.lowLevelIndex,range:(y=h.query.range,m=m.keyTail,{type:y.type===1?2:y.type,lower:un(y.lower,y.lowerOpen?e.MAX_KEY:e.MIN_KEY,m),lowerOpen:!0,upper:un(y.upper,y.upperOpen?e.MIN_KEY:e.MAX_KEY,m),upperOpen:!0})}}):h}return u(u({},n),{schema:u(u({},o),{primaryKey:c,indexes:i,getIndexByKeyPath:function(h){return(h=r[At(h)])&&h[0]}}),count:function(h){return n.count(d(h))},query:function(h){return n.query(d(h))},openCursor:function(h){var y=h.query.index,m=y.keyTail,f=y.keyLength;return y.isVirtual?n.openCursor(d(h)).then(function(v){return v&&g(v)}):n.openCursor(h);function g(v){return Object.create(v,{continue:{value:function(k){k!=null?v.continue(un(k,h.reverse?e.MAX_KEY:e.MIN_KEY,m)):h.unique?v.continue(v.key.slice(0,f).concat(h.reverse?e.MIN_KEY:e.MAX_KEY,m)):v.continue()}},continuePrimaryKey:{value:function(k,S){v.continuePrimaryKey(un(k,e.MAX_KEY,m),S)}},primaryKey:{get:function(){return v.primaryKey}},key:{get:function(){var k=v.key;return f===1?k[0]:k.slice(0,f)}},value:{get:function(){return v.value}}})}}})}})}};function Hn(e,t,n,o){return n=n||{},o=o||"",E(e).forEach(function(r){var i,a,c;Q(t,r)?(i=e[r],a=t[r],typeof i=="object"&&typeof a=="object"&&i&&a?(c=ct(i))!==ct(a)?n[o+r]=t[r]:c==="Object"?Hn(i,a,n,o+r+"."):i!==a&&(n[o+r]=t[r]):i!==a&&(n[o+r]=t[r])):n[o+r]=void 0}),E(t).forEach(function(r){Q(e,r)||(n[o+r]=t[r])}),n}function Qn(e,t){return t.type==="delete"?t.keys:t.keys||t.values.map(e.extractKey)}var Cr={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(e){return u(u({},e),{table:function(t){var n=e.table(t),o=n.schema.primaryKey;return u(u({},n),{mutate:function(r){var i=K.trans,a=i.table(t).hook,c=a.deleting,l=a.creating,b=a.updating;switch(r.type){case"add":if(l.fire===ie)break;return i._promise("readwrite",function(){return p(r)},!0);case"put":if(l.fire===ie&&b.fire===ie)break;return i._promise("readwrite",function(){return p(r)},!0);case"delete":if(c.fire===ie)break;return i._promise("readwrite",function(){return p(r)},!0);case"deleteRange":if(c.fire===ie)break;return i._promise("readwrite",function(){return function d(h,y,m){return n.query({trans:h,values:!1,query:{index:o,range:y},limit:m}).then(function(f){var g=f.result;return p({type:"delete",keys:g,trans:h}).then(function(v){return 0<v.numFailures?Promise.reject(v.failures[0]):g.length<m?{failures:[],numFailures:0,lastResult:void 0}:d(h,u(u({},y),{lower:g[g.length-1],lowerOpen:!0}),m)})})}(r.trans,r.range,1e4)},!0)}return n.mutate(r);function p(d){var h,y,m,f=K.trans,g=d.keys||Qn(o,d);if(g)return(d=d.type==="add"||d.type==="put"?u(u({},d),{keys:g}):u({},d)).type!=="delete"&&(d.values=N([],d.values)),d.keys&&(d.keys=N([],d.keys)),h=n,m=g,((y=d).type==="add"?Promise.resolve([]):h.getMany({trans:y.trans,keys:m,cache:"immutable"})).then(function(v){var k=g.map(function(S,C){var O,R,q,M=v[C],P={onerror:null,onsuccess:null};return d.type==="delete"?c.fire.call(P,S,M,f):d.type==="add"||M===void 0?(O=l.fire.call(P,S,d.values[C],f),S==null&&O!=null&&(d.keys[C]=S=O,o.outbound||fe(d.values[C],o.keyPath,S))):(O=Hn(M,d.values[C]),(R=b.fire.call(P,O,S,M,f))&&(q=d.values[C],Object.keys(R).forEach(function(D){Q(q,D)?q[D]=R[D]:fe(q,D,R[D])}))),P});return n.mutate(d).then(function(S){for(var C=S.failures,O=S.results,R=S.numFailures,S=S.lastResult,q=0;q<g.length;++q){var M=(O||g)[q],P=k[q];M==null?P.onerror&&P.onerror(C[q]):P.onsuccess&&P.onsuccess(d.type==="put"&&v[q]?d.values[q]:M)}return{failures:C,results:O,numFailures:R,lastResult:S}}).catch(function(S){return k.forEach(function(C){return C.onerror&&C.onerror(S)}),Promise.reject(S)})});throw new Error("Keys missing")}}})}})}};function Ro(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var o=[],r=0,i=0;r<t.keys.length&&i<e.length;++r)X(t.keys[r],e[i])===0&&(o.push(n?re(t.values[r]):t.values[r]),++i);return o.length===e.length?o:null}catch{return null}}var Ir={stack:"dbcore",level:-1,create:function(e){return{table:function(t){var n=e.table(t);return u(u({},n),{getMany:function(o){var r;return o.cache?(r=Ro(o.keys,o.trans._cache,o.cache==="clone"))?T.resolve(r):n.getMany(o).then(function(i){return o.trans._cache={keys:o.keys,values:o.cache==="clone"?re(i):i},i}):n.getMany(o)},mutate:function(o){return o.type!=="add"&&(o.trans._cache=null),n.mutate(o)}})}}}};function To(e,t){return e.trans.mode==="readonly"&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!=="disabled"&&!t.schema.primaryKey.outbound}function Mo(e,t){switch(e){case"query":return t.values&&!t.unique;case"get":case"getMany":case"count":case"openCursor":return!1}}var Or={stack:"dbcore",level:0,name:"Observability",create:function(e){var t=e.schema.name,n=new ge(e.MIN_KEY,e.MAX_KEY);return u(u({},e),{transaction:function(o,r,i){if(K.subscr&&r!=="readonly")throw new B.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(K.querier));return e.transaction(o,r,i)},table:function(o){function r(g){var f,g=g.query;return[f=g.index,new ge((f=(g=g.range).lower)!=null?f:e.MIN_KEY,(f=g.upper)!=null?f:e.MAX_KEY)]}var i=e.table(o),a=i.schema,c=a.primaryKey,l=a.indexes,b=c.extractKey,p=c.outbound,d=c.autoIncrement&&l.filter(function(m){return m.compound&&m.keyPath.includes(c.keyPath)}),h=u(u({},i),{mutate:function(m){function f(I){return I="idb://".concat(t,"/").concat(o,"/").concat(I),C[I]||(C[I]=new ge)}var g,v,k,S=m.trans,C=m.mutatedParts||(m.mutatedParts={}),O=f(""),R=f(":dels"),q=m.type,P=m.type==="deleteRange"?[m.range]:m.type==="delete"?[m.keys]:m.values.length<50?[Qn(c,m).filter(function(I){return I}),m.values]:[],M=P[0],P=P[1],D=m.trans._cache;return A(M)?(O.addKeys(M),(q=q==="delete"||M.length===P.length?Ro(M,D):null)||R.addKeys(M),(q||P)&&(g=f,v=q,k=P,a.indexes.forEach(function(I){var $=g(I.name||"");function L(J){return J!=null?I.extractKey(J):null}function H(J){I.multiEntry&&A(J)?J.forEach(function(je){return $.addKey(je)}):$.addKey(J)}(v||k).forEach(function(J,ye){var V=v&&L(v[ye]),ye=k&&L(k[ye]);X(V,ye)!==0&&(V!=null&&H(V),ye!=null)&&H(ye)})}))):M?(P={from:(D=M.lower)!=null?D:e.MIN_KEY,to:(q=M.upper)!=null?q:e.MAX_KEY},R.add(P),O.add(P)):(O.add(n),R.add(n),a.indexes.forEach(function(I){return f(I.name).add(n)})),i.mutate(m).then(function(I){return!M||m.type!=="add"&&m.type!=="put"||(O.addKeys(I.results),d&&d.forEach(function($){for(var L=m.values.map(function(V){return $.extractKey(V)}),H=$.keyPath.findIndex(function(V){return V===c.keyPath}),J=0,je=I.results.length;J<je;++J)L[J][H]=I.results[J];f($.name).addKeys(L)})),S.mutatedParts=cn(S.mutatedParts||{},C),I})}}),y={get:function(m){return[c,new ge(m.key)]},getMany:function(m){return[c,new ge().addKeys(m.keys)]},count:r,query:r,openCursor:r};return E(y).forEach(function(m){h[m]=function(f){var g=K.subscr,v=!!g,k=To(K,i)&&Mo(m,f)?f.obsSet={}:g;if(v){var S,g=function(P){return P="idb://".concat(t,"/").concat(o,"/").concat(P),k[P]||(k[P]=new ge)},C=g(""),O=g(":dels"),v=y[m](f),R=v[0],v=v[1];if((m==="query"&&R.isPrimaryKey&&!f.values?O:g(R.name||"")).add(v),!R.isPrimaryKey){if(m!=="count")return S=m==="query"&&p&&f.values&&i.query(u(u({},f),{values:!1})),i[m].apply(this,arguments).then(function(P){if(m==="query"){if(p&&f.values)return S.then(function(L){return L=L.result,C.addKeys(L),P});var D=f.values?P.result.map(b):P.result;(f.values?C:O).addKeys(D)}else{var I,$;if(m==="openCursor")return $=f.values,(I=P)&&Object.create(I,{key:{get:function(){return O.addKey(I.primaryKey),I.key}},primaryKey:{get:function(){var L=I.primaryKey;return O.addKey(L),L}},value:{get:function(){return $&&C.addKey(I.primaryKey),I.value}}})}return P});O.add(n)}}return i[m].apply(this,arguments)}}),h}})}};function Do(e,t,n){var o;return n.numFailures===0?t:t.type==="deleteRange"||(o=t.keys?t.keys.length:"values"in t&&t.values?t.values.length:1,n.numFailures===o)?null:(o=u({},t),A(o.keys)&&(o.keys=o.keys.filter(function(r,i){return!(i in n.failures)})),"values"in o&&A(o.values)&&(o.values=o.values.filter(function(r,i){return!(i in n.failures)})),o)}function Yn(e,t){return n=e,((o=t).lower===void 0||(o.lowerOpen?0<X(n,o.lower):0<=X(n,o.lower)))&&(n=e,(o=t).upper===void 0||(o.upperOpen?X(n,o.upper)<0:X(n,o.upper)<=0));var n,o}function zo(e,t,n,o,r,i){var a,c,l,b,p,d,h;return!n||n.length===0||(a=t.query.index,c=a.multiEntry,l=t.query.range,b=o.schema.primaryKey.extractKey,p=a.extractKey,d=(a.lowLevelIndex||a).extractKey,(o=n.reduce(function(y,m){var f=y,g=[];if(m.type==="add"||m.type==="put")for(var v=new ge,k=m.values.length-1;0<=k;--k){var S,C=m.values[k],O=b(C);!v.hasKey(O)&&(S=p(C),c&&A(S)?S.some(function(D){return Yn(D,l)}):Yn(S,l))&&(v.addKey(O),g.push(C))}switch(m.type){case"add":var R=new ge().addKeys(t.values?y.map(function(I){return b(I)}):y),f=y.concat(t.values?g.filter(function(I){return I=b(I),!R.hasKey(I)&&(R.addKey(I),!0)}):g.map(function(I){return b(I)}).filter(function(I){return!R.hasKey(I)&&(R.addKey(I),!0)}));break;case"put":var q=new ge().addKeys(m.values.map(function(I){return b(I)}));f=y.filter(function(I){return!q.hasKey(t.values?b(I):I)}).concat(t.values?g:g.map(function(I){return b(I)}));break;case"delete":var M=new ge().addKeys(m.keys);f=y.filter(function(I){return!M.hasKey(t.values?b(I):I)});break;case"deleteRange":var P=m.range;f=y.filter(function(I){return!Yn(b(I),P)})}return f},e))===e)?e:(h=function(y,m){return X(d(y),d(m))||X(b(y),b(m))},o.sort(t.direction==="prev"||t.direction==="prevunique"?function(y,m){return h(m,y)}:h),t.limit&&t.limit<1/0&&(o.length>t.limit?o.length=t.limit:e.length===t.limit&&o.length<t.limit&&(r.dirty=!0)),i?Object.freeze(o):o)}function Ko(e,t){return X(e.lower,t.lower)===0&&X(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function Er(e,t){return((n,o,r,i)=>{if(n===void 0)return o!==void 0?-1:0;if(o===void 0)return 1;if((n=X(n,o))===0){if(r&&i)return 0;if(r)return 1;if(i)return-1}return n})(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&0<=((n,o,r,i)=>{if(n===void 0)return o!==void 0?1:0;if(o===void 0)return-1;if((n=X(n,o))===0){if(r&&i)return 0;if(r)return-1;if(i)return 1}return n})(e.upper,t.upper,e.upperOpen,t.upperOpen)}function qr(e,t,n,o){e.subscribers.add(n),o.addEventListener("abort",function(){var r,i;e.subscribers.delete(n),e.subscribers.size===0&&(r=e,i=t,setTimeout(function(){r.subscribers.size===0&&Me(i,r)},3e3))})}var Pr={stack:"dbcore",level:0,name:"Cache",create:function(e){var t=e.schema.name;return u(u({},e),{transaction:function(n,o,r){var i,a,c=e.transaction(n,o,r);return o==="readwrite"&&(r=(i=new AbortController).signal,c.addEventListener("abort",(a=function(l){return function(){if(i.abort(),o==="readwrite"){for(var b=new Set,p=0,d=n;p<d.length;p++){var h=d[p],y=rt["idb://".concat(t,"/").concat(h)];if(y){var m=e.table(h),f=y.optimisticOps.filter(function(I){return I.trans===c});if(c._explicit&&l&&c.mutatedParts)for(var g=0,v=Object.values(y.queries.query);g<v.length;g++)for(var k=0,S=(R=v[g]).slice();k<S.length;k++)$n((q=S[k]).obsSet,c.mutatedParts)&&(Me(R,q),q.subscribers.forEach(function(I){return b.add(I)}));else if(0<f.length){y.optimisticOps=y.optimisticOps.filter(function(I){return I.trans!==c});for(var C=0,O=Object.values(y.queries.query);C<O.length;C++)for(var R,q,M,P=0,D=(R=O[C]).slice();P<D.length;P++)(q=D[P]).res!=null&&c.mutatedParts&&(l&&!q.dirty?(M=Object.isFrozen(q.res),M=zo(q.res,q.req,f,m,q,M),q.dirty?(Me(R,q),q.subscribers.forEach(function(I){return b.add(I)})):M!==q.res&&(q.res=M,q.promise=T.resolve({result:M}))):(q.dirty&&Me(R,q),q.subscribers.forEach(function(I){return b.add(I)})))}}}b.forEach(function(I){return I()})}}})(!1),{signal:r}),c.addEventListener("error",a(!1),{signal:r}),c.addEventListener("complete",a(!0),{signal:r})),c},table:function(n){var o=e.table(n),r=o.schema.primaryKey;return u(u({},o),{mutate:function(i){var a,c=K.trans;return!r.outbound&&c.db._options.cache!=="disabled"&&!c.explicit&&c.idbtrans.mode==="readwrite"&&(a=rt["idb://".concat(t,"/").concat(n)])?(c=o.mutate(i),i.type!=="add"&&i.type!=="put"||!(50<=i.values.length||Qn(r,i).some(function(l){return l==null}))?(a.optimisticOps.push(i),i.mutatedParts&&_n(i.mutatedParts),c.then(function(l){0<l.numFailures&&(Me(a.optimisticOps,i),(l=Do(0,i,l))&&a.optimisticOps.push(l),i.mutatedParts)&&_n(i.mutatedParts)}),c.catch(function(){Me(a.optimisticOps,i),i.mutatedParts&&_n(i.mutatedParts)})):c.then(function(l){var b=Do(0,u(u({},i),{values:i.values.map(function(p,d){var h;return l.failures[d]?p:(fe(h=(h=r.keyPath)!=null&&h.includes(".")?re(p):u({},p),r.keyPath,l.results[d]),h)})}),l);a.optimisticOps.push(b),queueMicrotask(function(){return i.mutatedParts&&_n(i.mutatedParts)})}),c):o.mutate(i)},query:function(i){var a,c,l,b,p,d,h;return To(K,o)&&Mo("query",i)?(a=((l=K.trans)==null?void 0:l.db._options.cache)==="immutable",c=(l=K).requery,l=l.signal,d=((y,m,f,g)=>{var v=rt["idb://".concat(y,"/").concat(m)];if(!v)return[];if(!(y=v.queries[f]))return[null,!1,v,null];var k=y[(g.query?g.query.index.name:null)||""];if(!k)return[null,!1,v,null];switch(f){case"query":var S=(C=g.direction)!=null?C:"next",C=k.find(function(O){var R;return O.req.limit===g.limit&&O.req.values===g.values&&((R=O.req.direction)!=null?R:"next")===S&&Ko(O.req.query.range,g.query.range)});return C?[C,!0,v,k]:[k.find(function(O){var R;return("limit"in O.req?O.req.limit:1/0)>=g.limit&&((R=O.req.direction)!=null?R:"next")===S&&(!g.values||O.req.values)&&Er(O.req.query.range,g.query.range)}),!1,v,k];case"count":return C=k.find(function(O){return Ko(O.req.query.range,g.query.range)}),[C,!!C,v,k]}})(t,n,"query",i),h=d[0],b=d[2],p=d[3],h&&d[1]?h.obsSet=i.obsSet:(d=o.query(i).then(function(y){var m=y.result;if(h&&(h.res=m),a){for(var f=0,g=m.length;f<g;++f)Object.freeze(m[f]);Object.freeze(m)}else y.result=re(m);return y}).catch(function(y){return p&&h&&Me(p,h),Promise.reject(y)}),h={obsSet:i.obsSet,promise:d,subscribers:new Set,type:"query",req:i,dirty:!1},p?p.push(h):(p=[h],(b=b||(rt["idb://".concat(t,"/").concat(n)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}})).queries.query[i.query.index.name||""]=p)),qr(h,p,c,l),h.promise.then(function(y){return{result:zo(y.result,i,b==null?void 0:b.optimisticOps,o,h,a)}})):o.query(i)}})}})}};function dn(e,t){return new Proxy(e,{get:function(n,o,r){return o==="db"?t:Reflect.get(n,o,r)}})}de.prototype.version=function(e){if(isNaN(e)||e<.1)throw new B.Type("Given version is not a positive number");if(e=Math.round(10*e)/10,this.idbdb||this._state.isBeingOpened)throw new B.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(o){return o._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(kr),n.stores({}),this._state.autoSchema=!1),n},de.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||K.letThrough||this._vip)?e():new T(function(n,o){if(t._state.openComplete)return o(new B.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return void o(new B.DatabaseClosed);t.open().catch(ie)}t._state.dbReadyPromise.then(n,o)}).then(e)},de.prototype.use=function(r){var t=r.stack,n=r.create,o=r.level,r=r.name,i=(r&&this.unuse({stack:t,name:r}),this._middlewares[t]||(this._middlewares[t]=[]));return i.push({stack:t,create:n,level:o??10,name:r}),i.sort(function(a,c){return a.level-c.level}),this},de.prototype.unuse=function(e){var t=e.stack,n=e.name,o=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(r){return o?r.create!==o:!!n&&r.name!==n})),this},de.prototype.open=function(){var e=this;return tt(Ke,function(){return Sr(e)})},de.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var e=this._state;if(Rt.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new T(function(t){e.dbReadyResolve=t}),e.openCanceller=new T(function(t,n){e.cancelOpen=n}))},de.prototype.close=function(t){var t=(t===void 0?{disableAutoOpen:!0}:t).disableAutoOpen,n=this._state;t?(n.isBeingOpened&&n.cancelOpen(new B.DatabaseClosed),this._close(),n.autoOpen=!1,n.dbOpenError=new B.DatabaseClosed):(this._close(),n.autoOpen=this._options.autoOpen||n.isBeingOpened,n.openComplete=!1,n.dbOpenError=null)},de.prototype.delete=function(e){var t=this,n=(e===void 0&&(e={disableAutoOpen:!0}),0<arguments.length&&typeof arguments[0]!="object"),o=this._state;return new T(function(r,i){function a(){t.close(e);var c=t._deps.indexedDB.deleteDatabase(t.name);c.onsuccess=_e(function(){var l,b,p;l=t._deps,b=t.name,Kn(p=l.indexedDB)||b===Yt||zn(p,l.IDBKeyRange).delete(b).catch(ie),r()}),c.onerror=Pe(i),c.onblocked=t._fireOnBlocked}if(n)throw new B.InvalidArgument("Invalid closeOptions argument to db.delete()");o.isBeingOpened?o.dbReadyPromise.then(a):a()})},de.prototype.backendDB=function(){return this.idbdb},de.prototype.isOpen=function(){return this.idbdb!==null},de.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name==="DatabaseClosed"},de.prototype.hasFailed=function(){return this._state.dbOpenError!==null},de.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(de.prototype,"tables",{get:function(){var e=this;return E(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),de.prototype.transaction=function(){var e=(function(t,n,o){var r=arguments.length;if(r<2)throw new B.InvalidArgument("Too few arguments");for(var i=new Array(r-1);--r;)i[r-1]=arguments[r];return o=i.pop(),[t,Kt(i),o]}).apply(this,arguments);return this._transaction.apply(this,e)},de.prototype._transaction=function(e,t,n){var o,r,i=this,a=K.trans,c=(a&&a.db===this&&e.indexOf("!")===-1||(a=null),e.indexOf("?")!==-1);e=e.replace("!","").replace("?","");try{if(r=t.map(function(b){if(b=b instanceof i.Table?b.name:b,typeof b!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return b}),e=="r"||e===Cn)o=Cn;else{if(e!="rw"&&e!=In)throw new B.InvalidArgument("Invalid transaction mode: "+e);o=In}if(a){if(a.mode===Cn&&o===In){if(!c)throw new B.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");a=null}a&&r.forEach(function(b){if(a&&a.storeNames.indexOf(b)===-1){if(!c)throw new B.SubTransaction("Table "+b+" not included in parent transaction.");a=null}}),c&&a&&!a.active&&(a=null)}}catch(b){return a?a._promise(null,function(p,d){d(b)}):ue(b)}var l=(function b(p,d,h,y,m){return T.resolve().then(function(){var k=K.transless||K,f=p._createTransaction(d,h,p._dbSchema,y),k=(f.explicit=!0,{trans:f,transless:k});if(y)f.idbtrans=y.idbtrans;else try{f.create(),f.idbtrans._explicit=!0,p._state.PR1398_maxLoop=3}catch(S){return S.name===_t.InvalidState&&p.isOpen()&&0<--p._state.PR1398_maxLoop?(console.warn("Dexie: Need to reopen db"),p.close({disableAutoOpen:!1}),p.open().then(function(){return b(p,d,h,null,m)})):ue(S)}var g,v=ke(m),k=(v&&lt(),T.follow(function(){var S;(g=m.call(f,f))&&(v?(S=Ue.bind(null,null),g.then(S,S)):typeof g.next=="function"&&typeof g.throw=="function"&&(g=Vn(g)))},k));return(g&&typeof g.then=="function"?T.resolve(g).then(function(S){return f.active?S:ue(new B.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):k.then(function(){return g})).then(function(S){return y&&f._resolve(),f._completion.then(function(){return S})}).catch(function(S){return f._reject(S),ue(S)})})}).bind(null,this,o,r,a,n);return a?a._promise(o,l,"lock"):K.trans?tt(K.transless,function(){return i._whenReady(l)}):this._whenReady(l)},de.prototype.table=function(e){if(Q(this._allTables,e))return this._allTables[e];throw new B.InvalidTable("Table ".concat(e," does not exist"))};var Fe=de;function de(e,t){var n,o,r,i,a,c=this,l=(this._middlewares={},this.verno=0,de.dependencies),l=(this._options=t=u({addons:de.addons,autoOpen:!0,indexedDB:l.indexedDB,IDBKeyRange:l.IDBKeyRange,cache:"cloned",maxConnections:1e3},t),this._deps={indexedDB:t.indexedDB,IDBKeyRange:t.IDBKeyRange},t.addons),b=(this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this,{dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:ie,dbReadyPromise:null,cancelOpen:ie,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:t.autoOpen}),p=(b.dbReadyPromise=new T(function(d){b.dbReadyResolve=d}),b.openCanceller=new T(function(d,h){b.cancelOpen=h}),this._state=b,this.name=e,this.on=It(this,"populate","blocked","versionchange","close",{ready:[yn,ie]}),this.once=function(d,h){var y=function(){for(var m=[],f=0;f<arguments.length;f++)m[f]=arguments[f];c.on(d).unsubscribe(y),h.apply(c,m)};return c.on(d,y)},this.on.ready.subscribe=$e(this.on.ready.subscribe,function(d){return function(h,y){de.vip(function(){var m,f=c._state;f.openComplete?(f.dbOpenError||T.resolve().then(h),y&&d(h)):f.onReadyBeingFired?(f.onReadyBeingFired.push(h),y&&d(h)):(d(h),m=c,y||d(function g(){m.on.ready.unsubscribe(h),m.on.ready.unsubscribe(g)}))})}}),this.Collection=(n=this,Ot(pr.prototype,function(g,f){this.db=n;var y=po,m=null;if(f)try{y=f()}catch(k){m=k}var f=g._ctx,g=f.table,v=g.hook.reading.fire;this._ctx={table:g,index:f.index,isPrimKey:!f.index||g.schema.primKey.keyPath&&f.index===g.schema.primKey.name,range:y,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:m,or:f.or,valueMapper:v!==vt?v:null}})),this.Table=(o=this,Ot(xo.prototype,function(d,h,y){this.db=o,this._tx=y,this.name=d,this.schema=h,this.hook=o._allTables[d]?o._allTables[d].hook:It(null,{creating:[ir,ie],reading:[rr,vt],updating:[sr,ie],deleting:[ar,ie]})})),this.Transaction=(r=this,Ot(gr.prototype,function(d,h,y,m,f){var g=this;d!=="readonly"&&h.forEach(function(v){v=(v=y[v])==null?void 0:v.yProps,v&&(h=h.concat(v.map(function(k){return k.updatesTable})))}),this.db=r,this.mode=d,this.storeNames=h,this.schema=y,this.chromeTransactionDurability=m,this.idbtrans=null,this.on=It(this,"complete","error","abort"),this.parent=f||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new T(function(v,k){g._resolve=v,g._reject=k}),this._completion.then(function(){g.active=!1,g.on.complete.fire()},function(v){var k=g.active;return g.active=!1,g.on.error.fire(v),g.parent?g.parent._reject(v):k&&g.idbtrans&&g.idbtrans.abort(),ue(v)})})),this.Version=(i=this,Ot(wr.prototype,function(d){this.db=i,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})),this.WhereClause=(a=this,Ot(So.prototype,function(d,h,y){if(this.db=a,this._ctx={table:d,index:h===":id"?null:h,or:y},this._cmp=this._ascending=X,this._descending=function(m,f){return X(f,m)},this._max=function(m,f){return 0<X(m,f)?m:f},this._min=function(m,f){return X(m,f)<0?m:f},this._IDBKeyRange=a._deps.IDBKeyRange,!this._IDBKeyRange)throw new B.MissingAPI})),this.on("versionchange",function(d){0<d.newVersion?console.warn("Another connection wants to upgrade database '".concat(c.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(c.name,"'. Closing db now to resume the delete request.")),c.close({disableAutoOpen:!1})}),this.on("blocked",function(d){!d.newVersion||d.newVersion<d.oldVersion?console.warn("Dexie.delete('".concat(c.name,"') was blocked")):console.warn("Upgrade '".concat(c.name,"' blocked by other connection holding version ").concat(d.oldVersion/10))}),this._maxKey=Pt(t.IDBKeyRange),this._createTransaction=function(d,h,y,m){return new c.Transaction(d,h,y,c._options.chromeTransactionDurability,m)},this._fireOnBlocked=function(d){c.on("blocked").fire(d),Rt.toArray().filter(function(h){return h.name===c.name&&h!==c&&!h._state.vcFired}).map(function(h){return h.on("versionchange").fire(d)})},this.use(Ir),this.use(Pr),this.use(Or),this.use(jr),this.use(Cr),new Proxy(this,{get:function(d,h,y){var m;return h==="_vip"||(h==="table"?function(f){return dn(c.table(f),p)}:(m=Reflect.get(d,h,y))instanceof xo?dn(m,p):h==="tables"?m.map(function(f){return dn(f,p)}):h==="_createTransaction"?function(){return dn(m.apply(this,arguments),p)}:m)}}));this.vip=p,l.forEach(function(d){return d(c)})}var ln,ft=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Ar=(Gn.prototype.subscribe=function(e,t,n){return this._subscribe(e&&typeof e!="function"?e:{next:e,error:t,complete:n})},Gn.prototype[ft]=function(){return this},Gn);function Gn(e){this._subscribe=e}try{ln={indexedDB:j.indexedDB||j.mozIndexedDB||j.webkitIndexedDB||j.msIndexedDB,IDBKeyRange:j.IDBKeyRange||j.webkitIDBKeyRange}}catch{ln={indexedDB:null,IDBKeyRange:null}}function Bo(e){var t,n=!1,o=new Ar(function(r){var i=ke(e),a,c=!1,l={},b={},p={get closed(){return c},unsubscribe:function(){c||(c=!0,a&&a.abort(),d&&Qe.storagemutated.unsubscribe(m))}},d=(r.start&&r.start(p),!1),h=function(){return jn(f)};function y(){return $n(b,l)}var m=function(g){cn(l,g),y()&&h()},f=function(){var g,v,k;!c&&ln.indexedDB&&(l={},g={},a&&a.abort(),a=new AbortController,k=(S=>{var C=ut();try{i&&lt();var O=We(e,S);return O=i?O.finally(Ue):O}finally{C&&dt()}})(v={subscr:g,signal:a.signal,requery:h,querier:e,trans:null}),d||(Qe(qt,m),d=!0),Promise.resolve(k).then(function(S){n=!0,t=S,c||v.signal.aborted||(y()||(b=g,y())?h():(l={},jn(function(){return!c&&r.next&&r.next(S)})))},function(S){n=!1,["DatabaseClosedError","AbortError"].includes(S==null?void 0:S.name)||c||jn(function(){c||r.error&&r.error(S)})}))};return setTimeout(h,0),p});return o.hasValue=function(){return n},o.getValue=function(){return t},o}var it=Fe;function Jn(e){var t=Ye;try{Ye=!0,Qe.storagemutated.fire(e),Un(e,!0)}finally{Ye=t}}oe(it,u(u({},le),{delete:function(e){return new it(e,{addons:[]}).delete()},exists:function(e){return new it(e,{addons:[]}).open().then(function(t){return t.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(e){try{return t=it.dependencies,n=t.indexedDB,t=t.IDBKeyRange,(Kn(n)?Promise.resolve(n.databases()).then(function(o){return o.map(function(r){return r.name}).filter(function(r){return r!==Yt})}):zn(n,t).toCollection().primaryKeys()).then(e)}catch{return ue(new B.MissingAPI)}var t,n},defineClass:function(){return function(e){z(this,e)}},ignoreTransaction:function(e){return K.trans?tt(K.transless||Ke,e):e()},vip:Bn,async:function(e){return function(){try{var t=Vn(e.apply(this,arguments));return t&&typeof t.then=="function"?t:T.resolve(t)}catch(n){return ue(n)}}},spawn:function(e,t,n){try{var o=Vn(e.apply(n,t||[]));return o&&typeof o.then=="function"?o:T.resolve(o)}catch(r){return ue(r)}},currentTransaction:{get:function(){return K.trans||null}},waitFor:function(e,t){return e=T.resolve(typeof e=="function"?it.ignoreTransaction(e):e).timeout(t||6e4),K.trans?K.trans.waitFor(e):e},Promise:T,debug:{get:function(){return Re},set:function(e){ao(e)}},derive:Y,extend:z,props:oe,override:$e,Events:It,on:Qe,liveQuery:Bo,extendObservabilitySet:cn,getByKeyPath:Ce,setByKeyPath:fe,delByKeyPath:function(e,t){typeof t=="string"?fe(e,t,void 0):"length"in t&&[].map.call(t,function(n){fe(e,n,void 0)})},shallowClone:bt,deepClone:re,getObjectDiff:Hn,cmp:X,asap:Dt,minKey:-1/0,addons:[],connections:{get:Rt.toArray},errnames:_t,dependencies:ln,cache:rt,semVer:"4.4.2",version:"4.4.2".split(".").map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/Math.pow(10,2*n)})})),it.maxKey=Pt(it.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Qe(qt,function(e){Ye||(e=new CustomEvent(qn,{detail:e}),Ye=!0,dispatchEvent(e),Ye=!1)}),addEventListener(qn,function(e){e=e.detail,Ye||Jn(e)}));var gt,Ye=!1,Fo=function(){};return typeof BroadcastChannel<"u"&&((Fo=function(){(gt=new BroadcastChannel(qn)).onmessage=function(e){return e.data&&Jn(e.data)}})(),typeof gt.unref=="function"&&gt.unref(),Qe(qt,function(e){Ye||gt.postMessage(e)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(e){if(!Fe.disableBfCache&&e.persisted){Re&&console.debug("Dexie: handling persisted pagehide"),gt!=null&&gt.close();for(var t=0,n=Rt.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener("pageshow",function(e){!Fe.disableBfCache&&e.persisted&&(Re&&console.debug("Dexie: handling persisted pageshow"),Fo(),Jn({all:new ge(-1/0,[[]])}))})),T.rejectionMapper=function(e,t){return!e||e instanceof Ie||e instanceof TypeError||e instanceof SyntaxError||!e.name||!io[e.name]?e:(t=new io[e.name](t||e.message,e),"stack"in e&&Z(t,"stack",{get:function(){return this.inner.stack}}),t)},ao(Re),u(Fe,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:1e3,Dexie:Fe,Entity:mo,PropModification:Ct,RangeSet:ge,add:function(e){return new Ct({add:e})},cmp:X,default:Fe,liveQuery:Bo,mergeRanges:Mt,rangesOverlap:Eo,remove:function(e){return new Ct({remove:e})},replacePrefix:function(e,t){return new Ct({replacePrefix:[e,t]})}}),{default:Fe}),Fe})})(tr);var ii=tr.exports;const to=Mr(ii),Wo=Symbol.for("Dexie"),gn=globalThis[Wo]||(globalThis[Wo]=to);if(to.semVer!==gn.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${to.semVer} and ${gn.semVer}`);const{liveQuery:Yi,mergeRanges:Gi,rangesOverlap:Ji,RangeSet:Xi,cmp:Zi,Entity:ea,PropModification:ta,replacePrefix:na,add:oa,remove:ra,DexieYProvider:ia}=gn;class ai extends gn{constructor(){super("JixiaDatabase");ce(this,"saveSlots");this.version(1).stores({saveSlots:"slotId, updatedAt"})}async putSave(_,u){await this.saveSlots.put({slotId:_,data:u,updatedAt:Date.now()})}async getSave(_){const u=await this.saveSlots.get(_);return u?u.data:null}async getAllSaves(){const _=await this.saveSlots.toArray(),u={};return _.forEach(N=>{u[N.slotId]=N.data}),u}}const pn=new ai;function si(w){if(!w.currentNodeId)return null;const s=w.visitedNodes??[];return{version:w.version??"1.0",timestamp:w.updatedAt?Date.parse(w.updatedAt):0,currentNodeId:w.currentNodeId,player:{stats:w.playerStats??{},relationships:w.playerRelationships??{},flags:w.playerFlags??{}},progress:{chapter:w.chapter??0,scene:w.scene??0,completedNodes:s,visitedNodes:s},history:w.history??{nodeIds:[],choices:[]},...w.bridgeState?{bridgeState:w.bridgeState}:{}}}async function ci(w,s){return no()?(await oo(`/api/v1/story/saves/${w}`,{method:"POST",auth:!0,body:{data:s}})).ok:!1}async function _i(w){return oo(`/api/v1/story/saves/${w}`,{auth:!0})}async function ui(w){return no()?(await oo(`/api/v1/story/saves/${w}`,{method:"DELETE",auth:!0})).ok:!1}async function di(w,s){var N;if(!no())return null;const _=await _i(w);if(!_.ok||!((N=_.data)!=null&&N.save))return null;const u=si(_.data.save);return!u||!u.timestamp||s!==null&&u.timestamp<=s?null:u}const li="1.1.0";class hi{constructor(){ce(this,"currentNodeId","prolog_0_1");ce(this,"player",{fame:0,wisdom:5,charm:5,courage:5,insight:5});ce(this,"relationships",{});ce(this,"flags",{});ce(this,"history",[]);ce(this,"completedNodes",new Set);ce(this,"visitedNodes",new Set);ce(this,"completedChapters",new Set);ce(this,"chapter",0);ce(this,"scene",0);ce(this,"currentChapterId","prolog_0");ce(this,"currentPath","none");ce(this,"bridgeState",{unlockedFactions:[],unlockedCards:[],chapterFlags:[]});ce(this,"listeners",new Set);ce(this,"nodeMap",new Map);ce(this,"sideQuestMap",new Map);ce(this,"sideQuestProgress",new Map);ce(this,"discoveredButterflies",new Set);ce(this,"activeButterflies",new Set);ce(this,"characterMap",new Map);ce(this,"chapterMetaMap",new Map);ce(this,"butterflyMap",new Map);ce(this,"settings",{textSpeed:"normal",autoPlaySpeed:50,masterVolume:.8,bgmVolume:.6,sfxVolume:.7,showRelationshipChanges:!0,showEffectPreview:!0,skipAlreadyRead:!1,qteDifficulty:"normal"});this.loadNodes()}loadNodes(){const s=[...$r,...Lr,...Wr,...Ur,...Vr,...Hr,...Qr,...Yr,...Gr,...Jr,...Xr,...Zr,...ei,...ti];for(const _ of s){if(this.nodeMap.has(_.id)){console.warn(`StoryEngine: duplicated node id ${_.id} ignored.`);continue}this.nodeMap.set(_.id,_)}for(const _ of ni)this.sideQuestMap.set(_.id,_),this.sideQuestProgress.set(_.id,{status:"locked"});for(const _ of er)this.characterMap.set(_.id,_);for(const _ of ri)this.chapterMetaMap.set(_.id,_);for(const _ of oi)this.butterflyMap.set(_.id,_)}init(s){s&&this.nodeMap.has(s)?this.currentNodeId=s:this.currentNodeId="prolog_0_0",this.markNodeVisited(this.currentNodeId),this.syncChapterByNodeId(this.currentNodeId),this.emit({type:"node_changed",nodeId:this.currentNodeId})}getCurrentNode(){return this.nodeMap.get(this.currentNodeId)}getCurrentNodeId(){return this.currentNodeId}goToNode(s){if(!this.nodeMap.has(s)){console.warn(`StoryEngine: Node ${s} not found`);return}this.history.push({nodeId:this.currentNodeId}),this.currentNodeId=s,this.markNodeVisited(s),this.syncChapterByNodeId(s),this.checkSideQuestOnNode(s),this.checkButterflyOnNode(s);const _=this.getCurrentNode();_&&_.type==="ending"&&(this.handleChapterEnding(_.id),this.forceSave("autosave")),this.emit({type:"node_changed",nodeId:s})}checkSideQuestOnNode(s){var _;for(const[u,N]of this.sideQuestMap.entries()){const j=this.sideQuestProgress.get(u);j&&(s===N.startNodeId&&(j.status==="locked"||j.status==="available")&&this.evaluateSideQuestConditions(N)&&this.sideQuestProgress.set(u,{...j,status:"active",startedAt:s}),N.endNodeIds.includes(s)&&j.status==="active"&&(this.sideQuestProgress.set(u,{...j,status:"completed",completedAt:s}),this.applySideQuestRewards(N)),(_=N.failNodeIds)!=null&&_.includes(s)&&j.status==="active"&&this.sideQuestProgress.set(u,{...j,status:"failed",failedAt:s}))}}evaluateSideQuestConditions(s){return!s.unlockConditions||s.unlockConditions.length===0?!0:s.unlockConditions.every(_=>this.evaluateCondition(_))}applySideQuestRewards(s){if(!s.rewards)return;const _=s.rewards;if(_.stats)for(const[u,N]of Object.entries(_.stats))typeof N=="number"&&(this.player[u]+=N,this.emit({type:"stats_changed",changes:{[u]:N}}));if(_.flags)for(const[u,N]of Object.entries(_.flags))this.flags[u]=N,this.emit({type:"flag_changed",flagId:u,value:N});if(_.relationships)for(const[u,N]of Object.entries(_.relationships)){this.relationships[u]||(this.relationships[u]={affection:0,trust:0});const j=this.relationships[u];N!=null&&N.affection&&(j.affection+=N.affection),N!=null&&N.trust&&(j.trust+=N.trust),this.emit({type:"relationship_changed",characterId:u,changes:j})}if(_.bridgeCards||_.bridgeFactions){if(_.bridgeCards)for(const u of _.bridgeCards)this.bridgeState.unlockedCards.includes(u)||this.bridgeState.unlockedCards.push(u);if(_.bridgeFactions)for(const u of _.bridgeFactions)this.bridgeState.unlockedFactions.includes(u)||this.bridgeState.unlockedFactions.push(u);this.emit({type:"bridge_state_changed",state:this.getBridgeState()})}}checkButterflyOnNode(s){for(const _ of this.butterflyMap.values())_.nodeId===s&&(this.discoveredButterflies.add(_.id),this.activeButterflies.add(_.id))}async forceSave(s="autosave"){var _;try{const u=this.save();return await pn.putSave(s,{exists:!0,timestamp:u.timestamp,chapter:u.progress.chapter,currentNodeId:u.currentNodeId,nodeCount:((_=u.progress.visitedNodes)==null?void 0:_.length)||0}),localStorage.setItem(`jixia_db_snapshot_${s}`,JSON.stringify(u)),console.log(`[StoryEngine] 数据库存档成功: ${s} @ ${this.currentNodeId}`),ci(s,u),!0}catch(u){return console.error("[StoryEngine] 数据库存档失败:",u),!1}}goToNext(){const s=this.getCurrentNode();s&&s.nextNode&&this.goToNode(s.nextNode)}goBack(){if(this.history.length===0)return!1;const s=this.history.pop();return s?(this.currentNodeId=s.nodeId,this.markNodeVisited(this.currentNodeId),this.syncChapterByNodeId(this.currentNodeId),this.emit({type:"node_changed",nodeId:this.currentNodeId}),!0):!1}makeChoice(s){const _=this.getCurrentNode();if(!_||!_.choices)return!1;const u=_.choices.find(N=>N.id===s);if(!u||!this.checkChoiceConditions(u))return!1;this.applyChoiceEffects(u),this.history.push({nodeId:this.currentNodeId,choiceId:s}),this.completedNodes.add(this.currentNodeId);for(const N of this.butterflyMap.values())N.nodeId===this.currentNodeId&&(!N.choiceId||N.choiceId===s)&&(this.discoveredButterflies.add(N.id),this.activeButterflies.add(N.id));return u.nextNode&&this.goToNode(u.nextNode),this.emit({type:"choice_made",choiceId:s,effects:u.effects}),!0}checkChoiceConditions(s){return!s.conditions||s.conditions.length===0?!0:s.conditions.every(_=>this.evaluateCondition(_))}evaluateCondition(s){switch(s.type){case"stat":{const _=this.player[s.target];return this.compareValues(_,s.operator,s.value)}case"flag":{const _=this.flags[s.target];return s.operator==="exists"?_!==void 0:s.operator==="not_exists"?_===void 0:this.compareValues(_,s.operator,s.value)}case"relationship":{const _=this.relationships[s.target];if(!_)return this.compareValues(0,s.operator,s.value);const u=_.affection+_.trust;return this.compareValues(u,s.operator,s.value)}case"chapter":return this.compareValues(this.chapter,s.operator,s.value);case"path":return this.compareValues(this.currentPath,s.operator,s.value);default:return!0}}compareValues(s,_,u){switch(_){case"eq":return s===u;case"neq":return s!==u;case"gt":return Number(s)>Number(u);case"lt":return Number(s)<Number(u);case"gte":return Number(s)>=Number(u);case"lte":return Number(s)<=Number(u);case"includes":return Array.isArray(s)&&s.includes(u);case"exists":return s!==void 0;case"not_exists":return s===void 0;default:return!0}}applyChoiceEffects(s){const _=s.effects;if(!_)return;if(_.stats)for(const[N,j]of Object.entries(_.stats))typeof j=="number"&&(this.player[N]+=j,this.emit({type:"stats_changed",changes:{[N]:j}}));let u=!1;if(_.flags)for(const[N,j]of Object.entries(_.flags))this.flags[N]=j,this.emit({type:"flag_changed",flagId:N,value:j}),u=this.syncBridgeStateByFlag(N,j)||u;if(_.relationships)for(const[N,j]of Object.entries(_.relationships)){this.relationships[N]||(this.relationships[N]={affection:0,trust:0});const E=this.relationships[N];typeof j=="object"&&j!==null&&(j.affection&&(E.affection+=j.affection),j.trust&&(E.trust+=j.trust)),this.emit({type:"relationship_changed",characterId:N,changes:E})}_.path&&(this.currentPath=_.path),u&&this.emit({type:"bridge_state_changed",state:this.getBridgeState()})}getAvailableChoices(){const s=this.getCurrentNode();return!s||!s.choices?[]:s.choices.filter(_=>this.checkChoiceConditions(_)).map(_=>({..._,disabled:!1}))}getChoicesWithAvailability(){const s=this.getCurrentNode();return!s||!s.choices?[]:s.choices.map(_=>({choice:_,available:this.checkChoiceConditions(_)}))}getPlayerStats(){return{...this.player}}getRelationships(){return JSON.parse(JSON.stringify(this.relationships))}getFlags(){return{...this.flags}}getCurrentPath(){return this.currentPath}getChapter(){return this.chapter}getScene(){return this.scene}getChapterProgress(){const s=this.currentChapterId,_=Array.from(this.nodeMap.keys()).filter(j=>this.isNodeInChapter(j,s)),u=_.filter(j=>this.visitedNodes.has(j)).length,N=Math.max(1,_.length);return{chapterId:s,visited:u,total:N,ratio:Math.min(1,u/N)}}getBridgeState(){return{unlockedFactions:[...this.bridgeState.unlockedFactions],unlockedCards:[...this.bridgeState.unlockedCards],chapterFlags:[...this.bridgeState.chapterFlags],lastStoryEndingId:this.bridgeState.lastStoryEndingId}}getAllCharacters(){return Array.from(this.characterMap.values())}getChapterMetas(){return Array.from(this.chapterMetaMap.values()).sort((s,_)=>s.order-_.order)}getActiveSideQuests(){const s=[];for(const[_,u]of this.sideQuestMap.entries()){const N=this.sideQuestProgress.get(_);N&&N.status!=="locked"&&s.push({quest:u,progress:N})}return s}getDiscoveredButterflies(){return Array.from(this.discoveredButterflies).map(s=>this.butterflyMap.get(s)).filter(s=>s!==void 0)}getSideQuestProgress(){const s={};for(const[_,u]of this.sideQuestProgress.entries())s[_]=u;return s}getCompletedChapters(){return new Set(this.completedChapters)}save(){const s=this.history.filter(N=>this.nodeMap.has(N.nodeId)).map(N=>N.choiceId?{nodeId:N.nodeId,choiceId:N.choiceId}:{nodeId:N.nodeId}),_=s.map(N=>N.nodeId),u=s.filter(N=>typeof N.choiceId=="string").map(N=>({nodeId:N.nodeId,choiceId:N.choiceId}));return{version:li,timestamp:Date.now(),currentNodeId:this.currentNodeId,player:{stats:{...this.player},relationships:JSON.parse(JSON.stringify(this.relationships)),flags:{...this.flags}},progress:{chapter:this.chapter,scene:this.scene,completedNodes:Array.from(this.completedNodes),visitedNodes:Array.from(this.visitedNodes)},history:{nodeIds:_,choices:u,entries:s},runtime:{currentPath:this.currentPath,currentChapterId:this.currentChapterId,completedChapters:Array.from(this.completedChapters)},bridgeState:this.getBridgeState()}}async persist(s="autosave"){await this.forceSave(s)}async restore(s="autosave"){try{const _=localStorage.getItem(`jixia_db_snapshot_${s}`),u=_?this.parseSavePayload(_):null,N=(u==null?void 0:u.timestamp)??null,j=await di(s,N);if(j){const E=this.parseSavePayload(JSON.stringify(j));if(E)return this.load(E),localStorage.setItem(`jixia_db_snapshot_${s}`,JSON.stringify(E)),console.log(`[StoryEngine] 采用云端存档: ${s}`),!0}return u?(this.load(u),!0):!1}catch(_){return console.error("Failed to restore story save:",_),!1}}async hasSaveData(s="autosave"){return!!await pn.getSave(s)}async deleteSaveData(s="autosave"){await pn.saveSlots.delete(s),localStorage.removeItem(`jixia_db_snapshot_${s}`),ui(s)}async getSaveSlots(){const s=await pn.getAllSaves(),_={autosave:{exists:!1},manual_1:{exists:!1},manual_2:{exists:!1},manual_3:{exists:!1}};return Object.keys(s).forEach(u=>{_[u]=s[u]}),_}async saveManual(s){return!s.startsWith("manual_")||s==="autosave"?!1:(await this.persist(s),!0)}async loadSlot(s){return await this.restore(s)}load(s){var F,Q,oe,te,Z,Y;const _=this.nodeMap.has(s.currentNodeId)?s.currentNodeId:"prolog_0_1";this.currentNodeId=_;const u=(F=s.player)==null?void 0:F.stats;this.player={fame:typeof(u==null?void 0:u.fame)=="number"?u.fame:0,wisdom:typeof(u==null?void 0:u.wisdom)=="number"?u.wisdom:5,charm:typeof(u==null?void 0:u.charm)=="number"?u.charm:5,courage:typeof(u==null?void 0:u.courage)=="number"?u.courage:5,insight:typeof(u==null?void 0:u.insight)=="number"?u.insight:5},this.relationships=JSON.parse(JSON.stringify(((Q=s.player)==null?void 0:Q.relationships)??{})),this.flags={...((oe=s.player)==null?void 0:oe.flags)??{}};const N=s.progress??{chapter:0,scene:0,completedNodes:[]};this.chapter=typeof N.chapter=="number"?N.chapter:0,this.scene=typeof N.scene=="number"?N.scene:0;const j=Array.isArray(N.completedNodes)?N.completedNodes.filter(ee=>typeof ee=="string"&&this.nodeMap.has(ee)):[],A=(Array.isArray(N.visitedNodes)&&N.visitedNodes.length>0?N.visitedNodes:j).filter(ee=>typeof ee=="string"&&this.nodeMap.has(ee));this.completedNodes=new Set(j),this.visitedNodes=new Set(A),this.markNodeVisited(this.currentNodeId),this.history=this.restoreHistoryFromSave(s),this.currentPath=((te=s.runtime)==null?void 0:te.currentPath)??"none";const z=Array.isArray((Z=s.runtime)==null?void 0:Z.completedChapters)?(Y=s.runtime)==null?void 0:Y.completedChapters.filter(ee=>typeof ee=="string"):[];this.completedChapters=new Set(z);const W=s.bridgeState;this.bridgeState={unlockedFactions:Array.isArray(W==null?void 0:W.unlockedFactions)?[...new Set(W.unlockedFactions.filter(ee=>typeof ee=="string"))]:[],unlockedCards:Array.isArray(W==null?void 0:W.unlockedCards)?[...new Set(W.unlockedCards.filter(ee=>typeof ee=="string"))]:[],chapterFlags:Array.isArray(W==null?void 0:W.chapterFlags)?[...new Set(W.chapterFlags.filter(ee=>typeof ee=="string"))]:[],lastStoryEndingId:typeof(W==null?void 0:W.lastStoryEndingId)=="string"?W.lastStoryEndingId:void 0},this.syncChapterByNodeId(this.currentNodeId),this.emit({type:"node_changed",nodeId:this.currentNodeId}),this.emit({type:"bridge_state_changed",state:this.getBridgeState()})}parseSavePayload(s){try{const _=JSON.parse(s);return!_||typeof _!="object"||typeof _.currentNodeId!="string"?null:_}catch{return null}}restoreHistoryFromSave(s){var j,E,A;const _=[];if(Array.isArray((j=s.history)==null?void 0:j.entries)&&s.history.entries.length>0){for(const z of s.history.entries)!z||typeof z.nodeId!="string"||!this.nodeMap.has(z.nodeId)||(typeof z.choiceId=="string"?_.push({nodeId:z.nodeId,choiceId:z.choiceId}):_.push({nodeId:z.nodeId}));return _}const u=new Map;if(Array.isArray((E=s.history)==null?void 0:E.choices))for(const z of s.history.choices)!z||typeof z.nodeId!="string"||typeof z.choiceId!="string"||u.has(z.nodeId)||u.set(z.nodeId,z.choiceId);const N=Array.isArray((A=s.history)==null?void 0:A.nodeIds)?s.history.nodeIds:[];for(const z of N){if(typeof z!="string"||!this.nodeMap.has(z))continue;const W=u.get(z);W?_.push({nodeId:z,choiceId:W}):_.push({nodeId:z})}return _}updateSettings(s){this.settings={...this.settings,...s}}getSettings(){return{...this.settings}}subscribe(s){return this.listeners.add(s),()=>this.listeners.delete(s)}emit(s){for(const _ of this.listeners)_(s)}getHistory(){return[...this.history]}isNodeCompleted(s){return this.completedNodes.has(s)}setPath(s){this.currentPath=s}markNodeVisited(s){this.visitedNodes.add(s)}syncChapterByNodeId(s){const _=/^(ch_[a-z]+_(\d{3}))_n(\d{3})$/i.exec(s);if(_){this.currentChapterId=_[1],this.chapter=Number(_[2]),this.scene=Number(_[3]);return}let u=/^ending_(ch_[a-z]+_(\d{3}))_/i.exec(s);if(u||(u=/^(ch_[a-z]+_(\d{3}))_ending$/i.exec(s)),u){this.currentChapterId=u[1],this.chapter=Number(u[2]),this.scene=999;return}if(s.startsWith("prolog_0")){this.currentChapterId="prolog_0",this.chapter=0;const N=/^prolog_0_(\d+)/i.exec(s);this.scene=N?Number(N[1]):0}}isNodeInChapter(s,_){return _==="prolog_0"?s.startsWith("prolog_0"):s.startsWith(`${_}_`)||s.startsWith(`ending_${_}_`)}syncBridgeStateByFlag(s,_){let u=!1;return s==="chosen_faction"&&typeof _=="string"&&_!=="none"&&(this.bridgeState.unlockedFactions.includes(_)||(this.bridgeState.unlockedFactions.push(_),u=!0)),s.startsWith("unlock_card_")&&typeof _=="string"&&(this.bridgeState.unlockedCards.includes(_)||(this.bridgeState.unlockedCards.push(_),u=!0)),s.endsWith("_completed")&&_===!0&&(this.bridgeState.chapterFlags.includes(s)||(this.bridgeState.chapterFlags.push(s),u=!0)),u}handleChapterEnding(s){let _=/^ending_(ch_[a-z]+_\d{3})_/i.exec(s);if(_||(_=/^(ch_[a-z]+_\d{3})_ending$/i.exec(s)),!_)return;const u=_[1];if(this.completedChapters.has(u))return;this.completedChapters.add(u);const N=`${u}_done`;this.bridgeState.chapterFlags.includes(N)||this.bridgeState.chapterFlags.push(N),this.bridgeState.lastStoryEndingId=s;const j=this.flags.chosen_faction;typeof j=="string"&&j!=="none"&&(this.bridgeState.unlockedFactions.includes(j)||this.bridgeState.unlockedFactions.push(j)),this.emit({type:"chapter_completed",chapterId:u,endingId:s}),this.emit({type:"bridge_state_changed",state:this.getBridgeState()})}}let mn=null;function ro(){return mn||(mn=new hi,mn.init()),mn}const pi={稷下新生:"#7c956b",稷下:"#8b6e44",儒家:"#e8c87a",墨家:"#c77d2b",道家:"#e5a657",法家:"#d9813f",纵横家:"#e29a50",兵家:"#a0522d",名家:"#d6a24d",未知:"#888888"},Uo={稷下新生:"🌱",稷下:"🏛️",儒家:"📜",墨家:"⚔️",道家:"☯️",法家:"⚖️",纵横家:"🗺️",兵家:"🛡️",名家:"💬",未知:"❓"};function mi(w,s){const _=w+s;return _>=4?"#4ade80":_>=2?"#86efac":_>=0?"#9ca3af":_>=-2?"#f87171":"#dc2626"}function Vo({value:w,max:s=10,showChange:_}){const u=Math.min(100,Math.max(0,w/s*100));return x.jsx("div",{style:{width:"100%",height:"4px",background:"rgba(255,255,255,0.1)",borderRadius:"2px",overflow:"hidden"},children:x.jsx(ae.div,{initial:{width:0},animate:{width:`${u}%`},transition:{duration:.5,ease:"easeOut"},className:_?"relationship-bar-highlight":"",style:{height:"100%",borderRadius:"2px"}})})}function fi({char:w,relationship:s}){const _=yt(),u=(s==null?void 0:s.affection)??w.defaultAffection,N=(s==null?void 0:s.trust)??w.defaultTrust,j=u+N,E=mi(u,N),A=pi[w.faction||"未知"]||"#888",z=s&&(s.affection!==0||s.trust!==0);return x.jsxs(ae.div,{layout:!0,initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.9},style:{background:"linear-gradient(135deg, rgba(30, 25, 20, 0.95) 0%, rgba(20, 15, 10, 0.98) 100%)",border:`1px solid ${A}33`,borderRadius:"12px",padding:"16px",display:"flex",gap:"12px",alignItems:"flex-start"},children:[x.jsx("div",{style:{width:"48px",height:"48px",borderRadius:"50%",background:`linear-gradient(135deg, ${A}44 0%, ${A}22 100%)`,border:`2px solid ${A}66`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:0,overflow:"hidden"},children:w.avatar?x.jsx("img",{src:w.avatar,alt:w.name,style:{width:"100%",height:"100%",objectFit:"cover"}}):x.jsx("span",{children:Uo[w.faction||"未知"]||"👤"})}),x.jsxs("div",{style:{flex:1,minWidth:0},children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:"4px"},children:[x.jsx("span",{style:{color:"#f6e4c3",fontWeight:700,fontSize:"15px"},children:w.name}),w.title&&x.jsx("span",{style:{color:A,fontSize:"11px",opacity:.8},children:w.title})]}),x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",marginBottom:"8px"},children:[x.jsxs("span",{style:{background:`${A}22`,border:`1px solid ${A}44`,borderRadius:"4px",padding:"2px 8px",fontSize:"11px",color:A},children:[Uo[w.faction||"未知"]," ",w.faction||"未知"]}),j!==0&&x.jsxs("span",{style:{color:E,fontSize:"11px",fontWeight:600},children:[j>0?"+":"",j]})]}),x.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"},children:[x.jsxs("div",{children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"2px"},children:[x.jsx("span",{style:{color:"#9ca3af",fontSize:"11px"},children:_("好感","Affection")}),x.jsxs("span",{style:{color:"#e5e7eb",fontSize:"11px"},children:[u>0?"+":"",u]})]}),x.jsx(Vo,{value:u,showChange:z})]}),x.jsxs("div",{children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"2px"},children:[x.jsx("span",{style:{color:"#9ca3af",fontSize:"11px"},children:_("信任","Trust")}),x.jsxs("span",{style:{color:"#e5e7eb",fontSize:"11px"},children:[N>0?"+":"",N]})]}),x.jsx(Vo,{value:N,showChange:z})]})]}),w.bio&&x.jsx("p",{style:{marginTop:"8px",color:"#6b7280",fontSize:"12px",lineHeight:1.5,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},children:w.bio})]})]})}function gi({open:w,onClose:s}){const _=yt(),u=ro(),N=G.useMemo(()=>{const E=u.getAllCharacters(),A=u.getRelationships();return E.map(z=>({char:z,relationship:A[z.id]}))},[u]),j=G.useMemo(()=>[...N].sort((E,A)=>{var F,Q,oe,te;const z=(((F=E.relationship)==null?void 0:F.affection)??0)+(((Q=E.relationship)==null?void 0:Q.trust)??0)+E.char.defaultAffection+E.char.defaultTrust;return(((oe=A.relationship)==null?void 0:oe.affection)??0)+(((te=A.relationship)==null?void 0:te.trust)??0)+A.char.defaultAffection+A.char.defaultTrust-z}),[N]);return x.jsx(st,{children:w&&x.jsx(ae.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},style:{position:"absolute",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(8px)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"},onClick:s,children:x.jsxs(ae.div,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},transition:{type:"spring",damping:25,stiffness:300},style:{background:"linear-gradient(180deg, rgba(30, 25, 20, 0.98) 0%, rgba(15, 10, 5, 0.99) 100%)",border:"1px solid rgba(212, 175, 101, 0.2)",borderRadius:"16px",width:"100%",maxWidth:"600px",maxHeight:"80vh",display:"flex",flexDirection:"column",overflow:"hidden"},onClick:E=>E.stopPropagation(),children:[x.jsxs("div",{style:{padding:"20px 24px",borderBottom:"1px solid rgba(212, 175, 101, 0.1)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[x.jsxs("div",{children:[x.jsx("h2",{style:{color:"#d4af65",fontSize:"18px",fontWeight:700,margin:0,letterSpacing:"0.1em"},children:_("人物关系网","Character Relationships")}),x.jsx("p",{style:{color:"#9ca3af",fontSize:"12px",margin:"4px 0 0 0"},children:_("你在稷下学宫遇见的人们","People you have met at the Jixia Academy")})]}),x.jsx("button",{onClick:E=>{E.stopPropagation(),E.nativeEvent.stopImmediatePropagation(),s()},style:{background:"transparent",border:"1px solid rgba(212, 175, 101, 0.3)",borderRadius:"8px",padding:"8px 16px",color:"#d4af65",fontSize:"12px",cursor:"pointer",letterSpacing:"0.1em"},children:_("关闭","Close")})]}),x.jsx("div",{style:{flex:1,overflow:"auto",padding:"16px 24px",display:"flex",flexDirection:"column",gap:"12px"},children:j.map(({char:E,relationship:A})=>x.jsx(fi,{char:E,relationship:A},E.id))})]})})})}const nr={locked:"#4b5563",available:"#6b7280",active:"#3b82f6",completed:"#10b981",missed:"#ef4444"},yi={completed:"✓",active:"▶",failed:"✗",missed:"○",available:"○",locked:"○"};function bi({status:w}){const s=nr[w]||"#6b7280";return x.jsx("span",{style:{display:"inline-block",width:"8px",height:"8px",borderRadius:"50%",background:s,boxShadow:w==="active"?`0 0 8px ${s}`:"none",marginRight:"6px"}})}function xi(){return x.jsx("span",{style:{display:"inline-flex",alignItems:"center",gap:"2px",background:"rgba(168, 85, 247, 0.2)",border:"1px solid rgba(168, 85, 247, 0.4)",borderRadius:"4px",padding:"2px 6px",fontSize:"10px",color:"#c084fc"},children:"🦋"})}function ki({meta:w,status:s,isCurrent:_,onClick:u,index:N}){const j=yt(),E=nr[s]||"#6b7280",A=s==="locked",z=s==="completed"?j("已完成","Completed"):s==="active"?j("进行中","In Progress"):s==="missed"?j("已错过","Missed"):s==="available"?j("可游玩","Available"):j("未解锁","Locked");return x.jsxs(ae.div,{initial:{opacity:0,y:20},animate:{opacity:A?.5:1,y:0},transition:{delay:.1+N*.08,duration:.4,ease:[.22,.9,.3,1]},whileHover:{scale:A?1:1.02},whileTap:{scale:A?1:.98},onClick:A?void 0:u,style:{background:_?"linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 100%)":"linear-gradient(135deg, rgba(30, 25, 20, 0.8) 0%, rgba(20, 15, 10, 0.9) 100%)",border:`1px solid ${_?"#3b82f6":E}44`,borderRadius:"12px",padding:"16px",cursor:A?"not-allowed":"pointer",opacity:A?.5:1,position:"relative",overflow:"hidden"},children:[_&&x.jsx(ae.div,{layoutId:"currentChapter",style:{position:"absolute",inset:0,border:"2px solid #3b82f6",borderRadius:"12px",pointerEvents:"none"}}),x.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:"12px"},children:[x.jsx("div",{style:{width:"40px",height:"40px",borderRadius:"8px",background:`${E}22`,border:`1px solid ${E}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"16px",fontWeight:700,color:E,flexShrink:0},children:w.order===0?"序":w.order}),x.jsxs("div",{style:{flex:1,minWidth:0},children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px"},children:[x.jsx(bi,{status:s}),x.jsx("span",{style:{color:E,fontSize:"12px",fontWeight:600,letterSpacing:"0.05em"},children:z})]}),x.jsx("h3",{style:{color:"#f6e4c3",fontSize:"15px",fontWeight:700,margin:"0 0 4px 0"},children:w.title}),w.subtitle&&x.jsx("p",{style:{color:"#9ca3af",fontSize:"12px",margin:0},children:w.subtitle}),w.summary&&x.jsx("p",{style:{color:"#6b7280",fontSize:"11px",margin:"8px 0 0 0",lineHeight:1.5,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},children:w.summary})]})]}),s==="locked"&&x.jsx("div",{style:{position:"absolute",top:"8px",right:"8px",fontSize:"12px",color:"#6b7280"},children:"🔒"})]})}function vi({quest:w,status:s}){const _=yi[s]||"○",u=s==="completed"?"#10b981":s==="active"?"#3b82f6":s==="failed"||s==="missed"?"#ef4444":"#6b7280";return x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 12px",background:"rgba(20, 15, 10, 0.6)",borderRadius:"8px",border:`1px solid ${u}22`},children:[x.jsx("span",{style:{width:"20px",height:"20px",borderRadius:"50%",background:`${u}22`,border:`1px solid ${u}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",color:u,flexShrink:0},children:_}),x.jsxs("div",{style:{flex:1,minWidth:0},children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[x.jsx("span",{style:{color:"#f6e4c3",fontSize:"13px",fontWeight:600},children:w.title}),w.isButterfly&&x.jsx(xi,{})]}),x.jsx("p",{style:{color:"#6b7280",fontSize:"11px",margin:"2px 0 0 0",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:w.description})]})]})}function Ni({bf:w}){return x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 12px",background:"rgba(168, 85, 247, 0.1)",borderRadius:"8px",border:"1px solid rgba(168, 85, 247, 0.2)"},children:[x.jsx("span",{style:{fontSize:"16px"},children:"🦋"}),x.jsxs("div",{style:{flex:1,minWidth:0},children:[x.jsx("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:x.jsx("span",{style:{color:"#c084fc",fontSize:"13px",fontWeight:600},children:w.title})}),x.jsx("p",{style:{color:"#9ca3af",fontSize:"11px",margin:"2px 0 0 0",lineHeight:1.4},children:w.hintText})]})]})}function wi({open:w,onClose:s,onSelectChapter:_}){const u=yt(),N=ro(),j=G.useMemo(()=>N.getChapterMetas(),[N]),E=G.useMemo(()=>N.getActiveSideQuests(),[N]),A=G.useMemo(()=>N.getDiscoveredButterflies(),[N]),z=G.useMemo(()=>{var F;return(F=N.getCurrentNode())!=null&&F.id.includes("prolog")?"prolog_0":N.getChapter()>0?`ch_moru_${String(N.getChapter()).padStart(3,"0")}`:"prolog_0"},[N]),W=F=>{var oe,te;if(F.order===0)return"completed";if(F.order===1)return"available";const Q=((oe=N.getCompletedChapters)==null?void 0:oe.call(N))||new Set;return Q.has(F.id)?"completed":(te=F.requiredParentChapterIds)!=null&&te.some(Z=>Q.has(Z))?"available":"locked"};return x.jsx(st,{children:w&&x.jsx(ae.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},style:{position:"absolute",inset:0,background:"rgba(0, 0, 0, 0.8)",backdropFilter:"blur(12px)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"},onClick:s,children:x.jsxs(ae.div,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},transition:{type:"spring",damping:25,stiffness:300},style:{background:"linear-gradient(180deg, rgba(25, 20, 15, 0.98) 0%, rgba(10, 5, 0, 0.99) 100%)",border:"1px solid rgba(212, 175, 101, 0.2)",borderRadius:"20px",width:"100%",maxWidth:"800px",maxHeight:"85vh",display:"flex",flexDirection:"column",overflow:"hidden"},onClick:F=>F.stopPropagation(),children:[x.jsxs("div",{style:{padding:"20px 24px",borderBottom:"1px solid rgba(212, 175, 101, 0.1)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[x.jsxs("div",{children:[x.jsx("h2",{style:{color:"#d4af65",fontSize:"18px",fontWeight:700,margin:0,letterSpacing:"0.1em"},children:u("命轨流转图","Fate Flowchart")}),x.jsx("p",{style:{color:"#9ca3af",fontSize:"12px",margin:"4px 0 0 0"},children:u("你的选择正在改写历史","Your choices are rewriting history")})]}),x.jsx("button",{onClick:F=>{F.stopPropagation(),F.nativeEvent.stopImmediatePropagation(),s()},style:{background:"transparent",border:"1px solid rgba(212, 175, 101, 0.3)",borderRadius:"8px",padding:"8px 16px",color:"#d4af65",fontSize:"12px",cursor:"pointer",letterSpacing:"0.1em"},children:u("关闭","Close")})]}),x.jsx("div",{style:{flex:1,overflow:"auto",padding:"20px 24px",display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:"16px",alignContent:"start"},children:j.map((F,Q)=>{const oe=W(F),te=F.id===z;return x.jsx(ki,{meta:F,status:oe,isCurrent:te,onClick:()=>_(F.startNodeId),index:Q},F.id)})}),(E.length>0||A.length>0)&&x.jsxs("div",{style:{borderTop:"1px solid rgba(212, 175, 101, 0.1)",padding:"16px 24px"},children:[E.length>0&&x.jsxs("div",{style:{marginBottom:"12px"},children:[x.jsx("h3",{style:{color:"#d4af65",fontSize:"13px",fontWeight:600,margin:"0 0 10px 0",display:"flex",alignItems:"center",gap:"6px"},children:u("📜 进行中的支线","📜 Active Side Quests")}),x.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:E.map(({quest:F,progress:Q},oe)=>x.jsx(ae.div,{initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{delay:.3+oe*.1,duration:.4,ease:[.22,.9,.3,1]},children:x.jsx(vi,{quest:F,status:Q.status})},F.id))})]}),A.length>0&&x.jsxs("div",{children:[x.jsx("h3",{style:{color:"#c084fc",fontSize:"13px",fontWeight:600,margin:0,display:"flex",alignItems:"center",gap:"6px"},children:u("🦋 蝴蝶效应","🦋 Butterfly Effects")}),x.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px",marginTop:"10px"},children:A.map((F,Q)=>x.jsx(ae.div,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{delay:.4+Q*.1,duration:.4,ease:[.22,.9,.3,1]},children:x.jsx(Ni,{bf:F})},F.id))})]})]})]})})})}const Si=900,ji={calm:"rgba(120, 100, 60, 0.08)",tense:"rgba(140, 40, 20, 0.12)",joy:"rgba(180, 140, 40, 0.1)",grief:"rgba(60, 50, 80, 0.15)",mystery:"rgba(40, 30, 80, 0.18)",rage:"rgba(160, 30, 10, 0.14)"};function Ci({currentBg:w,onTransitionComplete:s,duration:_=Si,asset:u,emotion:N,isChoiceMode:j=!1}){const E=G.useRef(!1);G.useEffect(()=>{E.current=!1},[w]);const A=N?ji[N]:null;return x.jsxs(x.Fragment,{children:[x.jsx("div",{className:"ink-ripple-paper"}),x.jsx(st,{mode:"wait",onExitComplete:()=>{E.current||(E.current=!0,s==null||s())},children:w&&x.jsxs(ae.div,{className:"ink-ripple-container",initial:{opacity:0},animate:{opacity:j?.3:1},exit:{opacity:0},transition:{duration:_/1e3,ease:[.22,.9,.3,1]},children:[x.jsx(ae.img,{src:u(w),alt:"Scene background",className:"ink-ripple-image ink-breathe",initial:{scale:1.15,opacity:0,filter:"blur(8px)"},animate:{scale:1,opacity:.65,filter:"blur(0px)"},exit:{opacity:0},transition:{duration:_/1e3,ease:[.22,.9,.3,1]}}),x.jsx("div",{className:"ink-ripple-vignette"}),A&&x.jsx("div",{className:"ink-emotion-overlay",style:{background:A}})]},w)}),x.jsx(Ii,{currentBg:w})]})}function Ii({currentBg:w}){return x.jsx("div",{className:"ink-ripple-particles","aria-hidden":"true",children:[...Array(12)].map((s,_)=>x.jsx(ae.div,{className:"ink-particle",initial:{opacity:0,y:0,x:0,scale:0},animate:{opacity:[0,.6,0],y:[0,-30-Math.random()*60],x:[0,(Math.random()-.5)*40],scale:[0,1,.5]},transition:{duration:2+Math.random()*2,repeat:1/0,delay:_*.4+Math.random()*1,ease:"easeOut"},style:{left:`${10+Math.random()*80}%`,top:`${20+Math.random()*60}%`}},`ink-particle-${w??"init"}-${_}`))})}const Ho=[8,26,44],Zn=1.4,fn=[.22,.9,.3,1];function Qo({spriteAsset:w,name:s,index:_,isSpeaking:u=!1,animate:N=!0,align:j="right",dim:E=!1,scale:A=1}){const z=Ho[Math.min(_,Ho.length-1)];return x.jsx(ae.div,{className:"char-sprite-wrapper",initial:N?{opacity:0,scale:.92,filter:"blur(12px)"}:!1,animate:{opacity:E?.45:1,scale:1,filter:"blur(0px)",...u&&{scale:[1,1.02,1],transition:{duration:1.5,repeat:1/0,ease:"easeInOut"}}},exit:{opacity:0,scale:1.05,filter:"blur(8px)",transition:{duration:.6,ease:fn}},transition:{duration:Zn/1e3,ease:fn,scale:{duration:Zn/1e3,ease:fn},filter:{duration:Zn/1e3,ease:fn},opacity:{duration:.6,ease:"easeInOut"}},style:{position:"absolute",bottom:j==="left"?"0%":"5%",...j==="left"?{left:"1.5%"}:{right:`${z}%`},height:j==="left"?`calc(46vh * ${A})`:"72vh",maxHeight:"100%",zIndex:j==="left"?19:20,willChange:"transform, opacity, filter"},children:x.jsxs("div",{className:`char-sprite-frame ${u?"char-sprite-speaking":""}`,children:[x.jsx("img",{src:Zo(w),alt:s,className:"char-sprite-image",draggable:!1}),x.jsx("div",{className:"char-sprite-ink-edge"})]})},s)}function Oi({text:w,index:s,available:_,disabledReason:u,isHovered:N,onHover:j,onLeave:E,onClick:A}){const[z,W]=G.useState([]),F=G.useRef(0),Q=G.useRef(null),oe=()=>{if(!_)return;j();const Y=performance.now(),ee=Oe=>{(Oe-Y)/1200<1&&(Q.current=requestAnimationFrame(ee))};Q.current=requestAnimationFrame(ee)},te=()=>{E(),Q.current&&(cancelAnimationFrame(Q.current),Q.current=null)},Z=Y=>{if(!_)return;const ee=Y.currentTarget.getBoundingClientRect(),Oe=Y.clientX-ee.left,xe=Y.clientY-ee.top;F.current++,W($e=>[...$e,{x:Oe,y:xe,key:F.current}]),setTimeout(()=>{W($e=>$e.filter(Ee=>Ee.key!==F.current))},800),A()};return x.jsxs(ae.button,{initial:{opacity:0,x:s%2===0?-40:40},animate:{opacity:1,x:0},transition:{delay:.2+s*.1,type:"spring",stiffness:80,damping:14},whileHover:_?{scale:1.015}:{},whileTap:_?{scale:.98}:{},onMouseEnter:oe,onMouseLeave:te,onClick:Z,className:"choice-ripple-card","data-available":_,"data-hovered":N,children:[z.map(Y=>x.jsx("span",{className:"choice-ripple-wave",style:{left:Y.x,top:Y.y}},Y.key)),x.jsxs("span",{className:"choice-ripple-index",children:["0",s+1]}),x.jsxs("span",{className:"choice-ripple-text",children:[w,!_&&u?x.jsx("span",{className:"choice-ripple-disabled-reason",children:u}):null]}),x.jsx(st,{children:N&&_&&x.jsx(ae.div,{initial:{x:"-100%",opacity:1},animate:{x:"200%",opacity:[.8,1,0]},exit:{opacity:0},transition:{duration:.6,ease:"linear"},className:"choice-ripple-shimmer"})}),N&&_&&x.jsx("div",{className:"choice-ripple-glow-border"})]})}const Ne={blackJade:"#0a0503",goldSilk:"#d4af65",parchment:"#f6e4c3"};function Ei(w,s){if(!s)return w("尘封之时","Time Sealed");const _=new Date(s);return w(`${_.getFullYear()}年${_.getMonth()+1}月${_.getDate()}日 ${String(_.getHours()).padStart(2,"0")}:${String(_.getMinutes()).padStart(2,"0")}`,`${_.getFullYear()}-${String(_.getMonth()+1).padStart(2,"0")}-${String(_.getDate()).padStart(2,"0")} ${String(_.getHours()).padStart(2,"0")}:${String(_.getMinutes()).padStart(2,"0")}`)}function qi(w,s){return s===void 0?w("未定篇章","Unknown Chapter"):s===0?w("序章 · 梦觉","Prologue · Dream Awakening"):w(`第 ${s} 章`,`Chapter ${s}`)}function Pi(w,s){return{autosave:w("自动·回响","Auto · Echo"),manual_1:w("命轨·其一","Destiny · I"),manual_2:w("命轨·其二","Destiny · II"),manual_3:w("命轨·其三","Destiny · III")}[s]||w("未知命轨","Unknown Destiny")}function Ai({mode:w,open:s,slots:_,onSave:u,onLoad:N,onClose:j}){const E=yt(),[A,z]=G.useState(null),[W,F]=G.useState(!1),Q=G.useMemo(()=>(w==="load"?["autosave","manual_1","manual_2","manual_3"]:["manual_1","manual_2","manual_3"]).map(Z=>({slot:Z,label:Pi(E,Z),info:_[Z]})),[w,_,E]);if(G.useEffect(()=>{s||(z(null),F(!1))},[s]),!s)return null;const oe=()=>{if(A){if(eo.playClick(),w==="save"&&_[A].exists&&!W){F(!0);return}w==="save"?u(A):N(A)}};return x.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e5,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.85)",backdropFilter:"blur(12px)",fontFamily:'"Noto Serif SC", serif'},onClick:j,children:x.jsxs(ae.div,{initial:{opacity:0,scale:.95,y:20},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.95},onClick:te=>te.stopPropagation(),style:{width:"600px",background:Ne.blackJade,border:`1px solid ${Ne.goldSilk}44`,boxShadow:`0 0 50px ${Ne.blackJade}`,position:"relative",padding:"40px"},children:[x.jsx("div",{style:{position:"absolute",top:10,left:10,width:40,height:40,borderTop:`2px solid ${Ne.goldSilk}`,borderLeft:`2px solid ${Ne.goldSilk}`,opacity:.6}}),x.jsx("div",{style:{position:"absolute",bottom:10,right:10,width:40,height:40,borderBottom:`2px solid ${Ne.goldSilk}`,borderRight:`2px solid ${Ne.goldSilk}`,opacity:.6}}),x.jsxs("header",{style:{marginBottom:"30px",textAlign:"center"},children:[x.jsx("h2",{style:{color:Ne.goldSilk,fontSize:"28px",letterSpacing:"0.4em",fontWeight:900,margin:0},children:w==="save"?E("镌 刻 命 轨","Inscribe Destiny"):E("溯 洄 往 昔","Trace the Past")}),x.jsx("p",{style:{color:"rgba(246, 228, 195, 0.5)",fontSize:"12px",marginTop:"10px",letterSpacing:"0.1em"},children:w==="save"?E("选择一处时空节点进行镌刻","Choose a moment in time to inscribe"):E("选择一个过往节点重新开启推演","Choose a past moment to resume from")})]}),x.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px",maxHeight:"400px",overflowY:"auto",paddingRight:"10px"},children:Q.map(({slot:te,label:Z,info:Y})=>{const ee=A===te,Oe=!Y.exists,xe=w==="load"&&Oe;return x.jsxs(ae.div,{whileHover:xe?{}:{x:5},onClick:()=>{xe||(eo.playHover(),z(te),F(!1))},style:{padding:"20px",background:ee?"rgba(212, 175, 101, 0.1)":"rgba(255,255,255,0.03)",border:`1px solid ${ee?Ne.goldSilk:"rgba(212, 175, 101, 0.15)"}`,cursor:xe?"not-allowed":"pointer",opacity:xe?.3:1,position:"relative",transition:"all 0.3s ease"},children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"8px"},children:[x.jsx("span",{style:{color:ee?"#fff":Ne.parchment,fontSize:"18px",fontWeight:700},children:Z}),x.jsx("span",{style:{color:Ne.goldSilk,fontSize:"12px",opacity:.7},children:Oe?E("〔 虚 位 以 待 〕","〔 Empty Slot 〕"):qi(E,Y.chapter)})]}),Oe?x.jsx("div",{style:{fontSize:"12px",color:"rgba(246, 228, 195, 0.3)"},children:E("无存档数据","No save data")}):x.jsxs("div",{style:{fontSize:"13px",color:"rgba(246, 228, 195, 0.6)",display:"flex",justifyContent:"space-between"},children:[x.jsxs("span",{children:[E("已探索: ","Explored: "),Y.nodeCount||0,E(" 节点"," nodes")]}),x.jsx("span",{children:Ei(E,Y.timestamp)})]}),ee&&x.jsx(ae.div,{layoutId:"glow",style:{position:"absolute",inset:0,boxShadow:`inset 0 0 15px ${Ne.goldSilk}44`,pointerEvents:"none"}})]},te)})}),x.jsxs("footer",{style:{marginTop:"40px",display:"flex",gap:"20px"},children:[x.jsx("button",{onClick:j,style:{flex:1,padding:"12px",background:"transparent",border:"1px solid rgba(212, 175, 101, 0.2)",color:"rgba(246, 228, 195, 0.6)",cursor:"pointer",letterSpacing:"0.2em"},children:E("罢 手","Cancel")}),x.jsx("button",{onClick:oe,disabled:!A,style:{flex:2,padding:"12px",background:W?"#831843":A?Ne.goldSilk:"rgba(212, 175, 101, 0.1)",border:"none",color:A?Ne.blackJade:"rgba(255,255,255,0.2)",fontWeight:900,cursor:A?"pointer":"not-allowed",letterSpacing:"0.4em",transition:"all 0.3s ease"},children:W?E("确 认 覆 盖","Confirm Overwrite"):w==="save"?E("镌 刻","Inscribe"):E("溯 洄","Trace")})]})]})})}const Yo={prolog_0_0:"assets/story/scenes/story_ch0_01_candlelight.png",prolog_0_1:"assets/story/scenes/story_ch0_20_dawn_mist.png",wendao_hall:"assets/story/scenes/story_ch0_04_cloud_boat_dream.png"},Ri={prolog_0_0:"assets/story/scenes/story_ch0_01_candlelight.png",prolog_0_0_cloud:"assets/story/scenes/story_ch0_04_cloud_boat_dream.png",prolog_0_0_awakening:"assets/story/scenes/story_ch0_23_awakening_sweat.png",prolog_0_1:"assets/story/scenes/story_ch0_06_jixia_monument.png",prolog_0_1_alley:"assets/story/scenes/story_ch0_07_jixia_streets.png",prolog_0_2_campus:"assets/story/scenes/story_ch0_08_academy_path.png",prolog_0_3:"assets/story/scenes/story_ch0_09_registration_hall.png",prolog_0_4:"assets/story/scenes/story_ch0_04_cloud_boat_dream.png",prolog_0_mind_1:"assets/story/scenes/story_ch0_29_mind_test_ruins.png",prolog_0_mind_2:"assets/story/scenes/story_ch0_09_registration_hall.png",prolog_0_mind_3:"assets/story/scenes/story_ch0_28_path_insight.png",wendao_hall:"assets/story/scenes/story_ch0_04_cloud_boat_dream.png",academy_court:"assets/bg/jixia_bg.jpg",rites_hall:"assets/bg/jixia_bg.jpg",academy_night:"assets/bg/jixia_bg.jpg",academy_court_night:"assets/bg/jixia_bg.jpg",academy_court_sunset:"assets/bg/jixia_bg.jpg",academy_back_path_night:"assets/bg/jixia_bg.jpg",academy_courtyard:"assets/bg/jixia_bg.jpg",academy_gate:"assets/bg/jixia_bg.jpg",academy_gate_autumn:"assets/bg/jixia_bg.jpg",academy_corridor:"assets/bg/jixia_bg.jpg",case_corridor_day:"assets/story/scenes/story_case_corridor_day.png",case_academy_night:"assets/story/scenes/story_case_academy_night.png",case_court_night:"assets/story/scenes/story_case_court_night.png",case_gate_autumn:"assets/story/scenes/story_case_gate_autumn.png",debate_hall:"assets/bg/jixia_bg.jpg",mingde_hall:"assets/bg/jixia_bg.jpg",mingde_hall_sunset:"assets/bg/jixia_bg.jpg",night_campus:"assets/bg/jixia_bg.jpg",dining_hall:"assets/bg/jixia_bg.jpg",mozi_dormitory:"assets/bg/jixia_bg.jpg",mozi_camp:"assets/bg/jixia_bg.jpg",quiet_place:"assets/bg/jixia_bg.jpg",night:"assets/bg/jixia_bg.jpg",debate_arena:"assets/bg/qi_arena.jpg",registration_hall:"assets/story/scenes/story_ch0_09_registration_hall.png",courthouse:"assets/story/scenes/story_ch0_09_registration_hall.png",library:"assets/story/scenes/scene_library.png",library_back_night:"assets/story/scenes/scene_library.png",library_exterior:"assets/story/scenes/scene_library.png",library_interior:"assets/story/scenes/scene_library.png",library_night:"assets/story/scenes/scene_library.png",secret_library:"assets/story/scenes/scene_library.png",mountain_forest:"assets/story/scenes/scene_mountain.png",mountain_path:"assets/story/scenes/scene_mountain.png",mountain_peak:"assets/story/scenes/scene_mountain.png",cliff_clouds:"assets/story/scenes/scene_mountain.png",cliff_edge:"assets/story/scenes/scene_mountain.png",country_road:"assets/story/scenes/scene_mountain.png",village:"assets/story/scenes/scene_mountain.png",palace_corridor:"assets/story/scenes/scene_palace.png",palace_guest_quarters:"assets/story/scenes/scene_palace.png",throne_room:"assets/story/scenes/scene_palace.png",chu_throne_room:"assets/story/scenes/scene_palace.png",han_throne_room:"assets/story/scenes/scene_palace.png",mingde_hall_chu:"assets/story/scenes/scene_palace.png",pingyuan_residence:"assets/story/scenes/scene_palace.png",prince_chamber:"assets/story/scenes/scene_palace.png",prince_palace_exterior:"assets/story/scenes/scene_palace.png",qin_palace:"assets/story/scenes/scene_palace.png",qin_palace_night:"assets/story/scenes/scene_palace.png",suqin_residence:"assets/story/scenes/scene_palace.png",xinling_residence:"assets/story/scenes/scene_palace.png",wei_prime_minister_residence:"assets/story/scenes/scene_palace.png",yan_palace:"assets/story/scenes/scene_palace.png",yan_throne_room:"assets/story/scenes/scene_palace.png",zhao_throne_room:"assets/story/scenes/scene_palace.png",battle_field:"assets/bg/bg-prebattle.jpg",battle_field_blood:"assets/bg/bg-prebattle.jpg",battle_field_dawn:"assets/bg/bg-prebattle.jpg",battle_field_single:"assets/bg/bg-prebattle.jpg",battle_field_victory:"assets/bg/bg-prebattle.jpg",allied_camp:"assets/bg/bg-prebattle.jpg",allied_camp_night:"assets/bg/bg-prebattle.jpg",border_checkpoint:"assets/bg/bg-prebattle.jpg",hangu_pass:"assets/bg/hangu_pass.jpg",hangu_pass_sunset:"assets/bg/hangu_pass.jpg",hangu_pass_victory:"assets/bg/hangu_pass.jpg",city_gate:"assets/story/scenes/story_ch0_06_jixia_monument.png",capital_gates:"assets/story/scenes/story_ch0_06_jixia_monument.png",city_gate_chu:"assets/story/scenes/story_ch0_06_jixia_monument.png",city_gate_sunrise:"assets/story/scenes/story_ch0_06_jixia_monument.png",city_street:"assets/story/scenes/story_ch0_07_jixia_streets.png",city_ying:"assets/story/scenes/story_ch0_07_jixia_streets.png",daliang_city:"assets/story/scenes/story_ch0_07_jixia_streets.png",handan_city:"assets/story/scenes/story_ch0_07_jixia_streets.png",ji_city:"assets/story/scenes/story_ch0_07_jixia_streets.png",xinzheng_city:"assets/story/scenes/story_ch0_07_jixia_streets.png",burning_village:"assets/story/scenes/story_ch0_29_mind_test_ruins.png",alley:"assets/story/scenes/story_ch0_07_jixia_streets.png",bamboo_grove:"assets/story/scenes/scene_mountain.png",chu_palace_garden:"assets/story/scenes/scene_palace.png",chu_street_sunset:"assets/story/scenes/story_ch0_07_jixia_streets.png",dungeon:"assets/story/scenes/scene_palace.png",forest_stream:"assets/story/scenes/scene_mountain.png",guigu_inner:"assets/story/scenes/scene_mountain.png",legalist_camp:"assets/bg/bg-prebattle.jpg",miluo_funeral_rain:"assets/story/scenes/scene_mountain.png",miluo_river:"assets/story/scenes/scene_mountain.png",mountain_pavilion:"assets/story/scenes/scene_mountain.png",teahouse:"assets/bg/jixia_bg.jpg",teahouse_ying:"assets/bg/jixia_bg.jpg",xishui_riverside:"assets/story/scenes/scene_mountain.png",xishui_riverside_sunset:"assets/story/scenes/scene_mountain.png",yiguan_gaozheng:"assets/story/scenes/scene_palace.png"},Go={登记官:"assets/story/chars/registration_official_cut.png",登记:"assets/story/chars/registration_official_cut.png",稷下宫主:"assets/story/chars/school_master.png",祭酒:"assets/story/chars/jijiu_cut.png",墨家弟子:"assets/story/chars/mohist_disciple_cut.png",追兵首领:"assets/story/chars/pursuer_leader_cut.png",法家官员:"assets/story/chars/legalist_official_cut.png",祖父:"assets/story/chars/grandfather_cut.png",执笔史官:"assets/story/chars/history_official_cut.png",孟舆:"assets/story/chars/meng_yu_cut.png",汝:"assets/story/chars/meng_yu_cut.png",我:"assets/story/chars/meng_yu_cut.png",苏秦:"assets/story/chars/suqin_cut.png",禽滑厘:"assets/story/chars/qinhuali_cut.png",慎到:"assets/story/chars/shendao_cut.png",庄周:"assets/story/chars/zhuangzhou_cut.png"},Jo=new Set(["我","汝","孟舆"]),Ti="assets/story/chars/meng_yu_cut.png",Mi=15,Di=.06,zi=.18,Ki={confucian:"#e8c87a",legalist:"#d9813f",daoist:"#e5a657",mozi:"#c77d2b",strategist:"#e29a50",diplomat:"#f0b35c",logician:"#d6a24d"},Xo={confucian:"儒家",legalist:"法家",daoist:"道家",mozi:"墨家",strategist:"兵家",diplomat:"纵横家",logician:"名家"};function Bi(w){const s=[],_=w.content.split(/\n+/).filter(u=>u.trim());return _.forEach((u,N)=>{let j="narration",E=[],A=[];const z=u;if(u.startsWith("【")||u.startsWith("『"))j="scene";else if(u.includes("(内心)")||u.includes("（思考）"))j="inner_thought",E=["我"],A=[u.replace(/[(（]内心|思考[)）]/g,"").trim()];else{const W=u.match(/^([^「」]+)：「([^」]+)」$/);W?(j="single_speaker",E=[W[1].trim()],A=[W[2]]):j="narration"}s.push({index:N,type:j,speakers:E,contents:A,fullContent:z,isLast:N===_.length-1,illustration:Fi(w.id,u)??$i(w.background)})}),s}function Fi(w,s){const _=[{keywords:["燃烧","废墟","火焰","追兵","幻象"],asset:"assets/story/scenes/story_ch0_29_mind_test_ruins.png",motion:"dramatic_zoom"},{keywords:["知识如海","探其真","博学","学问","山"],asset:"assets/story/scenes/story_ch0_26_path_wisdom.png",motion:"tilt_up"},{keywords:["报家国","英杰","成大业","家国","矛","刃","勇"],asset:"assets/story/scenes/story_ch0_27_path_courage.png",motion:"slow_push"},{keywords:["运行之理","规律","观世间","运行","八卦","变"],asset:"assets/story/scenes/story_ch0_28_path_insight.png",motion:"breathing_focus"},{keywords:["紧握","浑浊双眸","颤"],asset:"assets/story/scenes/story_ch0_30_father_hand_clasp.png",motion:"zoom_in"},{keywords:["父亲临终","气息如游丝","此信","临终","故去","去后"],asset:"assets/story/scenes/story_ch0_25_father_parting.png",motion:"tilt_up"},{keywords:["落笔","签字","触到纸面","签名","推荐信"],asset:"assets/story/scenes/story_ch0_12_induction_signature.png",motion:"zoom_in"},{keywords:["有教无类","匾额","牌匾"],asset:"assets/story/scenes/story_ch0_17_plaque_detail.png",motion:"slow_push"},{keywords:["目光如电","双眸","审视","盯着","直视"],asset:"assets/story/scenes/story_ch0_15_eyes_lightning.png",motion:"breathing_focus"},{keywords:["酒葫芦","叮咚","晃","酒"],asset:"assets/story/scenes/story_ch0_14_wine_gourd.png",motion:"pan_right"},{keywords:["朱红印章","如血","玺","红色","印记"],asset:"assets/story/scenes/story_ch0_13_blood_seal.png",motion:"dramatic_zoom"},{keywords:["冷汗","心跳如鼓","紧握","心悸","惊醒"],asset:"assets/story/scenes/story_ch0_23_awakening_sweat.png",motion:"dramatic_zoom"},{keywords:["墨迹淡褪","泛黄","陈旧","边角微卷"],asset:"assets/story/scenes/story_ch0_21_faded_ink.png",motion:"zoom_in"},{keywords:["「百家」","旗帜","旗"],asset:"assets/story/scenes/story_ch0_16_baijia_flag.png",motion:"pan_left"},{keywords:["长案","登记处","注册","排"],asset:"assets/story/scenes/story_ch0_18_hall_tables.png",motion:"pan_right"},{keywords:["晨钟","响","钟","洪亮"],asset:"assets/story/scenes/story_ch0_19_morning_bell.png",motion:"zoom_out"},{keywords:["袍服","素色","身着"],asset:"assets/story/scenes/story_ch0_24_official_robes.png",motion:"slow_push"},{keywords:["风云骤变","漩涡","雷","翻涌","天旋地转"],asset:"assets/story/scenes/story_ch0_22_cloud_vortex.png",motion:"dramatic_zoom"},{keywords:["问道堂","正中有一束光","宫主","白发苍苍"],asset:"assets/story/scenes/story_ch0_04_cloud_boat_dream.png",motion:"tilt_up"},{keywords:["名册","卷轴","抉择","书写"],asset:"assets/story/scenes/story_ch0_11_selection_scroll.png",motion:"breathing_focus"},{keywords:["史官","登记官","官吏"],asset:"assets/story/scenes/story_ch0_10_registrar_portrait.png",motion:"breathing_focus"},{keywords:["大殿","殿宇","大厅"],asset:"assets/story/scenes/story_ch0_09_registration_hall.png",motion:"slow_push"},{keywords:["幽径","修竹","学宫","长廊"],asset:"assets/story/scenes/story_ch0_08_academy_path.png",motion:"pan_right"},{keywords:["街道","商贾","人潮"],asset:"assets/story/scenes/story_ch0_07_jixia_streets.png",motion:"pan_left"},{keywords:["城门","城郭","石碑"],asset:"assets/story/scenes/story_ch0_06_jixia_monument.png",motion:"tilt_up"},{keywords:["薄雾","隐于"],asset:"assets/story/scenes/story_ch0_20_dawn_mist.png",motion:"zoom_out"},{keywords:["惊醒","东方已白","启程"],asset:"assets/story/scenes/story_ch0_05_arrival_dawn.png",motion:"dramatic_zoom"},{keywords:["云海","扁舟","九霄","梦中"],asset:"assets/story/scenes/story_ch0_04_cloud_boat_dream.png",motion:"zoom_out"},{keywords:["窗","明月","夜深"],asset:"assets/story/scenes/story_ch0_03_moonlit_window.png",motion:"breathing_focus"},{keywords:["信","信函","信笺"],asset:"assets/story/scenes/story_ch0_02_father_letter.png",motion:"zoom_in"},{keywords:["烛火","摇曳","客栈"],asset:"assets/story/scenes/story_ch0_01_candlelight.png",motion:"breathing_focus"}];for(const u of _)if(u.keywords.some(N=>s.includes(N)))return{asset:u.asset,motion:u.motion};return w==="prolog_0_0"?{asset:"assets/story/scenes/story_ch0_01_candlelight.png",motion:"slow_push"}:w.includes("prolog_0_3")?{asset:"assets/story/scenes/story_ch0_09_registration_hall.png",motion:"pan_left"}:Yo[w]?{asset:Yo[w],motion:"slow_push"}:null}function $i(w){if(!w)return null;const s=Ri[w];return s?{asset:s,motion:"slow_push"}:null}function Li({onBack:w}={}){var De;const s=ro(),_=yt(),[u,N]=G.useState(),[j,E]=G.useState(0),[A,z]=G.useState(!1),[W,F]=G.useState(!1),[Q,oe]=G.useState(null),[te,Z]=G.useState(!1),[Y,ee]=G.useState(!1),[Oe,xe]=G.useState(!1),[$e,Ee]=G.useState(!1),[Dt,Ce]=G.useState({autosave:{exists:!1},manual_1:{exists:!1},manual_2:{exists:!1},manual_3:{exists:!1}}),[fe,bt]=G.useState([]),zt=G.useRef(s.getRelationships()),[Kt,Bt]=G.useState(0),Le=G.useMemo(()=>u?Bi(u):[],[u]),re=Le[j]||null,xt=j===Le.length-1,ct=!!(u!=null&&u.choices),Ae=xt&&ct&&A,kt=re?re.type==="single_speaker"?re.contents[0]:re.fullContent||"":"";G.useEffect(()=>{(async()=>{const le=await s.getSaveSlots();Ce(le)})();const ke=s.subscribe(le=>{if(le.type==="node_changed"&&(N(s.getCurrentNode()),E(0),Bt(Ge=>Ge+1)),le.type==="relationship_changed"){const Ge=s.getRelationships(),Ie=[];Object.keys(Ge).forEach(he=>{var _t;const ze=((_t=zt.current[he])==null?void 0:_t.affection)||0,qe=Ge[he].affection;qe>ze?Ie.push({id:`${Date.now()}-${he}`,message:`${Xo[he]||Lo[he]||he} ${_("羁绊加深 ✦","Bond Deepens ✦")}`,color:Ki[he]||"#d4af65"}):qe<ze&&Ie.push({id:`${Date.now()}-${he}`,message:`${Xo[he]||Lo[he]||he} ${_("产生分歧 ▽","Rift Forms ▽")}`,color:"#831843"})}),Ie.length>0&&(bt(he=>[...he,...Ie]),setTimeout(()=>{bt(he=>he.filter(ze=>!Ie.find(qe=>qe.id===ze.id)))},5e3)),zt.current=Ge}});return N(s.getCurrentNode()),()=>ke()},[s,_]),G.useEffect(()=>{F(!1),z(!1)},[kt]);const Me=()=>{if(!Ae){if(!A){F(!0);return}xt?!ct&&(u!=null&&u.nextNode)&&s.goToNext():E(U=>U+1)}};return u?x.jsxs("div",{style:{width:"100%",height:"100dvh",background:"#0a0503",overflow:"hidden",position:"relative",color:"#f6e4c3",fontFamily:'"Noto Serif SC", serif',userSelect:"none"},onClick:Me,children:[x.jsx(Ci,{currentBg:((De=re==null?void 0:re.illustration)==null?void 0:De.asset)??null,asset:Zo,isChoiceMode:Ae}),x.jsxs(ae.div,{animate:{filter:Ae?"blur(12px) brightness(0.4)":"blur(0px) brightness(1)"},transition:{duration:.8},style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"},children:[re&&(()=>{const U=1+Math.min(zi,Math.floor(Kt/Mi)*Di),ke=re.speakers.some(le=>Jo.has(le));return x.jsx(Qo,{spriteAsset:Ti,name:"孟舆",index:0,align:"left",scale:U,isSpeaking:ke&&!A,dim:!ke},"protagonist")})(),re&&re.speakers.filter(U=>!Jo.has(U)).map((U,ke)=>Go[U]&&x.jsx(Qo,{spriteAsset:Go[U],name:U,index:ke,isSpeaking:!A},U))]}),x.jsx(st,{mode:"wait",children:!Ae&&re&&x.jsxs(ae.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.4},style:{position:"absolute",bottom:"3.5%",left:"22%",right:"3.5%",minHeight:"118px",display:"flex",flexDirection:"column",justifyContent:"center",padding:"18px 28px 14px",zIndex:30,pointerEvents:"none",background:"linear-gradient(160deg, rgba(16,11,6,0.92) 0%, rgba(24,16,9,0.88) 100%)",border:"1px solid rgba(212,175,101,0.35)",borderRadius:"4px",boxShadow:"0 12px 32px rgba(0,0,0,0.65), inset 0 1px 0 rgba(212,175,101,0.15)"},children:[x.jsx("div",{style:{position:"absolute",left:0,top:0,bottom:0,width:"4px",background:"linear-gradient(180deg, rgba(212,175,101,0.55), rgba(141,47,47,0.35))",borderRadius:"4px 0 0 4px"}}),re.type==="single_speaker"&&x.jsx(ae.div,{className:"speaker-nameplate",initial:{opacity:0,x:-20,scaleX:0},animate:{opacity:1,x:0,scaleX:1},transition:{delay:.1,duration:.5,ease:[.22,.9,.3,1]},style:{position:"absolute",top:-16,left:18,padding:"4px 20px",border:"1px solid #d4af65",background:"linear-gradient(135deg, rgba(30, 58, 95, 0.95) 0%, rgba(10, 14, 20, 0.95) 100%)",color:"#f6e4c3",fontSize:"15px",fontWeight:900,letterSpacing:"0.2em",boxShadow:"0 6px 14px rgba(0,0,0,0.6)",borderRadius:"2px",transformOrigin:"left center",whiteSpace:"nowrap"},children:re.speakers[0]},`speaker-${j}`),x.jsx(Fr,{text:kt,revealed:W,onComplete:()=>z(!0),quoteOpen:re.type==="single_speaker"?"「":void 0,quoteClose:re.type==="single_speaker"?"」":void 0,style:{width:"100%",fontSize:re.type==="scene"?"16px":"19px",lineHeight:1.8,color:re.type==="inner_thought"?"#a39b8f":"#f6e4c3",fontStyle:re.type==="inner_thought"?"italic":"normal",textShadow:"0 2px 8px rgba(0,0,0,0.8)",letterSpacing:"0.05em",textAlign:re.type==="scene"||re.type==="narration"?"center":"left",wordBreak:"break-word",whiteSpace:"pre-wrap",maxHeight:"26vh",overflowY:"auto"}},kt),A&&!xt&&x.jsxs(ae.div,{animate:{opacity:[.3,1,.3]},transition:{duration:2,repeat:1/0},style:{position:"absolute",right:16,bottom:8,color:"rgba(212,175,101,0.6)",fontSize:"12px",letterSpacing:"0.25em"},children:["— ",_("点击推演","Click to Continue")," —"]})]},`text-${j}`)}),x.jsx("div",{style:{position:"absolute",top:"100px",right:"40px",display:"flex",flexDirection:"column",gap:"16px",zIndex:40,pointerEvents:"none"},children:x.jsx(st,{children:fe.map(U=>x.jsx(ae.div,{initial:{opacity:0,x:50,filter:"blur(5px)"},animate:{opacity:1,x:0,filter:"blur(0px)"},exit:{opacity:0,filter:"blur(10px)",transition:{duration:1}},style:{background:"linear-gradient(90deg, rgba(10,5,3,0.9) 0%, rgba(30,30,30,0.8) 100%)",borderLeft:`4px solid ${U.color}`,padding:"16px 32px",color:"#fff",fontSize:"16px",fontWeight:900,letterSpacing:"0.1em",boxShadow:`0 10px 30px rgba(0,0,0,0.5), -5px 0 20px ${U.color}33`,backdropFilter:"blur(10px)"},children:U.message},U.id))})}),x.jsx(st,{children:Ae&&x.jsxs(ae.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:40,background:"rgba(0,0,0,0.4)",backdropFilter:"blur(10px)"},children:[x.jsx(ae.div,{initial:{opacity:0,y:-20},animate:{opacity:1,y:0},transition:{delay:.3},style:{color:"#d4af65",fontSize:"14px",letterSpacing:"0.6em",marginBottom:"60px",textShadow:"0 0 15px #d4af65"},className:"[@media(max-height:500px)]:!mb-4 [@media(max-height:500px)]:!text-[11px] [@media(max-height:500px)]:!tracking-[0.4em]",children:_("命 轨 抉 择","D E S T I N Y   C H O I C E")}),x.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"20px",width:"100%",maxWidth:"650px",padding:"0 40px"},className:"[@media(max-height:500px)]:!gap-2.5 [@media(max-height:500px)]:!max-w-[560px]",children:s.getChoicesWithAvailability().map(({choice:U,available:ke},le)=>x.jsx(Oi,{text:U.text,index:le,available:ke,disabledReason:U.disabledReason,isHovered:Q===le,onHover:()=>{ke&&(eo.playHover(),oe(le))},onLeave:()=>oe(null),onClick:()=>s.makeChoice(U.id)},U.id))})]})}),x.jsxs(ae.div,{onMouseEnter:()=>ee(!0),onMouseLeave:()=>ee(!1),animate:{opacity:Y||Ae?1:.1},transition:{duration:.5},style:{position:"absolute",top:0,left:0,right:0,height:"80px",padding:"0 40px",display:"flex",alignItems:"center",justifyContent:"space-between",background:"linear-gradient(to bottom, rgba(10,5,3,0.9), transparent)",zIndex:100},children:[x.jsx("div",{style:{display:"flex",alignItems:"center",gap:"20px"},children:x.jsxs("button",{onClick:U=>{U.stopPropagation(),w==null||w()},style:{background:"transparent",border:"none",color:"rgba(246, 228, 195, 0.6)",cursor:"pointer",fontSize:"14px",letterSpacing:"0.2em"},children:["← ",_("终止推演","Exit Story")]})}),x.jsxs("div",{style:{display:"flex",gap:"12px"},children:[x.jsx("button",{onClick:U=>{U.stopPropagation(),Ee(!0)},style:{background:"transparent",border:"1px solid rgba(212,175,101,0.3)",padding:"6px 16px",color:"#d4af65",cursor:"pointer",fontSize:"12px",letterSpacing:"0.2em",borderRadius:"2px"},children:_("命轨图","Story Map")}),x.jsx("button",{onClick:U=>{U.stopPropagation(),xe(!0)},style:{background:"transparent",border:"1px solid rgba(212,175,101,0.3)",padding:"6px 16px",color:"#d4af65",cursor:"pointer",fontSize:"12px",letterSpacing:"0.2em",borderRadius:"2px"},children:_("关系网","Relationships")}),x.jsx("button",{onClick:U=>{U.stopPropagation(),Z(!0)},style:{background:"transparent",border:"1px solid rgba(212,175,101,0.3)",padding:"6px 16px",color:"#d4af65",cursor:"pointer",fontSize:"12px",letterSpacing:"0.2em",borderRadius:"2px"},children:_("命轨记录","Save & Load")})]})]}),x.jsx(Ai,{mode:"save",open:te,slots:Dt,onSave:async U=>{await s.forceSave(U);const ke=await s.getSaveSlots();Ce(ke),Z(!1)},onLoad:async U=>{await s.loadSlot(U),Z(!1)},onClose:()=>Z(!1)}),x.jsx(gi,{open:Oe,onClose:()=>xe(!1)}),x.jsx(wi,{open:$e,onClose:()=>Ee(!1),onSelectChapter:U=>{s.goToNode(U),N(s.getCurrentNode()),Ee(!1)}}),x.jsx("style",{children:`
        @keyframes kenburns { 0% { transform: scale(1) translate(0,0); } 100% { transform: scale(1.1) translate(-1%, 1%); } }
        @keyframes breathing { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-10px) scale(1.02); } }
      `})]}):null}function aa({onBack:w}={}){return x.jsx(Li,{onBack:w})}export{aa as StoryScreen};
