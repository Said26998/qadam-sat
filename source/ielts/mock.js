/* Qadam IELTS: full mock tests (Listening + Academic Reading). build.py adds this file last, for the IELTS page only.
   Every passage, recording and question here is original, written in the style and at the level of the real test.

   A test has L (4 listening parts) and R (3 reading passages); each holds g, a list of question groups:
   - {k:'gap', ins, lim, body, a:{n:['answer','also accepted']}}  body is HTML where {n} becomes a typed box.
   - {k:'mc', ins, qs:[{n, q, c:['A text','B text','C text'], a:index}]}
   - {k:'tf'|'yn', ins, qs:[{n, q, a:'T'|'F'|'N'}]}  TRUE/FALSE/NOT GIVEN or YES/NO/NOT GIVEN (T = TRUE/YES).
   - {k:'match', ins, box, opts:[['A','text'], ...], qs:[{n, q, a:'A'}]}  a drop-down list for each question.
   - {k:'two', ins, ns:[n1,n2], q, c:[...5 choices], a:[i,j]}  choose TWO: one mark for each right letter.
   Listening parts also have about (what the student reads first) and au (the recording, as in content.js:
   [['W'|'M'|'N', 'line']]). Numbers run 1 to 40 in each section. Typed answers are checked with gapOk(). */

