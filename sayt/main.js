const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,HX=170,HY=164,HW=1710,HH=1716;
/* xonalar: uy rasmida teshik (px), katta suratda diqqat markazi (keng va tor ekran), tomchi tegadigan joy, telefonda [yaqinlashtirish, x, y] */
const RM=[['site',222,1432,734,1827,.5,.46,.5,[.46,.52]],['shop',1306,1432,1822,1827,.4,.6,.3,[.5,.5]],['fest',1306,568,1822,956,.5,.62,.72,[.5,.6],[.15,.704,.95]],['app',1306,999,1822,1396,.54,.5,.62,[.52,.5]],['crm',772,999,1279,1396,.5,.5,.44,[.5,.36],[.12,.444,.9]],['bot',772,1432,1279,1827,.5,.5,.5,[.505,.5]],['auto',222,999,734,1396,.62,.55,.72,[.735,.44]],['ai',222,568,734,956,.66,.62,.74,[.78,.58],[.2,.847,.96]],['reels',772,568,1279,956,.5,.55,.52,[.3,.52]],['mobil',230,300,950,512,.5,.26,.5,[.4,.5],[.2,.55,.75]]];
/* 0..8 shisha xonalar, 9 tom ustidagi terrasa. ORD: ro'yxat va pastki qatordagi tartib */
const TOM=9,ORD=[0,1,TOM,2,3,4,5,6,7,8],yon=(i,k)=>ORD[(ORD.indexOf(i)+k+ORD.length)%ORD.length];
const CL=RM.map(r=>[(r[1]-HX)/HW,(r[2]-HY)/HH,(r[3]-HX)/HW,(r[4]-HY)/HH]);
const D=[['Veb-sayt va landing','Vitrinangiz kechasi ham ochiq turadi. Tez ochiladi, telefonda qulay, Google’da topiladi.',['Arizalar Telegram’ga keladi','O‘zbek va rus tillarida','Matnni o‘zingiz o‘zgartirasiz']],
 ['Onlayn do‘kon','Katalog, savat va buyurtma. Yangi mahsulotni telefoningizdan o‘zingiz qo‘shasiz.',['O‘lcham, rang va narxlar','Buyurtma Telegram’ga keladi','Mahsulot qo‘shadigan panel']],
 ['Taklifnoma va tadbir sayti','To‘y, tug‘ilgan kun yoki konferensiya uchun havola. Mehmonlarga bitta xabar bilan yuborasiz.',['Orqaga sanash va xarita','Mehmon kelishini tasdiqlaydi','Musiqa va suratlar']],
 ['Veb-ilova va platforma','Foydalanuvchilar kirib ishlaydigan tizim: o‘quv platformasi, shaxsiy kabinet, bron tizimi.',['Har rolga alohida kabinet','Mashq, natija va davomat','To‘lovlar hisobi']],
 ['CRM va admin panel','Doskadagi qog‘ozlar o‘rniga bitta oyna: kim yozdi, nima so‘radi, kim javob berdi, qancha to‘ladi.',['Mijozlar va buyurtmalar','Xodimlarga alohida ruxsat','Kunlik va oylik hisobot']],
 ['Telegram bot','Qabulxonada doim navbatchi bor. Bot buyurtma oladi, javob beradi va eslatib turadi.',['Buyurtma, bron va so‘rovnoma','Avtomatik eslatmalar','Sayt va CRM bilan ulanadi']],
 ['Avtomatlashtirish','Har kuni qo‘lda qilinadigan ishni dastur bajaradi: ro‘yxatdan hujjat, hujjatdan hisobot.',['Shartnoma va arizalar Word’da','Excel, sayt va bot orasida almashish','Rejali hisobot va xabarlar']],
 ['AI yordamchi','Sizning narxlar, qoidalar va hujjatlaringizni o‘qib chiqqan yordamchi. Mijozga ham, xodimga ham javob beradi.',['Faqat sizning ma’lumotingizdan','Javob manbasini ko‘rsatadi','Bilmasa, odamga ulaydi']],
 ['Reels va motion video','Instagram va YouTube uchun qisqa videolar. Suratga tushish shart emas.',['Ssenariy, ovoz va montaj','Subtitr va muqova','Mahsulot yoki xizmat reklamasi']],
 ['Mobil ilova','iPhone va Android uchun ilova. Mijozning telefonida turadi, bir bosishda ochiladi, yangilikni o‘zi eslatadi.',['App Store va Google Play’ga joylaymiz','Push bildirishnomalar','Sayt va CRM bilan bitta baza']]];

