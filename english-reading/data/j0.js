/* english-reading/data/j0.js — 國一 j 級樣本 1 篇（j000，七上程度、圖表類 notice＋table），全部原創。2026-12-03 EN-R。
   給國一作者照著寫：格式見 english-reading/CONTRACT.md，j 級規則見 english-reading/SPEC.md §8「j 級作者守則」；改完跑 node english-reading/check.js j0 */
window.DATA_ER = (window.DATA_ER || []).concat([
  { id: 'j000', lv: 4, genre: 'notice', topic: 'club', title: 'Club Day Is Coming!', zh: '社團博覽會要來了！',
    body: [
      { h: 'Club Day at Green Hill Junior High' },
      ['Are you a new student at our school?', 'Come to Club Day and find a good club for you!', 'Club Day is this Friday afternoon.', 'It is in the school gym from 1:30 to 4:00 p.m.', 'At Club Day, you can meet the club teachers and members.', 'You can watch their shows and try some fun things, too.'],
      ['There are eight clubs at our school this year.', 'Here are four of them.'],
      { table: [['Club', 'Place', 'What can you do there?'], ['Art Club', 'Room 201', 'Draw and paint pictures.'], ['Dance Club', 'The gym', 'Learn hip-hop dance.'], ['Science Club', 'Room 305', 'Make a small robot.'], ['English Club', 'The library', 'Sing songs and act in short plays.']] },
      ['The other four are the Music Club, the Cooking Club, the Reading Club, and the Computer Club.', 'You can visit all eight clubs in the gym on Club Day.'],
      { h: 'Club Day Schedule' },
      { table: [['Time', 'What is happening?'], ['1:30 p.m.', 'Welcome talk from the club teachers'], ['1:50 p.m.', 'Club shows on the stage'], ['2:40 p.m.', 'Visit the clubs and ask questions'], ['4:00 p.m.', 'Go back to your classroom']] },
      ['Each student can join one or two clubs.', 'Please write your name and class on the club list at the door.', 'There are only twenty places in the Dance Club, so please come early.'],
      ['Club classes are on Wednesday afternoons from 3:10 to 4:00 p.m.', 'They begin in the third week of September.', 'Do you need anything for your club, like paint or dance shoes?', 'Please ask the club teachers on Club Day.'],
      ['Do not run in the gym, and please keep it clean.', 'Any questions?', 'Please talk to Ms. Wang in the school office.', 'Have a great time at Club Day, and see you on Friday!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is this notice mainly about?', opts: ['A school day for joining clubs', 'A new dance class in the city', 'A test for new students', 'A basketball game on Friday'], a: 0,
        why: '告示一開頭就請新生來 Club Day 找適合自己的社團，後面也都在介紹社團和怎麼報名，所以主旨是「參加社團的日子」。', ev: ['Come to Club Day and find a good club for you!'] },
      { id: 'q2', k: 'detail', q: 'Where can students learn to make a robot?', opts: ['In Room 305', 'In the gym', 'In the library', 'In the school office'], a: 0,
        why: '看表格：Science Club（科學社）在 Room 305，可以做小機器人。', ev: ['Room 305'] },
      { id: 'q3', k: 'infer', q: 'Why should students go to the Dance Club early?', opts: ['It has only a few places.', 'It is far from the gym.', 'It starts at 1:00 p.m.', 'Its teacher is Ms. Wang.'], a: 0,
        why: '告示說熱舞社只有 20 個名額，所以要早點去；晚到可能就額滿了。', ev: ['There are only twenty places in the Dance Club'] },
      { id: 'q4', k: 'ref', q: 'In the notice, what does "them" mean in "Here are four of them"?', opts: ['The clubs at the school', 'The new students', 'The club teachers', 'The rooms at the school'], a: 0,
        why: '前一句說學校今年有八個社團，them 指的就是「這些社團」，後面的表格列出其中四個。', ev: ['Here are four of them.'] },
      { id: 'q5', k: 'vocab', q: 'What does "places" mean in the notice?', opts: ['名額', '地方', '房間', '比賽'], a: 0,
        why: '熱舞社「只有 20 個 places，所以要早點來」：這裡的 places 是可以參加的人數，也就是名額，不是地方。', ev: ['so please come early'] }
    ] }
]);
