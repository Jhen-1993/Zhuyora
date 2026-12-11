'use strict';
// Each lesson isolates a small contrast. Character meanings are examples, not answers.
const LESSONS=[
 {id:'vowels',zh:'先認識三個聲音',en:'Your first three sounds',note:['注音符號記錄聲音；漢字表達意思。先看符號、聽聲音，再跟著念。','Zhuyin symbols represent sounds; Chinese characters carry meaning. Look, listen, then say each sound.'],items:[
  {key:'ㄚ|0',char:'啊',en:'ah',hint:['張開嘴，放鬆下巴。','Open your mouth and relax your jaw.']},
  {key:'ㄧ|0',char:'衣',en:'clothing',hint:['嘴角向兩側展開。','Spread your lips gently.']},
  {key:'ㄨ|0',char:'屋',en:'house',hint:['嘴唇收圓，向前突出。','Round your lips and bring them forward.']}]},
 {id:'join',zh:'把聲音拼起來',en:'Put sounds together',note:['先聽每個注音，再聽它們合成一個音。這三個音都是一聲。','Hear each Zhuyin sound, then hear them joined into one syllable. All three use tone 1.'],items:[
  {key:'ㄇㄚ|0',char:'媽',en:'mom',hint:['ㄇ ＋ ㄚ → ㄇㄚ。先閉唇，發聲後張開嘴。','ㄇ + ㄚ → ㄇㄚ. Start with closed lips, then open them while voicing.']},
  {key:'ㄅㄚ|0',char:'八',en:'eight',hint:['ㄅ ＋ ㄚ → ㄅㄚ。雙唇放開，氣流較弱。','ㄅ + ㄚ → ㄅㄚ. Release your lips with little puff of air.']},
  {key:'ㄆㄚ|0',char:'趴',en:'lie face down',hint:['ㄆ ＋ ㄚ → ㄆㄚ。雙唇放開，送出明顯氣流。','ㄆ + ㄚ → ㄆㄚ. Release your lips with a stronger puff of air.']}]},
 {id:'level-fall',zh:'平平的，往下的',en:'Level and falling tones',note:['相同音節，改變聲調就可能改變意思。先比較一聲和四聲。','The same syllable can carry different meanings when its tone changes. Compare tones 1 and 4.'],items:[
  {key:'ㄇㄚ|0',char:'媽',en:'mom',hint:['一聲：聲音高而平。注音通常不寫一聲符號。','Tone 1: high and level. Its tone mark is usually omitted in Zhuyin.'],tone:0},
  {key:'ㄇㄚ|3',char:'罵',en:'scold',hint:['四聲：從高處往下降。','Tone 4: start high and let your pitch fall.'],tone:3}]},
 {id:'rise-dip',zh:'上升的，低轉的',en:'Rising and dipping tones',note:['這一課只比較二聲和三聲，不混入新的音節。','Compare tones 2 and 3 using the same syllable.'],items:[
  {key:'ㄇㄚ|1',char:'麻',en:'hemp; numb',hint:['二聲：聲音由中間往上升。','Tone 2: start in the middle and raise your pitch.'],tone:1},
  {key:'ㄇㄚ|2',char:'馬',en:'horse',hint:['三聲：單念時先低下去，再往上。連續說話時常只念低音。','Tone 3: dip low, then rise in isolation. In connected speech, it often stays low.'],tone:2}]},
 {id:'rounded',zh:'認識 ㄩ',en:'Meet the sound ㄩ',note:['ㄧ、ㄨ、ㄩ可以單獨構成音節，也可以接在其他聲音之間。這裡都用三聲。','ㄧ, ㄨ and ㄩ can form syllables on their own or join other sounds. Here all three use tone 3.'],items:[
  {key:'ㄧ|2',char:'椅',en:'chair',hint:['嘴角向兩側展開。','Spread your lips gently.']},
  {key:'ㄨ|2',char:'五',en:'five',hint:['收圓嘴唇，舌頭靠後。','Round your lips, with your tongue toward the back.']},
  {key:'ㄩ|2',char:'雨',en:'rain',hint:['先發 ㄧ，舌頭不動，再把嘴唇收圓。','Start with ㄧ. Keep your tongue there and round your lips.']}]},
 {id:'everyday',zh:'生活裡的聲音',en:'Sounds you can use',note:['先學會這三個讀音。不同漢字可能同音；點「看用法」可以比較。','Learn these three sounds. Different characters can share a sound; open “Usage” to compare them.'],items:[
  {key:'ㄋㄧ|2',char:'你',en:'you',hint:['ㄋ ＋ ㄧ ＋ 三聲 → ㄋㄧˇ。','ㄋ + ㄧ + tone 3 → ㄋㄧˇ.']},
  {key:'ㄏㄠ|2',char:'好',en:'good',hint:['ㄏ ＋ ㄠ ＋ 三聲 → ㄏㄠˇ。','ㄏ + ㄠ + tone 3 → ㄏㄠˇ.']},
  {key:'ㄅㄧㄝ|1',char:'別',en:'other; do not',hint:['ㄅ ＋ ㄧ ＋ ㄝ ＋ 二聲 → ㄅㄧㄝˊ。','ㄅ + ㄧ + ㄝ + tone 2 → ㄅㄧㄝˊ.']}]}];