/* ---------- 1-bosqich: sahna (osmon, suv, uy, xonalar) ---------- */
const VS=`#version 300 es
in vec2 a;out vec2 s;void main(){s=a*.5+.5;gl_Position=vec4(a,0,1);}`;
const NO=`float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sq(float x){return x*x;}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float rr(vec2 p,vec2 b,float r){r=min(r,min(b.x,b.y));vec2 q=abs(p)-b+r;vec2 m=max(q,0.);return pow(pow(m.x,2.3)+pow(m.y,2.3),1./2.3)+min(max(q.x,q.y),0.)-r;}`;
/* F = uysiz toza dengiz; D = yamoqlar (tepada tom ustidagi asl osmon, pastda uyning suvdagi aksi). I = (uy ko'tarilishi 0..1, suv pardasi qayergacha oqib tushgani, to'lqin kuchi) */
const FS=`#version 300 es
precision highp float;uniform sampler2D F,H,Z,D,XA,ZA,XB,ZB;uniform vec2 R,E;uniform vec4 I;uniform float t,L[10];uniform vec4 U,V,C[10],S[10],RA,RB,PA,PB,QA,QB,W[5];in vec2 s;out vec4 o;
${NO}
const vec2 HS=vec2(${HW}.,${HH}.);float BY,LP;
vec3 pl(vec2 uv){vec3 c=texture(F,uv).rgb;vec2 q=uv*vec2(2880.,1700.)-vec2(1040.,0.);float ex=smoothstep(4.,44.,q.x)*smoothstep(1020.,980.,q.x);
 if(ex>0.&&I.x>.003){if(q.y>1276.)c=mix(c,textureLod(D,vec2(q.x/1024.,(q.y-1020.)/680.),LP).rgb,ex*smoothstep(1280.,1292.,q.y)*smoothstep(0.,.3,I.x*1.35-.05-(q.y-1290.)/410.));
  else if(q.y>346.&&q.y<600.&&I.x>.965)c=mix(c,textureLod(D,vec2(q.x/1024.,(q.y-344.)/680.),LP).rgb,ex*smoothstep(348.,392.,q.y)*smoothstep(598.,566.,q.y)*smoothstep(.965,1.,I.x));}
 return c;}
vec3 env(vec2 uv,vec2 sz,float h0,vec2 p){
 float y=(uv.y-h0)*sz.y;vec3 r_;
 if(y<0.){float a=t/46.,A=clamp(-y/(R.y*.35),0.,1.)*30.;float f1=fract(a),f2=fract(a+.5);vec2 g=vec2(1.,-.12)*A/sz;float w=abs(f1*2.-1.);w=w*w*(3.-2.*w);
  r_=mix(pl(uv+g*(f1-.5)),pl(uv+g*(f2-.5)),w);}
 else{ float z=y/(R.y*.55),k=1./(z+.07);vec2 q=vec2((p.x-R.x*.5)*k*.0125,k*8.);
 float a=ns(q+vec2(t*.16,t*.62)),b=ns(q*2.3+vec2(-t*.21,t*1.02)+9.),gl=0.;
 vec2 d=vec2(a-.5,(b-.5)*.5)*vec2(19.,13.)*pow(z,.72);
 {float hc=U.x+U.z*.5,q2=max(abs(p.x-hc)-U.z*.5,0.),yb=p.y-BY;
  if(yb>-2.)d.y+=sin(yb*.5-t*2.3)*exp(-yb*.055)*1.5*smoothstep(40.,0.,q2)*smoothstep(.9,1.,I.x);
  if(I.z>.003){float e=length(vec2(q2,yb*(yb>0.?2.3:5.))),v=sin(e*.085-t*8.)*exp(-e*.0062)*I.z*smoothstep(0.,90.,y+30.);d+=vec2(p.x<hc?-.45:.45,1.)*v*(2.4+3.4*a);gl+=max(v,0.)*.08*a*1.6;}}
 for(int i=0;i<5;i++){vec4 w=W[i];if(w.w<.01)continue;vec2 m=(p-w.xy)*vec2(1.,2.5);float r=length(m),e=r-w.z*150.;float v=sin(e*.17)*exp(-abs(e)*.034)*w.w*exp(-w.z*1.5);d+=m/(r+1.)*v*vec2(9.,4.);gl+=max(v,0.)*.1;}
 vec3 c=pl(uv+d/sz);float sp=smoothstep(.6,.86,a)*smoothstep(.55,.9,b)*smoothstep(.02,.3,z);
 r_=c+sp*vec3(.2,.165,.15)+gl;}
 return r_;}
vec2 march(sampler2D Q,vec2 u,vec2 e,vec4 r,float n){float d=textureLod(Q,u,0.).r,pd=d,l=0.,pl=0.,sp=1./n;for(int i=0;i<28;i++){if(l>=d)break;pd=d;pl=l;l+=sp;d=textureLod(Q,clamp(u+e*l,r.xy,r.zw),0.).r;}
 float a=clamp((pd-pl)/max(1e-4,(pd-pl)+(l-d)),0.,1.);return clamp(u+e*mix(pl,l,a),r.xy,r.zw);}
vec3 room(vec2 u,int i,float wet,vec2 gx,vec2 gy){vec4 q=C[i],st=S[i];vec2 sp=q.zw-q.xy,w=(u-q.xy)/sp,a=sp*HS;vec2 to=(w-st.xy)*a/a.x;float an=atan(to.y,to.x),d=length(to)*(1.+.05*sin(an*2.+st.x*9.)+.03*sin(an*5.+st.y*20.)),r=st.z*1.6-.1,e=d-r;
 float on=step(.001,st.z),b=exp(-sq(e/.03))*on*L[i];vec2 p=u-to/(d+1e-3)*b*.013;
 p=march(Z,p,-E*.0125,q+vec4(.0008,.0008,-.0008,-.0008),26.);
 float m=smoothstep(.02,-.02,e)*on,lv=L[i]*(1.-m);vec3 c=textureGrad(H,p,gx,gy).rgb;
 if(lv>.004){vec3 di=textureLod(H,p,1.3).rgb;di=mix(vec3(dot(di,vec3(.3,.59,.11))),di,.7);di*=di*vec3(.42,.42,.46)+vec3(.13,.15,.2);float k=hs(vec2(float(i),3.));vec2 ru=vec2(.37-u.x*.3+k*.05-E.x*.016,.03+u.y*.44+k*.02+E.y*.012);vec3 rf=textureLod(F,ru,1.6).rgb;rf=pow(rf,vec3(2.1))*vec3(1.05,1.02,1.);
  float dg=smoothstep(.1,.0,abs(w.x*.62+w.y*.5-.42-k*.22-E.x*.06))*.12+smoothstep(.03,.0,abs(w.x*.62+w.y*.5-.62-k*.22-E.x*.06))*.09;c=mix(c,di+rf*(.25+.22*(1.-w.y)+dg),lv);}
 if(wet>.01){float a0=hs(gl_FragCoord.xy)*6.283;vec3 f=vec3(0.);for(int j=0;j<6;j++){float an2=a0+float(j)*1.047;f+=textureLod(H,p+vec2(cos(an2),sin(an2))*(j%2==0?.011:.0055)*wet,1.6+2.*wet).rgb;}f=mix(f/6.,vec3(1.,.985,.972),.3*wet);c=mix(c,f,smoothstep(0.,.4,wet));}
 c+=b*vec3(.36,.33,.31);return c*(1.+st.w*vec3(.34,.26,.14));}
vec4 house(vec2 u,vec2 gx,vec2 gy){float wt=0.,hi=0.;
 if(I.y<1.45){float n1=ns(vec2(u.x*8.,2.)),n2=ns(vec2(u.x*21.,7.)),ir=.2*n1*n1+.07*n2*n2,z=u.y+ir-I.y;wt=smoothstep(-.02,.055,z);vec2 q=u*vec2(26.,6.);
  u+=vec2(ns(q+vec2(0.,-t*1.9))-.5,(ns(q*.8+vec2(4.,-t*2.5))-.5)*1.8)*.013*wt;hi=pow(ns(u*vec2(48.,4.)+vec2(0.,-t*2.9)),4.)*.42*wt+exp(-sq((z-.004)/.011))*.13;hi*=smoothstep(.15,.23,u.y);wt*=mix(.45,1.,smoothstep(.15,.23,u.y));}
 vec2 r=u*HS+vec2(${HX}.,${HY}.);if(r.y<500.&&r.y>290.){float a=smoothstep(236.,266.,r.x)*smoothstep(545.,515.,r.x)+smoothstep(1440.,1470.,r.x)*smoothstep(1815.,1790.,r.x)+smoothstep(795.,815.,r.x)*smoothstep(930.,910.,r.x);u.x+=a*smoothstep(478.,345.,r.y)*(sin(t*1.5+r.x*.018)+.55*sin(t*2.6+r.x*.05))*3.6/HS.x;}
 vec4 f=textureGrad(H,u,gx,gy);int id=-1;float cd=9.;
 for(int i=0;i<9;i++){vec4 q=C[i];float d=rr((u-(q.xy+q.zw)*.5)*HS,(q.zw-q.xy)*.5*HS,52.);if(d<cd){cd=d;id=i;}}
 float px=max(length(gx*HS),1.),k=smoothstep(px,-px,cd);
 float g=dot(f.rgb,vec3(.33)),fr=(1.-k)*f.a*step(.21,u.y);
 float sw=exp(-sq((u.x+u.y*.55-.78-E.x*.75-sin(t*.23)*.35)*3.6));f.rgb+=fr*(sw*(.1+.42*g*g)+(ns(u*vec2(26.,60.)+vec2(t*.5,-t*.35))-.5)*.13*smoothstep(.45,1.,u.y));
 if(k>0.)f.rgb=mix(f.rgb,room(u,id,wt,gx,gy),k);
 f.rgb+=hi*f.a;return f;}
vec4 lay(sampler2D X,sampler2D Q,vec4 r,vec4 q,vec4 h,vec2 p){vec2 b=r.zw*.5,m=p-r.xy-b;float d=min(rr(m,b,q.x),4.);
 float ar=r.z/r.w,ia=4./3.;vec2 sc=(ar>ia?vec2(1.,ia/ar):vec2(ar/ia,1.))*.955*(1.-h.y);
 float bz=mix(10.,30.,clamp(r.z/500.,0.,1.)),x=clamp(-d/bz,0.,1.),rim=h.z;vec2 n=normalize(vec2(rr(m+vec2(1,0),b,q.x)-rr(m-vec2(1,0),b,q.x),rr(m+vec2(0,1),b,q.x)-rr(m-vec2(0,1),b,q.x))+1e-5);
 vec2 pp=p-n*pow(1.-x,2.4)*bz*1.25*rim;vec2 w=(pp-r.xy)/r.zw,uv=(1.-sc)*q.zw+w*sc;vec3 c;
 vec2 gx=dFdx(uv),gy=dFdy(uv);
 if(h.x>.001){vec2 v=march(Q,uv,-E*vec2(.0115,.0095),vec4(.001,.001,.999,.999),28.);c=textureGrad(X,v,gx,gy).rgb;}
 if(h.x<.999){vec4 z=C[int(h.w)];vec2 y=z.xy+clamp(uv,.004,.996)*(z.zw-z.xy);vec4 k=textureLod(H,y,0.);vec3 e=k.rgb+(1.-k.a)*vec3(.95,.87,.85);c=mix(e,c,h.x);}
 vec2 l=normalize(vec2(-.5,-.86));float a=dot(n,l);
 c=mix(c,mix(vec3(dot(c,vec3(.33))),c,1.1)*(.9+.1*x),rim*(1.-x));c+=rim*(exp(-sq((-d-1.1)/.9))*(.12+.85*sq(abs(a)))+exp(d*.12)*(max(a,0.)*.24+.05));
 return vec4(c,smoothstep(.7,-.7,d)*q.y);}
void main(){vec2 p=vec2(s.x*R.x,(1.-s.y)*R.y);vec3 c;
 vec2 zz=V.xy+(p-V.xy)/V.z,u=(zz-U.xy)/U.zw,h4=u*HS+vec2(${HX}.,${HY}.),m=(h4*.5+vec2(1042.,359.))/vec2(2880.,1700.),gx=dFdx(u),gy=dFdy(u);BY=U.y+${((1861-HY)/HH).toFixed(5)}*U.w;
 LP=max(0.,log2(length(dFdx(m*vec2(2880.,1700.)))));
 c=env(m+vec2(E.x*.0022*(1.-I.x),0.),vec2(2880.,1700.)*(U.z*V.z/855.),(867.5+m.x*2880.*.0047)/1700.,zz);
 if(I.x>.001){vec2 uh=vec2(u.x,u.y-(1.-I.x)*1.01);float wl=BY+(ns(vec2(zz.x*.024,t*1.8))-.5)*11.*I.z+smoothstep(.92,1.,I.x)*13.;
  if(uh.x>0.&&uh.x<1.&&uh.y>0.&&uh.y<1.){vec4 h=house(uh,gx,gy);if(I.x<.9995)h*=smoothstep(1.4,-1.4,zz.y-wl);c=h.rgb+c*(1.-h.a);}
  if(I.z>.003){float f=zz.y-min(wl,BY+3.),n=ns(vec2(zz.x*.1-t*.6,t*2.4))*.6+ns(vec2(zz.x*.33,t*4.+5.))*.4;c=mix(c,vec3(1.,.985,.972),smoothstep(-26.,6.,zz.x-U.x)*smoothstep(-26.,6.,U.x+U.z-zz.x)*I.z*smoothstep(0.,.06,I.x)*smoothstep(.36,.78,n)*exp(-abs(f-1.5)*.17)*.82);}}
 if(PA.y>.002){float d=rr(p-RA.xy-RA.zw*.5-vec2(0.,14.),RA.zw*.5,PA.x);c*=1.-.3*exp(-max(d,0.)*.045)*QA.z;vec4 l=lay(XA,ZA,RA,PA,QA,p);c=mix(c,l.rgb,l.a);}
 if(PB.y>.002){float d=rr(p-RB.xy-RB.zw*.5-vec2(0.,14.),RB.zw*.5,PB.x);c*=1.-.3*exp(-max(d,0.)*.045)*QB.z;vec4 l=lay(XB,ZB,RB,PB,QB,p);c=mix(c,l.rgb,l.a);}
 o=vec4(c,1.);}`;

