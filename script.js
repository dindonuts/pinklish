const $=s=>document.querySelector(s), body=document.body, root=body.dataset.root, app=$('#app');
const rows=t=>t.trim().split('\n').map(l=>l.split('|'));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('en-CA')};
const fresh=()=>({xp:0,lessons:[],words:[],right:0,total:0,games:0,days:{},log:[],scores:{},built:0,writing:{}});
let S=fresh();try{S={...S,...JSON.parse(localStorage.getItem('pinklish')||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem('pinklish',JSON.stringify(S))}catch(e){}};
function earn(xp,what){S.xp+=xp;S.days[day()]=(S.days[day()]||0)+xp;S.log.unshift(day()+' · '+what+' (+'+xp+' XP)');S.log=S.log.slice(0,30);save()}
const streak=()=>{let i=S.days[day()]?0:1,n=0;while(S.days[day(i++)])n++;return n};
const level=()=>Math.floor(S.xp/100)+1;

// title|level|penjelasan|rumus|contoh|arti|salah~benar|soal|jawaban|opsi salah|opsi salah
const G=rows(`Parts of Speech|1|Delapan kelas kata menurut fungsinya.|noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection|She sings beautifully.|Dia bernyanyi dengan indah.|She sings beautiful.~She sings beautifully.|"Beautifully" is an ___.|adverb|adjective|noun
Nouns|1|Kata benda: orang, tempat, benda, ide.|a/an + singular; plural + s/es|I have two books.|Saya punya dua buku.|I have two book.~I have two books.|Plural of "child" is ___.|children|childs|childrens
Pronouns|1|Kata ganti untuk kata benda.|subject: I, she, they; object: me, her, them|He called me.|Dia menelepon saya.|Me and her are friends.~She and I are friends.|Give the book to ___.|her|she|hers
Verbs|1|Kata kerja menyatakan aksi atau keadaan.|S + V + O|They play tennis.|Mereka bermain tenis.|He can sings.~He can sing.|Which word is a verb?|write|happy|table
Adjectives|1|Kata sifat menerangkan kata benda.|adj + noun; be + adj|It is a pink dress.|Itu gaun merah muda.|I have a dress pink.~I have a pink dress.|She is a ___ girl.|kind|kindly|kindness
Adverbs|2|Menerangkan kata kerja, sifat, atau keterangan lain.|adj + ly (good menjadi well)|He drives carefully.|Dia menyetir dengan hati-hati.|She speaks English good.~She speaks English well.|Please speak ___.|slowly|slow down it|slowness
Present Simple|1|Kebiasaan dan fakta.|S + V1(s/es)|She drinks tea every day.|Dia minum teh setiap hari.|He go to school.~He goes to school.|My sister ___ in Bali.|lives|live|living
Present Continuous|1|Kejadian yang sedang berlangsung.|S + am/is/are + V-ing|I am studying now.|Saya sedang belajar.|I studying now.~I am studying now.|Look! It ___.|is raining|rains|rain
Past Simple|1|Kejadian selesai di masa lampau.|S + V2; did not + V1|We visited Jakarta.|Kami mengunjungi Jakarta.|I didn't went.~I didn't go.|She ___ a cake yesterday.|made|makes|make
Past Continuous|2|Sedang berlangsung di waktu lampau.|S + was/were + V-ing|I was sleeping when you called.|Saya sedang tidur saat kamu menelepon.|They was dancing.~They were dancing.|He ___ TV at 8 last night.|was watching|is watching|watching
Present Perfect|2|Lampau yang terhubung dengan sekarang.|S + have/has + V3|I have finished my work.|Saya sudah menyelesaikan pekerjaan.|I have seen him yesterday.~I saw him yesterday.|She has ___ to Japan.|been|be|was
Future Tense|1|Rencana atau prediksi.|will + V1; be going to + V1|I will call you.|Saya akan meneleponmu.|She will to come.~She will come.|I think it ___ be fun.|will|is|does
Articles|1|a/an untuk benda umum, the untuk benda tertentu.|a + bunyi konsonan; an + bunyi vokal|She ate an apple.|Dia makan sebuah apel.|He is a honest man.~He is an honest man.|I need ___ umbrella.|an|a|many
Prepositions|1|Kata depan untuk waktu dan tempat.|at (jam), on (hari), in (bulan, kota)|The class is on Monday.|Kelasnya hari Senin.|I was born on May.~I was born in May.|Meet me ___ 7 o'clock.|at|on|in
Conjunctions|2|Penghubung kata atau kalimat.|and, but, or, because, although|I stayed home because it rained.|Saya di rumah karena hujan.|Although tired, but she worked.~Although tired, she worked.|I like tea ___ not coffee.|but|because|or
Modal Verbs|2|Kemampuan, izin, saran, keharusan.|modal + V1|You should rest.|Kamu sebaiknya istirahat.|She must goes.~She must go.|You ___ wear a helmet. It is the law.|must|might|would
Passive Voice|3|Fokus pada yang dikenai tindakan.|S + be + V3 (+ by)|The letter was written by Ana.|Surat itu ditulis oleh Ana.|The cake was ate.~The cake was eaten.|English is ___ worldwide.|spoken|speaking|spoke
Conditional Sentences|3|Kalimat pengandaian tipe 0 sampai 3.|If + present, will + V1; If + past, would + V1|If I had time, I would travel.|Kalau punya waktu, saya akan jalan-jalan.|If it will rain, I will stay.~If it rains, I will stay.|If I ___ you, I would apologize.|were|am|will be
Reported Speech|3|Menyampaikan ulang ucapan; tense biasanya mundur.|S + said (that) + klausa|She said that she was busy.|Dia bilang dia sibuk.|He said me that he was fine.~He told me that he was fine.|"I am happy." She said she ___ happy.|was|is|were
Subject-Verb Agreement|2|Kata kerja mengikuti jumlah subjek.|tunggal + V-s; jamak + V1|Each student has a book.|Setiap siswa punya buku.|The list of items are long.~The list of items is long.|Everyone ___ here.|is|are|were`);

const cats=['Daily Life','Work & Office','Fashion & Beauty','Food & Drinks','Travel','Education','Feelings','Technology','Business English','Slang & Expressions'];
// en|id|pron|contoh  (kata dasar: Beginner, Intermediate, Advanced)
const V=rows(`pillow|bantal|PIL-oh|This pillow is soft.
chore|tugas rumah|chor|Washing dishes is my least favorite chore.
errand|urusan di luar rumah|ER-and|I have an errand to run.
desk|meja kerja|desk|My desk is near the window.
deadline|tenggat waktu|DED-line|The deadline is Friday.
delegate|melimpahkan tugas|DEL-i-gayt|A good leader can delegate work.
dress|gaun|dres|I love your dress.
accessory|aksesori|ak-SES-uh-ree|A bow is a cute accessory.
complexion|warna dan kondisi kulit|kum-PLEK-shun|She has a clear complexion.
bread|roti|bred|I eat bread for breakfast.
beverage|minuman|BEV-er-ij|Tea is my favorite beverage.
savory|gurih|SAY-vuh-ree|I prefer savory snacks.
ticket|tiket|TIK-it|Here is my ticket.
luggage|bagasi|LUG-ij|My luggage is heavy.
itinerary|rencana perjalanan|eye-TIN-uh-rer-ee|Our itinerary includes Kyoto.
lesson|pelajaran|LES-un|The lesson starts now.
scholarship|beasiswa|SKOL-er-ship|She won a scholarship.
curriculum|kurikulum|kuh-RIK-yuh-lum|The school has a new curriculum.
happy|senang|HAP-ee|I am happy today.
anxious|cemas|ANGK-shus|He feels anxious before exams.
content|puas dan tenteram|kun-TENT|I am content with my life.
screen|layar|skreen|My screen is bright.
update|pembaruan|UP-dayt|Install the update tonight.
encryption|enkripsi|en-KRIP-shun|Encryption protects your data.
price|harga|prys|What is the price?
invoice|tagihan|IN-voys|Please send the invoice.
revenue|pendapatan|REV-uh-noo|Our revenue grew this year.
cool|keren|kool|Your bag is so cool.
hang out|nongkrong|hang owt|Let us hang out this weekend.
spill the tea|bagikan gosipnya|spil thuh tee|Come on, spill the tea.`).map((v,i)=>({en:v[0],id:v[1],pr:v[2],ex:v[3],c:cats[i/3|0],l:i%3+1}));

[
['bed','ranjang','bed','My bed is warm.',0,1],
['towel','handuk','TOW-ul','I need a towel.',0,1],
['soap','sabun','sohp','The soap smells nice.',0,1],
['laundry','cucian','LAWN-dree','I do the laundry on Sunday.',0,2],
['neighbor','tetangga','NAY-ber','My neighbor is kind.',0,2],
['routine','rutinitas','roo-TEEN','I like my morning routine.',0,2],
['commute','perjalanan pergi-pulang kerja','kuh-MYOOT','My commute takes an hour.',0,3],
['tidy','rapi','TY-dee','Her room is tidy.',0,3],
['household','rumah tangga','HOWS-hohld','He manages the household.',0,3],
['boss','atasan','baws','My boss is friendly.',1,1],
['meeting','rapat','MEE-ting','The meeting starts at nine.',1,1],
['salary','gaji','SAL-uh-ree','She earns a good salary.',1,1],
['colleague','rekan kerja','KOL-eeg','My colleague helped me.',1,2],
['schedule','jadwal','SKEJ-ool','Check the schedule.',1,2],
['report','laporan','ri-PORT','I finished the report.',1,2],
['promotion','kenaikan jabatan','pruh-MOH-shun','He got a promotion.',1,3],
['resign','mengundurkan diri','ri-ZYN','She decided to resign.',1,3],
['appraisal','penilaian kinerja','uh-PRAY-zul','My appraisal went well.',1,3],
['shoes','sepatu','shooz','These shoes are new.',2,1],
['skirt','rok','skurt','She wears a pink skirt.',2,1],
['lipstick','lipstik','LIP-stik','I love this lipstick.',2,1],
['perfume','parfum','PUR-fyoom','Her perfume is sweet.',2,2],
['outfit','setelan busana','OWT-fit','That outfit suits you.',2,2],
['fabric','kain','FAB-rik','This fabric is soft.',2,2],
['vintage','gaya klasik lama','VIN-tij','I bought a vintage bag.',2,3],
['elegant','anggun','EL-uh-gunt','She looks elegant.',2,3],
['skincare','perawatan kulit','SKIN-kair','My skincare is simple.',2,3],
['rice','nasi','rys','We eat rice daily.',3,1],
['egg','telur','eg','I fried an egg.',3,1],
['milk','susu','milk','The milk is cold.',3,1],
['spicy','pedas','SPY-see','This soup is spicy.',3,2],
['recipe','resep','RES-uh-pee','I tried a new recipe.',3,2],
['dessert','hidangan penutup','di-ZURT','Cake is my favorite dessert.',3,2],
['ingredient','bahan masakan','in-GREE-dee-unt','Sugar is an ingredient.',3,3],
['appetizer','hidangan pembuka','AP-uh-ty-zer','We ordered an appetizer.',3,3],
['nutritious','bergizi','noo-TRISH-us','Spinach is nutritious.',3,3],
['map','peta','map','Look at the map.',4,1],
['hotel','hotel','hoh-TEL','The hotel is near here.',4,1],
['beach','pantai','beech','The beach is beautiful.',4,1],
['passport','paspor','PAS-port','Keep your passport safe.',4,2],
['departure','keberangkatan','di-PAR-cher','The departure is delayed.',4,2],
['souvenir','oleh-oleh','soo-vuh-NEER','I bought a souvenir.',4,2],
['accommodation','penginapan','uh-kom-uh-DAY-shun','Our accommodation is cozy.',4,3],
['sightseeing','jalan-jalan melihat tempat wisata','SYT-see-ing','We went sightseeing.',4,3],
['layover','transit','LAY-oh-ver','I have a layover in Doha.',4,3],
['book','buku','book','This book is interesting.',5,1],
['teacher','guru','TEE-cher','My teacher is patient.',5,1],
['exam','ujian','ig-ZAM','The exam was easy.',5,1],
['homework','pekerjaan rumah','HOHM-wurk','I did my homework.',5,2],
['knowledge','pengetahuan','NOL-ij','Reading builds knowledge.',5,2],
['semester','semester','suh-MES-ter','The semester ends soon.',5,2],
['thesis','skripsi','THEE-sis','She is writing her thesis.',5,3],
['tuition','biaya kuliah','too-ISH-un','The tuition is expensive.',5,3],
['enroll','mendaftar','en-ROHL','I want to enroll today.',5,3],
['sad','sedih','sad','He looks sad.',6,1],
['tired','lelah','TY-erd','I am tired.',6,1],
['angry','marah','ANG-gree','She was angry.',6,1],
['excited','antusias','ik-SY-tid','We are excited.',6,2],
['proud','bangga','prowd','I am proud of you.',6,2],
['nervous','gugup','NUR-vus','He is nervous.',6,2],
['grateful','bersyukur','GRAYT-ful','I am grateful for your help.',6,3],
['overwhelmed','kewalahan','oh-ver-WELMD','She feels overwhelmed.',6,3],
['nostalgic','rindu masa lalu','nos-TAL-jik','This song makes me nostalgic.',6,3],
['phone','telepon','fohn','My phone is new.',7,1],
['charger','pengisi daya','CHAR-jer','I forgot my charger.',7,1],
['password','kata sandi','PAS-wurd','Change your password.',7,1],
['download','mengunduh','DOWN-lohd','You can download the app.',7,2],
['device','perangkat','di-VYS','This device is small.',7,2],
['website','situs web','WEB-syt','Visit our website.',7,2],
['software','perangkat lunak','SAWFT-wair','The software is free.',7,3],
['database','basis data','DAY-tuh-bays','The database is large.',7,3],
['bandwidth','kapasitas jaringan','BAND-width','Video uses more bandwidth.',7,3],
['sale','penjualan','sayl','The sale ends today.',8,1],
['client','klien','KLY-unt','The client is happy.',8,1],
['profit','keuntungan','PROF-it','We made a profit.',8,1],
['budget','anggaran','BUJ-it','The budget is limited.',8,2],
['contract','kontrak','KON-trakt','Please sign the contract.',8,2],
['negotiate','bernegosiasi','ni-GOH-shee-ayt','We need to negotiate.',8,2],
['stakeholder','pemangku kepentingan','STAYK-hohl-der','Every stakeholder agreed.',8,3],
['acquisition','akuisisi','ak-wi-ZISH-un','The acquisition is complete.',8,3],
['leverage','memanfaatkan','LEV-er-ij','We can leverage our data.',8,3],
['chill','santai','chil','Just chill at home.',9,1],
['awesome','hebat','AW-sum','That was awesome.',9,1],
['no worries','tidak masalah','noh WUR-eez','It is fine, no worries.',9,1],
['piece of cake','sangat mudah','pees uv kayk','The test was a piece of cake.',9,2],
['binge-watch','menonton maraton','BINJ-woch','I binge-watch on weekends.',9,2],
['low-key','diam-diam, agak','LOH-kee','I low-key love this song.',9,2],
['break a leg','semoga sukses','brayk uh leg','You go on stage soon, break a leg.',9,3],
['under the weather','kurang enak badan','UN-der thuh WETH-er','I feel under the weather.',9,3],
['hit the books','belajar giat','hit thuh books','I need to hit the books.',9,3]
].forEach(([en,id,pr,ex,c,l])=>V.push({en,id,pr,ex,c:cats[c],l}));

window.LIBRARY.split('\n').forEach((line,c)=>line.split(';').forEach((w,i,all)=>{const [en,id]=w.split('=');if(en&&!V.some(v=>v.en.toLowerCase()===en))V.push({en,id,pr:'',ex:'',c:cats[c%10],l:(i*3/all.length|0)+1})}));

const SN=rows(`She drinks coffee every morning|1|Present Simple: subjek she memakai drinks.
I am reading a book|1|Present Continuous: am + V-ing.
They played football yesterday|1|Past Simple: V2.
My mother is in the kitchen|1|be + keterangan tempat.
We have lived here since 2020|2|Present Perfect + since.
You should drink more water|2|Modal + V1.
He was cooking when I arrived|2|Past Continuous diputus Past Simple.
The room is cleaned every day|3|Passive: be + V3.
If I were rich I would travel|3|Conditional tipe 2.
She said that she was tired|3|Reported Speech: tense mundur.`).map(s=>({q:'Susun kalimat ini',a:s[0],l:+s[1],e:s[2],w:1}));

const mc=(q,a,o,e,l)=>({q,a,opts:shuffle([a,...o]),e,l});
const others=(v,k)=>shuffle(V.filter(x=>x!==v)).slice(0,3).map(x=>x[k]);
const MODES={
'Grammar Battle':()=>G.map(g=>mc(g[7],g[8],[g[9],g[10]],g[0]+': '+g[3],+g[1])),
'Vocabulary Match':()=>V.flatMap(v=>[mc('Arti "'+v.en+'"?',v.id,others(v,'id'),v.ex||v.en+' = '+v.id,v.l),mc('Bahasa Inggris "'+v.id+'"?',v.en,others(v,'en'),v.ex||v.en+' = '+v.id,v.l)]),
'Guess the Word':()=>V.map(v=>({q:'Petunjuk: artinya "'+v.id+'", huruf awal "'+v.en[0]+'", '+v.en.length+' karakter',a:v.en,e:v.ex||v.en+' = '+v.id,l:v.l})),
'Unscramble It':()=>V.filter(v=>!v.en.includes(' ')).map(v=>({q:'Susun huruf: '+shuffle([...v.en]).join(' ').toUpperCase()+' ('+v.id+')',a:v.en,e:v.ex||v.en+' = '+v.id,l:v.l})),
'Fill in the Blank':()=>V.filter(v=>v.ex).map(v=>mc(v.ex.replace(new RegExp(v.en,'i'),'___'),v.en,others(v,'en'),v.ex,v.l)),
'Spot the Mistake':()=>G.map(g=>{const [x,y]=g[6].split('~');return mc('Mana kalimat yang benar?',y,[x],g[0]+': '+g[3],+g[1])}),
'Sentence Puzzle':()=>SN,
'Daily Challenge':()=>{const n=Math.floor(Date.parse(day())/864e5),p=[...MODES['Grammar Battle'](),...MODES['Fill in the Blank']()];return[0,1,2,3,4].map(i=>p[(n*5+i*11)%p.length])}
};

const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
let timer;
function run(box,list,name,timed){
 clearInterval(timer);let i=0,score=0;
 const show=()=>{
  if(i>=list.length){S.games++;S.scores[name]=Math.max(S.scores[name]||0,Math.round(score/list.length*100));save();
   box.innerHTML=`<h3>Skor: ${score}/${list.length} ♡</h3><button class="pri">Main lagi</button>`;box.querySelector('button').onclick=()=>run(box,shuffle(list),name,timed);return}
  const x=list[i];let done=false,left=20;
  box.innerHTML=`<p>Soal ${i+1}/${list.length} · Skor ${score} <b id="t"></b></p><h3></h3><div id="ans"></div><p id="fb" aria-live="polite"></p>`;
  box.querySelector('h3').textContent=x.q;const A=box.querySelector('#ans'),F=box.querySelector('#fb');
  const btn=(p,t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;p.append(b);return b};
  const check=val=>{if(done)return;done=true;clearInterval(timer);const ok=norm(val)===norm(x.a);S.total++;
   if(ok){score++;S.right++;if(x.w)S.built++;earn(10,name)}else save();
   F.textContent=(ok?'Benar! +10 XP. ':'Belum tepat. Jawaban: '+x.a+'. ')+x.e;
   btn(F,'Next Question',()=>{i++;show()},'pri')};
  if(x.w){A.innerHTML='<div class="zone"></div><div></div>';const [z,bank]=A.children;let drag;
   shuffle(x.a.split(' ')).forEach(w=>{const b=btn(bank,w,()=>{if(!done)(b.parentNode===z?bank:z).append(b)});b.draggable=true;b.ondragstart=e=>{drag=b;e.dataTransfer.setData('text',w)}});
   [z,bank].forEach(d=>{d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();if(drag&&!done)d.insertBefore(drag,e.target.parentNode===d?e.target:null)}});
   btn(A,'Check Answer',()=>check([...z.children].map(b=>b.textContent).join(' ')),'pri')}
  else if(x.opts)x.opts.forEach(o=>btn(A,o,()=>check(o)));
  else{A.innerHTML='<input aria-label="Jawaban" placeholder="Ketik jawaban">';const inp=A.firstChild;inp.onkeydown=e=>{if(e.key==='Enter'&&!done){e.preventDefault();check(inp.value)}};btn(A,'Check Answer',()=>check(inp.value),'pri')}
  if(timed){const t=box.querySelector('#t');t.textContent='⏱ 20';timer=setInterval(()=>{t.textContent='⏱ '+--left;if(left<=0)check('')},1000)}
 };show();
}
const pick=(el,items)=>{el.innerHTML=items.map(t=>`<option>${t}</option>`).join('');return el};
const levels=['Semua level','Beginner','Intermediate','Advanced'];
const byLv=(a,n)=>n?a.filter(x=>x.l===n):a;
const card=h=>`<section class="card">${h}</section>`;

