'use strict';
/* CMU Pronouncing Dictionary
Copyright (C) 1993-2015 Carnegie Mellon University. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
   The contents of this file are deemed to be source code.

2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in
   the documentation and/or other materials provided with the
   distribution.

This work was supported in part by funding from the Defense Advanced
Research Projects Agency, the Office of Naval Research and the National
Science Foundation of the United States of America, and by member
companies of the Carnegie Mellon Sphinx Speech Consortium. We acknowledge
the contributions of many volunteers to the expansion and improvement of
this dictionary.

THIS SOFTWARE IS PROVIDED BY CARNEGIE MELLON UNIVERSITY ``AS IS'' AND
ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY
NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
// Üreten: araclar/agiz.py. Türk ağzıyla söylenince motorun duyabileceği benzer kelimeler: tek|iki ses değişerek.
(function(k){const a={"ali":"allee|olea elie","arm":"orme|","ate":"et|","back":"bec|","bad":"bed bat|bet","bag":"beg back|bec","bank":"benke|","bed":"bad bet|bat","big":"bic|baek","bird":"baird board bert|bard beard bort","black":"plack blech|","bleeding":"pleading|","blood":"bled|plod pled ballade billet blot bleed","blue":"plew ballou bellew|belew","bread":"brad bret|pret brat","breathe":"brede brees|","brother":"|brodeur breather","bus":"bos bess bis|boss bass","butter":"better bitar|bator batter beater","call":"kol caul|cul","camera":"|camry","can":"ken con kin|kean","cannot":"|kennett connaught connote","car":"cor|care kir","card":"cord cart|ct cared","chocolate":"chocolat|","clean":"killeen|colleen killin","cloud":"clout|","coat":"caught|cot","coffee":"cuffee kofi|","cold":"called colt|","come":"com kem kim|cam keim","cook":"kook|","cup":"cop kip|cap keep","daughter":"dotter|","dead":"dad debt|dat","doctor":"|decter dichter","dog":"|doak dug doc","dogs":"doug's|digs docs","door":"dar|","dress":"tress|","early":"orly|","easy":"izzi|","egg":"ag ek|ack","eight":"et|","eighty":"ettie|","expensive":"expansive|","fast":"fest|","father":"futher fodder|feather","feel":"fil|","fine":"|finney","five":"fife|","four":"far|","fourteen":"fortin|","free":"|fairy","from":"fromm|fram","full":"fool|","get":"gat|","glass":"klas gless|","go":"gaw|ga","good":"get|","grapes":"crepes|creps","green":"crean grin|","have":"half|","head":"had|hat","hello":"hollo hallow|hilo","home":"|hom","honey":"henie hinny|hani heaney","hot":"haut hut|hote hit","hundred":"hindered|","hurts":"hertz|harts","just":"jost gest|","kitchen":"kitchin|","know":"gnaw|na","later":"letter|latter","left":"laughed|","leg":"lag lek|lac","live":"life leve liffe|leaf","look":"luc|","looking":"|lukin","lost":"|lust","love":"lev live luff|leff leve liffe","man":"men|","market":"marquette|marcotte","married":"|merrett","mean":"min|","meat":"mit|","medicine":"madison|","meet":"mit|","miss":"meese|","monday":"mindy|mandi","money":"mani many mini|manni meany","month":"munt|mont meant mint mince","more":"mar|","mother":"|mather","mouth":"mouse|","much":"meche mich|mauch mache meech","name":"|nam","need":"neat|nit","next":"knacks|","no":"gnaw|na","nose":"naus|naas noss","nuts":"nots nets knits|nats","old":"auld olt|ault","olive":"aleph|aleve","one":"wan wen win|venn vin whan wean","order":"ardor|","park":"pork|","pay":"|pah","phone":"fawn|","plate":"plett|platt","please":"|poly's police","pork":"park|","pull":"pool|","rain":"ren|ran","read":"rad ret rid|rat ritt","red":"rad ret|rat","sale":"cel|sal","saw":"so sa|suh","seat":"sit|","seven":"sevin|savin","shirt":"short|schardt","sick":"seaq|","sit":"seat|","six":"seeks|","sleep":"slip|","snow":"|sano","soap":"|sop","son":"sohn sen sin|san seen","sorry":"|siri","speak":"spic|","spring":"sparing|sparring spearing","star":"sitar stohr|stair stear","stop":"|step","summer":"simmer|samir","sun":"sohn sen sin|san seen","sunday":"cindy|sandi","sunny":"|sani","take":"tec|tac","television":"televison|","ten":"tan|","thank":"tank sank|senk","there":"dare|zarr","they":"day|","thirty":"|sortie","this":"dis|zeese","thousand":"|tauzin","three":"tree sri theory|teary siri seery","tooth":"toot|","train":"tirane|tran","tree":"teary|teri","tv":"televison|","under":"ender|ander indoor","very":"wary|","wait":"wet|vet","walk":"valk woke|weck wyk","want":"wont|went wint","watch":"|wich","water":"|voter","week":"wyk|vic","weeks":"wicks|vic's","well":"|val","went":"vent|","what":"watt wet wit whet whit|vet wat wheat","will":"ville weil waal well|veal vaal wal","work":"wark|","wrong":"|roan rung ron","years":"yours|","your":"ure|"};if(typeof module!=='undefined'&&module.exports)module.exports=a;else k.Agiz=a;})(typeof window!=='undefined'?window:globalThis);
