// Lecture courante d’Aujourd’hui. Les lignes suivent les douze maisons.
// Dans chaque ligne, l’ordre des scènes suit A : conjonction, opposition,
// carré, trigone, sextile, quinconce. Le texte reste entier pour que la
// proposition réponde toujours à la situation décrite.
const sadimJour=(()=>{
 const situations=[
 [
  ['Te présenter avec tes mots',
   'Si on te demande de te présenter aujourd’hui, quel détail te vient avant ton métier ou ton rôle dans la famille ? La première chose que tu as envie de raconter peut en dire long sur ce qui prend de la place dans ta vie.',
   'Essaie de commencer par là, même si tu n’as pas encore de nom pour cette activité.'],
  ['Quand on parle pour toi',
   'Un proche peut raconter ton histoire avec beaucoup de tendresse et te donner un rôle qui ne te ressemble plus. Tu peux aimer sa version du passé et vouloir raconter la suite autrement.',
   'Quelle phrase aimerais-tu pouvoir finir sans que quelqu’un la termine à ta place ?'],
  ['Le droit de changer d’avis',
   'Si tu as donné ton accord un peu vite, le plus inconfortable aujourd’hui sera peut-être de revenir sur ta parole. Pense à ce que tu savais au moment de dire oui. Qu’as-tu appris depuis ?',
   'C’est souvent plus simple de commencer la conversation par ce qui a changé.'],
  ['Un geste qui te ressemble',
   'Il y a des endroits où tu entres sans préparer ta façon de parler ni surveiller tes gestes. Repense à la dernière personne avec qui tu as eu cette liberté.',
   'Ce qu’elle fait pour te laisser de la place, tu pourrais aussi le demander ailleurs. Parfois, il suffit qu’on te laisse le temps de chercher tes mots.'],
  ['Choisir comment entrer',
   'Tu pourrais avoir envie de rejoindre un groupe et très peu envie de te présenter devant tout le monde. Il existe peut-être une personne avec qui tu aimerais d’abord faire connaissance.',
   'Une conversation à deux avant la rencontre peut changer ta façon de franchir la porte.'],
  ['Une habitude à ta mesure',
   'Un petit effort pour avoir l’air à l’aise peut finir par occuper toute ton attention. Rire dès qu’il y a un silence, par exemple, laisse peu de temps pour savoir ce que tu en penses.',
   'Au prochain silence, qu’aurais-tu envie de faire si tu laissais aussi à l’autre le soin de relancer la conversation ?']
 ],[
  ['Ce que vaut ton temps',
   'Une demande de cinq minutes peut mobiliser toute une matinée si tu dois te préparer, te déplacer puis retrouver le fil de ton travail.',
   'Avant d’annoncer un prix ou de rendre un service aujourd’hui, compte le temps qui s’écoule entre le moment où tu t’interromps et celui où tu peux vraiment reprendre.'],
  ['Le prix d’une invitation',
   'Deux personnes peuvent se réjouir de la même sortie et avoir des budgets très différents. Si le prix te gêne, tu risques de décliner une invitation qui te faisait pourtant plaisir.',
   'Tu peux proposer un lieu qui te convient dès le départ. Cela laisse aussi aux autres la liberté de dire ce qui leur est possible.'],
  ['Deux dépenses, une priorité',
   'Si deux dépenses se disputent la même somme, regarde ce que chacune t’éviterait dans les jours à venir. Un achat modeste qui t’épargne un trajet quotidien peut compter davantage qu’une belle occasion.',
   'Laquelle des deux peux-tu reporter sans que ce délai te coûte plus cher ?'],
  ['Ce que tu sais déjà faire',
   'Une chose que tu fais avec aisance peut avoir beaucoup de valeur pour quelqu’un d’autre. La facilité du geste fait parfois oublier le temps qu’il t’a fallu pour l’apprendre.',
   'Si on te demande une estimation, pense à ce que ton expérience permet de gagner en essais, en erreurs ou en heures de travail.'],
  ['Mettre les moyens en commun',
   'Avant d’acheter un outil ou de réserver un espace, il peut valoir la peine de savoir qui, autour de toi, en aurait aussi l’usage.',
   'Un partage devient intéressant si chacun peut dire quand il en a besoin et qui s’occupe de l’entretien. Commencer par un seul essai permet de voir si ça vous va.'],
  ['La dépense qui passe inaperçue',
   'Il y a les frais prévus et tous les petits achats qui rendent un engagement possible. Un repas dehors, une course tardive ou du matériel avancé pour tout le monde peuvent changer le compte.',
   'Reprends une journée ordinaire. Quelle dépense pourrais-tu partager avec les personnes qui en bénéficient aussi ?']
 ],[
  ['Le message que tu veux envoyer',
   'Tu peux avoir beaucoup à expliquer et une seule chose à demander. Si ton message s’allonge à chaque relecture, essaie de retrouver la phrase à laquelle tu attends vraiment une réponse.',
   'Qu’est-ce qui changerait si tu la mettais au début ?'],
  ['Deux souvenirs de la même scène',
   'Si un proche se rappelle une conversation autrement que toi, écoute le moment précis où vos récits se séparent. Vous avez peut-être entendu les mêmes mots et compris deux promesses différentes.',
   'Ce qu’il reste à décider aujourd’hui peut se régler même si vos souvenirs ne coïncident pas.'],
  ['Quand les mots vont trop vite',
   'Une réponse courte peut te sembler sèche, surtout si tu as pris du temps pour écrire. Avant de répondre sur le même ton, demande-toi ce que tu aurais besoin d’entendre de vive voix.',
   'Une question précise au téléphone peut éviter une longue dispute par messages.'],
  ['Ce que tu peux transmettre',
   'Une explication donnée en passant peut débloquer quelque chose pour une personne de ton entourage. Le plus utile sera peut-être le détail que tu omets d’habitude parce qu’il te paraît évident.',
   'Si tu lui montres comment tu t’y prends, laisse-lui aussi faire un essai à sa façon.'],
  ['Trouver la bonne personne',
   'Une information que tu cherches depuis longtemps circule peut-être tout près de toi. La personne qui a déjà fait la démarche saura souvent te dire où elle a perdu du temps.',
   'Aujourd’hui, à qui pourrais-tu poser une question assez précise pour qu’une réponse de deux lignes te suffise ?'],
  ['Les mots qu’on te demande de porter',
   'Transmettre une nouvelle entre deux proches peut te placer au milieu d’une discussion qui leur appartient. Un mot ajouté pour adoucir le ton risque de passer pour ton avis.',
   'Tu peux les mettre en contact et leur laisser le choix des mots.']
 ],[
  ['Une place chez toi',
   'Si tu dois tout ranger dès que quelqu’un rentre, même une activité qui te plaît peut devenir difficile à reprendre. Ce qui te manque tient peut-être à une table disponible ou à une porte qui ferme.',
   'Quel petit espace aimerais-tu pouvoir retrouver ce soir tel que tu l’as laissé ?'],
  ['Accueillir sans t’effacer',
   'Tu peux avoir envie de recevoir quelqu’un et savoir que tu auras besoin de calme ensuite. Si l’heure de la visite reste floue, tu risques de passer la journée à attendre.',
   'Proposer une heure de début et de fin peut te rendre le plaisir de cette rencontre.'],
  ['Qui s’en souvient pour tout le monde ?',
   'À la maison, penser au rendez-vous, vérifier les réserves et rappeler ce qui manque prend parfois autant de temps que les courses elles-mêmes.',
   'Si tu veux partager une tâche, essaie de confier aussi le soin de remarquer quand elle doit être faite.'],
  ['Un endroit où reprendre souffle',
   'Il suffit parfois d’une odeur de cuisine ou d’une voix connue pour sentir les épaules redescendre. Qu’est-ce qui te permet de retrouver cette sensation là où tu habites aujourd’hui ?',
   'Un geste familier peut t’aider à faire une place à ce qui te manque dans un lieu qui a changé.'],
  ['S’arranger entre proches',
   'Un coup de main tout près de chez toi peut libérer une soirée entière. Il sera plus facile à demander si tu sais exactement ce qui te soulagerait.',
   'Entre garder une clé, aller chercher un colis et passer une heure avec quelqu’un, quelle aide ferait une vraie différence aujourd’hui ?'],
  ['Le temps de rentrer',
   'Quand la journée se poursuit par messages jusque dans ta chambre, tu peux passer une heure chez toi à attendre la prochaine demande sans vraiment te reposer.',
   'Si tu en as la liberté, choisis quel échange peut attendre demain et préviens la personne concernée.']
 ],[
  ['Ce que tu ferais pour le plaisir',
   'Une envie peut disparaître très vite si tu commences par te demander ce qu’elle va donner ou qui voudra la voir.',
   'Aujourd’hui, quel début te ferait assez plaisir pour que tu y consacres un moment, même si personne n’en voit jamais le résultat ?'],
  ['À qui veux-tu plaire ?',
   'L’envie de retrouver quelqu’un et le plaisir de lui plaire peuvent se ressembler. Une fois l’invitation arrivée, il devient plus facile de sentir la différence.',
   'Imagine le temps que vous passeriez ensemble après les premières minutes. De quoi as-tu envie à cet instant-là ?'],
  ['Une soirée déjà prise',
   'Si tu attends que tout soit terminé pour retrouver une activité qui te plaît, elle risque encore de passer après le reste. Qui pourrait s’occuper de ce qui t’en empêche ce soir ?',
   'Une heure qu’on garde pour soi peut demander une vraie discussion sur le partage des tâches.'],
  ['Retrouver le goût du jeu',
   'Tu pourrais retrouver plus facilement ton élan en reprenant quelque chose que tu connais bien. Une chanson, une recette ou un jeu familier laisse de la place pour changer un détail.',
   'À quel moment as-tu envie de quitter les règles pour voir ce que tu inventerais ?'],
  ['Une invitation à essayer',
   'Si une idée te plaît mais que tu hésites à la montrer, pense à la personne avec qui tu aimerais la tenter. On n’attend pas la même chose de quelqu’un qui participe et de quelqu’un qui juge.',
   'Tu peux proposer un essai à deux et garder les commentaires pour plus tard.'],
  ['Ce que le public change',
   'Filmer un moment agréable peut modifier la façon dont tu le vis. Dès que tu imagines les regards, une partie de ton attention passe à ce que les autres verront.',
   'Y a-t-il un instant de cette journée que tu préférerais garder entre vous ?']
 ],[
  ['Le premier geste de la journée',
   'Ce que tu fais dès le réveil donne parfois à d’autres le pouvoir de choisir la suite. Ouvrir une messagerie peut suffire à faire passer cinq petites demandes avant ta propre tâche.',
   'Si tu disposes d’un peu de temps avant de répondre, à quoi voudrais-tu le consacrer ?'],
  ['Qui peut prendre sa pause ?',
   'Quand deux personnes doivent se relayer, le repos de l’une dépend de l’heure à laquelle l’autre arrive. Une habitude de quelques minutes finit parfois par peser toujours du même côté.',
   'Quel horaire vous permettrait de finir tous les deux à l’heure prévue ?'],
  ['Ce qui peut attendre',
   'Si on te confie une urgence alors que ta journée est déjà pleine, le risque est de tout accepter puis de raccourcir ta pause pour y arriver.',
   'Une question rend le choix visible. Parmi les tâches déjà prévues, laquelle peut passer à demain et qui se charge de prévenir les personnes concernées ?'],
  ['Le geste devenu facile',
   'Une petite habitude peut te faire gagner du temps sans que tu t’en rendes compte. Pense au moment précis où la tâche devient plus facile pour toi que pour une personne qui débute.',
   'En partageant cette astuce, tu peux aussi rendre possible un vrai relais le jour où tu en auras besoin.'],
  ['Un relais à organiser',
   'Une personne peut avoir dix minutes libres au moment où tu manques de temps et se trouver dans la situation inverse un peu plus tard.',
   'Avant de vous répartir les tâches à parts égales, regardez à quelle heure chacun peut réellement s’en occuper.'],
  ['Les minutes entre deux tâches',
   'Passer d’un appel à un rendez-vous demande parfois de traverser une ville, parfois seulement de retrouver ses mots. Dans les deux cas, il manque souvent ce temps sur le calendrier.',
   'Regarde les deux moments les plus rapprochés de ta journée. De combien de minutes aurais-tu besoin entre les deux ?']
 ],
 [
  ['Ce que vous acceptez ensemble',
   'Avant de dire oui à un projet à deux, essaie de raconter à l’autre ce que tu imagines pour la première semaine. C’est souvent là qu’apparaît la différence entre vos attentes.',
   'Qui prendra la première initiative et de quelle réponse aura besoin cette personne pour continuer ?'],
  ['Deux envies à la même table',
   'Tu peux comprendre parfaitement la demande de l’autre et tenir à une chose incompatible avec elle. À force d’expliquer ton point de vue, tu risques de laisser croire qu’il reste à te convaincre.',
   'Quelle partie de ta décision peux-tu encore discuter, et laquelle as-tu déjà prise ?'],
  ['Le désaccord qui revient',
   'Si vous vous disputez encore au sujet du même détail, regarde ce qui se passe juste après la discussion. Est-ce toujours la même personne qui doit modifier ses plans ?',
   'Cette fois, une solution pourrait commencer par inverser les rôles pour une journée.'],
  ['Ce qui rend la confiance possible',
   'Une entente peut te sembler naturelle parce que l’autre a pris soin de vérifier ce qui te convenait. Il y a peut-être un geste très précis derrière cette facilité.',
   'Le lui dire aujourd’hui peut aussi lui donner l’occasion de te confier ce qui rendrait les choses plus simples de son côté.'],
  ['Un accord à l’essai',
   'Tu n’as peut-être pas besoin de savoir si une collaboration durera pour décider si tu as envie de commencer. Il peut être plus facile de vous entendre sur un premier pas.',
   'À quelle date pourriez-vous vous retrouver pour décider librement de la suite ?'],
  ['Quand l’accord vieillit',
   'Un arrangement qui vous convenait à tous les deux a pu devenir lourd depuis qu’un horaire, un revenu ou une envie a changé.',
   'Quelle petite clause modifierais-tu aujourd’hui si vous deviez reprendre cet accord depuis le début ?']
 ],[
  ['Ce qu’on se doit',
   'Un geste d’entraide peut rapprocher deux personnes et laisser une question en suspens. La personne qui donne et celle qui reçoit savent-elles toutes les deux si quelque chose est attendu en retour ?',
   'Un mot sur ce point aujourd’hui peut éviter que la gratitude se transforme en dette silencieuse.'],
  ['Partager le risque',
   'Payer la même somme ne représente pas le même effort quand l’un des deux peut attendre un remboursement et que l’autre a besoin de cet argent dès demain.',
   'Si une dépense commune se présente, demandez-vous combien de temps chacun peut réellement avancer sa part.'],
  ['Si le projet s’arrête',
   'Avant d’engager des frais pour plusieurs personnes, imagine que le rendez-vous soit annulé. À quel nom la réservation serait-elle faite et qui aurait déjà déboursé l’argent ?',
   'La réponse indique ce qu’il vaut mieux décider ensemble avant de réserver.'],
  ['Accepter un appui',
   'Un proche pourrait te soulager si tu t’épuises à tout faire sans aide. Si tu hésites, c’est peut-être la crainte de lui devoir ensuite une disponibilité sans fin.',
   'Demander quelle forme d’aide lui convient et jusqu’à quand peut rendre la proposition plus facile à accepter.'],
  ['Une solution à plusieurs',
   'Deux petites contributions peuvent être plus faciles à obtenir qu’un engagement lourd auprès d’une seule personne. Il reste à savoir qui fera le lien entre les participants.',
   'Quelle part du travail d’organisation pourrait aussi être partagée dès le départ ?'],
  ['Le reste à payer',
   'Une dépense partagée peut être réglée depuis longtemps et continuer à coûter du temps à la personne qui garde les justificatifs et relance les autres.',
   'Si c’est toi qui t’en occupes, quelle dernière démarche quelqu’un d’autre pourrait-il reprendre ?']
 ],[
  ['Une idée qui te déplace',
   'Il y a parfois une phrase qu’on relit parce qu’elle met des mots sur une expérience restée longtemps confuse. Qu’est-ce qu’elle te permet de comprendre aujourd’hui ?',
   'Essaie de raconter cette idée à partir d’une scène que tu as vécue. Les moments où elle explique moins bien les choses sont souvent les plus intéressants.'],
  ['Un point de vue éloigné du tien',
   'Tu as peut-être lu beaucoup de choses sur un lieu que la personne en face de toi connaît pour y avoir vécu. Ce qu’elle raconte risque de bousculer une conviction qui compte pour toi.',
   'Quel détail de son expérience aimerais-tu comprendre avant de lui répondre ?'],
  ['Ce qui rend le départ possible',
   'Tu peux avoir très envie de partir ou d’apprendre quelque chose et buter sur une difficulté terre à terre. Le prix, la langue ou les horaires changent parfois entièrement le choix.',
   'Quel obstacle vaut la peine d’être vérifié en premier, avant de renoncer à tout le projet ?'],
  ['Le chemin déjà parcouru',
   'Une idée qui te paraissait obscure il y a quelques mois peut devenir limpide après une expérience très ordinaire. Tu as peut-être déjà trouvé un exemple qui manquait à l’explication.',
   'Reviens au passage que tu avais laissé de côté. Qu’est-ce que tu y lis désormais autrement ?'],
  ['Une porte d’entrée pour apprendre',
   'Si une discipline t’attire, une conversation avec quelqu’un qui vient de commencer peut t’apprendre ce que les programmes de formation laissent de côté.',
   'Demande-lui ce qui a été difficile la première semaine et ce qui lui a donné envie de revenir.'],
  ['Ce qui se perd en traduction',
   'Un mot très familier dans une langue peut devenir embarrassant dans une autre. Selon le lieu où tu te trouves, une formule de politesse peut même passer pour une marque de distance.',
   'Si un échange te laisse perplexe, comment une personne du lieu aurait-elle formulé la même demande ?']
 ],[
  ['Ce que ton nom engage',
   'Si ton nom doit apparaître au bas d’un travail collectif, tu peux avoir envie que ta contribution soit reconnue et hésiter à répondre de l’ensemble.',
   'Quelle partie voudrais-tu pouvoir relire ou modifier avant qu’on la présente en ton nom ?'],
  ['La place qu’on te propose',
   'Une proposition peut être flatteuse et t’éloigner du travail que tu aimes faire. Imagine une journée ordinaire une fois la nouveauté passée.',
   'Combien de temps passerais-tu à faire ce qui t’intéresse, et combien à expliquer ou à défendre les décisions des autres ?'],
  ['Répondre d’une décision',
   'On peut te demander d’expliquer une décision à des personnes qui en subiront les effets, alors que tu as eu peu de poids dans le choix final.',
   'Avant cette conversation, vérifie ce que tu peux encore changer et qui peut répondre aux questions qui dépassent ton rôle.'],
  ['Un travail qui devient visible',
   'Si quelqu’un salue aujourd’hui la qualité d’un résultat, c’est peut-être le moment de raconter les étapes de ton travail. Ce qui t’a pris le plus de temps est parfois ce qui se voit le moins.',
   'Quelle contribution, la tienne ou celle d’un autre, aimerais-tu que l’on retienne ?'],
  ['Une personne peut ouvrir la discussion',
   'Pour qu’une idée soit entendue, il suffit parfois qu’une personne déjà invitée à la réunion te fasse une place à la table.',
   'Si tu sollicites cet appui, précise si tu souhaites une présentation, une recommandation ou la possibilité de parler en ton nom.'],
  ['Le travail qui déborde du rôle',
   'Il arrive qu’on continue à s’adresser à toi pour une responsabilité que tu as quittée. Chaque réponse rend service sur le moment et entretient l’habitude.',
   'À qui pourrais-tu passer la main aujourd’hui pour que la prochaine demande arrive directement au bon endroit ?']
 ],[
  ['Réunir les bonnes personnes',
   'Une idée que tu portes depuis quelque temps peut prendre une forme inattendue quand tu la racontes à plusieurs personnes. Chacune y entend ce dont elle a besoin.',
   'Avant de vous répartir le travail, pourriez-vous dire ce que chacun aimerait avoir créé dans un mois ?'],
  ['Garder ta voix dans le groupe',
   'Tu peux tenir aux personnes avec qui tu t’engages et être en désaccord avec la décision qu’elles s’apprêtent à prendre. Se taire pour préserver le lien a aussi un coût.',
   'À qui pourrais-tu d’abord confier ton objection pour avoir un appui au moment d’en parler au groupe ?'],
  ['Qui manque autour de la table ?',
   'Si les mêmes personnes prennent toutes les décisions, regarde le lieu et l’heure des rencontres. Il est possible que d’autres aient déjà fait savoir qu’elles ne pouvaient jamais venir à ce moment-là.',
   'Que changerait une autre manière de recueillir leur avis avant de décider ?'],
  ['Les liens déjà là',
   'Une personne que tu connais depuis longtemps peut comprendre très vite ce que tu cherches à faire. Vous avez peut-être déjà traversé ensemble une situation comparable.',
   'Quel geste de sa part t’avait été utile alors, et pourrais-tu le lui demander plus clairement cette fois ?'],
  ['Faire les présentations',
   'Deux personnes de ton entourage pourraient s’aider sans que tu aies besoin de coordonner toute la suite. Encore faut-il que chacune ait le temps et l’envie de cette rencontre.',
   'Un message à chacune peut suffire pour savoir si tu peux les présenter.'],
  ['Ce qui fait tenir le groupe',
   'Il faut du temps pour relancer les absents, trouver une salle et accueillir les nouveaux. Quand une personne s’en charge toujours, les autres peuvent croire que tout se fait tout seul.',
   'La prochaine fois que vous vous retrouvez, quelle tâche pourriez-vous faire tourner ?']
 ],[
  ['Un moment sans témoin',
   'Tu peux avoir besoin d’un moment de solitude même après une rencontre qui t’a fait du bien. Certaines émotions deviennent plus lisibles quand tu n’as plus à répondre à personne.',
   'Si tu pouvais laisser une demi-heure vide aujourd’hui, à quel moment de la journée en aurais-tu le plus besoin ?'],
  ['Le silence et la présence',
   'Ton besoin de distance peut être pris pour du désintérêt par une personne qui attend de tes nouvelles. Tu n’as peut-être pas encore les mots pour lui expliquer ce que tu traverses.',
   'Si tu en as envie, tu peux simplement lui dire à quel moment tu aimerais reprendre contact.'],
  ['La fatigue qui reste après',
   'Une situation peut être terminée depuis plusieurs jours et continuer à occuper tes soirées. Tu repenses à ce que tu aurais voulu répondre et tu prépares des conversations qui n’auront peut-être jamais lieu.',
   'Y a-t-il encore une démarche que tu souhaites faire, ou as-tu surtout besoin que quelqu’un entende ce qui s’est passé ?'],
  ['Le calme qu’on te laisse',
   'Il y a des personnes auprès de qui tu peux te taire sans que le silence devienne gênant. Si tu as peu d’énergie aujourd’hui, leur compagnie peut te convenir davantage qu’une longue conversation.',
   'Qu’aimerais-tu faire à deux sans avoir besoin de beaucoup parler ?'],
  ['L’aide qu’on peut demander en privé',
   'Une difficulté peut sembler plus lourde quand la seule façon d’obtenir de l’aide paraît être de tout raconter devant les autres.',
   'Existe-t-il une personne à qui tu pourrais confier juste ce qu’il faut pour qu’elle t’accompagne dans une première démarche ?'],
  ['Quand tu restes joignable',
   'Quand tu gardes un œil sur ton téléphone pour rester joignable, une partie de toi continue de guetter le prochain message. Même une soirée tranquille peut alors ressembler à une permanence.',
   'Si quelqu’un dépend de ta réponse, pouvez-vous convenir ensemble de ce qui justifie de t’appeler ce soir ?']
 ]
 ];
 // Une seconde échelle de temps. Dans chaque domaine, une lecture pour
 // Jupiter, Saturne, Uranus, Neptune et Pluton, dans l’ordre des éphémérides.
 const fond=[
 [
  'Tu pourrais découvrir une facette de toi en acceptant un rôle dont tu n’as pas encore l’habitude. Laisse-toi le temps de voir si tu aimes vraiment l’occuper.',
  'Une responsabilité que tu assumes depuis longtemps peut finir par se confondre avec ton identité. Qui serais-tu aux yeux de tes proches si tu la partageais ?',
  'Changer une habitude bien visible peut surprendre les personnes qui comptent sur ta façon habituelle de réagir. Leur surprise te dira aussi ce qu’elles attendaient de toi.',
  'À force de t’adapter aux attentes des autres, il peut devenir difficile de reconnaître tes propres envies. Les choix que tu fais sans témoin sont une piste.',
  'Observe les situations où tu dois justifier un choix qui ne concerne que toi. La personne auprès de qui tu te justifies a-t-elle encore le pouvoir de te l’interdire ?'
 ],[
  'Une activité qui rapporte davantage peut aussi demander plus de trajets ou de matériel. Pour juger de ce que tu y gagnes, compare deux semaines entières.',
  'Une petite somme qui revient chaque mois peut peser plus lourd qu’un achat exceptionnel. Quelle dépense limite le plus ta liberté de changer de projet ?',
  'Si tes revenus varient, la date à laquelle ils arrivent peut compter autant que le montant. Pouvoir en discuter à l’avance te laisserait plus de choix.',
  'Un prix annoncé peut sembler généreux aussi longtemps que le nombre d’heures reste flou. Le détail du travail attendu mérite une place dans l’accord.',
  'L’argent disponible et le pouvoir de décider de son usage peuvent appartenir à deux personnes différentes. À quelles conditions peux-tu disposer de ce que tu gagnes ?'
 ],[
  'Une conversation régulière avec quelqu’un de ton entourage peut devenir un véritable apprentissage. Quel sujet revient chaque fois que vous prenez le temps de parler ?',
  'Une parole donnée il y a longtemps peut continuer à t’obliger. Cela vaut la peine de vérifier si la personne qui l’a reçue en attend toujours la même chose.',
  'Changer de moyen de communication peut modifier qui ose te répondre. Une personne discrète en réunion peut avoir beaucoup à dire par écrit.',
  'Une histoire entendue souvent finit par prendre l’allure d’un souvenir personnel. Que reste-t-il du récit si tu distingues ce que tu as vu de ce qu’on t’a raconté ?',
  'Dans une famille ou un quartier, la personne qui détient les nouvelles peut choisir qui apprend quoi et à quel moment. À qui peux-tu parler directement ?'
 ],[
  'Faire plus de place à un proche peut enrichir la vie chez toi. Il reste à savoir comment préserver un peu de temps et d’espace pour chacun.',
  'Ce que tu assumes pour les tiens peut avoir grandi au fil des années sans que vous en reparliez. Qui pourrait partager cette responsabilité dans la durée ?',
  'Une évolution dans ta façon de vivre peut demander de revoir une règle ancienne à la maison. Laquelle gardes-tu surtout parce qu’elle a toujours existé ?',
  'L’idée que tu te fais du lieu idéal peut rendre moins visibles tes besoins ordinaires. Dans quel endroit dors-tu bien et te sens-tu libre de rentrer à ton heure ?',
  'Une décision sur le logement peut révéler qui a vraiment son mot à dire dans la famille. Pense à la différence entre avoir une clé et pouvoir choisir de rester.'
 ],[
  'Une activité commencée pour le plaisir pourrait prendre plus de place. De quelles conditions aurais-tu besoin pour continuer à l’aimer si d’autres personnes s’y intéressaient ?',
  'Un projet qui compte pour toi a peut-être surtout besoin d’un rendez-vous régulier. Une heure que tu peux retrouver chaque semaine vaut parfois mieux qu’une longue attente.',
  'Ce qui t’amuse ou t’attire peut changer bien avant que tu saches comment en parler. Qu’as-tu envie de découvrir sans promettre de continuer ?',
  'Une rencontre peut nourrir beaucoup d’histoires possibles. Les moments que vous choisissez réellement de passer ensemble t’aideront à reconnaître ce que vous désirez tous les deux.',
  'Quand une passion occupe presque toute la place, qui peut encore décider du rythme auquel tu t’y consacres ?'
 ],[
  'Si ton activité se développe, regarde quelle part de la semaine reste disponible pour préparer, ranger et récupérer. Ces heures comptent dans ce que tu peux accepter.',
  'Une organisation qui tient pendant une semaine chargée peut devenir épuisante si elle dure. Quel effort exceptionnel est en train de devenir la norme ?',
  'Ce qui te rendrait une part de liberté au quotidien peut être très concret, comme pouvoir déplacer une journée de travail sans perdre une journée de revenu.',
  'Un service rendu de temps à autre peut devenir une tâche régulière sans que personne ne le décide. À quel moment faudrait-il prévoir du temps pour ce travail ?',
  'La personne qui fixe les horaires a beaucoup de pouvoir sur la vie des autres. Dans ta semaine, quels moments peux-tu réellement déplacer ?'
 ],[
  'Une association peut te donner accès à des lieux et à des personnes que tu ne connaissais pas. Quelle place veux-tu y occuper en ton propre nom ?',
  'Avec le temps, une relation prend la forme des promesses que chacun peut tenir. Y en a-t-il une que vous gagneriez à reformuler ensemble ?',
  'Un lien peut rester précieux tout en changeant de forme. Si vous aviez davantage de liberté pour organiser vos rencontres, à quoi ressembleraient-elles ?',
  'Deux personnes peuvent employer les mêmes mots pour décrire un avenir très différent. Parler d’une semaine ordinaire ensemble peut éclairer ce que chacune imagine.',
  'La possibilité de dire non sans perdre aussitôt le lien donne une mesure assez précise de la liberté qu’il laisse à chacun.'
 ],[
  'Un appui financier ouvre parfois une possibilité longtemps inaccessible. Quelle part de la décision reste entre tes mains une fois cet appui accepté ?',
  'Quand on s’engage pour quelqu’un, il est utile de savoir quel geste ou quelle date mettra fin à cette responsabilité.',
  'Si un arrangement financier change, le délai dont chacun dispose pour s’adapter peut faire toute la différence. Comment serait-il décidé ?',
  'Quand un prêt ressemble à un cadeau, le malaise peut n’apparaître que longtemps après. Qu’avez-vous réellement convenu de vous rendre ?',
  'Mettre des ressources en commun pose aussi la question du départ. Que pourrait reprendre chaque personne si elle décidait de quitter le projet ?'
 ],[
  'Un voyage ou une formation peut changer ton idée de ce qui est possible. La personne avec qui tu aimerais partager cette découverte en dit long sur ce qui t’importe.',
  'Faire reconnaître ce que tu as appris peut prendre du temps. Qu’est-ce que tu sais déjà faire et qu’un diplôme ne montre pas encore ?',
  'Une rencontre inattendue peut te faire revoir une conviction ancienne. Tu peux prendre au sérieux ce qui t’étonne avant d’avoir une explication complète.',
  'La distance laisse beaucoup de place à ce qu’on imagine d’un pays ou d’une école. Le récit d’une journée ordinaire sur place peut éclairer ton choix.',
  'Quand une seule voix a longtemps fait autorité pour toi, découvrir les récits qu’elle écartait peut changer ta façon de comprendre toute une histoire.'
 ],[
  'Une proposition plus visible peut t’ouvrir des portes. Regarde aussi si elle te donnera plus de liberté pour choisir le travail d’après.',
  'Si les responsabilités augmentent, le temps, le salaire et le droit de décider suivent-ils le même mouvement ?',
  'Ton envie de changer de direction peut commencer par un geste discret, comme refuser une tâche qui occupait jusque-là l’essentiel de ton rôle.',
  'Un titre prometteur laisse parfois les tâches quotidiennes dans le flou. Qui pourrait te raconter ce que cette fonction exige en pratique ?',
  'Dans une organisation, le titre officiel et le pouvoir d’autoriser une dépense ne vont pas toujours ensemble. Qui peut donner les moyens de réaliser ce qu’on attend de toi ?'
 ],[
  'Élargir ton cercle peut multiplier les invitations. Parmi ces nouvelles relations, lesquelles te donnent envie de construire quelque chose à plusieurs ?',
  'Tenir un engagement collectif demande du temps, même quand personne ne le rémunère. Combien peux-tu en donner régulièrement sans te mettre en difficulté ?',
  'Une amitié peut prendre une autre forme quand vous cessez de fréquenter les mêmes lieux. Quels liens aimerais-tu entretenir en dehors du groupe ?',
  'Le sentiment de partager une cause peut faire oublier vos différences de moyens. Qui peut se permettre de donner du temps gratuitement ?',
  'Dans un groupe, une grande part des choix peut se faire avant les réunions. Qui a accès aux conversations où les premières décisions se prennent ?'
 ],[
  'Une période plus discrète peut te laisser le temps d’apprendre quelque chose à ton rythme. Qu’aimerais-tu approfondir avant d’en parler autour de toi ?',
  'Pour qu’un temps de repos existe vraiment, il faut quelquefois que quelqu’un prenne le relais. Quelle responsabilité continue de te suivre quand tu t’arrêtes ?',
  'Changer ta manière de rester joignable peut te rendre des heures dont tu avais perdu l’usage. À qui veux-tu laisser la possibilité de t’interrompre ?',
  'De loin, on distingue mal un moment de solitude choisi d’une mise à l’écart. Ce qui change tout, c’est la liberté de revenir quand tu le souhaites.',
  'Une chose gardée secrète peut prendre beaucoup d’énergie. À qui pourrais-tu en parler tout en gardant la main sur ce qui sera transmis ?'
 ]
 ];
 // Pour un trigone ou un sextile, chercher où un appui existe déjà.
 // Les lignes suivent les mêmes maisons et les cinq mêmes planètes.
 const appuis=[
 [
  'Les endroits où l’on te laisse essayer plusieurs rôles peuvent te faire découvrir un talent que tu n’aurais pas pensé revendiquer.',
  'Tu as peut-être acquis assez d’expérience pour choisir ce que tu veux continuer à porter. Quelle responsabilité pourrais-tu maintenant transmettre ?',
  'Il est plus facile d’essayer une nouvelle façon de te présenter avec quelqu’un qui ne te connaît pas encore. Quels mots te viennent alors ?',
  'Une image, une chanson ou une tenue peut t’aider à exprimer quelque chose de toi qui résiste encore aux mots.',
  'Le choix de ce que tu gardes pour toi peut te rendre une liberté de parole que tu pensais avoir perdue.'
 ],[
  'Une compétence acquise pour ton propre plaisir pourrait aussi te procurer un revenu. À quelles conditions aurais-tu envie de la proposer à d’autres ?',
  'Une dépense régulière arrive peut-être bientôt à son terme. À quoi aimerais-tu réserver la somme qui se libérera ?',
  'Une autre façon de gagner ta vie peut se tester à petite échelle. Quel premier essai te donnerait une idée du temps que cela prend réellement ?',
  'Quelqu’un peut remarquer la valeur d’une idée que tu peines à chiffrer. Lui demander comment il s’en servirait peut t’aider à fixer un prix.',
  'Connaître le tarif obtenu par d’autres pour le même travail peut changer la somme que tu oses demander.'
 ],[
  'Une personne de ton entourage peut t’ouvrir tout un domaine de connaissances en te montrant simplement comment elle s’y prend.',
  'Garder une trace de ce qui a été décidé peut vous éviter de reprendre la même discussion depuis le début.',
  'Une conversation avec quelqu’un qui ne partage pas tes habitudes peut te donner une façon inattendue de résoudre un problème familier.',
  'Si un sujet est difficile à aborder en face à face, une lettre te laisse le temps de chercher les mots. L’autre peut aussi la relire avant de répondre.',
  'Retrouver une ancienne correspondance peut te permettre de vérifier un souvenir que d’autres racontent à ta place.'
 ],[
  'Une pièce ou un moment de la semaine pourrait servir à vous retrouver chez toi. Qui aimerais-tu pouvoir inviter plus souvent ?',
  'Une organisation plus régulière entre proches peut alléger les journées de chacun. Quel arrangement a déjà bien fonctionné, même une seule fois ?',
  'Bouger un meuble ou échanger deux pièces peut te donner un coin à toi sans bouleverser toute la maison.',
  'Un récit de famille peut reprendre vie grâce à un objet ordinaire. Qui saurait te raconter comment il est arrivé chez vous ?',
  'Un proche peut t’aider à rouvrir une discussion sur le logement ou le partage des biens que tu n’avais jamais pu mener jusqu’au bout.'
 ],[
  'Le plaisir de montrer ce que tu fais peut revenir au contact d’un public inattendu. À qui aimerais-tu donner la primeur de ton prochain essai ?',
  'Un créneau fixe pour une activité que tu aimes évite de devoir chaque fois négocier le droit de t’y consacrer.',
  'Changer une seule règle d’un jeu ou d’une pratique que tu connais bien peut faire apparaître une envie nouvelle.',
  'Un rêve dont tu ne gardes qu’une couleur ou une sensation peut suffire à donner un début à quelque chose que tu veux créer.',
  'Un désir que tu avais longtemps préféré taire peut devenir plus facile à nommer auprès de quelqu’un qui sait accueillir un refus.'
 ],[
  'En montrant ton travail à quelqu’un, tu peux découvrir ce qui pourrait se faire à deux et le temps que vous y gagneriez.',
  'Un horaire qui a bien fonctionné pendant quelques jours mérite peut-être de devenir la règle. Qui pourrait en faire un accord durable ?',
  'Une tâche qui te pèse pourrait se faire ailleurs ou à une autre heure. Un essai sur une semaine te dirait ce que cela change pour toi.',
  'La personne qui remarque ta fatigue avant que tu en parles peut aussi t’aider à repérer le moment de la journée où tout s’accumule.',
  'Une entente entre collègues peut vous donner du poids pour demander ensemble un changement de cadence ou de planning.'
 ],[
  'Un projet à deux peut élargir le cercle de chacun. Comment faire pour que les nouvelles rencontres restent accessibles aux deux personnes ?',
  'Une promesse tenue plusieurs fois peut te donner assez de confiance pour envisager un engagement plus long.',
  'Vous pourriez vous découvrir autrement en changeant de lieu ou en échangeant les rôles que vous prenez d’habitude.',
  'Un moment partagé sans programme peut vous aider à retrouver ce qui vous plaît dans la présence de l’autre.',
  'La confiance construite à deux peut te permettre de dire ce que tu avais jusque-là accepté par peur de perdre le lien.'
 ],[
  'Une aide proposée pourrait te permettre de commencer plus tôt que prévu. Quelles conditions te laisseraient libre de choisir la suite ?',
  'Un échéancier qui tient compte des rentrées d’argent de chacun peut rendre une dette plus facile à aborder ensemble.',
  'Il existe peut-être une autre façon de partager les frais, en tenant compte des heures que chacun donne déjà au projet.',
  'Une conversation discrète peut te permettre de demander de l’aide sans devoir exposer ta situation à tout le groupe.',
  'Avoir accès aux mêmes comptes et aux mêmes documents permet à chacun de prendre part aux décisions sur l’argent commun.'
 ],[
  'Une personne rencontrée en chemin peut te donner envie d’étudier longtemps une question que tu croyais passagère.',
  'Un apprentissage ancien peut enfin trouver un usage précis. Dans quelle situation te sens-tu capable de guider une personne qui débute ?',
  'Une expérience loin de tes habitudes peut te montrer qu’une règle que tu croyais universelle est un choix qu’on pourrait discuter.',
  'Découvrir une œuvre dans sa langue d’origine peut te faire entendre ce qu’une première traduction avait laissé de côté.',
  'L’accès à une autre source peut te permettre de reprendre une recherche là où une version officielle fermait la discussion.'
 ],[
  'Quelqu’un qui a vu ton travail de près peut en parler dans un lieu auquel tu n’as pas encore accès. Quel exemple aimerais-tu lui confier ?',
  'Ce que tu assumes déjà dans les faits pourrait enfin être reconnu dans ta fonction. Quels moyens cela te donnerait-il pour la suite ?',
  'Un changement dans une équipe peut libérer une place pour une idée que tu n’avais jamais pu essayer.',
  'Une personne attentive à tes idées peut t’aider à leur donner une forme que d’autres comprendront assez bien pour les soutenir.',
  'L’appui de quelqu’un qui connaît les lieux de décision peut te permettre de présenter toi-même un dossier qui te concerne.'
 ],[
  'Deux cercles que tu fréquentes séparément pourraient avoir beaucoup à partager. Autour de quelle activité aimerais-tu les réunir ?',
  'Une habitude simple, comme se retrouver à date fixe, peut donner une vie durable à une amitié que les emplois du temps compliquent.',
  'Un groupe qui accepte les arrivées et les départs peut te permettre de participer à un projet sans renoncer à tes autres engagements.',
  'Une chanson, un repas ou une fête peut rapprocher des personnes qui ne trouveraient pas facilement un langage commun en réunion.',
  'Si plusieurs personnes ont fait la même expérience que toi, rapprocher vos récits peut vous donner les moyens de demander un changement précis.'
 ],[
  'Un lieu où tu peux passer du temps sans devoir faire bonne figure peut devenir un appui régulier. Avec qui as-tu déjà cette liberté ?',
  'Un relais prévu à l’avance peut te rendre un moment de tranquillité chaque semaine, sans devoir le réclamer chaque fois.',
  'Un changement dans tes horaires peut ouvrir un espace de solitude à un moment où tu as encore de l’énergie pour en profiter.',
  'Une musique familière ou une promenade sans destination peuvent te permettre de retrouver un peu de calme après les journées où tu absorbes les soucis des autres.',
  'Confier une histoire difficile à une personne qui saura la garder pour elle peut te rendre le choix du moment où tu voudras en reparler.'
 ]
 ];
 // Le mouvement bref donne la scène du jour. La planète lente la mieux
 // classée reste celle de la synthèse détaillée. Aucun tirage aléatoire.
 function read(c,sky,per,phase){
  const slow=per.find(x=>x.i>=5);
  const personal=per.length>0;
  const visible=personal?
   [...per.filter(x=>x.i===1).slice(0,3),...per.filter(x=>x.i!==1).slice(0,6)]:
   [...sky.filter(x=>x.i===1||x.j===1),...sky.filter(x=>x.i!==1&&x.j!==1).slice(0,5)];
  const lunar=x=>x.i===1||(!personal&&x.j===1);
  const weight=x=>{
   const related=slow&&c.net.byPlanet[slow.j].some(y=>y.i===x.j||y.j===x.j);
   return (x.exact?64:0)+(lunar(x)?30:0)+(x.i<5?12:0)+
     (slow&&slow.j===x.j?10:related?6:0)+(x.j===c.lord?4:0)+(5-x.error);
  };
  const pick=visible.filter(x=>x!==slow).sort((a,b)=>weight(b)-weight(a))[0]||slow;
  // Sans naissance, pas de maisons fictives. Ces thèmes sont simplement
  // des correspondances éditoriales pour le deuxième astre du ciel du jour.
  const themes=[10,4,3,7,1,9,6,11,5,8];
  const sector=personal?pick.natalHouse:pick?themes[pick.j===1?pick.i:pick.j]:12;
  const k=pick?pick.k:[0,4,2,3,1,3,2,4][Math.floor((phase+22.5)%360/45)];
  const [title,scene,reply]=situations[sector-1][k];
  const longue=slow&&(slow.k===3||slow.k===4)?appuis:fond;
  const background=slow&&slow!==pick?longue[slow.natalHouse-1][slow.i-5]:null;
  return {title,scene,reply,background,pick,personal};
 }
 return {read};
})();