let learning={completed:[],last:0},lessonSession=null,lessonRevision=0;
try{const saved=JSON.parse(localStorage.getItem('bopomori-learning-v1'));if(saved&&Array.isArray(saved.completed)){learning.completed=[...new Set(saved.completed.filter(id=>LESSONS.some(l=>l.id===id)))];learning.last=Number.isInteger(saved.last)&&saved.last>=0&&saved.last<LESSONS.length?saved.last:0;}}catch{}
function saveLearning(){try{localStorage.setItem('bopomori-learning-v1',JSON.stringify(learning));}catch{}}
function learnedPool(){return [...new Set(LESSONS.filter(l=>learning.completed.includes(l.id)).flatMap(l=>l.items.map(x=>x.key)))];}
function node(tag,cls,zh,en){const n=document.createElement(tag);if(cls)n.className=cls;if(zh!==undefined)bilingual(n,zh,en);return n;}
function action(zh,en,fn,cls='secondary'){const b=node('button',cls,zh,en);b.type='button';b.onclick=fn;return b;}
function invalidateLesson(){lessonRevision++;if(lessonSession){lessonSession.busy=false;lessonSession.ready=false;}}
function learningHome(){closeListeningCheck();stop();status();invalidateLesson();lessonSession=null;$('lesson-home').hidden=false;$('lesson-session').hidden=true;paintLessonHome();}
function paintLessonHome(){const home=$('lesson-home');home.replaceChildren();const top=node('div','learn-intro');top.append(node('h1','','從這裡開始','Start here'),node('p','','每次學幾個聲音，聽過再練。無須先會漢字。','Learn a few sounds at a time. Listen before you practise. No Chinese reading needed.'));home.append(top);const list=node('div','lesson-list');LESSONS.forEach((l,i)=>{const done=learning.completed.includes(l.id);const b=action(l.zh,l.en,()=>startLesson(i),'lesson-link');const num=node('span','lesson-number');num.textContent=done?'✓':String(i+1).padStart(2,'0');b.prepend(num);b.setAttribute('aria-label',`${i+1}. ${l.zh} / ${l.en}${done?' — 已完成 / Completed':''}`);if(done)b.classList.add('done');list.append(b);});home.append(list);if(learnedPool().length>=2){const review=node('div','listening-review');review.append(action('複習已學讀音','Review learned sounds',()=>openListeningCheck(),'secondary'));home.append(review);}}
function showPracticeMode(mode){stop();status();invalidateLesson();$('quick-game').hidden=true;const guided=mode!=='free';$('guided-practice').hidden=!guided;$('free-practice').hidden=guided;for(const b of document.querySelectorAll('[data-practice-mode]'))b.setAttribute('aria-pressed',String((b.dataset.practiceMode==='guided')===guided));if(guided){if(lessonSession)paintLesson();else paintLessonHome();}}
function startLesson(index){closeListeningCheck();stop();status();invalidateLesson();learning.last=index;saveLearning();lessonSession={index,card:0,stage:'teach',heard:[],ready:false,busy:false,question:0,answers:[],attempts:[],done:false};$('lesson-home').hidden=true;$('lesson-session').hidden=false;paintLesson();}
function toneDrawing(t){const svg=node('div','lesson-tone');svg.innerHTML=`<svg viewBox="0 0 122 58" role="img" aria-label="${escapeHTML(english(tones[t].name))}"><path d="M 8 50 H 114" stroke="#d8cdd9" stroke-dasharray="3 5"/><path d="${tones[t].path}" stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round"/></svg>`;return svg;}
function itemCard(item,withHint=true){const wrap=node('div','sound-study');const symbol=node('div','lesson-symbol');symbol.textContent=keyLabel(item.key);wrap.append(symbol,node('p','lesson-pinyin',SYLLABLES[item.key].pinyin,''));if(item.tone!==undefined)wrap.append(toneDrawing(item.tone));const example=node('p','lesson-example');example.append(node('span','example-label','例字','Example'),node('strong','',item.char,item.en));wrap.append(example);if(withHint){wrap.append(node('p','mouth-hint',...item.hint));wrap.append(action('看用法','Usage',()=>{showPracticeMode('free');setFromKey(item.key,false);$('homophone-section').scrollIntoView({block:'start',behavior:'auto'});},'usage-link'));}return wrap;}
function lessonBlend(item){
 if(!lessonSession||lessonSession.stage!=='teach'||!['join','everyday'].includes(LESSONS[lessonSession.index].id))return [];
 const symbols=[...item.key.split('|')[0]];
 const parts=symbols.map(symbol=>{const entry=[...initials,...medials,...finals].find(x=>x.s===symbol);return entry?.audio?{label:symbol,audio:'audio/F'+entry.audio+'.WAV'}:null;});
 if(parts.length<2||parts.some(x=>!x))return [];
 return [...parts,{label:keyLabel(item.key)+' → '+item.char,audio:PURE_AUDIO[item.key]}];
}
async function playLesson(item,hidden=false){
 if(!lessonSession||lessonSession.busy)return;
 const s=lessonSession,rev=++lessonRevision,steps=hidden?[]:lessonBlend(item);
 s.busy=true;s.ready=false;s.blendStep=-1;paintLesson();
 let ok=true;
 if(steps.length){
  const passes=audioPrefs.repeat?2:1;
  for(let pass=0;pass<passes&&ok;pass++)for(let i=0;i<steps.length&&ok;i++){
   if(rev!==lessonRevision||s!==lessonSession||activeTab!=='practice'){ok=false;break;}
   s.blendStep=i;paintLesson();
   const pending=recording(steps[i].audio,steps[i].label,false,null,false),token=generation;
   ok=await pending;
   if(token!==generation)ok=false;
  }
 }else ok=await playSyllable(item.key,hidden);
 if(rev!==lessonRevision||s!==lessonSession||activeTab!=='practice')return;
 s.busy=false;s.ready=ok;s.blendStep=-1;
 if(ok&&s.stage==='teach'&&!s.heard.includes(s.card))s.heard.push(s.card);
 paintLesson();
}
function paintLesson(){const s=lessonSession;if(!s)return;const lesson=LESSONS[s.index],root=$('lesson-session');root.replaceChildren();const top=node('div','lesson-top');top.append(action('課程','Lessons',learningHome,'back-button'),node('span','',lesson.zh,lesson.en));root.append(top);
 if(s.stage==='complete'){root.append(node('div','finish-flower','✿',''),node('h2','','這一課完成了','Lesson complete'),node('p','lesson-note','你可以用已學過的聲音做一個短測驗，或繼續下一課。','Try a short listening check with sounds you have learned, or continue to the next lesson.'));const bar=node('div','lesson-actions');bar.append(action('再學一次','Review',()=>startLesson(s.index)),action('聽音小測驗','Listening check',()=>openListeningCheck()));if(s.index<LESSONS.length-1)bar.append(action('下一課','Next lesson',()=>startLesson(s.index+1),'primary'));else bar.append(action('故事冒險','Story adventure',()=>activateTab('game'),'primary'));root.append(bar);return;}
 const teaching=s.stage==='teach',item=lesson.items[teaching?s.card:s.order[s.question]];root.append(node('p','stage-label',teaching?`認識 ${s.card+1} / ${lesson.items.length}`:`練習 ${s.question+1} / ${lesson.items.length}`,teaching?'Learn · look and listen':'Practise · listen and choose'));
 if(teaching){root.append(node('p','lesson-note',...lesson.note),itemCard(item));const steps=lessonBlend(item);if(steps.length){const row=node('div','blend-steps');row.setAttribute('aria-label','拼音步驟 / Blending steps');steps.forEach((step,i)=>{if(i)row.append(node('span','blend-arrow','→',''));const part=node('span','blend-part'+(s.busy&&s.blendStep===i?' is-speaking':''),step.label,'');part.setAttribute('aria-current',String(s.busy&&s.blendStep===i));row.append(part);});root.append(row);}const listen=action(steps.length?'聽拼合':'聽發音',steps.length?'Listen & blend':'Listen',()=>playLesson(item),'primary lesson-listen');listen.disabled=s.busy;root.append(listen,node('p','repeat-note','聽完後，自己跟著念一次。','After listening, say it aloud.'));const bar=node('div','lesson-actions');const back=action('上一個','Back',()=>{stop();status();invalidateLesson();s.card--;paintLesson();});back.disabled=s.card===0;const next=action(s.card===lesson.items.length-1?'開始練習':'下一個',s.card===lesson.items.length-1?'Practise':'Next',()=>{if(!s.heard.includes(s.card))return;stop();status();invalidateLesson();if(s.card===lesson.items.length-1){s.stage='practice';s.order=Quiz.shuffle(lesson.items.map((_,i)=>i));}else s.card++;paintLesson();},'primary');next.disabled=!s.heard.includes(s.card);bar.append(back,next);root.append(bar);return;}
 const answered=s.answers[s.question]===true;const play=action('再聽一次','Listen',()=>playLesson(item,true),'primary lesson-listen');play.disabled=s.busy;root.append(play,node('p','lesson-note','選出你聽到的注音。需要提示時，可以看剛剛的字卡。','Choose the Zhuyin you hear. Open the hint to see the card again.'));
 if(!s.options||s.optionsQuestion!==s.question){const other=Quiz.shuffle(lesson.items.filter(x=>x.key!==item.key))[0];s.options=Quiz.shuffle([item,other]);s.optionsQuestion=s.question;}
 const choices=node('div','game-choices');for(const opt of s.options){const b=node('button','choice');b.textContent=keyLabel(opt.key);b.disabled=!s.ready||answered||s.busy;if(answered&&opt.key===item.key)b.classList.add('correct');b.onclick=()=>{if(!s.ready||answered)return;stop();status();s.attempts[s.question]=(s.attempts[s.question]||0)+1;if(opt.key===item.key)s.answers[s.question]=true;paintLesson();};choices.append(b);}root.append(choices);
 const feedback=node('div','lesson-feedback');feedback.setAttribute('role','status');if(answered)feedback.append(node('p','','答對了，再念一次。','That’s it. Say the sound once more.'),itemCard(item,false));else if(s.attempts[s.question])feedback.append(node('p','','再聽一次，或打開提示。可以再試，不扣分。','Listen again or open the hint. Try again — no points lost.'));else if(!s.ready)feedback.append(node('p','','先按「再聽一次」。','Press Listen first.'));root.append(feedback);
 const hint=node('details','lesson-hint');hint.append(node('summary','','看提示','Hint'),itemCard(item));root.append(hint);if(answered){root.append(action(s.question===lesson.items.length-1?'完成':'下一題',s.question===lesson.items.length-1?'Finish':'Next',()=>{stop();status();invalidateLesson();if(s.question===lesson.items.length-1){s.stage='complete';if(!learning.completed.includes(lesson.id))learning.completed.push(lesson.id);saveLearning();updateGameIntro();}else s.question++;paintLesson();},'primary'));}}