/* ---------- 2-bosqich: shisha. Snell qonuni bo'yicha sinish, rang ajralishi, qirra yaltirashi, tomchilar qo'shilishi ---------- */
const GS=`#version 300 es
precision highp float;uniform sampler2D B;uniform vec2 R,E;uniform float t,K;uniform int N;uniform vec4 G[12],P[12],Q[12];uniform float M[12];in vec2 s;out vec4 o;
${NO}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float one(vec2 p,int i){return rr(p-G[i].xy,G[i].zw,P[i].x);}
float map(vec2 p){float g=1e4,d=1e4;for(int i=0;i<N;i++){if(Q[i].z<.01)continue;float e=one(p,i);if(Q[i].w>.5)g=smin(g,e,22.);else d=min(d,e);}return min(d,g);}
vec3 bl(vec2 p,float f){vec2 u=vec2(p.x,R.y-p.y)/R;if(f<.03)return textureLod(B,u,0.).rgb;float r=f*17.,l=f*3.+K;vec3 c=textureLod(B,u,l).rgb*1.4;for(int i=0;i<8;i++){float a=float(i)*.7854+.3;vec2 v=vec2(cos(a),sin(a))*r*(i%2==0?1.:.55);c+=textureLod(B,u+vec2(v.x,-v.y)/R,l).rgb;}return c/9.4;}
float bend(float th,float ior){return tan(th-asin(sin(th)/ior));}
void main(){vec2 p=vec2(s.x*R.x,(1.-s.y)*R.y);vec3 c=textureLod(B,s,0.).rgb;if(N==0){o=vec4(c,1);return;}
 float d=map(p),va=0.,ws=0.;vec4 pp=vec4(0),qq=vec4(0);vec2 ct=vec2(0);float mg=0.,rs=0.;
 if(d>46.){o=vec4(c,1);return;}
 for(int i=0;i<N;i++){if(Q[i].z<.01)continue;float e=one(p,i),w=exp(-max(e+1.,0.)*.2)*exp(-max(e,-6.)*.12);ws+=w;pp+=P[i]*w;qq+=Q[i]*w;mg+=M[i]*w;ct+=G[i].xy*w;rs+=min(G[i].z,G[i].w)*w;}
 pp/=ws;qq/=ws;mg/=ws;ct/=ws;rs/=ws;va=qq.z;
 float sh=map(p-vec2(0.,8.));c*=1.-(.2*exp(-max(sh,0.)*.085)+.1*exp(-max(sh,0.)*.3))*va*smoothstep(-1.,1.,d);
 c+=vec3(1.,.93,.86)*(.09+.1*mg)*va*exp(-sq((map(p-vec2(0.,15.))+7.)/6.))*smoothstep(0.,2.,d);
 if(d<1.2){vec2 n=normalize(vec2(map(p+vec2(1,0))-map(p-vec2(1,0)),map(p+vec2(0,1))-map(p-vec2(0,1)))+1e-5);
  float bz=pp.y,x=clamp(-d/bz,.0,1.),u=1.-x,h=pow(max(1.-pow(u,2.7),0.),1./2.7),sl=min(pow(u,1.7)*pow(max(1.-pow(u,2.7),1e-3),-.63),7.),th=atan(sl),T=pp.z*(.4+.6*h);
  vec2 q=mix(p,ct+(p-ct)*.55,mg);
  vec3 g;vec3 bn=vec3(bend(th,1.43),bend(th,1.5),bend(th,1.58))*T;
  if(pp.w<.03)g=vec3(bl(q-n*bn.x,0.).r,bl(q-n*bn.y,0.).g,bl(q-n*bn.z,0.).b);else{vec3 a=bl(q-n*bn.x,pp.w),b=bl(q-n*bn.z,pp.w);g=vec3(a.r,(a.g+b.g)*.5,b.b);}
  float l=dot(g,vec3(.3,.59,.11));g=mix(vec3(l),g,1.25);g=mix(g,vec3(1.,.992,.985),qq.x);g=mix(g,g*.17+vec3(.036,.026,.022),qq.y);
  float F=pow(clamp(1.-cos(th),0.,1.),2.6);vec3 ev=textureLod(B,vec2(p.x+n.x*70.,R.y-p.y-n.y*70.)/R,5.+K).rgb*1.12+.08;g=mix(g,ev,F*.4);
  vec2 Ld=normalize(vec2(-.5+E.x*.25,-.86));float a=dot(n,Ld),ed=-d,sd=.62+.38*dot(normalize(p-ct+1e-3),Ld)*sign(a);
  g*=1.-(.15+.3*mg)*exp(-sq((ed-2.6-mg*.6)/2.2))*(1.-max(a,0.)*.65);
  float ln=exp(-sq((ed-.85)/.72));
  g+=ln*(pow(max(a,0.),1.7)*1.05*sd+pow(max(-a,0.),2.4)*.8*sd+.07)*(1.-qq.y*.2);
  g+=exp(-ed*.2)*max(a,0.)*.17+exp(-ed*.09)*max(-a,0.)*.15*vec3(1.,.94,.88)*(1.-qq.y*.35);
  if(mg>.02){vec2 k=(p-ct)/max(rs,1.);float hl=smoothstep(.2,.1,length((k-vec2(-.36,-.5))*mat2(.88,-.47,.47,.88)*vec2(.62,1.5)));g+=hl*.9*mg;g+=smoothstep(.085,.03,length(k-vec2(.44,.5)))*.45*mg;g+=exp(-sq((length(k-vec2(.1,.14))-.7)/.11))*max(dot(normalize(k+1e-4),vec2(.6,.8)),0.)*.3*mg*vec3(1.,.95,.88);}
  c=mix(c,g,smoothstep(.7,-.7,d)*va);}
 o=vec4(c+(hs(p+fract(t))-.5)/255.,1);}`;