const SP={'Introducing Yourself':['Nice to meet you.|Senang bertemu denganmu.','Nice to meet you too. Where are you from?|Senang juga. Kamu dari mana?','I am from Indonesia.|Saya dari Indonesia.'],
'Daily Conversation':['How is it going?|Apa kabar?','Pretty good, thanks. And you?|Cukup baik. Kamu?','Not bad at all.|Lumayan baik.'],
'At the Restaurant':['Are you ready to order?|Sudah siap memesan?','I would like the pasta, please.|Saya mau pasta.','Could we have the bill?|Boleh minta tagihannya?'],
'Shopping':['How much is this?|Berapa harganya?','It is ten dollars.|Sepuluh dolar.','Can I try it on?|Boleh saya coba?'],
'At the Airport':['May I see your passport?|Boleh lihat paspornya?','Here you are.|Ini.','Where is gate five?|Di mana gerbang lima?'],
'Job Interview':['Tell me about yourself.|Ceritakan tentang dirimu.','I am a hard-working and curious person.|Saya pekerja keras dan ingin tahu.','What are your strengths?|Apa kelebihanmu?'],
'Office Conversation':['Can you join the meeting?|Bisa ikut rapat?','Sure, I will be there in a minute.|Tentu, sebentar lagi.','Could you send me the file?|Bisa kirim filenya?'],
'Asking for Directions':['Excuse me, where is the station?|Permisi, di mana stasiun?','Go straight and turn left.|Lurus lalu belok kiri.','Is it far from here?|Jauh dari sini?']};

