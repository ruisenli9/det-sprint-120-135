window.DET_DATA = {
  scores: [
    { key: "R", name: "Reading 阅读", d21: 100, d23: 130, today: 135, final: 145 },
    { key: "W", name: "Writing 写作", d21: 125, d23: 120, today: 130, final: 140 },
    { key: "L", name: "Listening 听力", d21: 70, d23: 75, today: 105, final: 125 },
    { key: "S", name: "Speaking 口语", d21: 90, d23: 95, today: 110, final: 130 },
    { key: "O", name: "Overall 总分", d21: 95, d23: 105, today: 120, final: 135 }
  ],
  paths: [
    { name: "均衡型", r: 135, w: 135, l: 135, s: 135, o: 135 },
    { name: "推荐型 · 主攻", r: 145, w: 140, l: 125, s: 130, o: 135 },
    { name: "优势补偿型 · 备选", r: 150, w: 145, l: 120, s: 125, o: 135 }
  ],
  diagnosis: [
    { type: "互动听力", a: "60%", b: "64%", p: "最高", goal: "85%以上", level: "red" },
    { type: "听写句子", a: "77%", b: "75%", p: "最高", goal: "90%以上", level: "red" },
    { type: "补全单词", a: "44%", b: "67%", p: "高", goal: "85%以上", level: "amber" },
    { type: "阅读选择", a: "61%", b: "78%", p: "高", goal: "90%以上", level: "amber" },
    { type: "阅读填空", a: "86%", b: "79%", p: "中", goal: "90%以上", level: "mid" },
    { type: "互动阅读", a: "82%", b: "77%", p: "中", goal: "90%以上", level: "mid" }
  ],
  timeShare: [
    { name: "听力", pct: 40 },
    { name: "口语", pct: 35 },
    { name: "阅读与词汇", pct: 15 },
    { name: "写作", pct: 10 }
  ],

  schedule25: [
    { start: "08:30", end: "09:00", task: "模板热身", standard: "脱稿回答5道互动口语", view: "speak", mode: "interactive" },
    { start: "09:00", end: "10:10", task: "听写句子", standard: "30题，逐句纠错", view: "listen", mode: "dictation" },
    { start: "10:10", end: "11:10", task: "互动听力", standard: "5组，含总结", view: "listen", mode: "interactive" },
    { start: "11:10", end: "11:25", task: "休息", standard: "离开屏幕", view: "today" },
    { start: "11:25", end: "12:25", task: "互动口语", standard: "25题，每题35秒", view: "speak", mode: "interactive" },
    { start: "12:25", end: "13:30", task: "午饭休息", standard: "放松", view: "today" },
    { start: "13:30", end: "14:20", task: "看图和读题口语", standard: "各5题", view: "speak", mode: "photo" },
    { start: "14:20", end: "15:20", task: "听写句子", standard: "再做30题", view: "listen", mode: "dictation" },
    { start: "15:20", end: "16:20", task: "互动听力", standard: "5组", view: "listen", mode: "interactive" },
    { start: "16:20", end: "16:50", task: "补全单词", standard: "60道", view: "read", mode: "blank" },
    { start: "16:50", end: "17:30", task: "写作", standard: "3组互动写作", view: "write" },
    { start: "17:30", end: "18:20", task: "互动口语", standard: "再做25题", view: "speak", mode: "interactive" },
    { start: "19:00", end: "19:45", task: "官方模考", standard: "第一次完整模拟", view: "exam" },
    { start: "20:30", end: "21:15", task: "官方模考", standard: "第二次，只看失分最多的部分", view: "exam" }
  ],
  schedule26: [
    { start: "08:30", end: "09:00", task: "轻量热身", standard: "口语5题，听写10题", view: "speak", mode: "interactive" },
    { start: "09:00", end: "09:40", task: "保持状态", standard: "互动听力3组，看图和读题各3题", view: "listen", mode: "interactive" },
    { start: "10:00", end: "11:00", task: "正式考试窗口", standard: "若需12月27日前出分，尽量在上午完成加急考试", view: "exam" }
  ],
  schedule24: [
    { start: "13:30", end: "14:00", task: "熟悉统一模板", standard: "脱稿回答5道题", view: "speak", mode: "interactive" },
    { start: "14:00", end: "15:00", task: "听写句子", standard: "20题，逐句纠错", view: "listen", mode: "dictation" },
    { start: "15:00", end: "15:50", task: "互动听力", standard: "4组新版题", view: "listen", mode: "interactive" },
    { start: "15:50", end: "16:05", task: "休息", standard: "离开电脑", view: "today" },
    { start: "16:05", end: "17:05", task: "互动口语", standard: "30题，每题35秒", view: "speak", mode: "interactive" },
    { start: "17:05", end: "17:45", task: "看图和读题口语", standard: "各5题", view: "speak", mode: "photo" },
    { start: "17:45", end: "18:30", task: "晚餐休息", standard: "放松", view: "today" },
    { start: "18:30", end: "19:20", task: "听写句子", standard: "再做20题", view: "listen", mode: "dictation" },
    { start: "19:20", end: "20:00", task: "互动听力", standard: "3组，包含总结", view: "listen", mode: "interactive" },
    { start: "20:00", end: "20:30", task: "补全单词", standard: "40道", view: "read", mode: "blank" },
    { start: "20:30", end: "21:00", task: "写作", standard: "2组互动写作及看图练习", view: "write" },
    { start: "21:00", end: "21:45", task: "官方模考", standard: "完整模拟", view: "exam" },
    { start: "21:45", end: "22:15", task: "复盘", standard: "只看失分最多的内容", view: "exam" },
    { start: "22:15", end: "23:59", task: "是否正式考试", standard: "避免疲劳作战", view: "exam" }
  ],
  checks: [
    { id: "c1", label: "听写句子40道" },
    { id: "c2", label: "互动听力7组" },
    { id: "c3", label: "互动口语30道" },
    { id: "c4", label: "看图口语5道" },
    { id: "c5", label: "读题口语5道" },
    { id: "c6", label: "能连续回答30秒以上" },
    { id: "c7", label: "听写正确率达到85%左右" },
    { id: "c8", label: "互动听力正确率达到75%以上" },
    { id: "c9", label: "官方模考达到120–130或更高" }
  ],
  threeDay: [
    ["听写句子", "40题", "60题", "20题"],
    ["互动听力", "7组", "10组", "3组"],
    ["互动口语", "30题", "50题", "20题"],
    ["看图口语", "5题", "10题", "3题"],
    ["读题口语", "5题", "10题", "3题"],
    ["互动写作", "2组", "3组", "1组"],
    ["补全单词", "40题", "60题", "20题"],
    ["官方模考", "1次", "2次", "视状态决定"],
    ["目标水平", "120", "125–130", "135"]
  ],
  structures: [
    ["have been doing", "一直在做"],
    ["should have done", "本应该做"],
    ["would have been", "本来会是"],
    ["could have done", "本可以做"],
    ["be supposed to", "应该"],
    ["be required to", "被要求"],
    ["be expected to", "预计、被期望"],
    ["be responsible for", "对……负责"],
    ["be interested in", "对……感兴趣"],
    ["be able to", "能够"],
    ["as soon as", "一……就"],
    ["as well as", "以及"],
    ["in order to", "为了"],
    ["a number of", "许多"],
    ["one of the most", "最……之一"],
    ["according to", "根据"],
    ["due to", "由于"],
    ["instead of", "代替"],
    ["take part in", "参加"],
    ["look forward to", "期待"]
  ],
  simplify: [
    ["facilitate", "make it easier"],
    ["advantageous", "helpful"],
    ["detrimental", "harmful"],
    ["acquire knowledge", "learn something new"],
    ["enhance efficiency", "save time"],
    ["interpersonal relationships", "relationships with others"],
    ["environmental conservation", "protecting the environment"],
    ["encounter difficulties", "face problems"],
    ["approximately", "about"],
    ["consequently", "so / as a result"]
  ],
  stories: [
    {
      title: "宁夏大学：会计与遥感",
      lines: [
        "I study accounting and remote sensing at Ningxia University.",
        "At first, it was difficult to connect these two fields.",
        "My teachers helped me see how data can support better decisions.",
        "As a result, I became more interested in interdisciplinary learning."
      ]
    },
    {
      title: "沙坡头生态研究",
      lines: [
        "I worked on a research project about environmental protection in northwestern China.",
        "At first, I found it difficult to analyze such a large amount of data.",
        "My supervisor helped me break the problem into smaller tasks.",
        "Eventually, we published our findings, and I became much more confident in my research skills."
      ]
    },
    {
      title: "香港学术会议",
      lines: [
        "I went to Hong Kong to attend an academic conference.",
        "At first, I felt nervous because everything was new to me.",
        "I listened carefully and asked a few simple questions after the talks.",
        "As a result, I became more comfortable speaking in an unfamiliar place."
      ]
    },
    {
      title: "与老师合作完成论文",
      lines: [
        "I worked with my supervisor to finish a research paper.",
        "We disagreed about the structure at the beginning.",
        "I listened to her comments and revised the draft several times.",
        "In the end, the paper became clearer, and I learned how to work in a team."
      ]
    },
    {
      title: "从宁夏到北京",
      lines: [
        "I moved from Ningxia to Beijing to continue my research training.",
        "The city was faster, and I had to learn many things by myself.",
        "I made a simple daily plan and asked classmates for help when needed.",
        "Over time, I became more independent and adapted to the new environment."
      ]
    },
    {
      title: "英语考试与博士申请",
      lines: [
        "I am preparing for an English test and a PhD application.",
        "The main pressure is that I need a reliable score in a short time.",
        "I break the work into small daily tasks and review my mistakes at night.",
        "This plan helps me stay calm and keep moving toward my goal."
      ]
    }
  ],
  interactiveSpeak: [
    "Do you prefer learning something by yourself or learning from a teacher? Why?",
    "Do you prefer studying alone or in a group?",
    "What do you usually do to relax after a busy day?",
    "Do you think children should learn to play a musical instrument at school?",
    "Is it better to live in a big city or a small town?",
    "How do you usually prepare for an important exam?",
    "Do you prefer shopping online or in a store?",
    "What kind of weather do you like most? Why?",
    "Do you think it is important to have a hobby?",
    "How has technology changed the way you study?",
    "Do you prefer to plan your day carefully or be more flexible?",
    "What is a skill you would like to learn in the future?",
    "Do you think public transportation should be free?",
    "How do you stay motivated when a task is difficult?",
    "Do you prefer reading books or watching documentaries?",
    "Is it important to spend time with family every week?",
    "What do you do when you disagree with a classmate or colleague?",
    "Do you think students should have part-time jobs?",
    "How do you usually get news about current events?",
    "Do you prefer working in the morning or at night?",
    "What is one place in your hometown that you would recommend?",
    "Do you think people should learn a second language?",
    "How do you make important decisions?",
    "Do you prefer cooking at home or eating out?",
    "What is a challenge you faced recently, and how did you handle it?",
    "Do you think social media helps people stay connected?",
    "How important is exercise in your daily life?",
    "Do you prefer to travel alone or with friends?",
    "What kind of teacher has influenced you the most?",
    "Do you think grades are a good way to measure learning?",
    "How do you usually spend your weekends?",
    "Do you prefer handwritten notes or digital notes?",
    "What is one change you would like to make in your community?",
    "Do you think museums are still important today?",
    "How do you deal with stress before a presentation?",
    "Do you prefer quiet places or lively places when you study?"
  ],
  readSpeak: [
    "Talk about a recent study or work task. What was the task? Why was it important? What steps did you take?",
    "Do you think public transportation is better than owning a car in a large city? Explain your position.",
    "Should universities spend more money on research facilities? Explain your position.",
    "What two habits help people finish difficult work? How can someone build these habits?",
    "How has online communication changed the way people work together? Give examples.",
    "What skills will students need in the next twenty years? Use examples to support your answer.",
    "Compare two places you know well. How are the weather, food, or daily pace different?",
    "Talk about a recent achievement. What did you do, and why did it matter to you?",
    "How can households reduce food waste in daily life?",
    "Why is it useful to adapt quickly when plans change? Use examples.",
    "Compare life in a small town and a large city. What are the advantages of each?",
    "What are the positive and negative effects of social media on daily communication?",
    "Describe a time you had to adapt to a new environment. What was difficult, and what did you learn?",
    "Why is protecting local water resources important? What can individuals do?",
    "Do you think technology makes people less social? Explain your view.",
    "Talk about a teacher or supervisor who helped you. What did they do?",
    "Describe a conference, class, or meeting you attended recently. Why was it meaningful?",
    "How can students manage stress during exam preparation?",
    "Is it better to study alone or with a teacher? Explain with an example.",
    "What change would you like to make in your community, and how would you start?"
  ],
  speakingSample: [
    "Share a time you had limited time or resources. How did you adapt?",
    "Describe the last time you spent time outdoors. Should people spend more time outside?",
    "Should foreign language study be required in school? Give reasons and examples.",
    "Describe a traditional food from your family or region. Why is it important?",
    "Has technology made daily life easier or more complicated? Support your view.",
    "Why is it important to protect cultural heritage sites?",
    "Describe a time you stepped outside your comfort zone. What did you learn?"
  ],
  dictation: [
    "The students have been working on their research projects for several weeks.",
    "You should have checked the deadline before you started writing.",
    "The meeting would have been shorter if we had prepared the slides.",
    "I could have finished the report last night, but the data was incomplete.",
    "We are supposed to submit the outline by Friday afternoon.",
    "All applicants are required to bring a photo ID to the exam.",
    "The train is expected to arrive twenty minutes later than usual.",
    "Each team member is responsible for one part of the presentation.",
    "She is interested in environmental research in dry regions.",
    "If we leave now, we will be able to catch the morning bus.",
    "Please call me as soon as you receive the confirmation email.",
    "The course covers statistics as well as basic research methods.",
    "He saved the files in two places in order to avoid losing them.",
    "A number of students asked for more time to revise the draft.",
    "This library is one of the most useful places on campus.",
    "According to the notice, the lab will close at six this evening.",
    "The field trip was delayed due to heavy rain in the mountains.",
    "We decided to meet online instead of traveling to another city.",
    "Many first-year students take part in the language workshop.",
    "I look forward to discussing the results with my supervisor.",
    "The professor had already explained the main problem twice.",
    "Please turn off the lights when you leave the study room.",
    "My notes were incomplete, so I borrowed a classmate's outline.",
    "The survey results were published on the department website.",
    "We need to reserve a quiet room for tomorrow's interview.",
    "She has been preparing for the speaking test since last week.",
    "If the internet is unstable, we can use the computer lab.",
    "The assignment is more difficult than I expected at first.",
    "He wrote the key points on a card before the presentation.",
    "They will have completed the analysis by the end of the month.",
    "I was supposed to meet her at the library entrance.",
    "The new schedule is available on the student portal.",
    "We had to change the plan because two people were absent.",
    "Could you repeat the last sentence a little more slowly?",
    "The article provides a clear example of responsible tourism.",
    "After the discussion, we agreed to revise the introduction.",
    "She is required to attend the safety training before the trip.",
    "The samples were stored in a cool and dry place overnight.",
    "I did not realize the form had to be signed by the advisor.",
    "Please upload the final version as soon as you finish editing."
  ],
  blanks: [
    ["Please turn off the li___ when you leave the room.", "light"],
    ["The meeting will start as soon as the rain st___.", "stops"],
    ["We are looking forward to the wee____.", "weekend"],
    ["She received a schol______ to continue her studies.", "scholarship"],
    ["The teacher asked us to think crit______.", "critically"],
    ["I need a reli____ source for this report.", "reliable"],
    ["The results were publ_____ last month.", "published"],
    ["He is respon_____ for collecting the data.", "responsible"],
    ["We should prot___ local water resources.", "protect"],
    ["The train was del____ because of heavy rain.", "delayed"],
    ["Please sub___ the form before Friday.", "submit"],
    ["This method is more effic____ than the old one.", "efficient"],
    ["She felt conf_____ after the practice test.", "confident"],
    ["The library has a qui__ study room upstairs.", "quiet"],
    ["We need to rev___ the draft tonight.", "revise"],
    ["The project requires careful plan____.", "planning"],
    ["He explained the prob___ in simple words.", "problem"],
    ["They decided to post____ the field trip.", "postpone"],
    ["The article gives a clear exam___ .", "example"],
    ["I will call you as soon as I arr___.", "arrive"],
    ["The students were requ____ to wear ID cards.", "required"],
    ["This is one of the most use___ tools on campus.", "useful"],
    ["We compared two differ___ solutions.", "different"],
    ["The speaker asked us to pay atten____.", "attention"],
    ["A number of files were miss___.", "missing"],
    ["She is interested in envir_______ research.", "environmental"],
    ["Please check the dead____ on the website.", "deadline"],
    ["The team shared the final concl______.", "conclusion"],
    ["He wrote a short summ___ of the talk.", "summary"],
    ["We need more evid____ before we decide.", "evidence"],
    ["The new schedule is avail____ online.", "available"],
    ["I could not under_____ the last question.", "understand"],
    ["They discussed the advan_____ of public transport.", "advantages"],
    ["The experiment must be repe____ twice.", "repeated"],
    ["Please keep the samples in a dry pl___.", "place"],
    ["The advisor suggested a pract____ plan.", "practical"],
    ["We should reduce unnecessary wa___.", "waste"],
    ["The lecture was recorded for later rev___.", "review"],
    ["She improved her fluency through daily pract___.", "practice"],
    ["The final decision depends on the weath___.", "weather"]
  ],
  writing: [
    {
      prompt: "Why do people visit museums, and how can museums remain useful for students and local communities?",
      follow: [
        "Can you describe a museum visit that changed the way you understood a topic?",
        "How might virtual exhibits change the reasons people visit museums?",
        "What should museums do to attract younger visitors?"
      ]
    },
    {
      prompt: "Do you agree that visiting new places benefits both individuals and society? Explain your position.",
      follow: [
        "How can a trip change someone's view of another community?",
        "How can the environmental costs of tourism be reduced?",
        "What local benefits can responsible travel bring?"
      ]
    },
    {
      prompt: "Do you think technology is making people less social? Explain your position.",
      follow: [
        "Can you share an observation from your own study or work life?",
        "What are the benefits and drawbacks of online communication?",
        "Do different generations use technology in different ways?"
      ]
    },
    {
      prompt: "To what extent should individuals change daily habits to reduce environmental damage?",
      follow: [
        "Which personal actions are realistic for students?",
        "What is the balance between personal responsibility and larger policy changes?",
        "Have you changed any habits because of an environmental problem?"
      ]
    },
    {
      prompt: "How does the geography of the place where you live affect daily life and local culture?",
      follow: [
        "Can you give one example of a local custom shaped by the environment?",
        "What challenges does the local climate create?",
        "What advantages does the region offer?"
      ]
    },
    {
      prompt: "Why do people turn to music when they feel stressed or tired?",
      follow: [
        "Can you share a personal example?",
        "How can music affect concentration or mood?",
        "Why does music matter across different cultures?"
      ]
    }
  ],
  writingSample: [
    "Describe the last time you enjoyed being outdoors. Should people spend more time outside?",
    "What strategies help you manage stress during exam preparation?",
    "Describe a challenge you faced recently and explain how you handled it.",
    "Discuss an environmental issue you care about and suggest practical steps.",
    "Describe a time you worked with others to finish a task.",
    "Why are honesty and clear communication important in study and work?"
  ],
  listeningSets: [
    {
      title: "图书馆预约研究室",
      scenario: "You are a graduate student. You need a quiet room to meet your supervisor this afternoon, but the usual study room is already booked. You go to the library desk to ask for help.",
      complete: [
        { q: "What does the student need?", a: "a quiet room to meet a supervisor" },
        { q: "When is the meeting?", a: "this afternoon" },
        { q: "What is the problem?", a: "the usual study room is already booked" }
      ],
      turns: [
        { line: "Hi, I need a quiet room this afternoon. I'm meeting my supervisor.", q: "What is the student's main purpose?", options: ["To return a book", "To find a quiet meeting room", "To pay a library fine"], answer: 1 },
        { line: "The east study room is already booked until five. Actually, we still have a small room on the second floor.", q: "What problem does the librarian mention?", options: ["The library is closed", "The usual room is booked", "The supervisor cancelled"], answer: 1 },
        { line: "The second-floor room is free from three to four thirty. You might want to take it, because later slots are limited.", q: "What suggestion is given?", options: ["Come back tomorrow", "Use the second-floor room from 3 to 4:30", "Meet in the cafe"], answer: 1 },
        { line: "That sounds like a good idea. Can I book it under my student ID?", q: "What does the student decide to do?", options: ["Cancel the meeting", "Book the second-floor room", "Study at home"], answer: 1 },
        { line: "Yes. Please arrive five minutes early so I can open the door for you.", q: "What should the student do next?", options: ["Arrive five minutes early", "Bring a printed form", "Call the supervisor first"], answer: 0 }
      ],
      summary: "I spoke with a librarian about a meeting room. I explained that the usual study room was booked. They suggested a small room on the second floor from 3 to 4:30. In the end, I decided to book that room and arrive five minutes early."
    },
    {
      title: "导师讨论数据问题",
      scenario: "You are working on a research assignment. You cannot find reliable sources, and the deadline is next Friday. You visit your professor during office hours.",
      complete: [
        { q: "What assignment is the student working on?", a: "a research assignment" },
        { q: "What problem is the student having?", a: "finding reliable sources" },
        { q: "When is the deadline?", a: "next Friday" }
      ],
      turns: [
        { line: "Professor, I'm having trouble finding reliable sources for my research assignment.", q: "Why does the student visit the professor?", options: ["To ask for a higher grade", "To get help with sources", "To change majors"], answer: 1 },
        { line: "The deadline is next Friday, so we need a practical plan. What have you tried so far?", q: "Why is a practical plan needed?", options: ["The deadline is next Friday", "The library is closed", "The topic is too easy"], answer: 0 },
        { line: "I searched online, but many websites look unreliable.", q: "What has the student already tried?", options: ["Interviewing classmates", "Searching online", "Buying a textbook"], answer: 1 },
        { line: "What I would suggest is using the university library's online databases and narrowing down your topic.", q: "What does the professor suggest?", options: ["Change the course", "Use library databases and narrow the topic", "Submit the draft without sources"], answer: 1 },
        { line: "In that case, I'll revise my outline and meet with you again next week.", q: "What is the final decision?", options: ["Drop the assignment", "Revise the outline and meet again next week", "Ask a friend to write the paper"], answer: 1 }
      ],
      summary: "I spoke with my professor about a research assignment. I explained that I was having trouble finding reliable sources. She suggested using the university library's online databases and narrowing down my research topic. I decided to revise my outline and meet with her again next week."
    },
    {
      title: "宿舍网络故障",
      scenario: "You live in a dormitory. The internet has been unstable since last night, and you have an online meeting tomorrow morning. You call the campus service desk.",
      complete: [
        { q: "What problem is the student reporting?", a: "unstable internet" },
        { q: "When did the problem start?", a: "last night" },
        { q: "Why is the problem urgent?", a: "an online meeting tomorrow morning" }
      ],
      turns: [
        { line: "Hi, the internet in my dorm has been unstable since last night.", q: "What is the student calling about?", options: ["A lost key", "Unstable internet", "A noisy roommate"], answer: 1 },
        { line: "Unfortunately, several rooms in your building reported the same issue.", q: "What extra information does the staff member give?", options: ["Only this student has the problem", "Several rooms reported the same issue", "The meeting is cancelled"], answer: 1 },
        { line: "A technician can come after 4 p.m. today. Why don't you use the computer lab for your meeting tomorrow if it is still down?", q: "What suggestion is offered?", options: ["Skip the meeting", "Use the computer lab if needed", "Buy a new computer"], answer: 1 },
        { line: "That sounds reasonable. Please send the technician, and I'll check the lab hours.", q: "What does the student decide?", options: ["Wait until next week", "Accept the technician visit and check lab hours", "Move to another dorm"], answer: 1 },
        { line: "I'll send you a message when the technician is on the way.", q: "How will the student be updated?", options: ["By a message", "By a paper notice only", "By a phone call from a classmate"], answer: 0 }
      ],
      summary: "I spoke with the campus service desk about unstable internet in my dorm. I explained that I had an online meeting tomorrow morning. They suggested sending a technician and using the computer lab if needed. In the end, I decided to accept the visit and check the lab hours."
    },
    {
      title: "会议注册与交通",
      scenario: "You are going to an academic conference in another city. You have registered, but you still need to confirm the hotel and the morning shuttle.",
      complete: [
        { q: "Where is the student going?", a: "an academic conference in another city" },
        { q: "What has the student already done?", a: "registered" },
        { q: "What still needs to be confirmed?", a: "the hotel and the morning shuttle" }
      ],
      turns: [
        { line: "Hello, I've registered for the conference, but I still need to confirm my hotel.", q: "What does the student still need?", options: ["A new passport", "Hotel confirmation", "A conference paper review"], answer: 1 },
        { line: "The conference hotel is full. However, a partner hotel two blocks away still has rooms.", q: "What problem appears?", options: ["The conference is cancelled", "The conference hotel is full", "The student has no registration"], answer: 1 },
        { line: "You might want to book the partner hotel. The morning shuttle also stops there.", q: "Why is the partner hotel convenient?", options: ["It is free", "The morning shuttle stops there", "It is inside the airport"], answer: 1 },
        { line: "In that case, I'll book the partner hotel and take the shuttle.", q: "What does the student decide?", options: ["Stay at home", "Book the partner hotel and take the shuttle", "Cancel the conference"], answer: 1 },
        { line: "Please send your booking number tonight so we can add you to the shuttle list.", q: "What should the student send tonight?", options: ["The booking number", "A printed poster", "A meal order"], answer: 0 }
      ],
      summary: "I spoke with the conference office about my hotel. I explained that I still needed to confirm accommodation. They suggested a partner hotel because the conference hotel was full. In the end, I decided to book the partner hotel and take the morning shuttle."
    },
    {
      title: "野外调查改期",
      scenario: "You planned a field survey this weekend, but heavy rain is forecast. You talk with your teammate about equipment, safety, and a new date.",
      complete: [
        { q: "What was planned for this weekend?", a: "a field survey" },
        { q: "What is the weather problem?", a: "heavy rain is forecast" },
        { q: "What do the speakers need to discuss?", a: "equipment, safety, and a new date" }
      ],
      turns: [
        { line: "The forecast says heavy rain this weekend. I don't think the field survey is safe.", q: "Why is the survey in doubt?", options: ["The car is broken", "Heavy rain is forecast", "The lab is closed"], answer: 1 },
        { line: "I agree. The path near the river becomes muddy and dangerous after rain.", q: "What safety concern is mentioned?", options: ["The river path becomes dangerous", "The tickets are expensive", "The camera is missing"], answer: 0 },
        { line: "Instead of going this weekend, why don't we move the survey to next Wednesday morning?", q: "What suggestion is made?", options: ["Cancel the project", "Move the survey to next Wednesday morning", "Go at night"], answer: 1 },
        { line: "That works for me. We can check the equipment on Tuesday evening.", q: "What will they do on Tuesday evening?", options: ["Write the final report", "Check the equipment", "Book a hotel"], answer: 1 },
        { line: "Good. I'll tell the supervisor about the new date today.", q: "Who will be informed today?", options: ["The supervisor", "A journalist", "The hotel manager"], answer: 0 }
      ],
      summary: "I spoke with my teammate about the weekend field survey. I explained that heavy rain would make the river path unsafe. They suggested moving the survey to next Wednesday morning. In the end, we decided to check the equipment on Tuesday and inform the supervisor today."
    },
    {
      title: "课程冲突与补课",
      scenario: "You have two required sessions at the same time next Monday. You visit the department office to ask how to handle the conflict.",
      complete: [
        { q: "What is the student's problem?", a: "two required sessions at the same time" },
        { q: "When is the conflict?", a: "next Monday" },
        { q: "Where does the student go?", a: "the department office" }
      ],
      turns: [
        { line: "I have two required sessions at the same time next Monday.", q: "What conflict does the student report?", options: ["Two sessions at the same time", "A lost student card", "A late assignment"], answer: 0 },
        { line: "One of them is a lab, and labs are hard to repeat. The lecture is recorded.", q: "Which session is harder to repeat?", options: ["The lecture", "The lab", "The office meeting"], answer: 1 },
        { line: "What I would suggest is attending the lab and watching the lecture recording later.", q: "What does the office suggest?", options: ["Skip both sessions", "Attend the lab and watch the lecture later", "Drop the course"], answer: 1 },
        { line: "Okay. I'll go to the lab and watch the recording on Monday night.", q: "What is the student's decision?", options: ["Attend the lab and watch the recording", "Only watch both recordings", "Ask a friend to attend"], answer: 0 },
        { line: "Please email both teachers so they know your plan.", q: "What should the student do next?", options: ["Email both teachers", "Pay a fee", "Change dorms"], answer: 0 }
      ],
      summary: "I spoke with the department office about a timetable conflict next Monday. I explained that two required sessions were at the same time. They suggested attending the lab and watching the lecture recording later. In the end, I decided to follow that plan and email both teachers."
    },
    {
      title: "申请材料补交",
      scenario: "You are preparing a PhD application. One recommendation letter has not arrived, and the system deadline is this Sunday night.",
      complete: [
        { q: "What is the student preparing?", a: "a PhD application" },
        { q: "What is missing?", a: "one recommendation letter" },
        { q: "When is the deadline?", a: "this Sunday night" }
      ],
      turns: [
        { line: "One recommendation letter still hasn't arrived, and the deadline is Sunday night.", q: "What is the main problem?", options: ["The passport expired", "A recommendation letter is missing", "The fee was too high"], answer: 1 },
        { line: "Have you contacted the referee? Sometimes the email goes to a spam folder.", q: "What possible cause is mentioned?", options: ["The email went to spam", "The university closed", "The form was deleted"], answer: 0 },
        { line: "I emailed yesterday, but I haven't received a reply.", q: "What has the student already done?", options: ["Visited the referee at home", "Emailed yesterday", "Changed programs"], answer: 1 },
        { line: "You might want to send a short reminder today and also call the department assistant.", q: "What suggestion is given?", options: ["Wait until next month", "Send a reminder and call the assistant", "Submit without any letters"], answer: 1 },
        { line: "I'll do both this afternoon and check the portal again tonight.", q: "What is the final plan?", options: ["Send a reminder, call, and check the portal tonight", "Withdraw the application", "Ask a friend to write the letter"], answer: 0 }
      ],
      summary: "I spoke with an advisor about my PhD application. I explained that one recommendation letter had not arrived before Sunday night. They suggested sending a reminder and calling the department assistant. In the end, I decided to do both this afternoon and check the portal again tonight."
    },
    {
      title: "口语练习时间不够",
      scenario: "You want to book a language lab room for speaking practice, but only evening slots remain, and you also have a group meeting.",
      complete: [
        { q: "What does the student want to book?", a: "a language lab room" },
        { q: "Why does the student need the room?", a: "speaking practice" },
        { q: "What other plan does the student have?", a: "a group meeting" }
      ],
      turns: [
        { line: "I'd like to book a language lab room for speaking practice.", q: "What is the student's purpose?", options: ["Print a poster", "Book a room for speaking practice", "Return headphones"], answer: 1 },
        { line: "The afternoon slots are full. We only have rooms after 7 p.m.", q: "What is the problem?", options: ["The lab is closed all week", "Only evening slots remain", "The student has no ID"], answer: 1 },
        { line: "I also have a group meeting at 7:30. Is there a shorter slot?", q: "Why is 7 p.m. difficult?", options: ["The student has a group meeting at 7:30", "The student is leaving the city", "The teacher cancelled class"], answer: 0 },
        { line: "There is a 30-minute room from 6:45 to 7:15. You might want to take that and join the meeting a little late.", q: "What suggestion is offered?", options: ["Cancel speaking practice", "Take the 6:45 slot and join the meeting a little late", "Practice in the hallway"], answer: 1 },
        { line: "Okay, I'll book 6:45 and tell my group I may be ten minutes late.", q: "What does the student decide?", options: ["Book 6:45 and warn the group", "Skip the group meeting", "Wait until next week"], answer: 0 }
      ],
      summary: "I spoke with the language lab staff about a practice room. I explained that I also had a group meeting at 7:30. They suggested a 30-minute slot from 6:45 to 7:15. In the end, I decided to book that slot and tell my group I might be ten minutes late."
    }
  ],
  materials: [
    ["DET 样题大全-纯英版含答案", "听写、看图、写作、读题口语", "★★★★★"],
    ["多邻国30个万能口语模板", "只提取实用表达，统一到四步框架", "★★★"],
    ["多邻国核心高频2500词", "重点105–115及120以上工作表", "★★★★"],
    ["多邻国阅读核心词汇（困难120分以上）", "快速识别生词", "★★★"],
    ["4类英文短问掌握多邻国3000必备词", "口语热身和跟读", "★★"]
  ],
  pages: [
    ["17–19", "Fill in the Blanks", "重点练习"],
    ["20–22", "Listen and Type", "全部完成"],
    ["23–24", "Read Aloud", "已取消，跳过"],
    ["74–125", "Interactive Listening", "练对话理解，另补新版题"],
    ["126–133", "Write About the Photo", "每日练习"],
    ["134–141", "Speak About the Photo", "每日练习"],
    ["142–149", "Interactive Writing", "使用统一框架"],
    ["150–152", "Read, Then Speak", "重点练习"],
    ["153–154", "Listen, Then Speak", "旧题型，跳过"],
    ["155–160", "写作与口语样本", "每日练习"],
    ["167", "听写答案", "纠错复习"]
  ],
  decisions: [
    ["105–115", "继续补听力和口语"],
    ["110–120", "可以冲120，但风险较高"],
    ["115–125", "有机会取得120"],
    ["120–130", "建议优先拿到120以上成绩"],
    ["125–135", "可以冲击135"],
    ["130–140", "比较理想的135冲刺状态"]
  ],
  photoBank: {
    scene: ["a peaceful outdoor setting", "a busy urban environment", "a quiet residential area", "a spacious indoor environment", "a modern office building", "a crowded public place", "a beautiful natural landscape", "a typical classroom setting"],
    action: ["engaged in a conversation", "concentrating on their work", "enjoying their time together", "participating in an outdoor activity", "standing in front of a building", "walking along a narrow path", "holding something in their hands", "paying close attention to something"],
    detail: ["wearing a light-colored shirt", "dressed in casual clothes", "with a smile on her face", "with a serious expression", "neatly arranged on the table", "clearly visible in the distance", "covered with thick green vegetation", "illuminated by natural sunlight"],
    mood: ["a peaceful and relaxing atmosphere", "a warm and welcoming atmosphere", "a lively and energetic atmosphere", "a calm and comfortable atmosphere", "a busy and productive atmosphere", "a serious and professional atmosphere"]
  }
};