const root=document.documentElement,cv=$('#cv'),pin=$('#pin'),uy=$('#uy'),more=$('.more'),el={isl:$('#isl'),ntf:$('#ntf'),rc:$('#rc'),dock:$('#dock'),go:$('#go'),inn:$('#in'),bk:$('#bk'),h1:$('.pin h1'),ld:$('.ld'),ac:$('.ac'),nav:$('.nav .cg')};
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
const pic=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});
const fail=()=>root.classList.add('nogl');
const px=gl&&gl.getExtension('KHR_parallel_shader_compile');
const prog=fs=>{const P=gl.createProgram(),sh=[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]].map(([y,c])=>{const s=gl.createShader(y);gl.shaderSource(s,c);gl.compileShader(s);gl.attachShader(P,s);return s});gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);const m={};return{P,sh,u:n=>n in m?m[n]:(m[n]=gl.getUniformLocation(P,n))}};
const ready=async o=>{if(px)while(!gl.getProgramParameter(o.P,px.COMPLETION_STATUS_KHR)&&!gl.isContextLost())await new Promise(r=>setTimeout(r,16));if(!gl.getProgramParameter(o.P,gl.LINK_STATUS))throw Error(o.sh.map(x=>gl.getShaderInfoLog(x)).join(' ')||gl.getProgramInfoLog(o.P)||'link')};
const ax=gl&&gl.getExtension('EXT_texture_filter_anisotropic');
const fit=im=>{const w=im.naturalWidth,h=im.naturalHeight,k=innerWidth<700?Math.min(1,1400/Math.max(w,h)):1;if(k===1)return im;const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return c};
const tex=(src,o={})=>{const im=fit(src),x=gl.createTexture();gl.activeTexture(gl.TEXTURE9);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.pm);gl.texImage2D(gl.TEXTURE_2D,0,o.f||gl.RGBA,o.f?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,im);const w=o.mr?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(ax)gl.texParameterf(gl.TEXTURE_2D,ax.TEXTURE_MAX_ANISOTROPY_EXT,4);return x};
const T={},RT=RM.map(()=>null),HI=RM.map(()=>0),LM=RM.map(()=>null);let P1,P2,FB,FT,vw=1,vh=1,Qk=1,U=[0,0,1,1];
const size=()=>{vw=cv.clientWidth;vh=cv.clientHeight;const dpr=Math.min(2,Math.min(devicePixelRatio||1,vw<600?2:1.5)*Qk,Math.sqrt(5.2e6/(vw*vh)));cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,FT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cv.width,cv.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,FB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,FT,0)};
/* GPU o'lchovi: kuchli kartada 1.6 barobar zich chiziladi, sekinida siyraklashadi; keyin ham kuzatib boradi */
const probe=()=>{const b=new Uint8Array(4),f=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b)};let m=1e3;for(let i=0;i<4;i++){const a=performance.now();tick(tm+.001,.001);f();if(i)m=Math.min(m,performance.now()-a)}const q=clamp(Math.sqrt(5.5/(m*2)),.56,1.6);if(Math.abs(q-1)>.08){Qk=q;size();tick(tm+.001,.001)}};
let fa=0,fn=0,bad=0,meter=false;const pace=dt=>{if(!meter||dt>.25)return;fa+=dt;if(++fn<45)return;const m=fa/fn;fa=fn=0;bad=m>.0245?bad+1:0;if(bad>1&&Qk>.56){Qk*=.84;bad=0;size()}};
/* suratning yorug'lik xaritasi: qorong'i xonada shisha ham, yozuv ham moslashadi */
const lumMap=im=>{const c=document.createElement('canvas');c.width=48;c.height=36;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,48,36);const d=x.getImageData(0,0,48,36).data;return Float32Array.from({length:1728},(_,i)=>(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255)};
const foc=i=>{const r=RM[i],n=vw/innerHeight<.85;return n&&r[9]?[r[9][1],r[9][2],r[9][0]]:[n?r[7]:r[5],r[6],0]};
const lum=(i,r)=>{const m=LM[i],ih=innerHeight,ar=vw/ih,ia=4/3,[fx,fy,zm]=foc(i),sx=(ar>ia?1:ar/ia)*.955*(1-zm),sy=(ar>ia?ia/ar:1)*.955*(1-zm);if(!m)return .8;let s=0,n=0;for(let a=.08;a<1;a+=.12)for(let b=.2;b<1;b+=.3){const u=(1-sx)*fx+(r.left+r.width*a)/vw*sx,v=(1-sy)*fy+(r.top+r.height*b)/ih*sy;s+=m[clamp(Math.floor(v*36),0,35)*48+clamp(Math.floor(u*48),0,47)];n++}return s/n};
const want=async i=>{if(RT[i])return;RT[i]=1;try{const[a,b]=await Promise.all([pic('img/x-'+RM[i][0]+'.webp'),pic('img/z-'+RM[i][0]+'.webp')]);await(a.decode?a.decode().catch(()=>{}):0);LM[i]=lumMap(a);RT[i]={x:tex(a),z:tex(b,{f:gl.R8})}}catch(e){RT[i]=null}};

/* ---------- ko'rsatkich, to'lqinlar ---------- */
let mx=0,my=0,ex=0,ey=0,qx=0,qy=0,mouse=false;const rip=[...Array(5)].map(()=>({x:0,y:0,a:9,k:0}));let ri=0,lx=0,ly=0;
const drip=(x,y,k)=>{rip[ri]={x,y,a:0,k};ri=(ri+1)%5};
addEventListener('pointermove',e=>{qx=e.clientX;qy=e.clientY;mouse=e.pointerType==='mouse';mx=(qx/innerWidth-.5)*2;my=(qy/innerHeight-.5)*2;if(Math.hypot(qx-lx,qy-ly)>90){lx=qx;ly=qy;drip(lx,ly,.55)}},{passive:true});
addEventListener('pointerdown',e=>drip(e.clientX,e.clientY,1),{passive:true});

/* ---------- holat ----------
   Sahifa oddiy aylanadi: pastga tushganda uy suvga cho'kadi, o'rniga bo'limlar chiqadi. Xona faqat bosilganda ochiladi va aylantirish bilan yopiladi. */