const R=[['Beginner · Mia’s Morning','Mia wakes up at six. She makes tea and waters her flowers. Then she walks to school with her friend Lily.',[['What does Mia drink?','tea',['milk','juice']],['Who walks with Mia?','Lily',['her mother','Tom']]]],
['Intermediate · The Lost Notebook','Dina left her notebook on the bus. It held all her design ideas, so she was worried. Two days later, a driver called her. He had found her phone number on the first page.',[['Why was Dina worried?','The notebook held her ideas',['She lost money','She was late']],['How did the driver contact her?','By phone',['By email','By letter']]]],
['Advanced · Slow Learning','Many learners expect rapid progress, yet fluency tends to grow through modest, consistent effort. Reviewing a few words daily is often more effective than cramming, because spaced practice strengthens memory.',[['What builds fluency?','Consistent effort',['Cramming','Luck']],['Why does spaced practice help?','It strengthens memory',['It is faster','It avoids words']]]]];

const NAV=[['home','Home'],['grammar','Grammar'],['vocabulary','Vocabulary'],['sentence-builder','Sentence Builder'],['speaking','Speaking'],['reading','Reading & Writing'],['quiz','Quiz Center'],['progress','My Progress']];
const url=p=>root+(p==='home'?'index.html':'pages/'+p+'.html');
$('#nav').innerHTML='<b>🎀 PINKLISH</b>'+NAV.map(([p,t])=>`<a href="${url(p)}" class="${p===body.dataset.page?'on':''}">${t}</a>`).join('');