function updateGameIntro(){const pool=learnedPool();bilingual($('game-description'),pool.length?'只練習你已學過的讀音。可以重播，沒有倒數。':'先完成一個短課程，再用學過的聲音做測驗。',pool.length?'Practise sounds from your completed lessons. Replay freely. No timer.':'Complete one short lesson, then check the sounds you know.');bilingual($('game-start'),pool.length?'開始':'先學第一課',pool.length?'Start':'Learn first');}
function learningInit(){$('reset-learning').onclick=()=>{learning={completed:[],last:0};saveLearning();learningHome();game=null;$('game-intro').hidden=false;$('game-round').hidden=true;$('game-result').hidden=true;updateGameIntro();$('help-dialog').close();activateTab('practice');showPracticeMode('guided');};for(const b of document.querySelectorAll('[data-practice-mode]'))b.onclick=()=>showPracticeMode(b.dataset.practiceMode);paintLessonHome();updateGameIntro();}
function renderHomophones(value){const root=$('homophone-list');if(!root)return;root.replaceChildren();const entries=typeof HOMOPHONES==='undefined'?[]:HOMOPHONES[value]||[];const all=typeof CURATED_USAGE==='undefined'?entries:CURATED_USAGE[value]||entries;const common=all.filter(x=>x.common);const chosen=(common.length?common:all).slice(0,3);$('homophone-section').hidden=!SYLLABLES[value];if(!SYLLABLES[value])return;bilingual($('homophone-heading'),common.length?'常見字與用法':'字典例字',common.length?'Common characters & usage':'Dictionary examples');if(!chosen.length){root.append(node('p','small-note','此讀音暫無雙語用法，仍可聽發音。','Bilingual usage is not available for this sound yet. You can still listen.'));return;}for(const e of chosen){const card=node('article','homophone-card');const head=node('div','word-heading');head.append(node('strong','',e.char,e.en));card.append(head);for(const w of e.words||[]){const p=node('p','usage-word');p.append(node('span','',w.word,w.en));if(w.pinyin){const py=node('small','usage-pinyin');py.textContent=w.pinyin;p.append(py);}card.append(p);}if(e.sentence)card.append(node('p','usage-sentence',...e.sentence));if(!e.words?.length&&!e.sentence)card.append(node('p','small-note','此字多用於特定詞語或名稱。','This character is mainly used in particular words or names.'));root.append(card);}}