let cur=0,mode=0,hov=-1,y0=0,ctx='uy';const spr=(s,to,k,c,dt)=>{const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){s.v+=((to-s.x)*k-s.v*c)*h;s.x+=s.v*h}};
const LA={i:0,o:{x:0,v:0},w:0,d:0,s:null},LB={i:0,o:{x:0,v:0},w:0,d:0,s:null};
const cell=i=>{const c=CL[i];return[U[0]+c[0]*U[2],U[1]+c[1]*U[3],(c[2]-c[0])*U[2],(c[3]-c[1])*U[3]]};
const top0=()=>pin.parentNode.offsetTop,go=y=>scrollTo({top:y,behavior:calm?'auto':'smooth'});
const DK=[];let txt=-1;const text=i=>{const n=el.rc.firstElementChild,d=D[i];DK.forEach((b,j)=>{if(j===i){b.setAttribute('aria-current','true');if(el.dock.scrollWidth>el.dock.clientWidth+4)el.dock.scrollTo({left:b.offsetLeft-el.dock.clientWidth/2+27,behavior:'smooth'})}else b.removeAttribute('aria-current')});if(txt===i)return;txt=i;
 const put=()=>{const e=D[txt];n.innerHTML='<h2>'+e[0]+'</h2><p>'+e[1]+'</p><ul>'+e[2].map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="nx"><a class="bt dk" href="#narxlar">Narxlar</a><a class="bt lt" href="#ishlar">Loyihalar</a></div>';n.style.opacity=1;n.style.transform=''};if(!n.innerHTML||calm||!mode||LB.o.x<.3)put();else{n.style.opacity=0;n.style.transform='translateY(6px)';setTimeout(put,190)}};
const thumb=i=>DK[i],home=i=>ctx==='uy'?null:ctx(i);
const pick=i=>{want(i);want(yon(i,1));if(i===LB.i&&LB.w)return;if(LB.o.x>.02){Object.assign(LA,{i:LB.i,o:{x:LB.o.x,v:LB.o.v},w:0,d:0,s:ctx==='uy'?null:thumb(LB.i)});LB.o={x:0,v:0};LB.d=.14}cur=i;LB.i=i;LB.w=1;LB.s=ctx==='uy'?null:thumb(i);sel(i);text(i)};
const openRoom=(i,from)=>{ctx=from||'uy';y0=scrollY;LB.o={x:0,v:0};LA.o.x=0;LB.d=0;mode=1;rch.x=0;pick(i);LB.s=home(i);root.classList.add('ichkari');if(self===top)try{history.scrollRestoration='manual';history.pushState({xona:1},'')}catch(e){}};
const shut=back=>{if(!mode)return;mode=0;LB.w=0;LB.s=home(LB.i);root.classList.remove('ichkari');if(!back&&self===top&&history.state&&history.state.xona)try{history.back()}catch(e){}};
addEventListener('popstate',()=>{shut(true);setTimeout(()=>history.scrollRestoration='auto',60)});
RM.forEach((r,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',D[i][0]+': xonaga kirish');const c=CL[i];b.style.cssText='left:'+c[0]*100+'%;top:'+c[1]*100+'%;width:'+(c[2]-c[0])*100+'%;height:'+(c[3]-c[1])*100+'%';b.onclick=()=>openRoom(i);const on=()=>{hov=i;fix=D[i][0];put(fix)},of=()=>{hov=-1;fix=null};b.onpointerenter=e=>{if(e.pointerType==='mouse')on()};b.onpointerleave=of;b.onfocus=()=>{if(b.matches(':focus-visible'))on()};b.onblur=of;uy.append(b);
 const k=document.createElement('button');k.type='button';k.setAttribute('aria-label',D[i][0]);k.innerHTML='<img src="img/t-'+r[0]+'.webp" alt="" width="160" height="160"><span>'+D[i][0]+'</span>';k.onclick=()=>pick(i);DK[i]=k});el.dock.append(...ORD.map(i=>DK[i]));
el.bk.onclick=()=>shut();document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(mode)shut(true);if(self!==top){const h=a.getAttribute('href'),n=h==='#bosh'?null:$(h);e.preventDefault();if(n)n.scrollIntoView({behavior:calm?'auto':'smooth'});else go(0)}});
addEventListener('keydown',e=>{if(!mode||e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')pick(yon(cur,1));if(e.key==='ArrowLeft')pick(yon(cur,-1));if(e.key==='Escape')shut()});
let sx0=0,sy0=0;const ov=$('#ov');addEventListener('touchstart',e=>{sx0=e.touches[0].clientX;sy0=e.touches[0].clientY},{passive:true});addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx0,y=e.changedTouches[0].clientY-sy0;if(mode&&!e.target.closest('.dock')&&Math.abs(x)>56&&Math.abs(x)>Math.abs(y)*2)pick(yon(cur,x<0?1:-1))},{passive:true});
el.dock.onpointermove=e=>{if(e.pointerType!=='mouse')return;$$('#dock button').forEach(b=>{const r=b.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));b.style.transform='scale('+(1+.32*Math.exp(-d*d/3600)).toFixed(3)+')'})};el.dock.onpointerleave=()=>$$('#dock button').forEach(b=>b.style.transform='');

/* ---------- yo'nalishlar ro'yxati: keng ekranda nom ustiga borilsa oyna o'zgaradi, telefonda bosilsa xona ochiladi ---------- */
const QS=['Mijoz sizni internetdan topadi','Katalog, savat va buyurtma','To‘y va tadbir uchun havola','O‘quv tizimi, kabinet, bron','Mijoz va to‘lovlar hisobi','Buyurtma oladi, eslatib turadi','Hujjat va hisobot o‘zi chiqadi','Mijoz savoliga javob beradi','Instagram uchun qisqa videolar','iPhone va Android uchun'];
const lst=$('#lst'),lw=lst.parentNode,loz=$('.loz'),ph=$('.ph'),wide=matchMedia('(min-width:760px)');let si=-1;
const LI=RM.map((r,i)=>{const b=document.createElement('button');b.type='button';b.className='it';b.innerHTML='<img src="img/t-'+r[0]+'.webp" alt="" width="160" height="160" loading="lazy"><b>'+D[i][0]+'</b><span>'+QS[i]+'</span>';b.onpointerenter=e=>{if(e.pointerType==='mouse'&&wide.matches)sel(i)};b.onfocus=()=>{if(wide.matches&&b.matches(':focus-visible'))sel(i)};b.onclick=()=>{if(wide.matches)sel(i);else openRoom(i,j=>LI[j].firstElementChild)};return b});lst.append(...ORD.map(i=>LI[i]));
$('.tb').innerHTML=D.map(e=>'<div><h3>'+e[0]+'</h3><p>'+e[1]+'</p><ul>'+e[2].map(x=>'<li>'+x+'</li>').join('')+'</ul></div>').join('');
const mark=()=>{const b=LI[Math.max(0,si)];loz.style.transform='translateY('+(b.offsetTop)+'px)';loz.style.height=b.offsetHeight+'px'};
function sel(i){if(i===si)return;const first=si<0;si=i;LI.forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$$('.tb>div').forEach((d,j)=>d.classList.toggle('on',j===i));mark();const m=document.createElement('img');m.src='img/x-'+RM[i][0]+'.webp';m.alt=D[i][0];m.width=2048;m.height=1536;if(first||calm){ph.prepend(m);while(m.nextElementSibling&&m.nextElementSibling.tagName==='IMG')m.nextElementSibling.remove();return}
 m.className='yangi';ph.insertBefore(m,$('.ph button'));const done=()=>{m.className='';$$('.ph img').forEach(k=>{if(k!==m&&(m.compareDocumentPosition(k)&2))k.remove()})};(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{m.classList.add('keldi');setTimeout(done,820)})))}
const lay=()=>{lw.classList.toggle('blk',!wide.matches);lw.classList.remove('nam');if(si>=0)mark()};wide.addEventListener('change',lay);lay();new ResizeObserver(()=>si>=0&&mark()).observe(lst);
$('.ph button').onclick=()=>openRoom(si,()=>ph);

/* ---------- menyuda qaysi bo'limda ekaningiz ---------- */
const NV=$$('[data-nv]').map(n=>({p:n.querySelector('i'),a:[...n.querySelectorAll('a')]})),SC=['xizmat','ishlar','narxlar'].map(i=>$('#'+i));let act=-2;
const where=()=>{let k=-1;SC.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)k=i});if($('#tartib').getBoundingClientRect().top<innerHeight*.45)k=-1;const w=k+'|'+innerWidth;if(w===act)return;act=w;for(const n of NV){n.a.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));if(k<0)n.p.style.opacity=0;else{const a=n.a[k];n.p.style.opacity=1;n.p.style.width=a.offsetWidth+'px';n.p.style.transform='translateX('+a.offsetLeft+'px)'}}};