const badges=()=>[['Grammar Princess',S.lessons.length>=10],['Vocabulary Queen',S.words.length>=20],['Sentence Master',S.built>=10],['Quiz Superstar',S.right>=50],['7 Days Learning Streak',streak()>=7],['English Explorer',S.xp>=100]].map(([n,ok])=>card((ok?'🏆 ':'🔒 ')+n)).join('');
const bar=(t,n,m)=>`<p>${t}: ${Math.min(n,m)}/${m}</p><div class="bar"><i style="width:${Math.min(100,n/m*100)}%"></i></div>`;
const week=()=>[0,1,2,3,4,5,6].reduce((a,i)=>a+(S.days[day(i)]||0),0);

const PAGES={
home(){const q=['She believed she could, so she learned English.','Little by little, a little becomes a lot.','Mistakes are proof that you are trying.'];
 const next=G.find(g=>!S.lessons.includes(g[0]));
 app.innerHTML=`<section class="card hero"><img src="assets/icons/bow.svg" width="80" alt=""><h1>HELLO, PRETTY LEARNER! ♡</h1><p><em>Your journey to English fluency starts here.</em></p><a class="btn pri" href="${url('grammar')}">Start Learning</a><a class="btn" href="${url('quiz')}">Take a Quick Quiz</a><div><span class="star">✦</span> 📚 🌷 🎀 <span class="star">♡</span></div></section>
 <h2>My Learning Progress</h2><div class="grid">${card('Daily Streak<h2>🔥 '+streak()+' hari</h2>')}${card('Total XP<h2>✨ '+S.xp+'</h2>')}${card('My Current Level<h2>🎀 '+level()+'</h2>'+bar('XP',S.xp%100,100))}</div>
 <div class="grid">${card(`<h3>Daily English Challenge</h3><a class="btn" href="${url('quiz')}#daily">Mulai tantangan</a>`)}${card(`<h3>Continue Learning</h3><a class="btn" href="${url('grammar')}">${next?next[0]:'Ulangi grammar'}</a>`)}${card('<h3>Quote of the Day</h3><p class="q">'+q[new Date().getDate()%q.length]+'</p>')}</div>`},
grammar(){app.innerHTML='<h1>Grammar Academy</h1><select id="s" aria-label="Materi"></select><div id="l"></div>';
 const s=pick($('#s'),G.map(g=>g[0]));
 const show=()=>{const g=G[s.selectedIndex],[x,y]=g[6].split('~');
  $('#l').innerHTML=card(`<h2>${g[0]}</h2><p>${levels[g[1]]}. ${g[2]}</p><p><b>Rumus:</b> ${g[3]}</p><p class="q">${g[4]}</p><p>${g[5]}</p><p><b>Common mistake:</b> <s>${x}</s> → ${y}</p>`)+card(`<h3>Latihan: perbaiki kalimat ini</h3><div id="p"></div>`)+card('<h3>Mini quiz</h3><div id="m"></div>')+'<button class="pri" id="d"></button>';
  const d=$('#d'),mark=()=>d.textContent=S.lessons.includes(g[0])?'Selesai ✓':'Tandai selesai';mark();
  d.onclick=()=>{if(!S.lessons.includes(g[0])){S.lessons.push(g[0]);earn(20,'Lesson '+g[0]);mark()}};
  const a=document.createElement('div'),b=document.createElement('div');$('#p').append(a);$('#m').append(b);
  a.innerHTML=`<p><s>${x}</s></p><input aria-label="Perbaikan"><button>Cek</button><p></p>`;a.querySelector('button').onclick=()=>a.lastChild.textContent=norm(a.querySelector('input').value)===norm(y)?'Benar! ♡':'Contoh jawaban: '+y;
  b.innerHTML=`<p>${g[7]}</p>`;shuffle(g.slice(8,11)).forEach(o=>{const k=document.createElement('button');k.textContent=o;k.onclick=()=>{if(k.parentNode.dataset.done)return;k.parentNode.dataset.done=1;const ok=o===g[8];S.total++;if(ok){S.right++;earn(10,'Mini quiz')}else save();b.append(ok?' Benar! +10 XP':' Jawaban: '+g[8])};b.append(k)})};
 s.onchange=show;show()},
vocabulary(){app.innerHTML='<h1>Vocabulary Garden</h1><p>10 kata per sesi. Kata yang sudah dikuasai otomatis diganti kata baru.</p><input id="q" placeholder="Cari kata" aria-label="Cari"><select id="t" aria-label="Tampilan"></select><select id="c" aria-label="Kategori"></select><select id="lv" aria-label="Level"></select><p id="n"></p><div class="grid" id="g"></div>';
 pick($('#t'),['Sedang dipelajari','Sudah dikuasai']);pick($('#c'),['Semua kategori',...cats]);pick($('#lv'),levels);
 const show=()=>{const q=$('#q').value.toLowerCase(),c=$('#c'),done=$('#t').selectedIndex===1,g=$('#g'),later=S.later||[];g.innerHTML='';
  $('#n').textContent='Sudah dikuasai: '+S.words.length+' dari '+V.length+' kata';
  let list=byLv(V,$('#lv').selectedIndex).filter(v=>S.words.includes(v.en)===done&&(!c.selectedIndex||v.c===cats[c.selectedIndex-1])&&(v.en+' '+v.id).toLowerCase().includes(q));
  list.sort((x,y)=>later.indexOf(x.en)-later.indexOf(y.en));
  if(!list.length)g.textContent=done?'Belum ada kata di sini.':'Tidak ada kata baru untuk pilihan ini. Coba kategori atau level lain.';
  list.slice(0,done||q?60:10).forEach(v=>{const d=document.createElement('div');
   d.innerHTML=`<div class="flip" tabindex="0"><div class="in"><div class="card"><h2>${v.en}</h2><p>${v.pr?'/'+v.pr+'/':''}</p><small>${v.c} · ketuk untuk membalik</small></div><div class="card"><h3>${v.id}</h3><p class="q">${v.ex}</p></div></div></div><button>🔊 Dengar</button><button>${done?'Practice Again':'I Know This Word'}</button>${done?'':'<button>Practice Again</button>'}`;
   const f=d.firstChild,[say,main,again]=d.querySelectorAll('button');f.onclick=()=>f.classList.toggle('f');f.onkeydown=e=>{if(e.key==='Enter')f.onclick()};
   say.disabled=!('speechSynthesis'in window);say.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(v.en);u.lang='en-US';speechSynthesis.speak(u)};
   main.onclick=()=>{if(done){S.words=S.words.filter(w=>w!==v.en);save()}else{S.words.push(v.en);earn(5,'Kata '+v.en)}show()};
   if(again)again.onclick=()=>{S.later=[...later.filter(w=>w!==v.en),v.en];save();show()};g.append(d)})};
 $('#q').oninput=$('#t').onchange=$('#c').onchange=$('#lv').onchange=show;show()},