const IE_MOCKS = [
{id:'t1', name:'Test 1',
 L:[
  {about:'A man is phoning a community centre to book a place on a course.',
   au:[
    ['W',"Good morning, Riverside Community Centre. How can I help you?"],
    ['M',"Oh, hello. I'm calling about the digital photography course for beginners. I saw it advertised and I'd like to book a place, if there are any left."],
    ['W',"Let me check. Yes, we still have a few places. Shall I give you some details about it first?"],
    ['M',"Yes, please. A friend of mine did it last year, and she said it ran for six weeks. Is that still the case?"],
    ['W',"Not any more. A lot of people said six weeks wasn't long enough, so now it's eight weeks."],
    ['M',"Even better. And which evening is it? I was hoping for Tuesday."],
    ['W',"There was a Tuesday group, but I'm afraid that one filled up very quickly. The only group with spaces now meets on Thursdays."],
    ['M',"Thursday's fine. I'm free most evenings. And where in the building is it?"],
    ['W',"The classes used to be in the main hall, but it's too big and noisy, so this year they're in the Oak Room. That's on the first floor, next to the café."],
    ['M',"The Oak Room. Right. And how much does it cost?"],
    ['W',"The full price for the eight weeks is one hundred and twenty pounds. But can I ask, do you live in Riverside itself?"],
    ['M',"Yes, I do."],
    ['W',"In that case you get twenty per cent off, so it would be ninety-six pounds."],
    ['M',"That's very reasonable. Do I need to buy any equipment?"],
    ['W',"Not really. You just bring your own camera. A phone is fine for the first week, but after that you'll need a proper camera. Oh, and the tutor asks everyone to bring the manual that came with their camera, because every model is a little different."],
    ['M',"I think I've still got mine somewhere. I'll have a look."],
    ['W',"Good. Now, can I take your details? What's your name?"],
    ['M',"Daniel Marsden."],
    ['W',"Could you spell your surname for me?"],
    ['M',"Yes, it's M, A, R, S, D, E, N."],
    ['W',"Thank you. And your address?"],
    ['M',"Twenty-seven Fenwick Road."],
    ['W',"Is that F, E, N, W, I, C, K?"],
    ['M',"That's right."],
    ['W',"And a phone number?"],
    ['M',"My mobile is oh seven seven one two, five four eight. No, sorry, I always get that wrong. It's oh seven seven one two, five eight four, nine oh three."],
    ['W',"Thanks. And can I ask how you heard about the course? We're trying to find out which kind of advertising works best."],
    ['M',"Well, my sister told me the centre runs lots of classes, but I actually found out about this one from a poster. I think it was on the noticeboard in the supermarket."],
    ['W',"That's useful to know. Is there anything else I can help you with?"],
    ['M',"Actually, yes. I wanted to ask about the pottery course, but my sister says it's full until next year."],
    ['W',"That's right, I'm afraid."],
    ['M',"Then could you send me some information about the drawing course? I think that starts in the spring."],
    ['W',"Yes, it starts in April. I'll email you the details today."],
    ['M',"Great. Thanks very much for your help."],
   ],
   g:[{k:'gap', ins:'Questions 1–10. Complete the form below.', lim:'ONE WORD AND/OR A NUMBER',
       body:`<div class="iemform"><h4>Riverside Community Centre: course booking</h4>
        <p><b>Course:</b> Digital photography for beginners</p>
        <p><b>Length:</b> {1} weeks</p>
        <p><b>Day:</b> {2} evenings</p>
        <p><b>Place:</b> the {3} Room, first floor</p>
        <p><b>Cost:</b> £{4} (with discount for local residents)</p>
        <p><b>Bring:</b> own camera and its {5}</p>
        <p><b>Name:</b> Daniel {6}</p>
        <p><b>Address:</b> 27 {7} Road</p>
        <p><b>Mobile:</b> {8}</p>
        <p><b>Heard about the course from:</b> a {9}</p>
        <p><b>Send information about:</b> the {10} course (starts in April)</p></div>`,
       a:{1:['8','eight'], 2:['Thursday','Thursdays'], 3:['Oak'], 4:['96'], 5:['manual','instruction manual'], 6:['Marsden'], 7:['Fenwick'],
          8:['07712584903'], 9:['poster'], 10:['drawing']}}]},

  {about:'A volunteer coordinator is speaking to new volunteers at a wetland nature reserve.',
   au:[
    ['W',"Good morning, everyone, and welcome to Ashcombe Wetland Reserve. My name's Sarah Lyle, and I coordinate the volunteer programme here. Before we go outside, I'd like to tell you a little about the reserve and what you'll be doing over the next few weeks."],
    ['W',"Many visitors assume the reserve was set up to protect birds, and of course birds are now the main attraction. But that wasn't the original purpose. Forty years ago this land was a group of old gravel pits, and the town downstream was badly flooded almost every winter. The council decided to turn the pits into lakes and reed beds that could hold back the water during heavy rain, and that's how the reserve began. The birds came later, once the reeds had grown."],
    ['W',"In those early days, the council paid for almost everything. These days it still gives us a small amount each year, and we sometimes receive grants from national wildlife charities for particular projects, such as the new boardwalk. But by far the largest part of our income comes from the people who buy an annual membership. That's why we ask you to be so welcoming to visitors: every member who renews helps to keep the reserve running."],
    ['W',"You'll have noticed the new visitor centre as you came in. People often ask whether it's built from recycled materials. In fact, most of the timber is new, although it does come from local forests. The feature we're proudest of is the roof, which collects rainwater. That water is stored in tanks and used for the toilets and for cleaning, so we hardly use any mains water at all. The building was designed by an architect from the city, though students from the local art college painted the murals inside."],
    ['W',"Now, today. I know some of you were hoping to meet our reserve manager, Tom, but he's away at a conference this week, so you'll meet him next Monday. And I'm afraid you won't be going out on the boats yet either: that comes after a safety course in your second month. What you will get this morning is your green volunteer jacket, which you must wear whenever you're working, so that visitors can recognise you."],
    ['W',"So what will you actually be doing in your first month? Well, one job is the weekly bird count. Each of you will be given a section of the lake to watch, and you'll record the numbers of each species. Don't worry if you're not an expert: you'll work from a picture guide. The other main task at this time of year is cutting back plants. The reeds and willows grow very quickly, and if we don't cut them in winter, the open water disappears. Some of you have asked about helping in the café, but that's run by paid staff, so it isn't part of the volunteer role. Talking to visitors in the hides is something we'd love you to do, but only after the training day in March. And if you're a keen photographer, do tell me, because we always need pictures for the website, but again, that's for later in the year."],
    ['W',"Finally, let me take you on a quick tour of the reserve using the map. Start at the North Lake, the largest stretch of water. On its eastern shore you'll see the viewing tower, which is three storeys high and gives you a view across the whole site. Moving south, you come to Willow Hide. It's small and quite basic, but if you're there early in the morning and keep very still, it's the best place on the reserve to see otters."],
    ['W',"Beyond the hide is the Meadow. We once planned a children's play area there, but it was never built, because the meadow turned out to be very important for birds that nest on the ground. For that reason, it's closed to everyone from April to June. And last, Heron Bridge, which crosses the river at the southern end. It's just been repaired, and we've put up new information boards there in five languages, because we get a lot of visitors from abroad. The picnic area, by the way, is next to the car park, not out on the reserve itself. Right, let's collect your jackets and go outside."],
   ],
   g:[{k:'mc', ins:'Questions 11–14. Choose the correct letter, A, B or C.', qs:[
       {n:11, q:'The reserve was first created in order to', c:['protect a rare kind of bird.','reduce flooding in a nearby town.','make use of land left by a factory.'], a:1},
       {n:12, q:'Most of the reserve’s money now comes from', c:['annual members.','the local council.','national charities.'], a:0},
       {n:13, q:'What does the speaker say about the visitor centre?', c:['It was built from recycled timber.','Its roof provides water for the building.','It was designed by local students.'], a:1},
       {n:14, q:'On their first day, the new volunteers will', c:['meet the reserve manager.','learn how to use the boats.','be given something to wear.'], a:2}]},
      {k:'two', ins:'Questions 15–16. Choose TWO letters, A–E.', ns:[15,16], q:'Which TWO tasks will new volunteers do in their first month?',
       c:['counting birds','taking photographs for the website','talking to visitors in the hides','cutting back plants','working in the café'], a:[0,3]},
      {k:'match', ins:'Questions 17–20. What can visitors find at each place on the reserve? Choose FOUR answers from the box and write the correct letter, A–F.',
       box:'Features', opts:[['A','a play area for children'],['B','the best chance of seeing otters'],['C','a place for picnics'],['D','an area closed for part of the year'],['E','information in several languages'],['F','a view of the whole site']],
       qs:[{n:17, q:'North Lake', a:'F'},{n:18, q:'Willow Hide', a:'B'},{n:19, q:'The Meadow', a:'D'},{n:20, q:'Heron Bridge', a:'E'}]}]},

  {about:'Two students, Hannah and Josh, are discussing their project on food waste in their university canteen.',
   au:[
    ['W',"Hi Josh. Have you got a few minutes to go through our food waste project before we see Dr Patel on Monday?"],
    ['M',"Sure. I was going to suggest the same thing. I still can't quite believe we chose this topic. When Dr Patel gave us her list of ideas, I thought we'd do something on river pollution."],
    ['W',"Well, food waste was on her list too, but that's not really why we picked it. It was because of what you told me about your summer job in the hotel kitchen, all those trays of food going in the bin."],
    ['M',"True. Seeing that every day made me want to find out more. I also thought there'd be lots of published data on it, but there wasn't much at all, was there?"],
    ['W',"No, that was a problem. Anyway, the canteen survey. What did you think of the results?"],
    ['M',"Well, some things were just as we predicted. Students and staff wasted roughly the same amount, and there was much more waste at dinner than at lunch."],
    ['W',"Yes, but what I didn't expect was what was being thrown away. I was sure it would be mostly meat, because it's the most expensive."],
    ['M',"Me too. But in fact it was vegetables, especially the side salads. Most people left them untouched."],
    ['W',"Exactly. Now, the questionnaire. I know you weren't completely happy with it."],
    ['M',"Not entirely. Don't get me wrong, we got a really good response, over two hundred students, and nobody complained that it took too long. It only took about three minutes. But I think question four confused people, the one about portion sizes. Half of them seemed to think we meant the size of the plate."],
    ['W',"Yes, I noticed some strange answers there. We should mention that in the limitations section."],
    ['M',"Good idea. And what about the smaller plates the canteen introduced in October? What's your view?"],
    ['W',"Well, I looked at the canteen's own figures. Waste fell quite sharply in the first two weeks."],
    ['M',"But then it went back up to where it was before."],
    ['W',"Exactly. So it worked, but not for long."],
    ['M',"A few students complained about the plates, but I think most didn't even notice. And we don't know whether they saved any money, because the canteen wouldn't give us their costs."],
    ['W',"No. So what's next? I wondered if we could visit another university and compare."],
    ['M',"It's a nice idea, but the nearest one is two hours away, and we don't have time before the deadline. Repeating the survey would take too long as well."],
    ['W',"Then let's do what Dr Patel suggested. The head chef said he'd be happy to talk to us."],
    ['M',"Yes, let's arrange it for Friday. I'll email him today."],
    ['W',"Great. Now, the presentation. Let's go through it section by section. The introduction first."],
    ['M',"I wrote a draft last night, but it's nearly five minutes long."],
    ['W',"That's far too long for a fifteen-minute talk. Could you cut it to about two minutes?"],
    ['M',"Fine, I'll make it shorter."],
    ['W',"Then the survey results. At the moment we've got a long table of numbers."],
    ['M',"Nobody will be able to read that on a screen. Let's turn it into a bar chart instead."],
    ['W',"Agreed. What about the photographs of the bins?"],
    ['M',"I'm not sure we need them. They don't really add anything, and some people might find them unpleasant."],
    ['W',"OK, let's not include them at all."],
    ['M',"And the part comparing Britain with other countries?"],
    ['W',"I like it, but it doesn't really fit after the survey. It's more of a big-picture point. Why don't we put it right at the end, as a final thought?"],
    ['M',"Good. That leaves the recommendations. I think they're a bit thin at the moment."],
    ['W',"You're right. We just say 'reduce portion sizes'. We need more examples of what canteens actually do, like letting students serve their own vegetables."],
    ['M',"OK, I'll find some more examples for that section. And could you write the conclusion?"],
    ['W',"Sure, I'll do that."],
   ],
   g:[{k:'mc', ins:'Questions 21–25. Choose the correct letter, A, B or C.', qs:[
       {n:21, q:'Why did the students choose food waste as their topic?', c:['Their tutor recommended it.','Josh had seen the problem at work.','There was a lot of published data.'], a:1},
       {n:22, q:'What surprised the students about the canteen survey?', c:['Most of the waste was vegetables.','Students wasted more than staff.','Most waste happened at lunchtime.'], a:0},
       {n:23, q:'Josh thinks the main problem with the questionnaire was that', c:['one question was unclear.','too few students replied.','it took too long to complete.'], a:0},
       {n:24, q:'The students agree that the canteen’s smaller plates', c:['were unpopular with most students.','reduced waste for only a short time.','saved the canteen a lot of money.'], a:1},
       {n:25, q:'What will the students do next?', c:['visit another university','repeat their survey','interview the head chef'], a:2}]},
      {k:'match', ins:'Questions 26–30. What do the students decide about each section of their presentation? Choose FIVE answers from the box and write the correct letter, A–F.',
       box:'Decisions', opts:[['A','make it shorter'],['B','show it as a chart'],['C','Hannah will write it'],['D','move it to the end'],['E','leave it out'],['F','add more examples']],
       qs:[{n:26, q:'introduction', a:'A'},{n:27, q:'survey results', a:'B'},{n:28, q:'photographs', a:'E'},{n:29, q:'comparison with other countries', a:'D'},{n:30, q:'recommendations', a:'F'}]}]},

  {about:'A lecturer is giving a talk about the history of the trade in natural ice.',
   au:[
    ['M',"Today I'm going to talk about an industry that was once enormous, but which most people have never heard of: the trade in natural ice."],
    ['M',"For most of human history, ice in summer was a luxury. Wealthy families in cold countries cut ice from ponds in winter and stored it in underground buildings, where it might last for months. They used it mainly to cool drinks and desserts, and doctors used it to treat fevers. But it was rare and expensive, and in hot countries it was almost unknown."],
    ['M',"That began to change in the early nineteenth century, when a businessman from Boston had what most people thought was a ridiculous idea: to cut ice from the frozen lakes of New England and sell it in the Caribbean. His first voyage was a financial disaster. The ship arrived safely, but a large part of the cargo melted, and there was nowhere suitable to store what was left. Over the next few years, though, he learned how to pack the ice properly and built storage buildings at the ports where he sold it, and the business slowly became profitable. Within a few decades, ships were carrying New England ice as far as India."],
    ['M',"So how was the ice actually harvested? Work began in the middle of winter, once the ice on a lake was thick enough to support the weight of horses. That was important, because horses did much of the heavy work. Workers first cleared away the snow and marked the surface into a grid. Then a horse pulled a cutting tool across the ice, rather like a farmer's plough cutting through a field. This made deep grooves, and men with saws finished the job, separating the ice into large blocks. The blocks were then floated along channels cut in the ice to huge storehouses on the shore."],
    ['M',"Storage was the key to the whole industry. A storehouse might hold thousands of tons of ice, and its walls were thick and hollow. The space inside the walls was filled with sawdust, which was cheap, because it was a waste product from timber mills, and it was an excellent insulator. Ice stored in this way could last right through the summer."],
    ['M',"The trade reached its peak towards the end of the nineteenth century, and then declined surprisingly quickly. There were several reasons. As cities grew and factories were built along rivers, many lakes and rivers became polluted, and people began to worry about the health risks of natural ice. At the same time, machines that could make ice artificially were becoming cheaper and more reliable. And the natural trade had always depended on the weather. A warm winter meant thin ice, and in some years that led to serious shortages and very high prices. Manufactured ice didn't have that problem."],
    ['M',"Yet the ice trade had a lasting effect on the way people lived. Before it, most food had to be eaten close to where it was produced, or preserved by salting or drying. Meat was very often salted anyway, so ice made less difference there. The biggest change was for fish, which could now be packed in ice and sent by train to cities hundreds of kilometres from the sea. In this way, the trade helped to create the idea that fresh food could come from far away, an idea we now take for granted."],
   ],
   g:[{k:'gap', ins:'Questions 31–40. Complete the notes below.', lim:'ONE WORD ONLY',
       body:`<div class="iemform"><h4>The natural ice trade</h4>
        <p><b>Before the 19th century</b></p><ul><li>Ice was a luxury, used to cool drinks and desserts and to treat {31}</li></ul>
        <p><b>The trade begins</b></p><ul><li>A Boston businessman decided to sell New England ice in the {32}</li><li>First voyage lost money because much of the ice {33}</li><li>Later, ice was shipped as far as {34}</li></ul>
        <p><b>Harvesting</b></p><ul><li>Ice had to be strong enough to hold {35}</li><li>The cutting tool worked like a {36}</li></ul>
        <p><b>Storage</b></p><ul><li>Hollow walls of storehouses were filled with {37}</li></ul>
        <p><b>Decline</b></p><ul><li>Many lakes and rivers became {38}</li><li>Warm winters caused {39} and high prices</li></ul>
        <p><b>Lasting effect</b></p><ul><li>The greatest change in diet was for {40}, sent by train to distant cities</li></ul></div>`,
       a:{31:['fevers','fever'], 32:['Caribbean'], 33:['melted'], 34:['India'], 35:['horses'], 36:['plough','plow'], 37:['sawdust'], 38:['polluted'], 39:['shortages'], 40:['fish']}}]},
 ],
 R:[
  {title:'The return of the tram',
   text:`<p>At the beginning of the twentieth century, trams were the most common form of public transport in many cities in Europe and North America. Pulled at first by horses, and later powered by electricity from overhead wires, they carried millions of passengers to work every day. Yet within fifty years most of them had disappeared. In Britain, almost every city had removed its tram lines by the early 1960s, and a similar pattern could be seen in France and the United States.</p>
<p>Several factors explain this decline. Trams ran on fixed rails, so they could not change their route when a city grew in a new direction. Laying track was expensive, and many systems had not been properly maintained during the two world wars. Buses, by contrast, needed nothing more than an ordinary road, and they could be moved to a new route overnight. As private car ownership increased, trams also came to be seen as an obstacle: they stopped in the middle of the street and held up traffic. City planners of the time believed that the future belonged to the motor vehicle, and removing the rails seemed a sign of progress.</p>
<p>By the 1980s, however, some of the costs of that decision had become clear. Streets designed around cars were crowded and noisy, and air quality in many city centres was poor. Buses were caught in the same traffic jams as cars, so journey times became unpredictable. At the same time, building an underground railway was far beyond the budget of most medium-sized cities. Planners began to look again at a form of transport their predecessors had rejected.</p>
<p>The new trams, often called ‘light rail’, are very different from the old ones. Modern vehicles have floors that are level with the platform, so passengers with wheelchairs or pushchairs can board without help. They are quiet, they accelerate smoothly, and in many systems they have priority at traffic lights, which allows them to keep to a timetable even at the busiest times of day. Some can run for short distances on batteries, which means that overhead wires can be removed from historic squares where they would spoil the view.</p>
<p>The French city of Strasbourg is often given as an example of what a tram can achieve. When its first modern line opened in the 1990s, the city did not simply add rails to existing streets. It used the project to redesign the centre, giving space that had been taken by cars back to pedestrians and cyclists, and planting trees along the route. Local businesses had feared that fewer cars would mean fewer customers, but in the years that followed, the number of people visiting the centre rose. Other cities have since copied this approach, treating a tram line as a way to improve a whole street rather than as a transport project alone.</p>
<p>Not every scheme has been a success. Trams remain expensive to build, and the work can close roads for months, which may cause serious difficulties for shops along the route. Costs have sometimes risen well beyond the original estimates, and in a few cities plans have been reduced or abandoned part of the way through. Critics also point out that a tram serves only the places its rails reach; people who live a short distance from the line may see little benefit, and some argue that modern electric buses offer many of the same advantages for much less money.</p>
<p>Supporters reply that rails have an advantage that buses cannot easily match: they are permanent. A bus route can be changed at any time, so businesses and house builders are unwilling to invest on the strength of it. A tram line, on the other hand, is a commitment that will last for decades, and new homes and offices are often built near its stops. In this way, a tram does not only respond to the shape of a city; it can also help to decide what shape the city will take in the future.</p>`,
   g:[{k:'tf', ins:'Questions 1–7. Do the following statements agree with the information given in the passage?', qs:[
       {n:1, q:'The first trams were powered by electricity.', a:'F'},
       {n:2, q:'Most British cities had removed their tram lines by the early 1960s.', a:'T'},
       {n:3, q:'Most tram systems were in good condition at the end of the two world wars.', a:'F'},
       {n:4, q:'Bus companies paid city councils to remove tram lines.', a:'N'},
       {n:5, q:'In the 1980s, many medium-sized cities could not afford to build an underground railway.', a:'T'},
       {n:6, q:'Modern trams cost less to run than buses.', a:'N'},
       {n:7, q:'Fewer people visited the centre of Strasbourg after its tram line opened.', a:'F'}]},
      {k:'gap', ins:'Questions 8–13. Complete the notes below. Choose words from the passage.', lim:'ONE WORD ONLY',
       body:`<div class="iemform"><h4>Modern trams</h4><ul><li>floors are level with the {8}</li><li>often given priority at traffic {9}</li><li>some use {10} so that overhead wires can be removed</li></ul>
        <h4>Problems</h4><ul><li>building work can close {11} for months</li><li>some people say electric {12} are a cheaper option</li></ul>
        <h4>Supporters’ view</h4><ul><li>rails are {13}, so they encourage investment</li></ul></div>`,
       a:{8:['platform'], 9:['lights'], 10:['batteries'], 11:['roads'], 12:['buses'], 13:['permanent']}}]},

  {title:'How birds find their way',
   text:`<p><b>A</b>&nbsp; Every year, billions of birds travel between their breeding grounds and the places where they spend the winter. Some journeys are astonishing: the Arctic tern flies from the far north to the edge of Antarctica and back again, and many small songbirds cross deserts and seas without stopping. How they find their way has puzzled people for thousands of years. Some ancient writers believed that birds which vanished in autumn spent the winter asleep in mud, or even turned into a different species. Only in the last century have scientists been able to test what birds actually do.</p>
<p><b>B</b>&nbsp; One of the first clues came from experiments with caged birds in the 1950s. During the migration season, caged birds become restless and tend to face in the direction they would be flying. When researchers used mirrors to change the apparent position of the sun, the birds changed direction to match. The sun, however, moves across the sky during the day, so a bird that steered by it alone would gradually go off course. To use the sun as a compass, a bird must also know the time of day. The experiments showed that birds do have such an internal clock, and that they adjust for the sun’s movement automatically.</p>
<p><b>C</b>&nbsp; Many birds migrate at night, which raised a further question. In a series of experiments in the 1960s, young birds were raised inside a planetarium, a building in which an artificial night sky is projected onto a dome. The birds did not appear to be born with a map of particular stars. Instead, they learned which point the sky seemed to turn around during the night. When the researchers made the artificial sky rotate around a different star, the birds treated that star as their guide. In other words, the star compass is not inherited but learned, during a short period before the bird’s first journey.</p>
<p><b>D</b>&nbsp; Birds can also sense the Earth’s magnetic field, even when the sky is completely covered by cloud. This was first shown with caged robins, which changed their preferred direction when the magnetic field around their cage was altered. Exactly how they do this, however, is still debated. One theory proposes that light entering the eye triggers chemical reactions in special molecules, and that these reactions are affected by the magnetic field. Another suggests that tiny particles containing iron, found in some birds’ tissues, act like the needle of a compass. It is possible that both systems play a part.</p>
<p><b>E</b>&nbsp; Not all the information birds use comes from the sky or from magnetism. Some seabirds, which may travel thousands of kilometres over open water, appear to rely partly on smell, detecting the scent of particular areas of ocean. Homing pigeons, released a long way from their loft, use the sun to set off in roughly the right direction, but as they get closer to home they seem to follow familiar features of the landscape, such as roads and rivers.</p>
<p><b>F</b>&nbsp; Perhaps the most revealing experiment was carried out by a Dutch researcher in the 1950s. Thousands of starlings were caught during their autumn migration, taken several hundred kilometres to the south-east, and released. The adult birds, which had made the journey before, corrected their course and reached their usual winter area. The young birds, on their first migration, continued to fly in their original direction and ended up in a completely new place. This suggests that young birds are born knowing a direction and a distance, but that only experience gives them something closer to a map. It now seems likely that most migrating birds combine several systems, relying on different ones at different stages of the journey and checking one against another.</p>`,
   g:[{k:'match', ins:'Questions 14–19. The passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.',
       box:'List of headings', opts:[['i','An ancient mystery and some strange explanations'],['ii','A compass that depends on a clock'],['iii','Birds that never leave home'],['iv','How an artificial sky revealed a learning process'],['v','An ability whose cause is still argued about'],['vi','Using information from the sea and the ground'],['vii','What separates experienced birds from beginners'],['viii','The dangers of a long journey']],
       qs:[{n:14, q:'Paragraph A', a:'i'},{n:15, q:'Paragraph B', a:'ii'},{n:16, q:'Paragraph C', a:'iv'},{n:17, q:'Paragraph D', a:'v'},{n:18, q:'Paragraph E', a:'vi'},{n:19, q:'Paragraph F', a:'vii'}]},
      {k:'gap', ins:'Questions 20–23. Complete the sentences below. Choose words from the passage.', lim:'ONE WORD ONLY',
       body:`<ol class="iemsent" start="20"><li>When mirrors changed the apparent position of the {20}, caged birds changed direction.</li>
        <li>In the planetarium, young birds learned to use the point at the {21} of the sky’s rotation.</li>
        <li>One theory says that chemical reactions in molecules in the bird’s {22} are affected by the magnetic field.</li>
        <li>Near home, pigeons may follow roads and {23}.</li></ol>`,
       a:{20:['sun'], 21:['centre','center'], 22:['eye','eyes'], 23:['rivers']}},
      {k:'mc', ins:'Questions 24–26. Choose the correct letter, A, B, C or D.', qs:[
       {n:24, q:'What happened to the young starlings in the Dutch experiment?', c:['They followed the adult birds.','They kept flying in their original direction.','They returned to the place where they were caught.','They were unable to choose any direction.'], a:1},
       {n:25, q:'According to the final paragraph, most migrating birds probably', c:['depend mainly on the magnetic field.','use different methods at different points of the journey.','learn their routes from their parents.','find their way best at night.'], a:1},
       {n:26, q:'Which of the following is the best title for the passage?', c:['The birds that fly the furthest','Several systems for a single journey','Why birds leave in autumn','A history of bird watching'], a:1}]}]},

  {title:'In praise of boredom?',
   text:`<p>Few people would describe boredom as a pleasant experience. It is the restless, slightly uncomfortable feeling that arrives when we are waiting for a delayed train, sitting through a dull meeting or repeating a task we have done many times before. For most of history it has been treated as a problem to be solved, or even as a fault. Moralists of earlier centuries warned that idle minds led to bad behaviour, and parents have long told children that ‘only boring people get bored’. Psychologists, too, largely ignored the subject until recently, regarding it as too ordinary to deserve serious study.</p>
<p>That attitude has begun to change. Over the past two decades, researchers have started to ask whether boredom might have a function. Our emotions generally exist for a reason: fear prepares us to escape danger, and disgust keeps us away from food that might make us ill. If boredom is a similar signal, what might it be telling us? The most widely accepted answer is that boredom tells us that what we are currently doing is not worth our attention, and pushes us to look for something more meaningful or more rewarding. In this view, boredom is not the opposite of motivation but a kind of motivation in itself.</p>
<p>Some studies have gone further, suggesting that boredom may encourage creativity. In one frequently quoted experiment, participants who first spent a quarter of an hour on an extremely dull task, copying numbers from a list, later came up with more ideas in a creative test than participants who had not been bored. The researchers proposed that when the outside world offers little to engage us, our minds begin to wander, and daydreaming allows unexpected connections to form. It is an attractive idea, and it has been enthusiastically repeated in newspapers and on parenting websites. I believe, though, that it should be treated with some caution. The experiments involved small groups of people and short tasks, and later attempts to repeat them have produced mixed results. A bored mind may wander towards a creative idea, but it may just as easily wander towards nothing at all.</p>
<p>What seems more certain is that modern life has made boredom harder to experience. A generation ago, a person waiting at a bus stop had little choice but to look around or think. Today almost everyone carries a device that can remove the slightest moment of emptiness. On the surface this looks like progress: why put up with discomfort if we do not have to? Yet if boredom is a signal, then silencing it every time it appears may mean that we never hear what it is trying to say. Someone who fills every spare minute with short videos may never ask whether their work, or their free time, actually satisfies them. In my view, this is the strongest argument for allowing ourselves to be bored occasionally: not because it will make us more creative, but because it gives us the chance to reflect on our lives.</p>
<p>None of this means that boredom is always harmless. Researchers distinguish between the ordinary, short-lived boredom that everyone experiences and a more lasting tendency to feel bored in many situations. People who are frequently bored are more likely to report low mood, and some studies have linked this kind of boredom with risky behaviour such as dangerous driving or overeating, though it is not clear which causes which. Boredom at work is also costly: employees who feel their tasks are meaningless tend to make more mistakes and leave their jobs sooner. It would be wrong, then, to romanticise boredom as a path to genius.</p>
<p>What about children? Some writers argue that parents should deliberately leave children with nothing to do, so that they learn to entertain themselves. There is something in this; a child who is never left alone with their own thoughts may struggle to become independent. But I am not convinced that boredom needs to be created on purpose. Ordinary life provides plenty of it, and what matters is how adults respond. A parent who immediately offers a screen whenever a child complains teaches one lesson; a parent who suggests a walk, or a box of old materials to build something with, teaches another.</p>
<p>Boredom, then, is perhaps best understood in the same way as hunger. Nobody would say that hunger is good for us, yet a person who never felt hungry would be in serious danger. The feeling itself is not the goal. Its value lies in the action it prompts us to take next.</p>`,
   g:[{k:'mc', ins:'Questions 27–30. Choose the correct letter, A, B, C or D.', qs:[
       {n:27, q:'According to the writer, how was boredom generally regarded in the past?', c:['as a sign of intelligence','as a subject for careful research','as a sign of weakness','as a medical condition'], a:2},
       {n:28, q:'The writer mentions fear and disgust in order to', c:['show that boredom is a more recent emotion.','suggest that boredom may also serve a purpose.','explain why boredom feels unpleasant.','argue that emotions are difficult to measure.'], a:1},
       {n:29, q:'What is the writer’s opinion of the experiment in which people copied numbers?', c:['Its findings are interesting but not yet certain.','It proves that boredom leads to creativity.','It was reported inaccurately by journalists.','The task it used was unsuitable.'], a:0},
       {n:30, q:'In the writer’s view, the main benefit of occasional boredom is that it', c:['improves people’s concentration.','gives people time to think about their lives.','makes people more creative.','reduces the time people spend on their phones.'], a:1}]},
      {k:'yn', ins:'Questions 31–35. Do the following statements agree with the views of the writer?', qs:[
       {n:31, q:'Modern technology has made it more difficult for people to feel bored.', a:'T'},
       {n:32, q:'Attempts to repeat the creativity experiments have produced consistent results.', a:'F'},
       {n:33, q:'People who are often bored are more likely to be unhappy at work than at home.', a:'N'},
       {n:34, q:'It is a mistake to present boredom as a route to great achievements.', a:'T'},
       {n:35, q:'Parents should deliberately arrange for their children to be bored.', a:'F'}]},
      {k:'match', ins:'Questions 36–40. Complete the summary using the list of words, A–H, below.',
       box:'Words', summary:`<p>The writer suggests that boredom is similar to {36}: an unpleasant feeling that nevertheless protects us. Everyday boredom does not last long, but a more lasting {37} to feel bored has been linked to low mood. At work, boredom leads to more {38} and to people leaving their jobs. With children, the most important thing is the adults’ {39} when a child complains. In the end, the value of boredom lies in the {40} it leads to.</p>`,
       opts:[['A','hunger'],['B','tendency'],['C','mistakes'],['D','response'],['E','action'],['F','fear'],['G','rewards'],['H','screens']],
       qs:[{n:36, a:'A'},{n:37, a:'B'},{n:38, a:'C'},{n:39, a:'D'},{n:40, a:'E'}]}]},
 ]},
{id:'t2', name:'Test 2',
 L:[
  {about:'A woman is phoning a bicycle hire shop to arrange bikes for a family holiday.',
   au:[
    ['M',"Good afternoon, Valley Cycle Hire. Martin speaking."],
    ['W',"Hello. I'd like to hire some bikes for a family holiday next month, please."],
    ['M',"Certainly. Let me just open a booking. Could I have your name first?"],
    ['W',"Yes, it's Anna Kerridge. That's K, E, R, R, I, D, G, E."],
    ['M',"Thank you, Mrs Kerridge. And when would you like the bikes?"],
    ['W',"From the fourteenth of July. I was going to say for a week, but we're actually leaving on the Friday morning, so it'll be five days."],
    ['M',"Five days, from the fourteenth. And how many bikes do you need?"],
    ['W',"Two adult bikes. And we've got a little boy who's three, so we need something for him as well. I was thinking of a child seat."],
    ['M',"We do have seats, but for a child of three most families find a trailer more comfortable. He can sit in it, and there's a cover if it rains."],
    ['W',"Oh, that sounds better. Yes, let's have a trailer."],
    ['M',"Fine. Now, the price. Our standard rate for an adult bike is twenty-two pounds a day, but for five days or more it drops to eighteen pounds a day."],
    ['W',"Eighteen pounds. That's good. And do we pay extra for helmets?"],
    ['M',"No, helmets are free of charge. We'll have the right sizes ready for you."],
    ['W',"Great. Where do we collect everything? Is it your shop on Mill Lane?"],
    ['M',"We were on Mill Lane until last year, but we've moved. We're now on Bridge Street, opposite the train station."],
    ['W',"Bridge Street. And what time do you open?"],
    ['M',"We open at half past eight every morning, and people often like to set off early, so I'd come then."],
    ['W',"OK, eight thirty. Do I need to bring anything?"],
    ['M',"Yes, we need to see a form of photo identification. Most people bring their driving licence."],
    ['W',"No problem. And is there a deposit?"],
    ['M',"There is. We used to take a hundred pounds, but it's now fifty pounds in total, and you get it back when you return the bikes."],
    ['W',"That's fine. One more thing: can you recommend a route that's suitable for a trailer? We don't want anything too steep."],
    ['M',"Definitely the path along the old railway. The trains stopped running years ago, and it's completely flat for about twenty kilometres. There are cafés along the way, too."],
    ['W',"That sounds perfect. Thank you so much."],
   ],
   g:[{k:'gap', ins:'Questions 1–10. Complete the notes below.', lim:'ONE WORD AND/OR A NUMBER',
       body:`<div class="iemform"><h4>Valley Cycle Hire: booking notes</h4>
        <p><b>Customer:</b> Mrs Anna {1}</p>
        <p><b>Start date:</b> 14 July, for {2} days</p>
        <p><b>Bikes:</b> 2 adult bikes and a {3} for a child aged 3</p>
        <p><b>Price:</b> £{4} per adult bike per day</p>
        <p><b>Helmets:</b> {5}</p>
        <p><b>Collect from:</b> the shop on {6} Street</p>
        <p><b>Shop opens at:</b> {7} a.m.</p>
        <p><b>Bring:</b> photo identification, for example a driving {8}</p>
        <p><b>Deposit:</b> £{9}</p>
        <p><b>Suggested route:</b> the path along the old {10}</p></div>`,
       a:{1:['Kerridge'], 2:['5','five'], 3:['trailer'], 4:['18'], 5:['free','free of charge'], 6:['Bridge'], 7:['8.30','8:30','half past eight'], 8:['licence','license'], 9:['50'], 10:['railway','railway line']}}]},

  {about:'A local radio presenter is talking about a city’s new central library.',
   au:[
    ['M',"And now some news for book lovers. After three years of building work, the city's new central library opens its doors on Saturday, and I went along for an early look."],
    ['M',"First, why move at all? You may have heard rumours that the old library building was unsafe. In fact, the inspections found nothing seriously wrong with it. And yes, the council has now sold the old site, but that was a decision taken afterwards, to help pay for the new building. The real reason was space. The book collection had doubled since the old library opened, and there was simply nowhere for people to sit and study."],
    ['M',"The new library keeps the same weekday hours as before, nine until eight. The big change is at the weekend. For the first time in its history, the library will open on Sundays, from eleven until four."],
    ['M',"Members will also notice some changes. The number of items you can borrow at once stays the same, at twelve. Printing still costs ten pence a page. But fines for returning books late have been abolished altogether. The library says fines put many people, especially families, off using the library at all."],
    ['M',"Most of the services are free and open to everyone, but a few need to be booked in advance. The computers can be used without a booking, and the language café on Thursday evenings is a drop-in session, so you can just turn up. The homework club for school students doesn't need booking either. But the small study rooms, which are very popular, must be reserved online, and so must the new recording studio, where you can record music or podcasts."],
    ['M',"So let's take a tour of the building. As you come in on the ground floor, you'll find the children's library, which is bright and colourful and has a storytelling corner. The ground floor also has a large exhibition space, and the opening exhibition is about the history of the city's river."],
    ['M',"Take the stairs up to the first floor, and you'll find the adult fiction and non-fiction collections, the computers and, at the far end, the recording studio, which is soundproofed, so it doesn't disturb anyone. The second floor is the quietest part of the building. It holds the study rooms and the local history archive, where you can look at old maps, newspapers and photographs."],
    ['M',"And finally, at the very top, on the third floor, there's a café with a roof terrace and wonderful views across the city. I'm told it's already being booked for birthday parties. The library opens at nine on Saturday morning, and the mayor will be there to cut the ribbon."],
   ],
   g:[{k:'mc', ins:'Questions 11–13. Choose the correct letter, A, B or C.', qs:[
       {n:11, q:'Why did the library move to a new building?', c:['The old building did not have enough space.','The old building was found to be unsafe.','The council wanted to sell the old site.'], a:0},
       {n:12, q:'What change has been made to the opening hours?', c:['The library stays open later on weekdays.','The library is now open on Sundays.','The library now closes on Mondays.'], a:1},
       {n:13, q:'What is new for library members?', c:['They can borrow more items at once.','They no longer pay for returning items late.','They can print documents free of charge.'], a:1}]},
      {k:'two', ins:'Questions 14–15. Choose TWO letters, A–E.', ns:[14,15], q:'Which TWO services must be booked in advance?',
       c:['the study rooms','the computers','the recording studio','the language café','the homework club'], a:[0,2]},
      {k:'match', ins:'Questions 16–20. On which floor of the library is each of the following? Write the correct letter, A–D. You may use any letter more than once.',
       box:'Floors', opts:[['A','ground floor'],['B','first floor'],['C','second floor'],['D','third floor']],
       qs:[{n:16, q:'the café', a:'D'},{n:17, q:'the children’s library', a:'A'},{n:18, q:'the local history archive', a:'C'},{n:19, q:'the recording studio', a:'B'},{n:20, q:'the exhibition space', a:'A'}]}]},

  {about:'A student, Leila, is talking to her tutor, Dr Evans, about her dissertation on community gardens.',
   au:[
    ['M',"Come in, Leila. So, how is the dissertation on community gardens going?"],
    ['W',"Quite well, I think, but I wanted to check a few things with you. The first is my research question. At the moment it's very broad: what are the benefits of community gardens?"],
    ['M',"Yes, I read your outline. The problem with that question isn't that it's too difficult. It's that you could write a whole book on it. You need to focus on one kind of benefit."],
    ['W',"I was wondering about health benefits, but a lot has already been written about that."],
    ['M',"That's true. What did you find most interesting when you visited the gardens?"],
    ['W',"Honestly, how many people told me they'd made friends there. Some of them had lived in the same street for years without speaking to each other."],
    ['M',"Then I'd focus on that: the social benefits. It's less studied, and you clearly have good material."],
    ['W',"OK. Now, my method. I was planning to send out a questionnaire to all the gardens in the city."],
    ['M',"How many gardens are there?"],
    ['W',"About forty. But I've already been in touch with three gardens, and the people there are happy to talk to me."],
    ['M',"Then I think in-depth interviews at those three gardens would give you richer information than a questionnaire. With forty gardens and a short questionnaire, you'd only get surface answers."],
    ['W',"That makes sense. Should I record the interviews?"],
    ['M',"Yes, but you must get written permission from everyone you record. There's a standard form on the department website."],
    ['W',"I'll download it. And how long should each interview be?"],
    ['M',"Aim for about thirty minutes. Longer than that, and people get tired; shorter, and you won't get past the polite answers."],
    ['W',"Right. The other thing I wanted to ask about was my reading list."],
    ['M',"Go ahead."],
    ['W',"There's a book by Harrison from the nineteen seventies about the first community gardens in Britain."],
    ['M',"It's old, but it's actually the key source on the history of the movement. You'll definitely need to cite it, so keep it."],
    ['W',"Then there's a government report from last year on green spaces in cities."],
    ['M',"I know it. It's very general. It covers parks, playing fields, everything, and it only mentions community gardens in a paragraph or two. I wouldn't spend long on it."],
    ['W',"And there's an article by Moreno, who interviewed gardeners in Spain."],
    ['M',"That one's very useful, not so much for her findings as for the way she did her interviews. You could use her approach as a model for your method."],
    ['W',"Great. What about the website of the National Gardens Network? It has lots of statistics."],
    ['M',"Be careful. Those figures are collected by the gardens themselves and nobody checks them, so they're not reliable enough for academic work."],
    ['W',"OK. And the last one is a thesis from a student at another university, which looks very relevant, but I can't find a copy."],
    ['M',"Theses can be hard to get hold of. Ask the library. They can sometimes request a copy, but it may take several weeks, so do it today."],
   ],
   g:[{k:'mc', ins:'Questions 21–25. Choose the correct letter, A, B or C.', qs:[
       {n:21, q:'What does Dr Evans say about Leila’s research question?', c:['It is too difficult to answer.','It covers too wide an area.','It has already been studied too often.'], a:1},
       {n:22, q:'Leila decides to focus on', c:['the health benefits of gardening.','the economic value of gardens.','the friendships people make in gardens.'], a:2},
       {n:23, q:'Dr Evans recommends that Leila', c:['interviews people at a small number of gardens.','sends a questionnaire to every garden in the city.','visits more gardens before deciding on a method.'], a:0},
       {n:24, q:'Before recording an interview, Leila must', c:['send her questions to the person.','get the person’s written permission.','ask the department for a recorder.'], a:1},
       {n:25, q:'Dr Evans says each interview should last about', c:['15 minutes.','30 minutes.','60 minutes.'], a:1}]},
      {k:'match', ins:'Questions 26–30. What does Dr Evans say about each source? Choose FIVE answers from the box and write the correct letter, A–G.',
       box:'Comments', opts:[['A','too old to be useful'],['B','too general'],['C','useful as a model for her method'],['D','not reliable'],['E','an essential source'],['F','may take a long time to obtain'],['G','too short']],
       qs:[{n:26, q:'Harrison’s book', a:'E'},{n:27, q:'the government report', a:'B'},{n:28, q:'Moreno’s article', a:'C'},{n:29, q:'the National Gardens Network website', a:'D'},{n:30, q:'the thesis from another university', a:'F'}]}]},

  {about:'A lecturer is giving a talk about the history of the pencil.',
   au:[
    ['W',"Today I want to look at an object so ordinary that we hardly notice it: the pencil. Its history tells us a lot about how materials, trade and even war can shape everyday technology."],
    ['W',"The story usually begins in the north of England in the sixteenth century. According to a popular story, a violent storm pulled up some trees near the village of Borrowdale, and underneath their roots people found a black, shiny material. It was graphite, although at the time it was thought to be a kind of lead, which is why we still talk about pencil lead today. The deposit was unusually pure and solid, and local farmers soon found a practical use for it: they used it to mark their sheep."],
    ['W',"It wasn't long before graphite became very valuable. It was used not only for writing but also in making moulds for cannonballs, so the government took control of the mine. The entrance was protected by guards, and the mine was opened for only a few weeks each year, to keep the price high. Even so, a great deal of graphite was stolen and sold illegally."],
    ['W',"The earliest pencils were simply sticks of graphite. They were soft and left marks on the hands, so people wrapped them in string, or sometimes in sheepskin. Later, craftsmen began to place the graphite inside hollowed-out pieces of wood, which is essentially the pencil we know."],
    ['W',"The next major development came from France, at the end of the eighteenth century. France was at war with Britain and could no longer obtain English graphite. A French engineer found a solution: he ground lower-quality graphite into a powder and mixed it with clay. The mixture was formed into thin rods and then heated in a kiln, a very hot oven. This process had an important advantage. By changing the amount of clay, manufacturers could control how hard the pencil was. More clay made the pencil harder, and its line lighter; less clay made it softer and darker. That's the origin of the grading systems printed on pencils today."],
    ['W',"What about the wood? Manufacturers needed a wood that was soft enough to sharpen easily but would not split. For a long time the favourite was cedar, which also has a pleasant smell. When supplies of the best cedar began to run out in the twentieth century, other trees were used, but cedar is still common."],
    ['W',"Two more details. First, the rubber on the end. Erasers had existed for some time, but the idea of attaching one to the end of a pencil was patented in the United States in 1858. And second, the colour. Many pencils are painted yellow. One explanation is that at the end of the nineteenth century, a well-known manufacturer used Chinese graphite and painted its pencils yellow, a colour linked with royalty in China. Customers came to associate yellow with quality, and other companies copied it."],
   ],
   g:[{k:'gap', ins:'Questions 31–40. Complete the notes below.', lim:'ONE WORD ONLY',
       body:`<div class="iemform"><h4>The history of the pencil</h4>
        <p><b>Discovery</b></p><ul><li>graphite found in northern England after a {31} pulled up trees</li><li>farmers used it to mark {32}</li></ul>
        <p><b>A valuable material</b></p><ul><li>the mine entrance was protected by {33}</li></ul>
        <p><b>Early pencils</b></p><ul><li>sticks of graphite wrapped in {34} or sheepskin</li></ul>
        <p><b>The French method</b></p><ul><li>graphite powder mixed with {35}</li><li>rods heated in a {36}</li><li>more of this made the pencil {37}</li></ul>
        <p><b>Other details</b></p><ul><li>favourite wood: {38}</li><li>eraser on the end first {39} in 1858</li><li>yellow paint suggested {40}</li></ul></div>`,
       a:{31:['storm'], 32:['sheep'], 33:['guards'], 34:['string'], 35:['clay'], 36:['kiln'], 37:['harder'], 38:['cedar'], 39:['patented'], 40:['quality']}}]},
 ],
 R:[
  {title:'Farming upwards',
   text:`<p>Most of the food we eat is grown in fields, and fields need space. As cities grow and the world’s population rises, some engineers and entrepreneurs have begun to ask whether farming could move indoors and upwards. In a so-called vertical farm, crops are grown in stacked layers inside a building, often a disused warehouse or factory, under artificial light. Instead of soil, the plants usually grow in trays of water to which nutrients have been added, a method known as hydroponics.</p>
<p>Supporters point to several advantages. Because the environment is completely controlled, crops can be grown all year round, whatever the weather outside. There is no need for pesticides, since insects cannot easily get in. Water use is dramatically lower than in conventional farming, because the water that the plants do not absorb is collected and used again. And because vertical farms can be built in or near cities, fresh food can reach shops within hours of being harvested, rather than travelling hundreds of kilometres by lorry.</p>
<p>The best results so far have been with leafy greens such as lettuce, spinach and herbs. These plants grow quickly, do not need much height, and are almost entirely edible, so very little of what is grown is wasted. They also sell at relatively high prices, which helps to cover the farm’s costs. By contrast, staple crops such as wheat and rice are poorly suited to vertical farming. They take months to grow, need large amounts of light, and much of the plant, such as the stalk, cannot be eaten. One researcher has calculated that a loaf of bread made from wheat grown indoors would cost many times more than an ordinary loaf.</p>
<p>The biggest challenge is energy. In a field, sunlight is free; in a vertical farm, every hour of light must be paid for. Although modern LED lamps are far more efficient than older types, and can be adjusted to produce only the colours of light that plants use most, electricity remains one of the largest costs. Heating, cooling and pumping water add to the bill. Whether vertical farming is good for the environment therefore depends heavily on where its electricity comes from. A farm powered by renewable energy may have a small carbon footprint; one powered by coal may be worse than importing vegetables from abroad.</p>
<p>The industry has had a turbulent history. In the years when investment was easy to obtain, many companies grew rapidly, opening large farms in several countries. When energy prices rose sharply, a number of them ran into financial difficulties, and some closed altogether. Critics argued that the business model had been oversold. Supporters responded that the problems were a normal part of any new industry, and that the companies which survived had learned important lessons about efficiency.</p>
<p>Few experts now believe that vertical farms will replace conventional agriculture. A more realistic view is that they will fill a niche, supplying cities with fresh, high-value crops, and perhaps providing food in places where farming is otherwise very difficult, such as deserts or very cold regions. In the long run, their greatest contribution may be the knowledge they generate. Research into exactly how much light, water and nutrients plants need could help farmers in ordinary fields and greenhouses to use resources more efficiently.</p>`,
   g:[{k:'tf', ins:'Questions 1–6. Do the following statements agree with the information given in the passage?', qs:[
       {n:1, q:'Vertical farms are often set up in buildings that were previously used for other purposes.', a:'T'},
       {n:2, q:'Crops in vertical farms are usually grown in soil.', a:'F'},
       {n:3, q:'Vertical farms use less water than traditional farms.', a:'T'},
       {n:4, q:'Customers prefer the taste of vegetables from vertical farms.', a:'N'},
       {n:5, q:'Rice can be grown in vertical farms more cheaply than in fields.', a:'F'},
       {n:6, q:'Most vertical farming companies are now owned by large supermarkets.', a:'N'}]},
      {k:'gap', ins:'Questions 7–13. Complete the summary below. Choose words from the passage.', lim:'ONE WORD ONLY',
       body:`<div class="iemform"><p>Leafy greens are ideal for vertical farms because they grow fast, are short, and are almost completely {7}. They also fetch high {8}. The main problem for vertical farms is the cost of {9}, mostly for light. Whether a farm is good for the environment depends on the source of its {10}. When energy prices rose, some companies faced financial problems, and critics said the business model had been {11}. Experts now expect vertical farms to occupy a {12}, rather than replace ordinary farming. Their most important contribution may be the {13} they produce about what plants need.</p></div>`,
       a:{7:['edible'], 8:['prices'], 9:['energy'], 10:['electricity'], 11:['oversold'], 12:['niche'], 13:['knowledge']}}]},

  {title:'Talking in whistles',
   text:`<p><b>A</b>&nbsp; In a number of mountainous or forested regions around the world, people have developed a remarkable way of communicating over long distances: they whistle their language. These are not simple signals, like a whistle to call a dog, but whistled forms of ordinary spoken languages, capable of carrying complete sentences. Whistled speech has been recorded in parts of Africa, Asia, the Americas and Europe, and researchers believe it was once much more widespread than it is today.</p>
<p><b>B</b>&nbsp; The reason for whistling is practical. A shout fades quickly and becomes unclear over distance, while a whistle is louder, higher and less affected by background noise. In steep valleys, where walking from one side to the other might take an hour, a whistled message can cross in seconds and remain understandable over several kilometres. Shepherds, farmers and hunters have used whistled speech to warn of danger, arrange meetings or simply exchange news.</p>
<p><b>C</b>&nbsp; How a language is whistled depends on the language itself. In tonal languages, where the pitch of a word changes its meaning, whistlers mainly reproduce the melody of speech, and listeners use context to fill in the rest. In non-tonal languages such as Spanish or Turkish, whistlers do something more complicated: changes in pitch are used to imitate the different sounds of vowels and consonants. A skilled listener can understand a sentence they have never heard before, although unexpected words, such as unfamiliar names, cause more difficulty than everyday phrases.</p>
<p><b>D</b>&nbsp; Whistled speech has attracted the attention of brain scientists. In most people, spoken language is processed mainly by the left side of the brain, while the right side plays a larger role in music and melody. A study of whistlers in Turkey found that, when listening to whistled speech, both sides of the brain were heavily involved. The finding suggests that the way the brain handles language is more flexible than was once thought, and that it depends partly on the form in which the language arrives.</p>
<p><b>E</b>&nbsp; Like many traditional practices, whistled languages are under threat. Roads and mobile phones have removed much of the need for them, and young people often move away from rural areas. On the island of La Gomera in the Canary Islands, however, the local whistled form of Spanish, known as Silbo, has been revived. Since the late 1990s it has been taught in the island’s schools, and in 2009 it was recognised by UNESCO as part of the world’s cultural heritage. Today, children on the island learn to whistle as part of their normal education.</p>
<p><b>F</b>&nbsp; Not everyone believes such efforts can succeed everywhere. Some linguists point out that a language used mainly at festivals and in classrooms is not the same as one used in daily life, and that without a practical purpose, the skill may slowly lose its richness. Others argue that the value of whistled languages is not only practical. They are a reminder of the creativity of human communication, and they offer scientists a rare opportunity to study how language can survive being stripped down to a single line of sound.</p>`,
   g:[{k:'match', ins:'Questions 14–19. Which paragraph, A–F, contains the following information? You may use any letter more than once.',
       box:'Paragraphs', opts:[['A','Paragraph A'],['B','Paragraph B'],['C','Paragraph C'],['D','Paragraph D'],['E','Paragraph E'],['F','Paragraph F']],
       qs:[{n:14, q:'a comparison between the effects of shouting and whistling', a:'B'},{n:15, q:'a type of word that is harder to understand when whistled', a:'C'},{n:16, q:'an international recognition of a whistled language', a:'E'},{n:17, q:'a claim that whistled speech used to be more common', a:'A'},{n:18, q:'a concern that teaching alone may not keep a whistled language strong', a:'F'},{n:19, q:'research suggesting the brain is adaptable', a:'D'}]},
      {k:'gap', ins:'Questions 20–23. Complete the sentences below. Choose words from the passage.', lim:'NO MORE THAN TWO WORDS',
       body:`<ol class="iemsent" start="20"><li>Whistled speech is better than shouting because it is less affected by {20}.</li>
        <li>In tonal languages, whistlers mainly copy the {21} of speech.</li>
        <li>Two things that have reduced the need for whistled languages are roads and {22}.</li>
        <li>On La Gomera, whistling has been taught in {23} since the late 1990s.</li></ol>`,
       a:{20:['background noise'], 21:['melody'], 22:['mobile phones','phones'], 23:['schools','the schools']}},
      {k:'mc', ins:'Questions 24–26. Choose the correct letter, A, B, C or D.', qs:[
       {n:24, q:'According to paragraph A, whistled languages', c:['are a system of simple signals.','can express complete sentences.','are found only in Europe.','developed from music.'], a:1},
       {n:25, q:'In non-tonal languages, whistlers use changes in pitch to', c:['show which words are most important.','imitate vowels and consonants.','make the whistle travel further.','indicate who is speaking.'], a:1},
       {n:26, q:'What is the writer’s purpose in the final paragraph?', c:['to show that whistled languages will soon disappear','to present different views on the future of whistled languages','to argue that whistled languages should be taught everywhere','to explain how scientists record whistled languages'], a:1}]}]},

  {title:'The art of forgetting',
   text:`<p>We tend to think of forgetting as a failure. We blame ourselves when a name slips away or we arrive at a shop and cannot remember what we came to buy, and we admire people with exceptional memories. Advertisements promise supplements and games that will keep our memories sharp, and fear of memory loss is one of the most common anxieties of old age. Yet a growing number of researchers argue that this view is incomplete. Forgetting, they suggest, is not simply memory going wrong; it is also part of what allows memory to work well.</p>
<p>Consider what would happen if we remembered everything. A small number of people have been described in the scientific literature who can recall almost every day of their lives in extraordinary detail. It might seem an enviable gift, but several of them have described it as a burden. Unpleasant memories remain as vivid as the day they were formed, and the constant flow of the past can make it hard to concentrate on the present. Their experiences suggest that a memory which keeps everything is not necessarily a better one.</p>
<p>The everyday benefit of forgetting is easier to see if we think of memory as a tool for making decisions rather than as a record of the past. The world changes constantly: people move house, prices rise, a road that was once quick becomes congested. If old information stayed as strong as new information, we would constantly be confused by details that are no longer true. Forgetting allows out-of-date memories to fade, so that more recent and more useful ones can guide our behaviour. In this sense, the purpose of memory is not to preserve information but to help us act sensibly in the future.</p>
<p>Forgetting also helps us to generalise. A child who has seen many different dogs does not need to remember every individual animal; what matters is the general idea of a dog, which allows them to recognise one they have never met before. Some researchers believe that by losing the less important details of individual experiences, the brain makes it easier to extract the patterns they have in common. I find this argument persuasive, although it is worth noting that much of the evidence comes from computer models and animal studies, and it is not yet clear how closely these reflect the human brain.</p>
<p>There is also evidence that forgetting is, at least in part, an active process. For many years, scientists assumed that memories simply decayed, like footprints on a beach washed away by the tide. More recent studies suggest that the brain has mechanisms that weaken certain connections between nerve cells, and that sleep plays a role in deciding which memories are strengthened and which are allowed to fade. If this is correct, then forgetting is less like losing something by accident and more like an editor removing unnecessary words from a text.</p>
<p>None of this means that we should welcome every lapse of memory. Forgetting caused by illness or injury is a serious problem, and the research I have described concerns the normal, healthy brain. Nor does it mean that students should stop revising: deliberately recalling information is one of the most effective ways of signalling to the brain that it is worth keeping. But it may mean that we should be less hard on ourselves. The next time you forget where you left your keys, it may be a small cost of a system that, for the most part, is working exactly as it should.</p>`,
   g:[{k:'yn', ins:'Questions 27–32. Do the following statements agree with the views of the writer?', qs:[
       {n:27, q:'Most people regard forgetting as something negative.', a:'T'},
       {n:28, q:'Memory supplements are effective for most older people.', a:'N'},
       {n:29, q:'A perfect memory would be a great advantage in everyday life.', a:'F'},
       {n:30, q:'The main function of memory is to help us behave sensibly in the future.', a:'T'},
       {n:31, q:'The argument that forgetting helps us to generalise is convincing.', a:'T'},
       {n:32, q:'Students would learn more effectively if they revised less.', a:'F'}]},
      {k:'mc', ins:'Questions 33–36. Choose the correct letter, A, B, C or D.', qs:[
       {n:33, q:'The writer mentions people who remember almost every day of their lives in order to', c:['show that exceptional memory can be trained.','suggest that remembering everything has disadvantages.','explain how scientists study memory.','prove that unpleasant memories fade quickly.'], a:1},
       {n:34, q:'The example of a road that becomes congested illustrates', c:['how old information can become misleading.','why people forget directions easily.','how quickly cities change.','why some memories are stronger than others.'], a:0},
       {n:35, q:'What reservation does the writer express about the research on generalising?', c:['It has been carried out mostly on children.','It is based largely on models and animals.','It ignores the role of sleep.','It contradicts earlier studies.'], a:1},
       {n:36, q:'The comparison with footprints on a beach describes', c:['the writer’s own view of forgetting.','an earlier belief about how forgetting happens.','the way sleep strengthens memories.','the effect of illness on memory.'], a:1}]},
      {k:'match', ins:'Questions 37–40. Complete each sentence with the correct ending, A–F.',
       box:'Endings', opts:[['A','may work in a similar way to an editor.'],['B','is a way of showing the brain that information matters.'],['C','is not covered by the research the writer describes.'],['D','always improves with age.'],['E','allows more recent memories to guide us.'],['F','was first described in computer models.']],
       qs:[{n:37, q:'Allowing out-of-date information to fade', a:'E'},{n:38, q:'The process by which the brain weakens connections', a:'A'},{n:39, q:'Memory loss caused by illness', a:'C'},{n:40, q:'Deliberately recalling information', a:'B'}]}]},
 ]},
];