/* ---------- buyurtma tomchisi ---------- */
const ST=[[0,'Dilnoza saytdan tort buyurtma qildi'],[5,'Bot javob berdi: ertaga 16:00 da tayyor'],[4,'CRM buyurtmani ro‘yxatga yozdi'],[6,'Yetkazish varaqasi o‘zi chiqdi'],[7,'AI savolga javob berdi: yong‘og‘i yo‘q'],[-1,'Sizga faqat shu xabar keldi']];
const FLY=.95,STAY=1.35,ONE=FLY+STAY,TOT=ST.length*ONE,END=TOT+5.2;
let rt=-1,boost=1,wave=0,dv=0,up0=0,dr=calm?9:-.02,ck=calm?END+1:-1.1,landed=-1,msg='',fix=null;const lev=Array(10).fill(0),wip=Array(10).fill(0),done=Array(10).fill(true),glow=Array(10).fill(0);
const dots=el.isl.firstElementChild,sp=el.isl.lastElementChild;dots.innerHTML=ST.map(()=>'<u></u>').join('');
const isl={x:0,v:0},rch={x:0,v:0},dk={x:0,v:0},dkb={x:0,v:0};let islTo=0;
const mes=m=>{const c=sp.cloneNode();c.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:0';c.textContent=m;el.isl.append(c);const w=c.offsetWidth;c.remove();return w+dots.offsetWidth+11+(vw<561?32:39)};
const put=m=>{if(m===msg)return;const first=!msg;msg=m;islTo=mes(m);if(first){sp.textContent=m;isl.x=islTo;return}sp.style.opacity=0;setTimeout(()=>{sp.textContent=msg;sp.style.opacity=1},170)};
const spot=k=>{const i=ST[k][0];if(i<0)return[U[0]+(648-HX)/HW*U[2],U[1]+(398-HY)/HH*U[3]];const c=cell(i),a=RM[i][8];return[c[0]+c[2]*a[0],c[1]+c[3]*a[1]]};
const btn=()=>{const r=el.go.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
el.go.onclick=()=>{boost=3;ck=-.25;landed=-1;done.fill(false);wip.fill(0);const b=btn();drip(b[0],b[1],1)};
const drop={x:0,y:0,vx:0,vy:0,r:0,e:0},tr=[0,1,2].map(()=>({x:0,y:0})),lens={x:0,y:0,vx:0,vy:0,r:{x:0,v:0},live:false};
const story=(dt,vis)=>{
 if(rt>=0)rt+=dt*(rt<4.6?boost:1);if((rt>4.4||calm)&&vis>.5)ck+=dt;
 const R0=clamp(U[2]*.05,16,40),k=clamp(Math.floor(ck/ONE),0,ST.length-1),f=clamp((ck-k*ONE)/FLY),e=f<.5?4*f**3:1-Math.pow(-2*f+2,3)/2;
 const A=k?spot(k-1):btn(),B=spot(k);let px=A[0],py=A[1],open=0;
 if(ck>=0&&ck<TOT+4.6){const dx=B[0]-A[0],dy=B[1]-A[1],bow=Math.sin(Math.PI*e)*(k?.2:.12);px=A[0]+dx*e-dy*bow;py=A[1]+dy*e+dx*bow;if(ck>TOT-STAY+.1)open=ss(TOT-STAY+.1,TOT-STAY+.55,ck)*(1-ss(TOT+3.6,TOT+4.1,ck))}
 const back=ss(TOT+4.1,TOT+5.1,ck);if(ck>=TOT+4.1){const b=btn(),s=spot(5);px=mix(s[0],b[0],back)+Math.sin(Math.PI*back)*U[2]*.2;py=mix(s[1],b[1],back)}
 drop.vx=(px-drop.x)/Math.max(dt,.004);drop.vy=(py-drop.y)/Math.max(dt,.004);drop.x=px;drop.y=py;
 drop.r=!calm&&ck>-.2&&ck<END?R0*ss(-.2,.35,ck)*(1-ss(TOT+4.8,TOT+5.15,ck)*.7):0;drop.e=open;
 tr.forEach((q,i)=>{const s=1-Math.exp(-dt*(9-i*2.1));q.x+=(px-q.x)*s;q.y+=(py-q.y)*s;if(ck<.02||Math.hypot(q.x-px,q.y-py)>900){q.x=px;q.y=py}});
 /* buyurtma kelganda chiroqlar o'chadi, tomchi tekkan xonada yonadi */
 if(ck>-.45&&ck<0&&landed<0&&done[0]&&!calm)done.fill(false);
 if(ck>=0&&f>=.9&&landed<k&&ck<TOT){landed=k;drip(B[0],B[1],.8);const i=ST[k][0];if(i>=0){wip[i]=wip[i]||.001;glow[i]=1}}
 if(ck>TOT-STAY+.3)[1,3,2,8].forEach((i,n)=>{if(!done[i]&&!wip[i]&&ck>TOT-STAY+.3+n*.18)wip[i]=.001});if(ck>TOT+.5)for(let i=0;i<9;i++)if(!done[i]&&!wip[i])wip[i]=.001;
 for(let i=0;i<9;i++){if(wip[i]){wip[i]+=dt/1.15;if(wip[i]>=1){wip[i]=0;lev[i]=0;done[i]=true}}else{const to=done[i]?0:1;lev[i]+=(to-lev[i])*(1-Math.exp(-dt*2.6))}glow[i]*=Math.exp(-dt*2.2)}
 if(!fix)put(ck<-.3?'Birinchi buyurtma kelyapti':ck<TOT+4.6&&!calm?ST[clamp(landed,0,5)][1]:'Uy ishlab turibdi. Istalgan xonaga kiring');
 const n=ck>=TOT+4.6||calm?6:landed+1;[...dots.children].forEach((u,i)=>u.classList.toggle('on',i<n));
 /* sichqoncha uy ustida: tugmadan ajralgan tomchi kattalashtirgich bo'lib ergashadi */
 const on=mouse&&hov>=0&&!calm&&ck>END&&vis>.9,b=btn();if(on&&!lens.live){lens.live=true;lens.x=b[0];lens.y=b[1];lens.vx=lens.vy=0;lens.r={x:R0*.6,v:0}}
 if(lens.live){const tx=on?qx:b[0],ty=on?qy:b[1],m=Math.max(1,Math.ceil(dt/.012)),h=dt/m;for(let i=0;i<m;i++){lens.vx+=((tx-lens.x)*(on?90:64)-lens.vx*14)*h;lens.vy+=((ty-lens.y)*(on?90:64)-lens.vy*14)*h;lens.x+=lens.vx*h;lens.y+=lens.vy*h}
  const nr=Math.hypot(b[0]-lens.x,b[1]-lens.y)<26;spr(lens.r,on?clamp(U[2]*.085,26,64):nr?0:R0,90,12,dt);if(!on&&nr&&lens.r.x<3)lens.live=false}
};

/* ---------- kadr ---------- */
const g=new Float32Array(48),pa=new Float32Array(48),q=new Float32Array(48),mg=new Float32Array(12);let N=0;
const add=(x,y,w,h,r,bz,th,fr,wh,dk,al,gr=0,m=0)=>{if(al<.012||w<2||h<2||N>11)return;const i=N++*4;g.set([x,y,w/2,h/2],i);pa.set([r,bz,th,fr],i);q.set([wh,dk,al,gr],i);mg[i/4]=m};
const box=(r,...a)=>add(r.left+r.width/2,r.top+r.height/2,r.width,r.height,...a);
const pr={};const press=(id,e)=>{const s=pr[id]=pr[id]||{x:0,v:0,h:0,p:0};if(!s.on){s.on=1;e.addEventListener('pointerenter',()=>s.h=1);e.addEventListener('pointerleave',()=>{s.h=0;s.p=0});e.addEventListener('pointerdown',()=>s.p=1);addEventListener('pointerup',()=>s.p=0)}return s};
const show=(e,a)=>{e.style.opacity=a.toFixed(3);e.style.visibility=a<.02?'hidden':'visible'};
let last=0,tm=0,t0=0,man=false,dry=false,room={x:0},fr=0;
const tick=(t,dt)=>{
 tm=t;const ih=innerHeight,pt=pin.getBoundingClientRect().top,yv=clamp((scrollY-top0())/ih,0,3),r=uy.getBoundingClientRect();U=[r.left,r.top-pt,r.width,r.height];
 if(mode&&Math.abs(scrollY-y0)>ih*.03+14)shut();
 ex+=(mx-ex)*(1-Math.exp(-dt*4));ey+=(my-ey)*(1-Math.exp(-dt*4));const E=calm?[0,0]:[ex*.85+Math.sin(t*.42)*.5,ey*.55+Math.sin(t*.31+1)*.28];
 for(const L of[LA,LB]){if(L.d>0){L.d-=dt;continue}if(calm){L.o.x=L.w;L.o.v=0}else spr(L.o,L.w,L.w?66:92,L.w?14.5:17,dt);if(!L.w&&L.o.x<.001){L.o.x=0;L.o.v=0}}
 room.x=mode?Math.min(1,room.x+dt*1.75):Math.max(0,room.x-dt*3.4);const ho=(1-ss(0,.4,room.x))*(1-ss(.06,.23,yv)),ro=ss(.62,1,room.x);
 for(let i=0;i<RM.length;i++)if(RT[i]&&RT[i].x)HI[i]=calm?1:Math.min(1,HI[i]+dt*2.6);
 story(dt,ho);
 /* uy: kirishda suvdan ko'tariladi, pastga aylantirilsa cho'kadi, qaytilsa yana chiqadi */
 dv+=(ss(.04,.36,yv)-dv)*(calm?1:1-Math.exp(-dt*8));const x=calm||rt>9?1:clamp((rt-.35)/2.75),up=x*x*x*(x*(6*x-15)+10)*(1-dv<.001?0:1-dv);
 wave=calm?0:Math.max(wave*Math.exp(-dt*1.05),Math.min(1,Math.abs(up-up0)/Math.max(dt,.004)*1.4));up0=up;if(!calm)dr=up<.3?Math.max(-.02,dr-dt*8):Math.min(1.6,dr+dt*.52);
 const ip=ho*(calm?1:ss(3.1,3.7,rt));
 for(const w of rip)w.a+=dt;
 el.h1.style.opacity=el.ld.style.opacity=ho;el.h1.style.transform=el.ld.style.transform='translateY('+(-(1-ho)*26).toFixed(1)+'px)';show(el.ac,ho);show(el.isl,ip);show(el.rc,ro);show(el.dock,ro);show(el.bk,ro);uy.style.visibility=ho>.5?'':'hidden';
 el.rc.style.transform='translateY('+((1-ro)*24).toFixed(1)+'px)';
 {const h=el.rc.offsetHeight;if(rch.x)spr(rch,h,230,24,dt);else{rch.x=h;rch.v=0}}
 /* yorug'likka moslashish, menyu */
 if(fr++%8===0){let a=false,b=false,c=false;if(mode&&LB.o.x>.5){a=lum(LB.i,el.nav.getBoundingClientRect())<.47;b=lum(LB.i,el.rc.getBoundingClientRect())<.36;c=lum(LB.i,el.bk.getBoundingClientRect())<.4}root.classList.toggle('nd',a);el.rc.classList.toggle('dk',b);el.bk.classList.toggle('dk',c);where()}
 spr(dk,el.rc.classList.contains('dk')?1:0,60,15,dt);spr(dkb,el.bk.classList.contains('dk')?1:0,60,15,dt);
 /* sahna */
 const c0=cell(cur),zo=1+(ctx==='uy'?.22*ss(0,1,clamp(LB.o.x)):0)+(calm?0:.055*Math.exp(-Math.max(0,t-t0)*.8));
 const rect=L=>{const F=foc(L.i),o=L.o.x,oc=clamp(o),z=zo;let a,rd;if(L.s){const q=L.s.getBoundingClientRect();a=[q.left,q.top,q.width,q.height];rd=Math.min(18,q.width*.2)}else{const c=cell(L.i),cx=c0[0]+c0[2]/2,cy=c0[1]+c0[3]/2;a=[cx+(c[0]-cx)*z,cy+(c[1]-cy)*z,c[2]*z,c[3]*z];rd=52/HW*U[2]*z}
  const b=[-2,-2,vw+4,ih+4],R=[0,1,2,3].map(i=>mix(a[i],b[i],o));
  return{R,P:[mix(mix(rd,46,ss(0,.55,oc)),2,ss(.82,1,oc)),o>.004?(L.i===TOM&&!L.s?ss(0,.22,o):1):0,mix(.5,F[0],oc),mix(.5,F[1],oc)],Q:[HI[L.i],F[2]*oc,1-ss(.72,1,oc),L.i]}};
 const RAv=rect(LA),B=rect(LB);if(ip>.01)spr(isl,islTo,190,19,dt);
 if(dry)return;
 const tt=calm?20:t;gl.bindFramebuffer(gl.FRAMEBUFFER,FB);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(P1.P);const u=P1.u,n0=T.Z||T.F;
 [T.F,T.H||n0,n0,T.D||T.F,RT[LA.i]&&RT[LA.i].x||n0,RT[LA.i]&&RT[LA.i].z||n0,RT[LB.i]&&RT[LB.i].x||n0,RT[LB.i]&&RT[LB.i].z||n0].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x)});
 gl.uniform2f(u('R'),vw,vh);gl.uniform2fv(u('E'),E);gl.uniform1f(u('t'),tt%4000);gl.uniform4fv(u('U'),U);gl.uniform4f(u('V'),c0[0]+c0[2]/2,c0[1]+c0[3]/2,zo,0);gl.uniform4f(u('I'),T.H?up:0,dr,wave,0);
 gl.uniform4fv(u('S'),RM.flatMap((r,i)=>[r[8][0],r[8][1],wip[i],glow[i]*.5+(hov===i?.16:0)]));gl.uniform1fv(u('L'),lev);gl.uniform4fv(u('W'),rip.flatMap(w=>[w.x,w.y,w.a,w.a<3.4?w.k:0]));
 gl.uniform4fv(u('RA'),RAv.R);gl.uniform4fv(u('PA'),RAv.P);gl.uniform4fv(u('QA'),RAv.Q);gl.uniform4fv(u('RB'),B.R);gl.uniform4fv(u('PB'),B.P);gl.uniform4fv(u('QB'),B.Q);
 gl.drawArrays(gl.TRIANGLES,0,3);
 gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,FT);gl.generateMipmap(gl.TEXTURE_2D);
 /* shisha jismlar: tartib muhim (N<=12) */
 N=0;let no=0;
 if(ho>.01){const s1=press('go',el.go),s2=press('in',el.inn),b=el.go.getBoundingClientRect(),b2=el.inn.getBoundingClientRect();for(const s of[s1,s2])spr(s,s.h-s.p*1.6,300,17,dt);
  add(b.left+b.width/2,b.top+b.height/2,b.width+s1.x*5,b.height+s1.x*4,b.height/2+2,19,18,.3,0,.92,ho,1);if(b2.width)add(b2.left+b2.width/2,b2.top+b2.height/2,b2.width+s2.x*5,b2.height+s2.x*4,b2.height/2+2,20,20,.2,.3,0,ho);
  const ix=U[0]+U[2]/2,hh=el.isl.offsetHeight,iy=Math.round(U[1]+(1861-HY)/HH*U[3]+7),iw=Math.max(hh,isl.x);el.isl.style.width=iw.toFixed(1)+'px';el.isl.style.transform='translate('+Math.round(ix-iw/2)+'px,'+Math.round(iy-hh/2)+'px)';add(ix,iy,iw,hh-clamp(isl.v*.004,-5,5),hh/2,17,17,.34,0,.92,ip);
  const blob=(r,vx,vy)=>{const sd=Math.hypot(vx,vy)+1,st=clamp(sd/2600,0,.42);return[r*2*(1+st*.5*Math.abs(vx)/sd-st*.22),r*2*(1+st*.5*Math.abs(vy)/sd-st*.22)]};
  if(drop.r>1){const o=drop.e,nr=el.ntf,w=nr.offsetWidth,h=nr.offsetHeight,sr=U[0]+1083/HW*U[2]+6,yon=sr+w<vw-8,tx=yon?sr+w/2:Math.min(U[0]+1420/HW*U[2],vw-w/2-10),ty=yon?U[1]+150/HH*U[3]:U[1]+84/HH*U[3]-h/2-7,x=mix(drop.x,tx,o),yy=mix(drop.y,ty,o),d=blob(drop.r,drop.vx,drop.vy);
   add(x,yy,mix(d[0],w,o),mix(d[1],h,o),mix(drop.r*1.4,22,o),mix(drop.r*.98,17,o),mix(drop.r*.95,16,o),o*.5,o*.56,0,ho,1,1-o);nr.style.transform='translate('+Math.round(tx-w/2)+'px,'+Math.round(ty-h/2)+'px)';if(o>.8)no=ho;
   if(o<.02)tr.forEach((p,i)=>{const k=ss(6,40,Math.hypot(p.x-x,p.y-yy))*[.62,.44,.28][i],rr=drop.r*k;add(p.x,p.y,rr*2,rr*2,rr*1.4,rr*.98,rr*.9,0,0,0,k>.03?ho:0,1,1)})}
  if(lens.live&&lens.r.x>1){const d=blob(lens.r.x,lens.vx,lens.vy);add(lens.x,lens.y,d[0],d[1],lens.r.x*1.4,lens.r.x*.8,lens.r.x*.8,0,0,0,ho,1,1)}}
 if(ro>.01){const c=el.rc.getBoundingClientRect(),h=rch.x;add(c.left+c.width/2,c.bottom-h/2,c.width,h,34,30,30,.95,mix(.54,.03,dk.x),dk.x*.72,ro);box(el.dock.getBoundingClientRect(),27,22,24,.5,.22,0,ro);box(el.bk.getBoundingClientRect(),22,17,17,.55,mix(.48,.02,dkb.x),dkb.x*.7,ro)}
 if(el.ntf._o!==no)el.ntf.style.opacity=el.ntf._o=no;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(P2.P);const v=P2.u;gl.uniform1i(v('B'),8);gl.uniform2f(v('R'),vw,vh);gl.uniform2fv(v('E'),E);gl.uniform1f(v('t'),tt%10);gl.uniform1f(v('K'),Math.max(0,Math.log2(cv.width/vw)));gl.uniform1i(v('N'),N);gl.uniform4fv(v('G'),g);gl.uniform4fv(v('P'),pa);gl.uniform4fv(v('Q'),q);gl.uniform1fv(v('M'),mg);gl.drawArrays(gl.TRIANGLES,0,3);
};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();man=true;fail()});
const loop=n=>{const t=n/1000,dt=t-last;last=t;if(!man){pace(dt);tick(t,Math.min(.05,dt))}requestAnimationFrame(loop)};
sel(4);
(async()=>{try{
 if(!gl)throw 0;P1=prog(FS);P2=prog(GS);const uyi=Promise.all([pic('img/uy.webp'),pic('img/uy-z.webp'),pic('img/aks.webp')]);uyi.catch(()=>{});const dz=pic('img/dengiz.webp');dz.catch(()=>{});await ready(P1);await ready(P2);FB=gl.createFramebuffer();FT=gl.createTexture();const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.useProgram(P1.P);['F','H','Z','D','XA','ZA','XB','ZB'].forEach((n,i)=>gl.uniform1i(P1.u(n),i));gl.uniform4fv(P1.u('C'),CL.flat());
 T.F=tex(await dz,{mr:1});size();addEventListener('resize',size);text(0);last=t0=performance.now()/1000;tick(t0,.001);probe();cv.classList.add('on');requestAnimationFrame(loop);
 const[h,z,a]=await uyi;T.D=tex(a);T.Z=tex(z,{f:gl.R8});T.H=tex(h,{pm:1});rt=0;t0=tm;if(scrollY-top0()>innerHeight*.5)rt=9.5;
 if(/[?&]sinov/.test(location.search))window.__s={man:v=>man=v,step:(n,d=.033)=>{for(let i=0;i<n;i++){tm+=d;dry=i<n-1;tick(tm,d)}dry=false},q:v=>{Qk=v;size()},ck:v=>{ck=v;landed=-1;done.fill(v<-.4||v>TOT)},rt:v=>{rt=v;if(v>5)dr=1.6},open:openRoom,shut,info:()=>({ck,rt,mode,dv,dr,o:LB.o.x,U,N,Qk,lev:lev.map(x=>+x.toFixed(2))}),pick,RT};
 await want(0);if(!(navigator.connection&&navigator.connection.saveData))for(const i of[5,4,TOM,6,7,8,2,3,1])await want(i);meter=true;
}catch(e){if(e)console.error(e.message||e);fail();text(0);const o0=openRoom;const f=()=>{for(const k of['rc','dock','bk'])show(el[k],mode);ov.style.backgroundImage=mode?'url(img/x-'+RM[cur][0]+'.webp)':''};new MutationObserver(f).observe(root,{attributes:true,attributeFilter:['class']});el.dock.addEventListener('click',()=>setTimeout(f,0));addEventListener('scroll',()=>{if(mode&&Math.abs(scrollY-y0)>30)shut();where()},{passive:true});f();where();sp.textContent='Istalgan xonaga kiring';el.isl.style.cssText='left:50%;top:auto;bottom:calc(var(--wb,96px) - 26px);transform:translateX(-50%)'}})();