'sentence-builder'(){app.innerHTML='<h1>Sentence Builder</h1><p>Seret atau ketuk kata. Ketuk lagi untuk mengembalikan.</p><select id="lv" aria-label="Level"></select>'+card('<div id="b"></div>');
 const s=pick($('#lv'),levels),go=()=>run($('#b'),shuffle(byLv(SN,s.selectedIndex)),'Sentence Builder');s.onchange=go;go()},
quiz(){app.innerHTML='<h1>Fun Quiz Center</h1><select id="m" aria-label="Game"></select><select id="lv" aria-label="Level"></select><button class="pri" id="go">Mulai</button>'+card('<div id="b">Pilih game dan level, lalu tekan Mulai. ♡</div>');
 const m=pick($('#m'),Object.keys(MODES)),l=pick($('#lv'),levels);
 $('#go').onclick=()=>{const n=m.value,all=MODES[n]();run($('#b'),n==='Daily Challenge'?all:shuffle(byLv(all,l.selectedIndex)).slice(0,10),n,n==='Grammar Battle')};
 if(location.hash==='#daily'){m.value='Daily Challenge';$('#go').onclick()}},
speaking(){const can='speechSynthesis'in window;
 app.innerHTML='<h1>Speaking Corner</h1>'+(can?'':card('Browser ini belum mendukung suara. Coba Chrome, Edge, atau Safari terbaru, atau baca dialognya dengan lantang.'))+'<select id="s" aria-label="Kategori"></select><div id="d"></div>';
 const s=pick($('#s'),Object.keys(SP)),show=()=>{$('#d').innerHTML=SP[s.value].map((l,i)=>{const [e,t]=l.split('|');return card(`<b>${i%2?'B':'A'}:</b> ${e}<br><button data-say="${e}">🔊 Dengar</button><details><summary>Lihat arti</summary>${t}</details>`)}).join('');
  document.querySelectorAll('[data-say]').forEach(b=>{b.disabled=!can;b.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.say);u.lang='en-US';speechSynthesis.speak(u)}})};s.onchange=show;show()},
