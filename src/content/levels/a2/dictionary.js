"use strict";
window.App = window.App || {};

Object.assign(window.App.dictionary, Object.fromEntries(`every=cada=É-vri
day=día=déi
working=trabajando=UÉR-king
now=ahora=náu
studying=estudiando=STÁ-di-ing
was=era, estaba=uós
yesterday=ayer=YÉS-ter-dei
were=eras, estaban=uér
wasn't=no estaba=UÓ-sant
worked=trabajé, trabajó=uérkt
played=jugó=pléid
studied=estudió=STÁ-did
walked=caminó=uókt
went=fue=uént
ate=comió=éit
saw=vio=só
had=tenía, tuvo=jad
bought=compró=bot
drank=tomó=drank
did=auxiliar del pasado; hizo=did
didn't=no (en pasado)=DÍ-dant
going=yendo; voy a=GÓU-ing
will=auxiliar del futuro=uíl
be=ser, estar=bi
won't=no (en futuro)=uóunt
call=llamar=kol
travel=viajar=TRÁ-vel
think=pensar, creer=think
traveling=viajando=TRÁ-ve-ling
coming=viniendo=KÁ-ming
tonight=esta noche=tu-NÁIT
meeting=reuniéndose=MÍ-ting
buying=comprando=BÁI-ing
doing=haciendo=DÚ-ing
visiting=visitando=VÍ-si-ting
having=teniendo, tomando=JÁ-ving
visited=visitado=VÍ-si-ted
seen=visto=sin
eaten=comido=Í-ten
ever=alguna vez=É-ver
snow=nieve=snóu
been=estado, sido=bin
hasn't=no ha=JÁ-sent
if=si=if
rains=llueve=réins
stay=quedarse=stéi
learn=aprender=lern
money=dinero=MÁ-ni
hungry=con hambre=JÁN-gri
walks=camina=uóks
taller=más alto=TÓ-ler
than=que=dan
bigger=más grande=BÍ-guer
tallest=el más alto=TÓ-lest
better=mejor=BÉ-ter
best=el mejor=best
more=más=mor
important=importante=im-PÓR-tant
most=el más=móust
beautiful=bonito=BIÚ-ti-ful
city=ciudad=SÍ-ti
colder=más frío=KÓUL-der
older=mayor=ÓUL-der
worse=peor=uérs
plays=juega=pléis
slowly=despacio=SLÓU-li
well=bien=uél
drives=maneja=dráivs
carefully=con cuidado=KÉR-fu-li
often=a menudo=Ó-fen
quickly=rápido=KUÍK-li
lot=mucho (a lot)=lot
shirts=camisas=sherts
too=demasiado; también=tu
enough=suficiente=i-NÁF
him=lo, le, a él=jim
them=los, les, a ellos=dem
us=nos, a nosotros=as
mine=mío=máin
yours=tuyo=yors
ours=nuestro=ÁU-ers
theirs=de ellos=ders
should=deberías=shud
must=deber=mast
stop=parar=stop
shouldn't=no deberías=SHÚ-dent
mustn't=no debes=MÁ-sent
could=podía, podría=kud
couldn't=no podía=KÚ-dent
so=así que=sóu
rained=llovió=réind
stayed=se quedó=stéid
jumped=saltó=yampt
into=hacia dentro=ÍN-tu
came=vino=kéim
out=fuera=áut
across=a través, cruzando=a-KRÓS
street=calle=strit
ran=corrió=ran
stairs=escaleras=sters
train=tren=tréin
through=a través de=thru
along=a lo largo de=a-LÓNG
light=luz=láit
off=apagado; fuera=of
put=poner=put
looking=mirando, buscando=LÚ-king
looks=mira, cuida=luks
after=después; tras=ÁF-ter
early=temprano=ÉR-li`.split("\n").map((line) => {
  const [word, meaning, sound] = line.split("=");
  return [word, [meaning, sound]];
})));
