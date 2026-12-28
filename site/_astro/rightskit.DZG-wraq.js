import{C as e,b as t,v as n,y as r}from"./dom.Bm3BwY4R.js";import{m as i,n as a}from"./claimkit.3otaD9Qx.js";var o=`rights-kit-1.0`,s=`rights-letters-2026-12`,c=`datarightskit-rights-kit`,l=[`dleak-rights-kit`,`dataremedy-rights-kit`],u=[`access`,`rectification`,`erasure`,`restriction`,`objection`];function d(e,t=`be`){return{schema:1,lang:e,country:t,profile:{requesterName:``,requesterContact:``,place:``},requests:[]}}function f(e){return{id:i(),type:e,controllerName:``,controllerAddress:``,incidentRef:``,detail:``,correction:``,grounds:[],text:``,edited:!1,sentOn:``,status:`draft`,answeredOn:``,notes:``}}var p=e=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e))return null;let[t,n,r]=e.split(`-`).map(Number),i=new Date(Date.UTC(t,n-1,r));return i.getUTCMonth()===n-1?i:null},m=e=>e.toISOString().slice(0,10);function h(e,t){let n=p(e);if(!n)return``;let r=n.getUTCFullYear(),i=n.getUTCMonth()+t,a=n.getUTCDate(),o=new Date(Date.UTC(r,i+1,0)).getUTCDate();return m(new Date(Date.UTC(r,i,Math.min(a,o))))}function g(e){return p(e)?{initial:h(e,1),extended:h(e,3)}:null}function _(e,t){let n=g(e.sentOn);if(!n||e.status===`draft`)return{state:`none`,days:null,due:``};if(e.status===`answered`||e.status===`refused`)return{state:`closed`,days:null,due:``};let r=e.status===`extended`?n.extended:n.initial,i=function(e,t){let n=p(e),r=p(t);return!n||!r?null:Math.round((n.getTime()-r.getTime())/864e5)}(r,t);return i===null?{state:`none`,days:null,due:``}:{state:i<0?`overdue`:i<=7?`due_soon`:`running`,days:i,due:r}}function v(t,r){let i=n[r],a=e[t].rights,o=e=>e.replace(`{inCountry}`,i.inName[t]).replace(`{authority}`,i.authority.name[t]);return{text:o(a.escalate),link:o(a.escalateLink),url:i.authority.url[t],overdue:o(a.overdueHelp)}}var y={fr:{...a.fr,ground:`[À compléter avant l’ouverture]`,inaccurate:`[À compléter avant l’ouverture]`,correct:`[À compléter avant l’ouverture]`,situation:`[À compléter avant l’ouverture]`},en:{...a.en,ground:`[To be completed before launch]`,inaccurate:`[To be completed before launch]`,correct:`[To be completed before launch]`,situation:`[To be completed before launch]`},nl:{...a.nl,ground:`[Aan te vullen vóór de opening]`,inaccurate:`[Aan te vullen vóór de opening]`,correct:`[Aan te vullen vóór de opening]`,situation:`[Aan te vullen vóór de opening]`}},b=e=>`${String(e.getDate()).padStart(2,`0`)}/${String(e.getMonth()+1).padStart(2,`0`)}/${e.getFullYear()}`,x={erasure:{a:{fr:`les données ne sont plus nécessaires au regard des finalités pour lesquelles elles ont été collectées ou traitées (art. 17, par. 1, point a)`,en:`the data is no longer necessary for the purposes for which it was collected or processed (Art. 17(1)(a))`,nl:`de gegevens zijn niet langer nodig voor de doeleinden waarvoor zij zijn verzameld of anderszins verwerkt (art. 17, lid 1, punt a)`},b:{fr:`je retire mon consentement et il n'existe pas d'autre fondement juridique au traitement (art. 17, par. 1, point b)`,en:`I withdraw my consent and there is no other legal ground for the processing (Art. 17(1)(b))`,nl:`ik trek mijn toestemming in en er is geen andere rechtsgrond voor de verwerking (art. 17, lid 1, punt b)`},c:{fr:`je m'oppose au traitement et il n'existe pas de motif légitime impérieux pour le traitement (art. 17, par. 1, point c)`,en:`I object to the processing and there are no overriding legitimate grounds for it (Art. 17(1)(c))`,nl:`ik maak bezwaar tegen de verwerking en er zijn geen prevalerende dwingende gerechtvaardigde gronden voor de verwerking (art. 17, lid 1, punt c)`},d:{fr:`les données ont fait l'objet d'un traitement illicite (art. 17, par. 1, point d)`,en:`the data has been unlawfully processed (Art. 17(1)(d))`,nl:`de gegevens zijn onrechtmatig verwerkt (art. 17, lid 1, punt d)`}},restriction:{a:{fr:`j'en conteste l'exactitude, pendant le temps nécessaire à sa vérification (art. 18, par. 1, point a)`,en:`I contest the accuracy of the data, for the time needed to verify it (Art. 18(1)(a))`,nl:`ik betwist de juistheid van de gegevens, gedurende de periode die nodig is om ze te controleren (art. 18, lid 1, punt a)`},b:{fr:`le traitement est illicite et je m'oppose à l'effacement des données, en demandant à la place la limitation de leur utilisation (art. 18, par. 1, point b)`,en:`the processing is unlawful and I oppose erasure, requesting restriction of use instead (Art. 18(1)(b))`,nl:`de verwerking is onrechtmatig en ik verzet mij tegen het wissen van de gegevens en verzoek in de plaats daarvan om beperking van het gebruik ervan (art. 18, lid 1, punt b)`},c:{fr:`vous n'avez plus besoin des données, mais elles me sont encore nécessaires pour la constatation, l'exercice ou la défense de droits en justice (art. 18, par. 1, point c)`,en:`you no longer need the data, but I still need it for the establishment, exercise or defence of legal claims (Art. 18(1)(c))`,nl:`u hebt de gegevens niet meer nodig, maar ik heb ze nog nodig voor de instelling, uitoefening of onderbouwing van een rechtsvordering (art. 18, lid 1, punt c)`},d:{fr:`je me suis opposé(e) au traitement (art. 21, par. 1), pendant la vérification de la prévalence de vos motifs légitimes sur les miens (art. 18, par. 1, point d)`,en:`I have objected to the processing (Art. 21(1)), pending verification of whether your legitimate grounds override mine (Art. 18(1)(d))`,nl:`ik heb bezwaar gemaakt tegen de verwerking (art. 21, lid 1), in afwachting van het antwoord op de vraag of uw gerechtvaardigde gronden zwaarder wegen dan de mijne (art. 18, lid 1, punt d)`}}},S={fr:(e,{name:t,contact:n,place:r,org:i,addr:a,ref:o,date:s,pick:c,miss:l})=>{let u=`${r}, le ${s}

${t}
${n}

À l'attention du délégué à la protection des données de ${i}
${a}

`,d=`Conformément à l'article 12, paragraphe 3, du RGPD, je vous remercie de me répondre dans les meilleurs délais et au plus tard dans un délai d'un mois à compter de la réception de ce courrier (prolongeable de deux mois dans les conditions prévues par ce texte, avec information préalable et motivée). Si vous ne donnez pas suite à ma demande, l'article 12, paragraphe 4, vous impose de m'en indiquer les motifs dans le même délai, ainsi que la possibilité d'introduire une réclamation auprès d'une autorité de contrôle et de former un recours juridictionnel.

Si vous avez besoin de vérifier mon identité, merci de m'indiquer les informations strictement nécessaires.

Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

${t}
`;switch(e.type){case`access`:return`${u}Objet : demande d'accès à mes données personnelles (article 15 du RGPD)${o}

Madame, Monsieur,

En application de l'article 15 du règlement (UE) 2016/679, je vous demande de me confirmer si des données à caractère personnel me concernant sont traitées et, le cas échéant, de m'en donner accès, avec les informations prévues à l'article 15, paragraphe 1, points a) à h), ainsi qu'une copie de ces données (article 15, paragraphe 3).

${d}`;case`rectification`:return`${u}Objet : demande de rectification de mes données personnelles (article 16 du RGPD)${o}

Madame, Monsieur,

En application de l'article 16 du règlement (UE) 2016/679, je vous demande de rectifier, dans les meilleurs délais, les données inexactes suivantes me concernant :

Donnée inexacte : ${e.detail||l.inaccurate}
Donnée correcte : ${e.correction||l.correct}

Je vous demande aussi de compléter, le cas échéant, les données incomplètes (article 16, second alinéa).

${d}`;case`erasure`:return`${u}Objet : demande d'effacement de mes données personnelles (article 17 du RGPD)${o}

Madame, Monsieur,

En application de l'article 17, paragraphe 1, du règlement (UE) 2016/679, je vous demande d'effacer, dans les meilleurs délais, les données à caractère personnel me concernant que vous détenez, pour le ou les motifs suivants :

${c(`erasure`)}
${e.detail?`
Précisions : ${e.detail}
`:``}
Si vous estimez ne pas pouvoir faire droit à tout ou partie de cette demande, je vous remercie d'en indiquer les motifs précis.

${d}`;case`restriction`:return`${u}Objet : demande de limitation du traitement de mes données personnelles (article 18 du RGPD)${o}

Madame, Monsieur,

En application de l'article 18, paragraphe 1, du règlement (UE) 2016/679, je vous demande de limiter le traitement des données à caractère personnel me concernant, car :

${c(`restriction`)}
${e.detail?`
Précisions : ${e.detail}
`:``}
${d}`;case`objection`:return`${u}Objet : opposition au traitement de mes données personnelles (article 21 du RGPD)${o}

Madame, Monsieur,

En application de l'article 21, paragraphe 1, du règlement (UE) 2016/679, je m'oppose, pour des raisons tenant à ma situation particulière, au traitement des données à caractère personnel me concernant lorsqu'il est fondé sur l'article 6, paragraphe 1, point e) ou f). Mes raisons :

${e.detail||l.situation}

Vous ne pouvez continuer ce traitement que si vous démontrez l'existence de motifs légitimes et impérieux qui prévalent sur mes intérêts, mes droits et mes libertés, ou pour la constatation, l'exercice ou la défense de droits en justice. Je vous demande de cesser ce traitement ou, à défaut, de me communiquer ces motifs.

${d}`}},en:(e,{name:t,contact:n,place:r,org:i,addr:a,ref:o,date:s,pick:c,miss:l})=>{let u=`${r}, ${s}

${t}
${n}

For the attention of the data protection officer of ${i}
${a}

`,d=`Under Article 12(3) GDPR, please reply without undue delay and in any event within one month of receiving this letter (extendable by two months under the conditions set out in that provision, with prior, reasoned notice). If you do not act on my request, Article 12(4) requires you to tell me why within the same period, and to inform me of the possibility of lodging a complaint with a supervisory authority and seeking a judicial remedy.

If you need to verify my identity, please tell me what information is strictly necessary.

Yours faithfully,

${t}
`;switch(e.type){case`access`:return`${u}Subject: request for access to my personal data (Article 15 GDPR)${o}

Dear Sir or Madam,

Under Article 15 of Regulation (EU) 2016/679, please confirm whether personal data concerning me is being processed and, if so, give me access to it, together with the information listed in Article 15(1)(a) to (h) and a copy of the data (Article 15(3)).

${d}`;case`rectification`:return`${u}Subject: request for rectification of my personal data (Article 16 GDPR)${o}

Dear Sir or Madam,

Under Article 16 of Regulation (EU) 2016/679, please rectify without undue delay the following inaccurate data concerning me:

Inaccurate data: ${e.detail||l.inaccurate}
Correct data: ${e.correction||l.correct}

Please also complete any incomplete data where relevant (Article 16, second sentence).

${d}`;case`erasure`:return`${u}Subject: request for erasure of my personal data (Article 17 GDPR)${o}

Dear Sir or Madam,

Under Article 17(1) of Regulation (EU) 2016/679, please erase without undue delay the personal data concerning me that you hold, on the following ground(s):

${c(`erasure`)}
${e.detail?`
Details: ${e.detail}
`:``}
If you consider that you cannot grant all or part of this request, please state the specific reasons.

${d}`;case`restriction`:return`${u}Subject: request for restriction of processing of my personal data (Article 18 GDPR)${o}

Dear Sir or Madam,

Under Article 18(1) of Regulation (EU) 2016/679, please restrict the processing of personal data concerning me, because:

${c(`restriction`)}
${e.detail?`
Details: ${e.detail}
`:``}
${d}`;case`objection`:return`${u}Subject: objection to the processing of my personal data (Article 21 GDPR)${o}

Dear Sir or Madam,

Under Article 21(1) of Regulation (EU) 2016/679, I object, on grounds relating to my particular situation, to the processing of personal data concerning me where it is based on Article 6(1)(e) or (f). My reasons:

${e.detail||l.situation}

You may continue the processing only if you demonstrate compelling legitimate grounds that override my interests, rights and freedoms, or for the establishment, exercise or defence of legal claims. Please stop the processing or, failing that, tell me what those grounds are.

${d}`}},nl:(e,{name:t,contact:n,place:r,org:i,addr:a,ref:o,date:s,pick:c,miss:l})=>{let u=`${r}, ${s}

${t}
${n}

Ter attentie van de functionaris voor gegevensbescherming van ${i}
${a}

`,d=`Geachte heer, geachte mevrouw,

`,f=`Overeenkomstig artikel 12, lid 3, AVG verzoek ik u mij onverwijld en in ieder geval binnen een maand na ontvangst van deze brief te antwoorden (verlengbaar met twee maanden onder de voorwaarden van die bepaling, met voorafgaande en gemotiveerde kennisgeving). Artikel 12, lid 4, verplicht u om, als u geen gevolg geeft aan mijn verzoek, mij binnen dezelfde termijn mee te delen waarom, en mij te informeren over de mogelijkheid om een klacht in te dienen bij een toezichthoudende autoriteit en beroep bij de rechter in te stellen.

Als u mijn identiteit moet controleren, gelieve mij dan mee te delen welke informatie daarvoor strikt noodzakelijk is.

Hoogachtend,

${t}
`;switch(e.type){case`access`:return`${u}Betreft: verzoek om inzage in mijn persoonsgegevens (artikel 15 AVG)${o}

${d}Op grond van artikel 15 van Verordening (EU) 2016/679 verzoek ik u mij uitsluitsel te geven over het al dan niet verwerken van mij betreffende persoonsgegevens en, wanneer dat het geval is, mij inzage te verlenen in die gegevens, samen met de informatie die is opgesomd in artikel 15, lid 1, punten a) tot en met h), en een kopie van die gegevens (artikel 15, lid 3).

${f}`;case`rectification`:return`${u}Betreft: verzoek om rectificatie van mijn persoonsgegevens (artikel 16 AVG)${o}

${d}Op grond van artikel 16 van Verordening (EU) 2016/679 verzoek ik u de volgende onjuiste persoonsgegevens over mij onverwijld te rectificeren:

Onjuist gegeven: ${e.detail||l.inaccurate}
Juist gegeven: ${e.correction||l.correct}

Ik verzoek u ook onvolledige gegevens in voorkomend geval te vervolledigen (artikel 16, tweede zin).

${f}`;case`erasure`:return`${u}Betreft: verzoek om wissing van mijn persoonsgegevens (artikel 17 AVG)${o}

${d}Op grond van artikel 17, lid 1, van Verordening (EU) 2016/679 verzoek ik u de mij betreffende persoonsgegevens die u bijhoudt zonder onredelijke vertraging te wissen, op de volgende grond(en):

${c(`erasure`)}
${e.detail?`
Toelichting: ${e.detail}
`:``}
Als u meent dat u dit verzoek geheel of gedeeltelijk niet kunt inwilligen, verzoek ik u de precieze redenen daarvoor te vermelden.

${f}`;case`restriction`:return`${u}Betreft: verzoek om beperking van de verwerking van mijn persoonsgegevens (artikel 18 AVG)${o}

${d}Op grond van artikel 18, lid 1, van Verordening (EU) 2016/679 verzoek ik u de verwerking van mij betreffende persoonsgegevens te beperken, om de volgende reden(en):

${c(`restriction`)}
${e.detail?`
Toelichting: ${e.detail}
`:``}
${f}`;case`objection`:return`${u}Betreft: bezwaar tegen de verwerking van mijn persoonsgegevens (artikel 21 AVG)${o}

${d}Op grond van artikel 21, lid 1, van Verordening (EU) 2016/679 maak ik, vanwege met mijn specifieke situatie verband houdende redenen, bezwaar tegen de verwerking van mij betreffende persoonsgegevens op basis van artikel 6, lid 1, punt e) of f). Mijn redenen:

${e.detail||l.situation}

U mag deze verwerking alleen voortzetten als u dwingende gerechtvaardigde gronden aanvoert die zwaarder wegen dan mijn belangen, rechten en vrijheden of die verband houden met de instelling, uitoefening of onderbouwing van een rechtsvordering. Ik verzoek u deze verwerking te staken of, bij gebreke daarvan, mij die gronden mee te delen.

${f}`}}};function C(e,t,n,r=new Date){let i=y[n];return S[n](t,{name:e.requesterName||i.name,contact:e.requesterContact||i.contact,place:e.place||i.place,org:t.controllerName||i.org,addr:t.controllerAddress||i.addr,ref:t.incidentRef?` (${t.incidentRef})`:``,date:b(r),pick:e=>{let r=x[e];return t.grounds.filter(e=>e in r).map(e=>`- ${r[e][n]}`).join(`
`)||`- ${i.ground}`},miss:i})}var w=(e,t=5e3)=>typeof e==`string`?e.slice(0,t):``,T=e=>typeof e==`string`&&p(e)?e:``,E=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{};function D(e){let n=E(e),a=E(n.profile),o=Array.isArray(n.requests)?n.requests.slice(0,50):[];return{schema:1,lang:t.includes(n.lang)?n.lang:`fr`,country:r(n.country),profile:{requesterName:w(a.requesterName,300),requesterContact:w(a.requesterContact,300),place:w(a.place,300)},requests:o.map(e=>{let t=E(e);return{id:typeof t.id==`string`&&/^[A-Za-z0-9]{1,24}$/.test(t.id)?t.id:i(),type:u.includes(t.type)?t.type:`access`,controllerName:w(t.controllerName,300),controllerAddress:w(t.controllerAddress,300),incidentRef:w(t.incidentRef,100),detail:w(t.detail),correction:w(t.correction),grounds:(Array.isArray(t.grounds)?t.grounds:[]).filter(e=>typeof e==`string`&&/^[a-d]$/.test(e)),text:w(t.text,2e4),edited:t.edited===!0,sentOn:T(t.sentOn),status:[`draft`,`sent`,`answered`,`refused`,`extended`].includes(t.status)?t.status:`draft`,answeredOn:T(t.answeredOn),notes:w(t.notes)}})}}function O(e,t=new Date){return JSON.stringify({format:c,formatVersion:1,kitVersion:o,templateVersion:s,exportedAt:t.toISOString(),state:e},null,2)}function k(e){if(e.length>2e6)return{ok:!1,error:`too_large`};let t;try{t=JSON.parse(e)}catch{return{ok:!1,error:`not_json`}}let n=E(t);return n.format!==`datarightskit-rights-kit`&&!l.includes(n.format)||!n.state?{ok:!1,error:`wrong_format`}:{ok:!0,state:D(n.state)}}var A={fr:{title:`Suivi de mes demandes (RGPD)`,st:{draft:`brouillon`,sent:`envoyée`,answered:`réponse reçue`,refused:`refus reçu`,extended:`prolongation annoncée`},type:{access:`accès (art. 15)`,rectification:`rectification (art. 16)`,erasure:`effacement (art. 17)`,restriction:`limitation (art. 18)`,objection:`opposition (art. 21)`},sent:`Envoyée le`,due:`Échéance`,over:`dépassée`,none:`Aucune demande.`,notes:`Notes`,letter:`Courrier`},en:{title:`Tracking of my requests (GDPR)`,st:{draft:`draft`,sent:`sent`,answered:`answer received`,refused:`refusal received`,extended:`extension announced`},type:{access:`access (Art. 15)`,rectification:`rectification (Art. 16)`,erasure:`erasure (Art. 17)`,restriction:`restriction (Art. 18)`,objection:`objection (Art. 21)`},sent:`Sent on`,due:`Due`,over:`overdue`,none:`No requests.`,notes:`Notes`,letter:`Letter`},nl:{title:`Opvolging van mijn verzoeken (AVG)`,st:{draft:`ontwerp`,sent:`verzonden`,answered:`antwoord ontvangen`,refused:`weigering ontvangen`,extended:`verlenging aangekondigd`},type:{access:`inzage (art. 15)`,rectification:`rectificatie (art. 16)`,erasure:`wissing (art. 17)`,restriction:`beperking (art. 18)`,objection:`bezwaar (art. 21)`},sent:`Verzonden op`,due:`Uiterste datum`,over:`overschreden`,none:`Geen verzoeken.`,notes:`Notities`,letter:`Brief`}};function j(e,t,n){let r=A[t],i=[r.title,`=`.repeat(r.title.length),``];return e.requests.length||i.push(r.none),e.requests.forEach((e,t)=>{let a=_(e,n);i.push(`${t+1}. ${r.type[e.type]} — ${e.controllerName||`?`} — ${r.st[e.status]}`),e.sentOn&&i.push(`   ${r.sent} ${e.sentOn}`),a.due&&i.push(`   ${r.due} ${a.due}${a.state===`overdue`?` (${r.over})`:``}`),e.notes&&i.push(`   ${r.notes}: ${e.notes}`),e.text&&i.push(``,`   --- ${r.letter} ---`,...e.text.split(`
`).map(e=>`   `+e),``)}),i.join(`
`)}var M={fr:e=>`Échéance de réponse (RGPD) : ${e}`,en:e=>`GDPR reply deadline: ${e}`,nl:e=>`Antwoordtermijn (AVG): ${e}`};function N(e,t,n=new Date){let r=g(e.sentOn);if(!r)return null;let i=(e.status===`extended`?r.extended:r.initial).replace(/-/g,``),a=n.toISOString().replace(/[-:]/g,``).replace(/\.\d+/,``),o=M[t](e.controllerName||(t===`nl`?`organisatie`:`organisation`));return[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//DataRightsKit//Rights Kit//EN`,`BEGIN:VEVENT`,`UID:${e.id}@datarightskit.local`,`DTSTAMP:${a}`,`DTSTART;VALUE=DATE:${i}`,`SUMMARY:${(e=>e.replace(/[\\;,]/g,e=>`\\`+e).replace(/\n/g,`\\n`))(o)}`,`END:VEVENT`,`END:VCALENDAR`,``].join(`\r
`)}export{g as a,O as c,d,D as f,_ as i,N as l,j as m,o as n,C as o,k as p,u as r,v as s,x as t,f as u};