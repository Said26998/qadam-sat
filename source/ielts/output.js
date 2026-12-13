/* Qadam IELTS: Writing and Speaking practice (Learn > Write & Speak). All tasks, charts and questions are original,
   written in the style of IELTS Academic Writing and Speaking. The data in the charts is invented for practice.
   The AI tutor worker (worker/src/index.js) gives feedback with an estimated band for each official criterion.

   Writing Task 1: {id, kind:'bar'|'line'|'table'|'pie'|'process', title, unit, cats:[...], series:[{name, vals:[...]}], steps:[...]}
     bar / line / table: cats are the x-axis labels or table rows; each series is one colour or table column.
     pie: cats are the slices; each series is one pie (for example one year).
     process: steps in order.
   Writing Task 2: {id, type, q}. type is the essay type shown to the student.
   Speaking: Part 1 {id, topic, qs:[...]}; Part 2 {id, topic, card, bullets:[...], p3:[...]}: p3 are the Part 3 questions
   that follow the same card. */

const IELTS_WS = {
  w1: [
    {id:'w1-bike', kind:'bar', title:'Cycling in four cities', unit:'km per person per week',
     task:'The bar chart below shows the average distance cycled per person each week in four cities in 2005 and 2025.',
     cats:['Arden', 'Belmont', 'Corvale', 'Dunmore'],
     series:[{name:'2005', vals:[12, 30, 8, 21]}, {name:'2025', vals:[25, 34, 19, 15]}]},
    {id:'w1-solar', kind:'line', title:'Electricity from solar power', unit:'% of all electricity',
     task:'The line graph below shows the percentage of electricity produced from solar power in three countries between 2000 and 2025.',
     cats:['2000', '2005', '2010', '2015', '2020', '2025'],
     series:[{name:'Country A', vals:[0, 1, 3, 8, 15, 24]}, {name:'Country B', vals:[2, 3, 4, 5, 9, 12]}, {name:'Country C', vals:[0, 0, 1, 6, 14, 30]}]},
    {id:'w1-library', kind:'table', title:'Library visits by age group', unit:'visits per year, in thousands',
     task:'The table below shows the number of visits to public libraries in one town by different age groups in 2015 and 2025.',
     cats:['Under 12', '12 to 17', '18 to 34', '35 to 59', '60 and over'],
     series:[{name:'2015', vals:[40, 35, 28, 30, 45]}, {name:'2025', vals:[52, 18, 22, 31, 60]}]},
    {id:'w1-budget', kind:'pie', title:'How students spend their money', unit:'% of the monthly budget',
     task:'The pie charts below show how students at one college spent their monthly budget in 2010 and in 2025.',
     cats:['Rent', 'Food', 'Transport', 'Phone and internet', 'Books', 'Other'],
     series:[{name:'2010', vals:[35, 30, 12, 5, 10, 8]}, {name:'2025', vals:[42, 24, 9, 12, 4, 9]}]},
    {id:'w1-paper', kind:'process', title:'How paper is recycled', unit:'',
     task:'The diagram below shows how used paper is recycled to make new paper products.',
     steps:['Used paper is collected from homes, offices and schools', 'It is taken by lorry to a recycling plant', 'The paper is sorted by type and quality', 'It is mixed with water and chemicals to make pulp', 'The pulp is cleaned and the ink is removed', 'The clean pulp is pressed flat between rollers', 'The sheets are dried with heated cylinders', 'The paper is cut and sent to factories to make new products']},
    {id:'w1-coffee', kind:'bar', title:'Where people drink coffee', unit:'% of adults, at least once a week',
     task:'The bar chart below shows the percentage of adults in one country who drank coffee in different places at least once a week, by age group.',
     cats:['At home', 'At work', 'In cafés', 'While travelling'],
     series:[{name:'18 to 30', vals:[55, 40, 62, 35]}, {name:'31 to 50', vals:[78, 66, 38, 22]}, {name:'Over 50', vals:[85, 20, 25, 10]}]},
  ],
  w2: [
    {id:'w2-volunteer', type:'Opinion', q:'Some people think that every young person should do one year of unpaid work in their community before they start university or a job.\n\nTo what extent do you agree or disagree?'},
    {id:'w2-language', type:'Discussion', q:'Some people believe that children should start learning a foreign language in their first year of primary school. Others think it is better to start in secondary school.\n\nDiscuss both these views and give your own opinion.'},
    {id:'w2-home', type:'Advantages and disadvantages', q:'More and more people now work from home instead of going to an office.\n\nDo the advantages of this development outweigh the disadvantages?'},
    {id:'w2-traffic', type:'Problem and solution', q:'In many cities, traffic gets worse every year.\n\nWhat are the causes of this problem, and what measures could be taken to solve it?'},
    {id:'w2-social', type:'Two-part question', q:'Today many teenagers spend several hours a day on social media.\n\nWhy is this the case? Is this a positive or a negative development?'},
    {id:'w2-sport', type:'Opinion', q:'Governments should spend more money on public sports facilities for ordinary people than on professional sports teams.\n\nTo what extent do you agree or disagree?'},
    {id:'w2-museum', type:'Discussion', q:'Some people think that museums and art galleries should be free for everyone, while others believe that visitors should pay to enter.\n\nDiscuss both these views and give your own opinion.'},
    {id:'w2-online', type:'Opinion', q:'Online learning will soon replace traditional classrooms in schools and universities.\n\nTo what extent do you agree or disagree?'},
    {id:'w2-old', type:'Problem and solution', q:'In many countries, the number of older people is growing while the number of young workers is falling.\n\nWhat problems can this cause, and how can they be solved?'},
    {id:'w2-tourism', type:'Advantages and disadvantages', q:'International tourism has grown quickly in many countries in recent years.\n\nDo the advantages of this outweigh the disadvantages?'},
  ],
  s1: [
    {id:'s1-home', topic:'Your home town', qs:['Where is your home town?', 'What do you like most about it?', 'Has your home town changed much since you were a child?', 'Would you like to live there in the future? Why or why not?']},
    {id:'s1-study', topic:'Studies', qs:['Are you a student, or do you work?', 'What subject do you enjoy most at the moment? Why?', 'Do you prefer to study alone or with other people?', 'What would you like to study in the future?']},
    {id:'s1-free', topic:'Free time', qs:['What do you usually do in your free time?', 'Do you have more free time now than when you were younger?', 'Do you prefer to spend free time indoors or outdoors?', 'Is there a new hobby you would like to try?']},
    {id:'s1-food', topic:'Food', qs:['What kind of food do you like to eat?', 'Do you often cook at home?', 'Is there any food you did not like as a child but like now?', 'How often do you eat in restaurants?']},
    {id:'s1-phone', topic:'Phones and technology', qs:['How often do you use your phone each day?', 'What do you mostly use it for?', 'Could you live without your phone for a week?', 'Do you think people spend too much time on their phones?']},
    {id:'s1-weather', topic:'Weather', qs:['What is the weather usually like where you live?', 'What kind of weather do you like best?', 'Does the weather change what you do in your free time?', 'Have you ever been in very bad weather?']},
    {id:'s1-friends', topic:'Friends', qs:['How often do you see your friends?', 'What do you usually do together?', 'Is it easy for you to make new friends?', 'Are your friends mostly the same age as you?']},
    {id:'s1-music', topic:'Music', qs:['What kind of music do you like?', 'When do you usually listen to music?', 'Did you learn to play a musical instrument at school?', 'Is music important in your culture?']},
  ],
  s2: [
    {id:'s2-person', topic:'A person who helped you', card:'Describe a person who helped you to learn something important.', bullets:['who this person is', 'what they helped you to learn', 'how they helped you', 'and explain why this was important to you.'],
     p3:['Who usually teaches children the most important things in life: parents or teachers?', 'Do you think older people are better teachers than young people? Why?', 'How will learning change in the next twenty years?']},
    {id:'s2-place', topic:'A place you like to visit', card:'Describe a place in your country that you enjoy visiting.', bullets:['where it is', 'how often you go there', 'what you do there', 'and explain why you enjoy visiting it.'],
     p3:['Why do people like to visit famous places in their own country?', 'Does tourism help local people, or does it cause problems?', 'Should historic places be protected even if this costs a lot of money?']},
    {id:'s2-object', topic:'Something useful you own', card:'Describe an object you own that is very useful to you.', bullets:['what it is', 'when and how you got it', 'how often you use it', 'and explain why it is so useful.'],
     p3:['Do people today own more things than they really need?', 'Why do some people always want the newest phone or computer?', 'Is it better to repair old things or to buy new ones?']},
    {id:'s2-event', topic:'A celebration', card:'Describe a celebration or special event that you enjoyed.', bullets:['what the event was', 'where and when it took place', 'who was there', 'and explain why you enjoyed it.'],
     p3:['Why are family celebrations important in many cultures?', 'Are traditional celebrations becoming less popular with young people?', 'Do you think big weddings and parties are a waste of money?']},
    {id:'s2-skill', topic:'A skill you want to learn', card:'Describe a skill you would like to learn in the future.', bullets:['what the skill is', 'why you want to learn it', 'how you would learn it', 'and explain how this skill would help you.'],
     p3:['Which skills are most important for young people to learn today?', 'Is it better to learn a skill from a teacher or by yourself online?', 'Should schools teach more practical skills, such as cooking or managing money?']},
    {id:'s2-book', topic:'A book or film', card:'Describe a book you read or a film you watched that made you think.', bullets:['what it was', 'when you read or watched it', 'what it was about', 'and explain why it made you think.'],
     p3:['Do young people read fewer books than in the past? Why?', 'Can films teach us as much as books?', 'Should the government control what is shown on television and online?']},
  ],
};
