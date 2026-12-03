/* Missing Shift site content. This is the only file to edit for films, reviews, upcoming reviews and the magazine.

   FILM, add at the top of films:
   {title:'Title of the film', show:'Driven', car:'Car name', length:'14:05', img:'img/photo.jpg', url:'https://www.youtube.com/watch?v=XXXX'}
   For a YouTube Short, add vertical:true and use a tall photo.

   REVIEW, add at the top of reviews. It opens at review.html#slug. Every category in scoring gets a mark out of 10 (half points allowed), with a one line note. Marks are given against the car's class only, so segment must be one of the classes listed further down (Full size SUV, Sports car, GT...). The Shift Score is their total, out of 100:
   {slug:'car-name', car:'Car name', segment:'Full size SUV', date:'January 2027', verdict:'One line verdict.', img:'img/photo.jpg', spec:['Engine','Power','One more fact'],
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
    {slug:'audi-sq9', car:'Audi SQ9', segment:'Full size SUV', date:'Los Angeles, November 2026', verdict:'The Germans asked the Americans what they wanted. The Americans said bigger. Audi delivered, with a V8 and a light show.', img:'img/audi_sq9_front.jpg',
     spec:['4.0 twin turbo V8','591 hp','590 lb ft','0 to 60 mph in 3.8 s','5.3 m long','Seven seats','547 litres behind the third row','From $119,395'],
     youtube:'https://youtube.com/shorts/l0T4aA8Ix0g', poster:'img/audi_sq9_short.jpg',
     scores:{'Engine':7.5, 'Performance':8, 'Chassis':7.5, 'Design':8.5, 'Cabin':7, 'Tech':7, 'Daily':9, 'Value':9, 'Ownership':7.5, 'S Factor':9.5},
     notes:{
      'Engine':'A brilliant 4.0 twin turbo V8 for a car this size, with enough power to be properly entertaining. The catch is real turbo lag: press the pedal and wait before it launches.',
      'Performance':'Big and heavy, but the V8 balances the size well, and the suspension makes all that speed easy to use.',
      'Chassis':'Active air suspension soaks up small bumps well, though you feel the sheer size. It leans a little at speed, as expected. Four wheel steering makes it surprisingly nimble.',
      'Design':'Beautiful for a three row SUV. Great tail lights, split headlights that suit it, and an illuminated grille. We prefer it to the GLS and the Alpina XB7.',
      'Cabin':'Good materials and comfortable massaging, heated and ventilated seats. But climate is screen only, the piano black collects fingerprints, and the new Audi cabin is perhaps too minimal.',
      'Tech':'Road projected turn signals, Matrix LED lights and powered doors are brilliant. The low resolution gauge cluster looks like 2016, and the passenger screen is a gimmick.',
      'Daily':'A proper full size SUV with a third row an adult can use, powered seats for easy access, and 547 litres of boot even with all seven seats up. Thirsty at around 16 mpg.',
      'Value':'From $119,395. A V8, seven real seats and no compromise on practicality, for about $50,000 less than an Escalade V.',
      'Ownership':'A well known Volkswagen Group V8 that has proven reliable. Classic VW Group ownership, with dealers everywhere.',
      'S Factor':'A V8 family SUV that draws its turn signals on the road. People will talk about it.'},
     sfactor:{title:'It draws its turn signals on the road', text:'Our favourite moment was driving it at night through the streets of Los Angeles. Flick the indicator and the SQ9 does not just blink, it projects the signal onto the tarmac beside you. Put that on a family SUV with a 591 hp V8 and you have something people will talk about.', img:'img/audi_sq9_rear.jpg'},
     article:[
      '## Bigger',
      'The Germans asked the Americans what they wanted. The Americans said bigger. The SQ9 is Audi\'s answer: its largest car ever, 5.3 metres long, three rows, seven seats and a 4.0 litre twin turbo V8. We drove it around downtown Los Angeles, from the rooftop car parks to the tunnels under the city.',
      'One thing first. The Shift Score is marked within a segment, so every mark here is against other full size SUVs. That is the arena the SQ9 has entered, and it enters it swinging.',
      '## The engine',
      'The V8 is brilliant for a car this size. 591 hp and 590 lb ft give it enough shove to be genuinely entertaining, and 0 to 60 mph takes 3.8 seconds. The catch is turbo lag. Press the accelerator and there is a real pause before the SQ9 gathers itself and goes. Once it does, it pulls hard, and the size of the car never feels like a burden on the engine. Engine, 7.5. Performance, 8.',
      '## The chassis',
      'The updated active air suspension is the star here. It absorbs small bumps well, although you always feel the sheer mass of the car. Push on at higher speeds and the body leans a little, which is expected for something this big. The four wheel steering is the surprise: it makes the SQ9 feel nimble and helps it settle through faster turns. For a full size SUV, the chassis has been calibrated very well. 7.5.',
      '## Design',
      'We like this car a lot. The tail lights are fantastic, the split front headlights suit the face, and the illuminated grille gives it real presence at night. For a seven seat SUV it has a genuinely cool design, and we prefer it to the Mercedes GLS and the Alpina XB7. Our test car also wore a beautiful paint. It has stature without being clumsy. 8.5.',
      '## The cabin',
      'The materials are good and the seats are excellent: massaging, heated and ventilated. The driving position is not too high, so from behind the wheel you never feel overwhelmed by the size of the thing. The problems are in the details. Climate control lives only in the screen, which is annoying when you want to change the temperature on the move. The physical volume knob and a few buttons on the steering wheel help, but there is a lot of piano black and it collects fingerprints. The new Audi cabin is clean and minimal, perhaps a little too minimal. 7.',
      '## The tech',
      'There are real highlights. The turn signals projected on the road are brilliant, the latest Matrix LED lights are excellent, and the safety kit is everything you expect on a modern car. The doors open and close electrically, and you can control every single door from the driver seat, which is genuinely useful when dropping off kids. The powered third row means nobody has to wrestle with seats. The ambient sound feature copies what BMW and Mercedes already do, but it works.',
      'Two things hold it back. The gauge cluster has a low resolution and looks like a screen from 2016. You rarely look at it thanks to the head up display, but when you do, it is a letdown. The passenger screen simply mirrors the central display, which makes it feel like a gimmick added to follow a trend. 7.',
      '## Living with it',
      'This is where the SQ9 shines. It is a proper full size SUV. The second row moves electrically, so getting into the third row is easy, and the third row is genuinely spacious. At 1.85 metres, I can climb in and sit in the back with someone in the row in front of me. Even with all three rows up, the boot holds 547 litres, as much as a BMW M3 Touring, and folding everything gives you about 2,480 litres. Add the V8 soundtrack and the lighting, and it is a car you will enjoy using every day. The only real downside is fuel. Around 16 mpg, roughly 14.7 litres per 100 km, means you will be at the pump often. Daily, 9.',
      'Ownership is classic Volkswagen Group. The SQ9 is new, but its 4.0 litre V8 is a well known group engine with a reliable record, so there should be no major surprises. 7.5.',
      '## Value',
      'At $119,395 including delivery, the SQ9 is very good value for its segment. A Cadillac Escalade V starts at $169,300. For the money you get comfort, a V8, real performance and no compromise on practicality. 9.',
      '## The verdict',
      'The SQ9 is a family SUV with a V8, a clever chassis and a light show nobody else can match. The cabin could use more buttons and the gauge cluster needs better pixels, but as a full size SUV it is fast, practical, beautiful and very well priced. Shift Score, 80.5. Brilliant.']}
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

  /* Classes. Every car is scored against its own class only. The review's segment must match one k below. */
  classes: [
    {k:'Full size SUV', p:'Full size SUVs', d:'Three rows, seven seats and a family to carry. Judged on how well they do the job and still feel special.'},
    {k:'Performance SUV', p:'Performance SUVs', d:'Two rows, high riding and properly fast. The school run at track day pace.'},
    {k:'Sports car', p:'Sports cars', d:'Built for the long way home. Light, focused and all about the drive.'},
    {k:'GT', p:'GTs', d:'Across a continent at speed, and fresh when you arrive.'},
    {k:'Supercar', p:'Supercars', d:'The poster on the wall. Theatre, noise and serious pace.'},
    {k:'Hypercar', p:'Hypercars', d:'The very top. Numbers off the scale and a price to match.'},
    {k:'Luxury car', p:'Luxury cars', d:'Silence, craft and comfort. How it makes you feel at the end of a long day.'},
    {k:'Super saloon', p:'Super saloons', d:'Four doors, a boot, and the pace of a supercar.'},
    {k:'Hot hatch', p:'Hot hatches', d:'Small, practical and far quicker than it has any right to be.'},
    {k:'Classic', p:'Classics', d:'Cars from another era, judged against the cars of their own time.'}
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