/* ---------- shisha g'ishtlar: yorug'lik ko'rsatkichga ergashadi, ichi tepadan pastga tiniqlashadi ---------- */
$$('.blk').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',(e.clientX-r.left).toFixed(0)+'px');b.style.setProperty('--y',(e.clientY-r.top).toFixed(0)+'px')},{passive:true})});
if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('nam');io.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.blk').forEach(b=>{if(b.getBoundingClientRect().top>innerHeight*.9){b.classList.add('nam');io.observe(b)}})}

/* ---------- pastki kartalar: Chromium'da chet sinishi (SVG displacement) ---------- */
if(CSS.supports('backdrop-filter','url(#a) blur(2px)')&&/Chrome\//.test(navigator.userAgent)){
 const NSV='http://www.w3.org/2000/svg',sv=document.createElementNS(NSV,'svg');sv.setAttribute('style','position:absolute;width:0;height:0');document.body.append(sv);let id=0;
 const lens=e=>{const w=e.offsetWidth,h=e.offsetHeight;if(e._w===w&&e._h===h||w<20)return;e._w=w;e._h=h;const s=Math.min(1,520/Math.max(w,h)),W=Math.round(w*s),H=Math.round(h*s),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),R=Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius),h/2),bz=Math.min(30,h*.42),mxs=26;
  const sd=(px,py)=>{const qx=Math.abs(px-w/2)-w/2+R,qy=Math.abs(py-h/2)-h/2+R;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R};
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const px=(i+.5)/s,py=(j+.5)/s,d=-sd(px,py);let dx=0,dy=0;if(d<bz&&d>-2){const nx=sd(px+1,py)-sd(px-1,py),ny=sd(px,py+1)-sd(px,py-1),l=Math.hypot(nx,ny)||1,u=1-Math.max(0,d)/bz,k=Math.pow(u,2.3);dx=-nx/l*k;dy=-ny/l*k}const o=(j*W+i)*4;im.data[o]=128+dx*127;im.data[o+1]=128+dy*127;im.data[o+2]=128;im.data[o+3]=255}
  x.putImageData(im,0,0);const n='lz'+(e._id=e._id||++id);let f=document.getElementById(n);if(!f){f=document.createElementNS(NSV,'filter');f.id=n;sv.append(f)}
  f.setAttribute('filterUnits','userSpaceOnUse');f.setAttribute('x',0);f.setAttribute('y',0);f.setAttribute('width',w);f.setAttribute('height',h);f.setAttribute('color-interpolation-filters','sRGB');
  f.innerHTML='<feGaussianBlur in="SourceGraphic" stdDeviation="'+(e.dataset.bl||(h<80?3:5))+'" result="b"/><feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none" result="m"/><feDisplacementMap in="b" in2="m" scale="'+(mxs*2)+'" xChannelSelector="R" yChannelSelector="G"/>';e.style.setProperty('--bf','url(#'+n+') saturate(1.55)');e.classList.add('rf')};
 const ro=new ResizeObserver(l=>l.forEach(x=>lens(x.target)));$$('[data-rf]').forEach(e=>ro.observe(e));
}

