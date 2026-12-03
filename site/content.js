/* Missing Shift site content. This is the only file to edit for films, reviews, upcoming reviews and the magazine.

   FILM, add at the top of films:
   {title:'Title of the film', show:'Driven', car:'Car name', length:'14:05', img:'img/photo.jpg', url:'https://www.youtube.com/watch?v=XXXX'}
   For a YouTube Short, add vertical:true and use a tall photo.

   REVIEW, add at the top of reviews. It opens at review.html#slug. Every category in scoring gets a mark out of 10, with a one line note. The Shift Score is their total, out of 100:
   {slug:'car-name', car:'Car name', date:'January 2027', verdict:'One line verdict.', img:'img/photo.jpg', spec:['Engine','Power','One more fact'],
    youtube:'https://www.youtube.com/watch?v=XXXX',
    scores:{'Engine':9, 'Performance':9, 'Chassis':8, 'Design':9, 'Cabin':7, 'Tech':6, 'Daily':5, 'Value':6, 'Ownership':7, 'S Factor':9},
    notes:{'Engine':'One line on why it got this mark.'},
    sfactor:{title:'The one thing it does', text:'A short paragraph on the S Factor.'},
    article:['## A heading','A paragraph.','Another paragraph.']}

   UPCOMING REVIEW, add to upcoming:
   {car:'Car name', when:'February 2027', note:'What we are testing.'}
*/
window.MS = {
  youtube: 'https://www.youtube.com/@themissingshift',
  instagram: 'https://www.instagram.com/missingshift',
  tiktok: 'https://www.tiktok.com/@missingshift',
  email: 'contact@themissingshift.com',

  films: [
    {title:'This Audi SQ9 draws its turn signals on the road', show:'Shorts', car:'Audi SQ9', length:'Short', img:'img/audi_sq9_short.jpg', url:'https://youtube.com/shorts/l0T4aA8Ix0g', vertical:true}
  ],
  reviews: [
    {slug:'audi-sq9', car:'Audi SQ9', date:'Los Angeles, November 2026', verdict:'The Germans asked the Americans what they wanted. The Americans said bigger.', img:'img/audi_sq9_front.jpg',
     spec:['4.0 twin turbo V8','591 hp','590 lb ft','0 to 60 mph in 3.8 s','Seven seats','From $119,395'],
     youtube:'https://youtube.com/shorts/l0T4aA8Ix0g', poster:'img/audi_sq9_short.jpg',
     scores:{'Engine':9, 'Performance':9, 'Chassis':7, 'Design':8, 'Cabin':9, 'Tech':9, 'Daily':7, 'Value':7, 'Ownership':7, 'S Factor':9},
     notes:{
      'Engine':'The 4.0 litre twin turbo V8 is superb. 591 hp and a proper V8 voice.',
      'Performance':'0 to 60 mph in 3.8 seconds. Something this big has no right to be this quick.',
      'Chassis':'It drives like the RMS Titanic in a car park, then turns perfectly sharp in the bends.',
      'Design':'Huge, square and confident. Built for America, and it does not hide it.',
      'Cabin':'Seven seats, and the third row is so far back you might lose a kid in it.',
      'Tech':'So many screens you could run a stock exchange from the driver seat.',
      'Daily':'547 litres of boot, as much as a BMW M3 Touring. Still room for the whole family and the Costco run.',
      'Value':'From $119,395. Serious money, but you get a lot of car for it.',
      'Ownership':'Audi dealers are everywhere. Just plan an ongoing partnership with Shell for the fuel.',
      'S Factor':'It draws its turn signals on the road.'},
     sfactor:{title:'It draws its turn signals on the road', text:'Flick the indicator and the SQ9 does not just blink. It draws the signal onto the tarmac, so the cars around you see exactly where this very large Audi is about to go. Nothing else on the road does it.', img:'img/audi_sq9_rear.jpg'},
     article:[
      '## Bigger',
      'The Germans asked the Americans what they wanted. The Americans said bigger. The SQ9 is Audi\'s answer: its largest car ever, three rows, seven seats, and a twin turbo V8 under the bonnet.',
      'We drove it around downtown Los Angeles with Audi Downtown LA, from the rooftop car parks to the tunnels under the city.',
      '## On the road',
      'The 4.0 litre V8 is superb. 591 hp gets this thing to 60 mph in 3.8 seconds, which is faintly ridiculous for something this size. Around town it feels like steering the RMS Titanic. Find a bend and it turns perfectly sharp, which is the last thing you expect.',
      '## Inside',
      'There are so many screens you could run a stock exchange from it. Press the brake pedal and the door closes itself, a trick usually kept for a Rolls Royce. You can control every single door from the driver seat.',
      'The boot holds 547 litres, as much as a BMW M3 Touring, and that still leaves room for the entire family and the Costco run. The third row is so far back you might lose a child in it.',
      '## The verdict',
      'It is big, it is fast and it is full of tricks nobody else has thought of. Just make sure you have an ongoing partnership with Shell.']}
  ],
  upcoming: [],

  shows: [
    {name:'Driven', line:'One car, one proper road, one honest verdict.', img:'img/alfa4c_road.jpg'},
    {name:'Cult', line:'The cars everyone forgot and nobody should have.', img:'img/volvo850.jpg'},
    {name:'Heritage', line:'The machines that rewrote the rules, driven today.', img:'img/hockenheim_yellow.jpg'},
    {name:'Motorsport', line:'From the stage, the grid and the wrong side of the fence.', img:'img/rally_yaris.jpg'},
    {name:'Classics', line:'Old metal, driven the way it was built to be driven.', img:'img/belair.jpg'}
  ],

  /* The Shift Score: ten things, each out of 10, added up to a score out of 100. */
  scoring: [
    {k:'Engine', d:'Sound, response and character. Whether it pulls you to the redline or just gets you there.'},
    {k:'Performance', d:'Real pace on a real road. Acceleration, braking and how much of it you can actually use.'},
    {k:'Chassis', d:'Steering, grip, balance and ride. How it attacks a twisty road and how it copes with a broken one.'},
    {k:'Design', d:'Proportions, detail and presence. How it looks standing still, and how well it is put together.'},
    {k:'Cabin', d:'Where you sit, what you touch, and what will break first.'},
    {k:'Tech', d:'Screens, systems and safety kit. What helps, what distracts, what simply works.'},
    {k:'Daily', d:'Boot, fuel or range, visibility, parking. The boring stuff that decides if you keep it.'},
    {k:'Value', d:'What it costs to buy and run against what it gives back. Rarity and resale count too.'},
    {k:'Ownership', d:'Living with it. Reliability record, servicing costs, parts and the people who can fix it.'},
    {k:'S Factor', d:'The core of the car. The one thing it does that nothing else does, and the reason you would choose it over everything else.'}
  ],

  bands: [
    {min:90, name:'Icon', d:'A car people will still talk about in fifty years.'},
    {min:80, name:'Brilliant', d:'Buy one if you can. Very few flaws.'},
    {min:70, name:'Good', d:'Worth it, with compromises you can live with.'},
    {min:60, name:'Flawed', d:'Something special inside, but the flaws are real.'},
    {min:0, name:'Skip it', d:'Spend your money somewhere else.'}
  ],

  issue: {
    n:'Issue 01',
    status:'In the works',
    lede:'Long reads, big photographs, printed on thick paper. Made for the coffee table and the glovebox.',
    sections:[
      {k:'The Road', d:'The best driving roads we can find, with directions, stops and the right car for each.'},
      {k:'Driven', d:'Full reviews with every Shift Score explained, line by line.'},
      {k:'Cult', d:'The forgotten heroes, tracked down and driven again.'},
      {k:'Heritage', d:'The machines that changed the rules, and the people who built them.'},
      {k:'Garage', d:'Buying, owning and keeping them on the road, from people who do it.'},
      {k:'The Index', d:'Every car we have ever scored, ranked in one table.'}
    ],
    made:['Printed on heavy matte paper','Photographs printed edge to edge','Long reads, no clickbait','Every Shift Score in one index']
  }
};
