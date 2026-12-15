/* Delight & Savor · one list of courses, one order, one structure.
   Read by curriculum.html, course pages and free-samples.html.
   Order: Grace, Tragedy, Attention, Story, Wit, Integrity; then middle school; then Foundations.
   Status words: open = Available Now · soon = Coming Soon · works = In the Works.
   A course carries a status only once Kim has confirmed it; status:null shows no badge. */
var MARGIN_LIVE = 'https://margin.delightandsavor.com';
window.DS_COURSES = [
  { key:'grace', level:'hs', order:'Foundational year', credit:true,
    title:'The Art of Grace', emphasis:'Guilt and mercy in the fall, wonder and care in the spring.',
    question:'What is grace, and how does it work on a person, from the scaffold to the ordinary day?',
    fall:{t:'The Scarlet Letter', a:'Hawthorne', c:MARGIN_LIVE+'/assets/cover-scarlet-letter.jpg'},
    spring:{t:'All Creatures Great and Small', a:'Herriot', c:MARGIN_LIVE+'/assets/cover-all-creatures.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Scripture on grace, law and judgment · Kierkegaard · Wendell Berry · feminist criticism · Bonhoeffer',
    status:{kind:'works', label:'In the Works'} },
  { key:'tragedy', level:'hs', order:'Year one', credit:true, accent:'#7A3B3B',
    title:'The Art of Tragedy', emphasis:'Tragic heroes and antiheroes, fifteen weeks each term.',
    question:'What happens when desire goes wrong, when ambition and love consume a person from the inside out?',
    fall:{t:'Macbeth', a:'Shakespeare', c:MARGIN_LIVE+'/assets/cover-macbeth.jpg'},
    spring:{t:'Wuthering Heights', a:'Emily Brontë', c:MARGIN_LIVE+'/assets/cover-wuthering-heights.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Augustine on disordered love · Aristotle on the tragic flaw · Rousseau · class and the outsider',
    status:null, href:MARGIN_LIVE+'/art-of-tragedy/', hrefLabel:'Preview the course', shop:'Shop.html#the-art-of-tragedy' },
  { key:'attention', level:'hs', order:'Year two', credit:true, accent:'#5C6A50',
    title:'The Art of Attention', emphasis:'Reading closely: poems and Hemingway, then Shakespeare.',
    question:'What happens when we give our full selves to what we read, and to the world around us?',
    fall:{t:'Poetry & The Old Man and the Sea', a:'Six weeks of poems · Hemingway', c:MARGIN_LIVE+'/assets/cover-poetry-old-man-sea.jpg'},
    spring:{t:'A Midsummer Night’s Dream', a:'Shakespeare', c:MARGIN_LIVE+'/assets/cover-midsummer.jpg'},
    writing:'Developing commentary on the Writing Ladder (Notice › Claim › Evidence › Insight › Why it matters), a composition each term, and a three-source works cited in spring.',
    connections:'Simone Weil on attention · Aristotle on courage · Plato’s cave · Charlotte Mason',
    status:null, href:'course-art-of-attention.html', hrefLabel:'Explore the course' },
  { key:'story', level:'hs', order:'Year three', credit:true, accent:'#4C6878',
    title:'The Art of Story', emphasis:'Homecoming, cunning and identity, then who tells stories and why.',
    question:'Why do we tell stories, and how do they travel across three thousand years?',
    fall:{t:'The Odyssey', a:'Homer, tr. Wilson', c:MARGIN_LIVE+'/assets/cover-odyssey.jpg'},
    spring:{t:'Canterbury Tales & Short Stories', a:'Chaucer, O’Connor, Welty, Poe', c:MARGIN_LIVE+'/assets/cover-canterbury-tales.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Homer’s gods and fate · Chaucer’s social vision · O’Connor on grace · A Literary Conversation',
    status:{kind:'soon', label:'Coming Soon'} },
  { key:'wit', level:'hs', order:'Year four', credit:true, accent:'#7A5C6E', provisional:true,
    title:'The Art of Wit', emphasis:'Irony, social comedy and moral growth.',
    question:'How do wit, irony and laughter reveal the truth about human nature?',
    fall:{t:'Much Ado About Nothing', a:'Shakespeare', c:MARGIN_LIVE+'/assets/cover-much-ado.jpg'},
    spring:{t:'Pride and Prejudice', a:'Austen, with a short poetry unit', c:MARGIN_LIVE+'/assets/cover-pride-prejudice.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Austen as moral philosopher · Aristotle on comedy · Proverbs on the wise and the foolish',
    status:null },
  { key:'integrity', level:'hs', order:'Year five', credit:true, accent:'#4C5D66', provisional:true,
    title:'The Art of Integrity', emphasis:'The divided self, and the refusal to compromise.',
    question:'Who are you when no one is watching?',
    fall:{t:'Jekyll & Hyde & Short Stories', a:'Stevenson, Conrad, Kafka, Tolstoy', c:MARGIN_LIVE+'/assets/cover-jekyll-hyde.jpg'},
    spring:{t:'Jane Eyre', a:'Charlotte Brontë', c:MARGIN_LIVE+'/assets/cover-jane-eyre.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Conrad, Kafka, Tolstoy and Gilman on the divided and the whole self',
    status:null },
  { key:'belong', level:'ms', order:'Grades 6–8 · a gentle year', accent:'#5C7049',
    title:'A Place to Belong', emphasis:'Copywork, narration, nature study and the habits of good writing.',
    question:'How do we learn to notice, and to say what we see?',
    fall:{t:'A Place to Hang the Moon', a:'Kate Albus', c:MARGIN_LIVE+'/library/covers/a-place-to-hang-the-moon.jpg'},
    spring:{t:'Number the Stars', a:'Lois Lowry', c:null},
    writing:'“Say Something True”: one or two true sentences, short narrations, imitation and dictation. No formal essays yet.',
    connections:'The Belonging Thread, carried all year · weekly nature sheets',
    status:null, href:MARGIN_LIVE+'/living-stories-preview.html', hrefLabel:'Preview the course', shop:'Shop.html#a-place-to-belong' },
  { key:'omam', level:'fd', order:'Six weeks · self-paced', accent:'#8A631F',
    title:'Of Mice and Men', emphasis:'A Reading Room companion: a short, self-paced six weeks beside one of Steinbeck’s most human novels.',
    question:'What do we owe the people who depend on us?',
    fall:{t:'Of Mice and Men', a:'Steinbeck, 1937', c:'/images/of-mice-and-men-reading-room.jpg'}, spring:null,
    writing:'Learn It › Try It › Save It: from a single noticing to a short composition.',
    connections:'The Great Depression · Burns’s “To a Mouse”',
    status:null, href:'curriculum.html#of-mice-and-men', hrefLabel:'See it in the Reading Room', shop:'Shop.html#of-mice-and-men' }
];
/* The Reading Room companions. Each keeps its own audience line; none carries a status until Kim confirms it. */
window.DS_COMPANIONS = [
  {slug:'penderwicks', t:'The Penderwicks', a:'Jeanne Birdsall', c:MARGIN_LIVE+'/library/covers/penderwicks.jpg', w:'9 weeks', who:'Novel study · Middle school', sample:'https://payhip.com/preview/yjNfG'},
  {slug:'a-place-to-hang-the-moon', t:'A Place to Hang the Moon', a:'Kate Albus', c:MARGIN_LIVE+'/library/covers/a-place-to-hang-the-moon.jpg', w:'10 weeks', who:'Novel study · Middle school', sample:MARGIN_LIVE+'/reading-room-samples/a-place-to-hang-the-moon-opening.pdf'},
  {slug:'the-old-man-and-the-sea', t:'The Old Man and the Sea', a:'Ernest Hemingway', c:MARGIN_LIVE+'/library/covers/the-old-man-and-the-sea.jpg', w:'10 weeks', who:'Novel study · High school', sample:MARGIN_LIVE+'/reading-room-samples/the-old-man-and-the-sea-week-1.pdf'},
  {slug:'a-midsummer-nights-dream', t:'A Midsummer Night’s Dream', a:'William Shakespeare', c:MARGIN_LIVE+'/library/covers/a-midsummer-nights-dream.jpg', w:'10 weeks', who:'Play study · Middle & high school', sample:'https://payhip.com/preview/qwchb'},
  {slug:'of-mice-and-men', t:'Of Mice and Men', a:'John Steinbeck', c:'/images/of-mice-and-men-reading-room.jpg', w:'6 weeks', who:'Novel study · High school', sample:'/samples/of-mice-and-men-week-one.pdf'}
];
/* One badge drawing, used by every page. No status, no badge. */
window.dsBadge = function (s) {
  if (!s || !s.kind) return '';
  var icn = s.kind === 'open' ? 'done' : (s.kind === 'soon' || s.kind === 'works' ? 'calendar' : 'lock');
  return '<span class="badge ' + s.kind + '"><svg class="ic" aria-hidden="true"><use href="/images/ds-icons.svg#i-' + icn + '"/></svg>' + s.label + '</span>';
};
/* Free samples, by course. Each row: icon · title · note · link · live.
   live:true = the file is public today. live:false = the copy is waiting in In the Margin;
   the row shows "Coming" with no link until that copy is published, then flip the flag. */
(function () {
  var L = MARGIN_LIVE, T = L + '/teacher-samples/';
  window.DS_SAMPLES = {
    attention: [
      ['syllabus',    'Syllabus',                            'Fall and spring, with the parent syllabus',                              L + '/Syllabus.html', true],
      ['calendar',    'Scope & sequence',                    'Fall and spring reading schedules',                                      T + 'attention/AoA_Fall_Scope_and_Sequence.pdf', false],
      ['assignments', 'Two full weeks with teacher pages',   'The ending of The Old Man and the Sea, then Build Your Argument',        T + 'attention-ending-argument/', true],
      ['bookmark',    'Reader’s Compass',                    'Bookmarks for the two books',                                            L + '/readers-compass.html', true],
      ['look',        'From Noticing to Meaning',            'The five rungs on one page',                                             T + 'attention/AoA_From_Noticing_to_Meaning_Poetry.pdf', false],
      ['rubric',      'Writing Rubric',                      'The shared Delight & Savor rubric',                                      L + '/assets/Delight_and_Savor_Writing_Rubric.pdf', true],
      ['rubric',      'Sample assessment',                   'The fall composition rubric with What My Composition Looks Like',        T + 'attention/AoA_Fall_Composition_Rubric.pdf', false]
    ],
    tragedy: [
      ['syllabus',    'Parent syllabus',                     'Macbeth',                                                                T + 'tragedy/Macbeth_Parent_Syllabus.pdf', false],
      ['calendar',    'Scope & sequence',                    'Both terms',                                                             L + '/art-of-tragedy/scope.html', true],
      ['assignments', 'Two full weeks with teacher pages',   'Macbeth, weeks 1 and 2',                                                 T + 'tragedy/Macbeth_Week_01.pdf', false],
      ['teacher',     'How a Week Runs · Terms We Use',      'Two introductory sheets',                                                T + 'tragedy/AoT_How_a_Week_Runs.pdf', false],
      ['rubric',      'Sample assessment & rubric',          'Composition rubric',                                                     T + 'tragedy/AoT_Composition_Rubric.pdf', false]
    ],
    belong: [
      ['calendar',    'Scope & sequence',                    'The year, week by week',                                                 T + 'belong/LSS_Scope_and_Sequence.pdf', false],
      ['assignments', 'Two weeks',                           'Weeks 1 and 2, with the nature sheet',                                   T + 'belong/LSS_Week_01_Accessible.pdf', false],
      ['teacher',     'First-day plan · Narration guide',    'The teacher companion to the sample weeks',                              T + 'belong/LSS_First_Day_Plan.pdf', false]
    ],
    omam: [
      ['assignments', 'Week One',                            'The first week, complete',                                               '/samples/of-mice-and-men-week-one.pdf', true],
      ['assignments', 'Week Two',                            'A second full week',                                                     T + 'of-mice-and-men/OMaM_Week_2.pdf', false],
      ['rubric',      'Writing Rubric',                      'Shared across courses',                                                  L + '/assets/Delight_and_Savor_Writing_Rubric.pdf', true]
    ]
  };
  window.dsSampleRows = function (rows) {
    function ic(id) { return '<svg class="ic" aria-hidden="true"><use href="/images/ds-icons.svg#i-' + id + '"/></svg>'; }
    return rows.map(function (r) {
      var body = ic(r[0]) + '<span class="rb"><span class="rt">' + r[1] + '</span><span class="rs">' + r[2] + '</span></span>';
      if (r[4]) return '<a href="' + r[3] + '">' + body + '<span class="badge open end">' + ic('done') + 'Open now</span></a>';
      return '<div class="row">' + body + '<span class="badge works end">' + ic('calendar') + 'Coming</span></div>';
    }).join('');
  };
})();