/* ---------- ariza: /api/lead orqali Telegram'ga ---------- */
{const f=$('#ariza'),nt=$('#arizanote'),e=f.elements,b=f.querySelector('button'),asl=nt.textContent;let t0=Date.now(),ctx='',avto='';
$('#k-narx').addEventListener('click',v=>{const a=v.target.closest('[data-plan]');if(!a)return;ctx=a.dataset.plan;const m='Assalomu alaykum! Menga kerak:'+' '+ctx;if(!e.msg.value||e.msg.value===avto)e.msg.value=avto=m});
f.addEventListener('input',v=>{v.target.removeAttribute('aria-invalid');if(nt.classList.contains('er')){nt.className='nt';nt.textContent=asl}});
f.addEventListener('submit',async v=>{v.preventDefault();const n=e.name.value.trim(),p=e.phone.value.trim(),x=n.length<2,y=p.replace(/\D/g,'').length<9;for(const[q,z]of[[e.name,x],[e.phone,y]])z?q.setAttribute('aria-invalid','true'):q.removeAttribute('aria-invalid');
 if(x||y){nt.className='nt er';nt.textContent='Ism va telefon raqamini to‘liq kiriting.';(x?e.name:e.phone).focus();return}
 b.disabled=true;nt.className='nt';nt.textContent='Yuborilmoqda';
 try{const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:n,phone:p,msg:e.msg.value.trim(),ctx:(ctx?ctx+' · ':'')+root.lang.toUpperCase(),website:e.website.value,ms:Date.now()-t0})}),j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw 0;f.classList.add('ok');nt.textContent='Rahmat! Arizangiz yetib keldi. Tez orada siz bilan bog‘lanaman.'}
 catch(_){nt.className='nt er';nt.innerHTML='Yuborib bo‘lmadi. Telegram orqali yozing:'+' <a href="https://t.me/maksudoff" target="_blank" rel="noopener">@maksudoff</a>'}finally{b.disabled=false}})}