reading(){app.innerHTML='<h1>Reading & Writing Studio</h1><select id="s" aria-label="Cerita"></select>'+card('<p id="t"></p><div id="b"></div>')+card('<h3>Daily Writing Challenge</h3><p id="p"></p><textarea id="w" rows="6" aria-label="Tulisan"></textarea><button class="pri" id="v">Simpan</button><p id="o"></p>');
 const s=pick($('#s'),R.map(r=>r[0])),show=()=>{const r=R[s.selectedIndex];$('#t').textContent=r[1];run($('#b'),r[2].map(x=>mc(x[0],x[1],x[2],'Baca lagi teksnya.')),'Reading')};s.onchange=show;show();
 const P=['Describe your morning routine.','Write about your favorite outfit.','What did you do last weekend?','What will you do next year?'];$('#p').textContent=P[new Date().getDate()%P.length];$('#w').value=S.writing[day()]||'';
 $('#v').onclick=()=>{const t=$('#w').value.trim(),n=t?t.split(/\s+/).length:0;if(n<20){$('#o').textContent='Tulis minimal 20 kata (sekarang '+n+').';return}const first=!S.writing[day()];S.writing[day()]=t;first?earn(20,'Writing'):save();$('#o').textContent='Tersimpan! Cek lagi huruf kapital, tense, dan tanda baca.'}},
