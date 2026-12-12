/* Qadam IELTS: lesson content. All passages and questions are original, written in the style of IELTS Academic
   Reading and Listening. build.py puts this file first, then the shared parts of ../content.js
   (word sets, Grammar Guide, Reading Gym), then after.js.
   Item formats are the same as in ../content.js. d = difficulty: 1 easy (about band 5), 2 medium (6.5), 3 hard (7.5).
   Each unit has a kind for the built-in tutor: tfng, ynng, head, info, gapr, mcq, lis, para. */

const IELTS_SECTIONS = [
  {name:'Reading', share:'Academic Reading: 40 questions in 60 minutes', tone:'s1'},
  {name:'Listening', share:'4 recordings, 40 questions', tone:'s2'},
  {name:'Paraphrase and Skills', share:'the skill behind every IELTS answer', tone:'s3'},
  {name:'Grammar for IELTS', share:'accurate sentences for Writing and Speaking', tone:'s4'},
  {name:'Vocabulary Builder', share:'academic and topic words', tone:'s5'},
];

const Q_PARA = 'Which sentence has the same meaning?';

const IELTS_UNITS = [
{ id:'mcq', sec:0, kind:'mcq', title:'Multiple Choice and Short Answer',
  tip:'Read the question first and underline its key words. Find the part of the passage that matches them, then read that part closely. The right choice usually says the same thing in different words; a choice that repeats the passage word for word is often a trap.',
  lessons:[[
  {p:'The Aral Sea, on the border of Uzbekistan and Kazakhstan, was once the fourth-largest lake in the world. From the 1960s, the two rivers that fed it, the Amu Darya and the Syr Darya, were diverted to irrigate cotton fields. With far less water flowing in, the sea began to shrink, and by the 2000s it had split into several separate bodies of water.',
   q:'What was the main reason the Aral Sea began to shrink?', c:['Water from the rivers feeding it was taken for farming.','The climate of the region became much hotter.','Cotton fields were planted on its former shores.','It split into several separate lakes.'],
   e:'The passage says the rivers "were diverted to irrigate cotton fields," so less water reached the sea. Splitting into several lakes was a result of the shrinking, not its cause.', d:1},
  {p:'Saiga antelopes live on the dry grasslands of Central Asia. Their most unusual feature is a large, flexible nose. In summer, it filters out the dust raised by the herd as it moves; in winter, it warms the freezing air before the air reaches the lungs.',
   q:'According to the passage, what does the saiga\'s nose do in winter?', c:['It heats cold air before the animal breathes it in.','It filters dust out of the air.','It helps the animal find food under the snow.','It lets the herd stay close together.'],
   e:'"Warms the freezing air before the air reaches the lungs" means it heats the air before the animal breathes it in. Filtering dust is the summer job.', d:1},
  {p:'In the 9th century, the scholar Muhammad ibn Musa al-Khwarizmi, born in the region of Khorezm, worked at the House of Wisdom in Baghdad. His book on calculation gave its name to algebra, and the Latin form of his own name later became the word "algorithm."',
   q:'Which English word comes from al-Khwarizmi\'s name?', c:['algorithm','algebra','Khorezm','calculation'],
   e:'The passage says the Latin form of his name "later became the word algorithm." Algebra comes from the title of his book, not from his name.', d:2},
  {p:'Many visitors assume that the blue tiles of Samarkand\'s Registan Square have stayed unchanged since the 15th to 17th centuries, when its three madrasas were built. In fact, earthquakes and neglect had badly damaged the buildings by the early 20th century, and much of the tilework visitors admire today is the result of restoration carried out during the last hundred years.',
   q:'What point does the writer make about the Registan\'s tilework?', c:['Much of what can be seen today has been restored in modern times.','Most of it was destroyed in a single earthquake.','It was added to the madrasas in the 20th century.','Visitors are not allowed to see the original tiles.'],
   e:'"Much of the tilework visitors admire today is the result of restoration carried out during the last hundred years" supports the first choice. The passage mentions earthquakes in general, not a single one, and the madrasas were built centuries earlier.', d:2},
  {p:'Researchers once believed that musical training improves general intelligence. Later studies, which compared children who were randomly assigned to music lessons with children who were not, found only small effects or none at all. Most scientists now think that the earlier link reflected differences between families: children from homes that could afford lessons also tended to do well at school for other reasons.',
   q:'According to the passage, why did early studies find a link between music lessons and intelligence?', c:['The children who took lessons often had other advantages at home.','Music lessons improved the children\'s memory.','The children were randomly assigned to music lessons.','The later studies used too few children.'],
   e:'The final sentence explains the early link: families who could afford lessons gave their children other advantages too. Random assignment was a feature of the later studies, not the early ones.', d:3},
  ]]},
{ id:'para', sec:2, kind:'para', title:'Paraphrase Power',
  tip:'IELTS rarely repeats the words of the passage. It says the same idea in other words. Check every part of the meaning: who does what, how much, how certain, and what causes what. One small word (few, a few, not until, may) can change everything.',
  lessons:[[
  {p:'<p class="lead">Original sentence:</p><p>Few students attended the evening lecture.</p>', q:Q_PARA,
   c:['Only a small number of students went to the evening lecture.','Some students went to the evening lecture.','The evening lecture was popular with students.','No students went to the evening lecture.'],
   e:'"Few" means "not many," so the focus is on how small the number was. "A few" or "some" would sound more positive, and "no students" is too strong.', d:1},
  {p:'<p class="lead">Original sentence:</p><p>The museum will not reopen until the roof has been repaired.</p>', q:Q_PARA,
   c:['The roof must be repaired before the museum can open again.','The museum will reopen while the roof is being repaired.','The museum has closed because the roof was repaired.','The roof will be repaired after the museum reopens.'],
   e:'"Not until X" means X must happen first. Only the first choice keeps that order: repair, then reopen.', d:1},
  {p:'<p class="lead">Original sentence:</p><p>Rising temperatures may be partly responsible for the decline in bee populations.</p>', q:Q_PARA,
   c:['Warmer weather could be one of the reasons there are fewer bees.','Warmer weather is the main reason there are fewer bees.','Fewer bees have caused temperatures to rise.','Bees are moving to cooler regions.'],
   e:'"May" shows possibility and "partly" means one cause among several. The second choice is too certain, and the third reverses cause and effect.', d:2},
  {p:'<p class="lead">Original sentence:</p><p>Although the new bus route is slower, it is considerably cheaper than the train.</p>', q:Q_PARA,
   c:['The new bus costs much less than the train, even though it takes longer.','The new bus is both faster and cheaper than the train.','The train is slower and more expensive than the new bus.','The new bus is slightly cheaper than the train.'],
   e:'The bus is slower but "considerably" (much) cheaper. "Slightly" changes the amount, and the other choices change which one is faster.', d:1},
  {p:'<p class="lead">Original sentence:</p><p>Hardly any of the original manuscripts survived the fire.</p>', q:Q_PARA,
   c:['Almost all of the original manuscripts were destroyed in the fire.','Most of the original manuscripts survived the fire.','None of the original manuscripts were damaged.','The fire started where the manuscripts were kept.'],
   e:'"Hardly any survived" means almost none survived, so almost all were destroyed. Nothing is said about where the fire started.', d:2},
  {p:'<p class="lead">Original sentence:</p><p>The report attributes the drop in tourism to the strong national currency rather than to the poor weather.</p>', q:Q_PARA,
   c:['According to the report, fewer tourists came mainly because the currency was expensive, not because of the weather.','According to the report, poor weather and a strong currency were equally to blame.','According to the report, the weather kept tourists away.','According to the report, the drop in tourism made the currency stronger.'],
   e:'"Attributes A to B" means B caused A. The report blames the strong currency "rather than" the weather, so the weather was not the reason. The last choice reverses cause and effect.', d:3},
  ]]},
];

/* Topic word sets for IELTS, placed before the shared academic sets (see build.py). Same row format as VSETS. */
const IELTS_VSETS = [];

/* Articles in ../content.js point at word sets by index. Drop those for the SAT-only Vocabook sets and shift the rest
   past the IELTS topic sets. */
function IELTS_ARTICLES(list){
  const keep = list.filter(a=>a.set<VOCABOOK_FROM).map(a=>Object.assign(a, {set:a.set+IELTS_VSETS.length}));
  list.splice(0, list.length, ...keep);
}
