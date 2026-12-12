// Original swatches. Use independent SVG paint IDs for list and dialog.
let serial=0
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const text=(x,y,t,z,c='#232226',f='sans-serif',w=600,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" font-weight="'+w+'" font-family="'+f+'" '+extra+'>'+t+'</text>'
const dot=(x,y,r,c,stroke='none',weight=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+weight+'"/>'
const path=(d,c='none',stroke='none',weight=1,ext='')=>'<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+weight+'" '+ext+'/>'
const svg=(art,extra='')=>'<svg class="art" viewBox="0 0 360 192" aria-hidden="true" '+extra+'>'+art+'</svg>'
const white='#fff',navy='#101825',orange='#f54824',mint='#b2fbb7'
const bg=c=>rect(0,0,360,192,c)
function styleArt(id){
 let defs='',art='',seq=++serial
 function grad(stops,type='vertical'){
  const name='a'+seq+'-'+defs.length
  const contents=stops.split(' ').map((c,i,list)=>'<stop offset="'+i/(list.length-1)+'" stop-color="#'+c+'"/>').join('')
  defs+=type=='radial'?'<radialGradient id="'+name+'" cx=".34" cy=".25" r=".78">'+contents+'</radialGradient>':'<linearGradient id="'+name+'" x2="'+(type=='slant'?1:0)+'" y2="1">'+contents+'</linearGradient>'
  return 'url(#'+name+')'
 }
 const circle=(x,y,r,c)=>dot(x,y,r,'none',c)
 const mono=(x,y,s,z=9,c=navy)=>text(x,y,s,z,c,'monospace',480)
 const serif=(x,y,s,z=45,c=navy)=>text(x,y,s,z,c,'Georgia, Songti SC, serif',500)
 const bars=(x,y,c,w,n=4)=>repeat(n,i=>rect(x,y+i*9,w-i%3*7,2,c))
 const rows=(y,c)=>repeat(6,i=>rect(0,y+i*17,360,1,c))
 const star=(x,y,c,r=18)=>'<g transform="translate('+x+' '+y+') scale('+r/20+')">'+path('M0 -20Q2 -2 20 0Q2 2 0 20Q-2 2 -20 0Q-2 -2 0 -20',c)+'</g>'
 const stars=(c)=>repeat(21,i=>dot((i*109+25)%350,8+i*i%70,.45+i%2*.45,c))
 const chart='M0 141l18 -9 25 12 39 -32 20 8 32 -36 29 24 10 -19 39 9 20 -27 16 7 25 -29 26 15 34 -24 45 8'
 switch(+id.slice(1)){
 case 1: art=bg('#d8e5f2')+rect(26,24,311,220,white,15)+mono(45,52,'●   工作空间    /    概览')+rect(266,39,53,19,'#214dce',7)+text(276,52,'＋ 新建',9,white)+text(47,101,'早上好',27)+mono(48,128,'本周完成')+text(45,167,'74%',32)+repeat(12,i=>rect(164+13*i,156-5*i-i%4*8,8,20+5*i+i%4*8,i<8?'#c5cefd':'#4665ed',4));break
 case 2: art=bg('#f0efe9')+mono(20,26,'Still / 静')+mono(293,26,'INDEX ↗')+dot(180,92,37,grad('c1beb7 61615e 16181c','radial'))+serif(147,167,'静　物　集',12);break
 case 3: art=bg('#fe4c28')+mono(14,20,'Kunsthalle      10.17      11.07')+text(8,104,'Form',90,navy,'Helvetica',750)+text(226,177,'07',92,navy,'Helvetica',740)+rect(14,122,180,2,navy)+text(14,146,'形态研究展',18)+mono(14,174,'BASEL  ↗');break
 case 4: art=bg('#d2cdc4')+rect(10,10,163,172,navy,18)+rect(181,10,169,80,'#d0fa74',17)+rect(181,98,80,84,white,17)+rect(269,98,81,84,'#afa4ff',17)+repeat(7,i=>circle(93,85,54-6*i,'#bef478'))+text(26,162,'活动概览',15,white)+text(198,66,'8,420',35)+text(206,153,'☀',32)+text(294,151,'↗',33);break
 case 5: art=bg(grad('efd2b3 faead7','slant'))+rect(43,51,273,102,'#e3c5ae',50)+rect(43,43,273,102,'#fff8ec',50)+dot(94,94,37,grad('ffe6bb f2a55a','radial'))+text(153,88,'晴朗的午后',18,'#5c372e')+mono(153,111,'14:25     18°C',12,'#6c5449');break
 case 6: art=bg('#f1eadc')+mono(15,24,'VOL. 024')+serif(127,33,'城市漫游',27)+mono(302,24,'周五')+rect(14,42,332,2,navy)+serif(17,82,'沿河而行',29)+path('M15 160l27 -12 23 13 33 -35 34 10 30 -36 27 15 23 -22','none','#b23722',3)+repeat(3,i=>{let y=60+45*i;return mono(246,y+8,['01 地标','02 街巷','03 访谈'][i],12)+bars(246,y+17,'#a99f8f',91,2)});break
 case 7: art=bg('#ede2c8')+rect(277,0,16,61,'#7d3534')+mono(69,30,'第三章')+serif(69,77,'山中来信',32)+bars(69,97,'#aa9871',218,6)+mono(175,178,'48');break
 case 8: art=bg('#ebc5b8')+dot(274,96,87,'#ba7362')+serif(7,75,'ALLURE',85)+path('M140 192 Q292 144 237 55Q338 120 323 192',navy)+serif(15,145,'轮廓之外',21)+mono(16,173,'NO. 15  /  PROFILE');break
 case 9: art=bg('#192923')+repeat(8,i=>'<g transform="rotate('+45*i+' 180 64)">'+circle(180,49,23,'#d6c198')+'</g>')+serif(85,147,'MAISON',46,'#efdeb8')+mono(150,171,'ATELIER',13,'#ddbe8b');break
 case 10:art=bg('#09090a')+rect(0,19,360,152,grad('1c1b23 764132 feae54'))+dot(270,102,46,'#ffde99')+path('M0 104 Q70 76 156 117T360 96V176H0','#6b3729')+path('M0 135Q120 169 250 116Q318 100 360 79V176H0','#19171c')+dot(265,98,1.6,navy)+path('M264 99L261 113H268L266 99',navy)+serif(32,92,'远　境',34,white)+mono(34,118,'T H E   V O I D',10,white);break
 case 11:art=bg('#192435')+mono(18,27,'LATENCY   /   ms',10,'#bdcee1')+mono(18,61,'1,286.42',24,white)+rows(74,'#303e51')+path(chart,'none',mint,2)+rect(234,22,1,140,'#8598ac')+dot(233,72,4,mint)+mono(18,181,'08:00           12:00             16:00',11,white);break
 case 12:art=bg(grad('25465b 0b1624','radial'))+stars('#56bfd9')+repeat(5,i=>circle(237,98,[33,51,57,74,83][i],'#237e99'))+repeat(72,i=>'<g transform="rotate('+i*5+' 237 98)">'+rect(237,23,1,i%6?4:10,'#8ad8f9')+'</g>')+path('M181 98A56 56 0 1 1 280 134','none','#6be9fd',5)+mono(217,106,'84',30,'#cdfbff')+mono(21,32,'◎  ORBIT 02',11,'#8feaff')+text(21,102,'轨道监测',22,white)+mono(21,129,'+2.80 km/s',14,'#93e5fe')+mono(21,166,'SYS   100%',10,white);break
 case 13:art=bg('#102119')+repeat(5,i=>mono(21,39+i*28,['$ deploy --latest','✓ connected','✓ tests passed','→ online in 410 ms','~ █'][i],16,mint));break
 case 14:art=bg('#25123c')+path('M128 -5H263L75 200H-60','#43267a')+repeat(4,i=>path('M'+(295+i*14)+' 0l-170 192','none',i%2?'#ec56be':'#41def4',3))+text(25,112,'NIGHT',70,'#9d12fa','Helvetica',850)+text(21,109,'NIGHT',70,'#79f7ff','Helvetica',850)+text(211,151,'夜 行 者',19,'#ff91de');break
 case 15:art=bg(grad('486981 aab7cf e9a094','slant'))+path('M0 68Q140 183 360 79V192H0','#596487')+rect(66,39,247,115,'#dee4f45c',27)+rect(44,24,238,119,'#f6fbffac',26)+dot(99,80,31,grad('e7a09b 905692 18315c'))+text(155,78,'声景空间',19)+mono(156,102,'●  04:26')+rect(116,151,129,27,'#ffffffaa',20)+text(150,170,'◀　Ⅱ　▶',13);break
 case 16:{let c=['#1d1746','#412771','#734594','#ab64ab','#fa917c','#ffcd6c','#ffe290'];art='<g shape-rendering="crispEdges">'+bg(grad('252052 734994 f9927a fac187'))+stars('#ffdcaa')+repeat(18,i=>{let w=8*Math.round(Math.sqrt(81-(i-8.5)**2));return rect(266-w/2,45+i*4,w,4,c[6])})+
 repeat(4,j=>repeat(90,i=>{let y=4*Math.round(27+j*5.1+5*Math.sin(i*.09+j*1.8)+2*Math.cos(i*.28-j)+Math.sin(i*.9));return rect(i*4,y,4,Math.max(0,193-y),c[3-j])}))+repeat(6,i=>{let x=[12,33,42,294,323,346][i];return repeat(11,j=>rect(x-(3+j)*1.1,118+j*6-i%3*9,5+2*j,7,c[0]))})+['011101110','111111111','111111111','011111110','001111100','000111000','000010000'].map((row,i)=>repeat(9,j=>row[j]=='1'?repeat(3,k=>rect(17+22*k+j*2,18+2*i,2,2,k<2?'#ff8481':'#a76da9')):'')).join('')+mono(274,29,'LV. 04',14,white)+mono(111,174,'▶ PRESS START',15,'#ffde8f')+'</g>';break}
 case 17:art=bg('#508f85')+rect(53,31,267,146,navy)+rect(48,25,267,146,'#c0c1c3')+rect(52,29,259,23,'#302795')+mono(63,46,'FILES.EXE                −  □  ×',12,white)+rect(54,57,254,104,white)+repeat(3,i=>rect(77+i*77,84,44,27,'#f4bc45')+rect(77+i*77,78,23,6,'#ebb434')+mono(84+i*77,138,['DOC','TXT','ART'][i],13));break
 case 18: art=bg(grad('d9b7ff bcecff f5b2e6','slant'))+star(54,121,white,32)+star(260,39,white,22)+star(304,97,white)+text(58,130,'2000',96,grad('435082 d0ebff ffffff 453e74 e5eaff'),'Georgia',800,'font-style="italic"');break
 case 19:art=bg(grad('200c46 761963 ff7781'))+stars(white)+dot(180,79,58,grad('ffe384 ff6540 fe22a5'))+repeat(6,i=>rect(112,79+i*8,136,1+i*.75,'#90245f'))+rect(0,124,360,68,'#371355')+repeat(25,i=>path('M'+(i*16-12)+' 124l'+(i-12)*55+' 80','none','#ff63c7'))+repeat(6,i=>rect(0,124+i*i*2.4,360,1,'#f57eca'));break
 case 20:art=bg('#ffcc58')+repeat(20,i=>path('M'+(248+7*i)+' 0l-40 192','none','#fe6243',3))+text(11,102,'PRINT',86,'#ed563d')+text(8,98,'PRINT',86,navy)+mono(14,168,'CITY FAIR      04 / 13',14);break
 case 21:art=bg('#ede2cf')+rect(206,0,154,86,'#feab14')+dot(262,115,71,'#df391f')+path('M168 36L63 192H168','#194ea4')+text(25,59,'bau',42)+repeat(4,i=>rect(172+i*7,0,4,192,navy));break
 case 22:art=bg('#dafe57')+rect(88,62,196,81,navy)+rect(78,51,196,81,navy)+rect(82,55,188,73,'#c098ff')+text(110,106,'HELLO ↗',32);break
 case 23:art=bg('#ffcfc6')+dot(75,46,57,'#7970f5')+path('M255 26l83 122 -147 -5','#fca72a')+repeat(35,i=>dot(242+i%7*11,31+Math.floor(i/7)*11,2,navy))+path('M-7 154q20 -41 41 0t41 0t41 0t41 0','none',navy,7)+text(101,112,'玩乐日',40);break
 case 24:art=bg(navy)+repeat(3,i=>text(3-i*6,52+i*68,'MOTION',85,i==1?'#dbff44':'none','Helvetica',860,'stroke="#dbff44"'));break
 case 25:art=bg('#ddd6ba')+dot(248,75,41,'#ff9563')+['M0 192L149 32 120 192','M149 32L120 192 279 192','M182 192L313 79 286 192','M313 79L286 192H394'].map((d,i)=>path(d,['#457f7b','#293f56','#3d6267','#132838'][i])).join('')+path('M149 32L107 77L143 65L180 70','#f7f4df');break
 case 26:art=bg('#efeee6')+dot(129,68,18,'#bf482a')+repeat(4,i=>path('M0 192'+repeat(55,j=>'L'+j*7+' '+(120+i*20-Math.abs(Math.cos(j*.15+i)*Math.sin(j*.08+2*i))*56+Math.sin(j*14+i)*4))+'V192',grad(['aabab7 e5e6df','76908e d0ddda','41565a 8faeaa','263736 4a675f'][i])))+serif(302,42,'山',23)+serif(302,70,'隐',23)+rect(307,80,13,13,'#bc4528');break
 case 27:art=bg('#f1dfb7')+dot(280,51,29,'#d58055')+path('M0 143Q220 -32 360 123V192H0','#acb38a')+path('M0 119Q57 187 360 96V192H0','#456453')+serif(26,65,'野地手记',30);break
 case 28:art=bg('#e4daaf')+'<g transform="rotate(-8 115 100)">'+rect(51,26,128,139,white)+rect(58,32,114,100,'#84b6eb')+dot(126,78,29,'#ffc345')+rect(74,16,70,21,'#f8be79cb')+'</g>'+text(217,105,'周末！',30,navy,'Kaiti SC, serif')+path('M199 121q94 -18 111 -8l-40 8','none','#b94728',4);break
 case 29:art=bg('#f0daec')+repeat(3,i=>dot(89+i*87,106,55,'#d2accc')+dot(84+i*87,96,54,grad(['fff4c5 fcb84b af6042','fee8e9 ef8397 c54375','daf0ff 9b99fa 5e59a4'][i],'radial'))+star(75+i*87,83,'#fff7ec',18));break
 case 30:art=bg(grad('e3e2d9 b1afa9'))+repeat(41,i=>'<g transform="rotate('+(i-20)*7+' 105 99)">'+rect(104,24,1.4,i%5==0?9:4,navy)+'</g>')+dot(105,108,57,'#9a9994')+dot(105,99,55,grad('fffefa dfdeda 777a7e','slant'))+path('M110 87l11 -30','none',navy,3)+mono(210,47,'STEREO   02')+rect(210,63,111,47,navy,5)+mono(225,94,'98.4',22,'#ffc955')+dot(221,144,10,orange)+repeat(9,i=>rect(253+i*8,135,3,20,navy,3));break
 }
 return svg('<defs>'+defs+'</defs>'+art)
}
