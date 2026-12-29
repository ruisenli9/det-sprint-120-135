window.DET_READING = {
  select: [
    { w: "library", real: true },
    { w: "libarry", real: false },
    { w: "schedule", real: true },
    { w: "shedule", real: false },
    { w: "environment", real: true },
    { w: "enviroment", real: false },
    { w: "necessary", real: true },
    { w: "neccessary", real: false },
    { w: "research", real: true },
    { w: "reasearch", real: false },
    { w: "available", real: true },
    { w: "avaliable", real: false },
    { w: "separate", real: true },
    { w: "seperate", real: false },
    { w: "decision", real: true },
    { w: "descision", real: false },
    { w: "practice", real: true },
    { w: "practisee", real: false },
    { w: "deadline", real: true },
    { w: "dedline", real: false },
    { w: "reliable", real: true },
    { w: "relieable", real: false },
    { w: "summary", real: true },
    { w: "summery", real: false },
    { w: "campus", real: true },
    { w: "campas", real: false },
    { w: "evidence", real: true },
    { w: "evidance", real: false },
    { w: "postpone", real: true },
    { w: "postphone", real: false },
    { w: "interview", real: true },
    { w: "interveiw", real: false },
    { w: "confident", real: true },
    { w: "confidnet", real: false },
    { w: "quiet", real: true },
    { w: "quitely", real: false },
    { w: "method", real: true },
    { w: "methord", real: false },
    { w: "advice", real: true },
    { w: "adviece", real: false }
  ],
  complete: [
    {
      title: "图书馆自习",
      text: "The lib____ is one of the most use___ places on cam___. Students can bor___ books, use the data____, and find a qui__ room for gro__ work.",
      answers: ["library", "useful", "campus", "borrow", "database", "quiet", "group"]
    },
    {
      title: "考试准备",
      text: "Before the te__, I made a sim___ daily pl__. In the morn___ I practiced list____, and in the after____ I reviewed read___ mistakes.",
      answers: ["test", "simple", "plan", "morning", "listening", "afternoon", "reading"]
    },
    {
      title: "实验室规定",
      text: "All stud____ are requ____ to wear a lab co__ and follow the saf___ rules. If a samp__ is damaged, they must rep___ it immedia____.",
      answers: ["students", "required", "coat", "safety", "sample", "report", "immediately"]
    },
    {
      title: "公共交通",
      text: "The morn___ bus is usually crow___, so I leave ear___ in order to arr___ on ti__. If the weath__ is bad, the trip may take lon___.",
      answers: ["morning", "crowded", "early", "arrive", "time", "weather", "longer"]
    },
    {
      title: "小组作业",
      text: "Our te__ had to fin___ the report by Fri___. We divi___ the work, shared the da__, and met onl___ to revise the concl____.",
      answers: ["team", "finish", "Friday", "divided", "data", "online", "conclusion"]
    },
    {
      title: "校园服务",
      text: "If the intern__ is unsta___, students can use the comp____ lab. The serv___ desk can also se__ a techn____ after four in the after____.",
      answers: ["internet", "unstable", "computer", "service", "send", "technician", "afternoon"]
    }
  ],
  passages: [
    {
      title: "晚间自习室调整",
      text: "The university library will keep its usual daytime hours this month, but the evening study rooms will close at 9 p.m. instead of 10 p.m. The change is temporary and is meant to reduce noise complaints from nearby dormitories. Students who need a later workspace can use the computer lab on the first floor, which remains open until 11 p.m. The library staff also asked students to book group rooms in advance, because walk-in spaces fill quickly after dinner.",
      questions: [
        { q: "What is the main change?", options: ["The library will close all day", "Evening study rooms will close one hour earlier", "The computer lab will close at 9 p.m."], answer: 1 },
        { q: "Why is the change being made?", options: ["To save electricity only", "To reduce noise complaints from nearby dormitories", "To prepare for an exam week"], answer: 1 },
        { q: "Where can students study later?", options: ["The first-floor computer lab", "A nearby cafe", "The dormitory kitchen"], answer: 0 },
        { q: "What should students do for group rooms?", options: ["Arrive without booking", "Book in advance", "Ask a dormitory assistant"], answer: 1 }
      ]
    },
    {
      title: "田野调查改期",
      text: "The geography department postponed Friday's field trip because the mountain road was damaged by heavy rain. The new date is next Tuesday morning. Students who already packed equipment should keep it ready, but they do not need to arrive at the bus stop on Friday. The instructor will upload a revised checklist to the course site tonight. Attendance is still required, and anyone who cannot come on Tuesday must email the instructor before Monday noon.",
      questions: [
        { q: "Why was the trip postponed?", options: ["The instructor was ill", "The mountain road was damaged by heavy rain", "The bus was cancelled for repairs"], answer: 1 },
        { q: "When is the new date?", options: ["Friday afternoon", "Next Tuesday morning", "Monday noon"], answer: 1 },
        { q: "What will the instructor upload?", options: ["A revised checklist", "A new research paper", "Hotel information"], answer: 0 },
        { q: "What must a student do if Tuesday is impossible?", options: ["Skip the course", "Email the instructor before Monday noon", "Join another department"], answer: 1 }
      ]
    },
    {
      title: "语言实验室预约",
      text: "The language lab now uses an online booking system. Each student may reserve one 45-minute slot per day. Afternoon rooms are often full, so evening slots after 7 p.m. are the most available. Students should arrive five minutes early, because unused rooms are released after ten minutes. Headphones are provided, but students must bring their own student ID. Food is not allowed in the lab, and drinks must be kept in closed bottles.",
      questions: [
        { q: "How long is each slot?", options: ["30 minutes", "45 minutes", "60 minutes"], answer: 1 },
        { q: "Which slots are most available?", options: ["Early morning slots", "Afternoon slots", "Evening slots after 7 p.m."], answer: 2 },
        { q: "Why should students arrive five minutes early?", options: ["Unused rooms are released after ten minutes", "The lab closes at 7 p.m.", "IDs are checked only at the start of the hour"], answer: 0 },
        { q: "What must students bring?", options: ["Their own headphones", "A printed booking form", "Their student ID"], answer: 2 }
      ]
    },
    {
      title: "节水调查结果",
      text: "A student team surveyed 120 dormitory residents about water use. Most respondents said they were willing to take shorter showers, but only a small number actually tracked their daily use. The team concluded that reminders were more effective than general advice. As a result, the dormitory office placed simple cards in each bathroom and asked floor leaders to mention the cards during weekly meetings. A follow-up survey will be conducted next month.",
      questions: [
        { q: "How many residents were surveyed?", options: ["12", "120", "200"], answer: 1 },
        { q: "What did most respondents say?", options: ["They refused to change", "They were willing to take shorter showers", "They already tracked daily use"], answer: 1 },
        { q: "What did the team conclude?", options: ["Reminders were more effective than general advice", "Surveys are unnecessary", "Floor leaders should stop weekly meetings"], answer: 0 },
        { q: "What will happen next month?", options: ["The dormitory will close", "A follow-up survey will be conducted", "Showers will be timed by staff"], answer: 1 }
      ]
    }
  ]
};