progress(){const d=[6,5,4,3,2,1,0].map(i=>[day(i).slice(5),S.days[day(i)]||0]),max=Math.max(10,...d.map(x=>x[1]));
 app.innerHTML='<h1>My Progress</h1><div class="grid">'+[['Total XP',S.xp],['Level',level()],['Vocabulary learned',S.words.length],['Grammar completed',S.lessons.length+'/20'],['Quiz accuracy',(S.total?Math.round(S.right/S.total*100):0)+'%'],['Games completed',S.games],['Daily streak',streak()]].map(x=>card(x[0]+'<h2>'+x[1]+'</h2>')).join('')+'</div>'+
 card('<h3>XP 7 hari</h3><div class="chart">'+d.map(([t,v])=>`<div>${v}<i style="height:${v/max*100}px"></i>${t}</div>`).join('')+'</div>')+
 card('<h3>Daily mission & weekly challenge</h3>'+bar('XP hari ini',S.days[day()]||0,50)+bar('XP 7 hari',week(),300))+
 card('<h3>Skor terbaik (%)</h3>'+(Object.entries(S.scores).map(x=>x.join(': ')).join('<br>')||'Belum ada. Mainkan satu kuis.'))+'<h2>Achievements</h2><div class="grid">'+badges()+'</div>'+
 card('<h3>Learning history</h3>'+(S.log.join('<br>')||'Belum ada aktivitas.'))+'<p>Data hanya tersimpan di browser ini, tidak tersinkron antarperangkat.</p><button id="r">Reset Progress</button>';
 $('#r').onclick=()=>{if(confirm('Hapus semua progress? Tindakan ini tidak bisa dibatalkan.')){S=fresh();save();PAGES.progress()}}}
};
PAGES[body.dataset.page]();
