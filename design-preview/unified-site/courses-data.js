/* One list, one order, one structure for every course (preview).
   Text comes from the live Curriculum (The Rotation), Teachers' Room and My Courses pages.
   Status words: open = Available Now · soon = Coming Soon · works = In the Works.
   confirm:true = Kim has not confirmed this yet; the badge says so. See FACTS-TO-RESOLVE.md. */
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
    status:{kind:'open', label:'Available Now', confirm:true}, href:'#' },
  { key:'attention', level:'hs', order:'Year two', credit:true, accent:'#5C6A50',
    title:'The Art of Attention', emphasis:'Reading closely: poems and Hemingway, then Shakespeare.',
    question:'What happens when we give our full selves to what we read, and to the world around us?',
    fall:{t:'Poetry & The Old Man and the Sea', a:'Six weeks of poems · Hemingway', c:MARGIN_LIVE+'/assets/cover-poetry-old-man-sea.jpg'},
    spring:{t:'A Midsummer Night’s Dream', a:'Shakespeare', c:MARGIN_LIVE+'/assets/cover-midsummer.jpg'},
    writing:'Developing commentary on the Writing Ladder (Notice › Claim › Evidence › Insight › Why it matters), a composition each term, and a three-source works cited in spring.',
    connections:'Simone Weil on attention · Aristotle on courage · Plato’s cave · Charlotte Mason',
    status:{kind:'open', label:'Available Now', confirm:true}, href:'course-art-of-attention.html' },
  { key:'story', level:'hs', order:'Year three', credit:true, accent:'#4C6878',
    title:'The Art of Story', emphasis:'Homecoming, cunning and identity, then who tells stories and why.',
    question:'Why do we tell stories, and how do they travel across three thousand years?',
    fall:{t:'The Odyssey', a:'Homer, tr. Wilson', c:MARGIN_LIVE+'/assets/cover-odyssey.jpg'},
    spring:{t:'Canterbury Tales & Short Stories', a:'Chaucer, O’Connor, Welty, Poe', c:MARGIN_LIVE+'/assets/cover-canterbury-tales.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Homer’s gods and fate · Chaucer’s social vision · O’Connor on grace · A Literary Conversation (new this year)',
    status:{kind:'soon', label:'Coming Soon'} },
  { key:'wit', level:'hs', order:'Year four', credit:true, accent:'#7A5C6E',
    title:'The Art of Wit', emphasis:'Irony, social comedy and moral growth.',
    question:'How do wit, irony and laughter reveal the truth about human nature?',
    fall:{t:'Much Ado About Nothing', a:'Shakespeare', c:MARGIN_LIVE+'/assets/cover-much-ado.jpg'},
    spring:{t:'Pride and Prejudice', a:'Austen, with a short poetry unit', c:MARGIN_LIVE+'/assets/cover-pride-prejudice.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Austen as moral philosopher · Aristotle on comedy · Proverbs on the wise and the foolish',
    status:{kind:'works', label:'In the Works · provisional books'} },
  { key:'integrity', level:'hs', order:'Year five', credit:true, accent:'#4C5D66',
    title:'The Art of Integrity', emphasis:'The divided self, and the refusal to compromise.',
    question:'Who are you when no one is watching?',
    fall:{t:'Jekyll & Hyde & Short Stories', a:'Stevenson, Conrad, Kafka, Tolstoy', c:MARGIN_LIVE+'/assets/cover-jekyll-hyde.jpg'},
    spring:{t:'Jane Eyre', a:'Charlotte Brontë', c:MARGIN_LIVE+'/assets/cover-jane-eyre.jpg'},
    writing:'The analytical essay each semester; the teaching presentation with three MLA annotated bibliographies.',
    connections:'Conrad, Kafka, Tolstoy and Gilman on the divided and the whole self',
    status:{kind:'works', label:'In the Works · provisional books'} },
  { key:'belong', level:'ms', order:'Grades 6–8 · a gentle year', accent:'#5C7049',
    title:'A Place to Belong', emphasis:'Copywork, narration, nature study and the habits of good writing.',
    question:'How do we learn to notice, and to say what we see?',
    fall:{t:'A Place to Hang the Moon', a:'Kate Albus', c:MARGIN_LIVE+'/library/covers/a-place-to-hang-the-moon.jpg'},
    spring:{t:'Number the Stars', a:'Lois Lowry', c:null},
    writing:'“Say Something True”: one or two true sentences, short narrations, imitation and dictation. No formal essays yet.',
    connections:'The Belonging Thread, carried all year · weekly nature sheets',
    status:{kind:'open', label:'Available Now', confirm:true}, href:'#' },
  { key:'omam', level:'fd', order:'Six weeks · self-paced', accent:'#8A631F',
    title:'Of Mice and Men', emphasis:'A short, self-paced six weeks beside one of Steinbeck’s most human novels.',
    question:'What do we owe the people who depend on us?',
    fall:{t:'Of Mice and Men', a:'Steinbeck, 1937', c:MARGIN_LIVE+'/assets/cover-omam-web.jpg'}, spring:null,
    writing:'Learn It › Try It › Save It: from a single noticing to a short composition.',
    connections:'The Great Depression · Burns’s “To a Mouse”',
    status:{kind:'open', label:'Available Now', confirm:true}, href:'#' }
];
window.DS_COMPANIONS = [
  {slug:'penderwicks', t:'The Penderwicks', a:'Jeanne Birdsall', c:MARGIN_LIVE+'/library/covers/penderwicks.jpg', w:'9 weeks', who:'Family read-aloud or independent readers', sample:MARGIN_LIVE+'/reading-room-samples/penderwicks-week-1.html', status:{kind:'open',label:'Available Now',confirm:true}},
  {slug:'a-place-to-hang-the-moon', t:'A Place to Hang the Moon', a:'Kate Albus', c:MARGIN_LIVE+'/library/covers/a-place-to-hang-the-moon.jpg', w:'10 weeks', who:'Middle school readers (grades 6–8), read aloud together or independently', sample:MARGIN_LIVE+'/reading-room-samples/a-place-to-hang-the-moon-week-1.html', status:{kind:'open',label:'Available Now',confirm:true}},
  {slug:'the-old-man-and-the-sea', t:'The Old Man and the Sea', a:'Ernest Hemingway', c:MARGIN_LIVE+'/library/covers/the-old-man-and-the-sea.jpg', w:'10 weeks', who:'High school readers, at home or independently', sample:MARGIN_LIVE+'/reading-room-samples/the-old-man-and-the-sea-week-1.html', status:{kind:'open',label:'Available Now',confirm:true}},
  {slug:'a-midsummer-nights-dream', t:'A Midsummer Night’s Dream', a:'Shakespeare', c:MARGIN_LIVE+'/library/covers/a-midsummer-nights-dream.jpg', w:'10 weeks', who:'Family read-aloud or independent readers, approximately grades 7–12', sample:MARGIN_LIVE+'/reading-room-samples/midsummer-love-transforming-eye.html', status:{kind:'soon',label:'Coming Soon',confirm:true}},
  {slug:'of-mice-and-men', t:'Of Mice and Men', a:'John Steinbeck', c:MARGIN_LIVE+'/library/covers/of-mice-and-men.jpg', w:'6 weeks', who:'Grades 8–11, self-paced', sample:'https://delightandsavor.com/samples/of-mice-and-men-week-one.pdf', status:{kind:'open',label:'Available Now',confirm:true}}
];
/* One badge drawing, used by every page. */
window.dsBadge = function (s) {
  var icn = s.kind === 'open' ? 'done' : (s.kind === 'soon' ? 'calendar' : (s.kind === 'works' ? 'calendar' : 'lock'));
  return '<span class="badge ' + s.kind + (s.confirm ? ' confirm' : '') + '"><svg class="ic" aria-hidden="true"><use href="ds-icons.svg#i-' + icn + '"/></svg>' + s.label + (s.confirm ? ' <span class="tc">· to confirm</span>' : '') + '</span>';
};
