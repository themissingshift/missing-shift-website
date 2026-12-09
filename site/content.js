/* Missing Shift site content. This is the only file to edit for films, reviews, upcoming reviews and the magazine.

   FILM, add at the top of films:
   {title:'Title of the film', show:'Driven', car:'Car name', length:'14:05', img:'img/photo.jpg', url:'https://www.youtube.com/watch?v=XXXX'}
   For a YouTube Short, add vertical:true and use a tall photo.

   REVIEW, add at the top of reviews. youtube and poster can be lists when a car has more than one film. It opens at review.html#slug. Every category in scoring gets a mark out of 10 (half points allowed), with a one line note. Marks are given against the car's class only, so segment must be one of the classes listed further down (Full size SUV, Sports car, GT...). The Shift Score is their total, out of 100:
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
    {title:'The Audi SQ9 is a fully furnished studio with a V8', show:'Shorts', car:'Audi SQ9', length:'Short', img:'img/audi_sq9_studio_short.jpg', url:'https://youtube.com/shorts/pYKbgwEKE-8', vertical:true},
    {title:'This Audi SQ9 draws its turn signals on the road', show:'Shorts', car:'Audi SQ9', length:'Short', img:'img/audi_sq9_short.jpg', url:'https://youtube.com/shorts/l0T4aA8Ix0g', vertical:true}
  ],
  reviews: [
    {slug:'aston-martin-valhalla', car:'Aston Martin Valhalla', segment:'Hypercar', date:'December 2026', verdict:'Aston Martin joined the hybrid hypercar battle of the 2010s, a little more than a decade late. It was worth the wait.', img:'img/aston_valhalla_wide.jpg', textBelow:true,
     spec:['4.0 twin turbo flat plane V8','Three electric motors','1,064 hp combined','1,100 Nm','0 to 100 km/h in 2.5 s','350 km/h, limited','14 km on electric power','999 built, coupe and Spider','From about $1.05 million'],
     scores:{'Engine':9, 'Performance':9, 'Chassis':9.5, 'Design':9, 'Cabin':8, 'Tech':8, 'Daily':4, 'Value':9.5, 'Ownership':5.5, 'S Factor':8.5},
     notes:{
      'Engine':'A 4.0 twin turbo V8 with a flat plane crank and 817 hp on its own. Sharp, responsive, and it sounds better for that crank. The electric motors wipe out what little turbo lag there is.',
      'Performance':'1,064 hp, all wheel drive and 0 to 100 km/h in 2.5 seconds. The instant electric shove first, then the rush of the V8. Unbelievable acceleration.',
      'Chassis':'Feels stuck to the ground at low and high speed. The balance is unbelievably good, and it never feels as aggressive as the numbers suggest.',
      'Design':'Posh, distinguished and very Aston, with real race car parts on show, forward hinged dihedral doors and a hydraulic rear wing.',
      'Cabin':'Warm, with beautiful materials and a cockpit that feels like Formula One, flat bottomed wheel included. The carbon buckets are fine for a while, and visibility is what you expect.',
      'Tech':'An infotainment system styled around the race car, and Apple CarPlay works beautifully. No CarPlay Ultra though, unlike the DB12, DBX and Vanquish.',
      'Daily':'No boot at all, very low to the ground and only 14 km on electric power. Comfortable enough for the road, but not a car you use every day.',
      'Value':'A little over a million dollars for a limited, mid engined, 1,064 hp Aston. Nothing else offers all of that at this price, and it should hold its value.',
      'Ownership':'Aston has not published service pricing, but this much race pedigree is never cheap to keep. With only 999 made, you may be scared to use it.',
      'S Factor':'A limited, mid engined, 1,000 hp Aston Martin, built to your order. Very few things on the road say more.'},
     sfactor:{title:'A thousand horsepower Aston, built to order', text:'For a million dollars you can buy a lot of cars. Only one of them is a limited production, mid engined, 1,064 hp Aston Martin. The aerodynamics, the doors, the rear wing and the way it drives all make it a wow car. And because every Valhalla is built to order, with Q by Aston Martin on hand, many will leave Gaydon in a specification nobody else has.', img:'img/aston_valhalla_doors.jpg', portrait:true},
     article:[
      '## A decade late',
      'The Aston Martin Valhalla is one of the most surprising cars I have had the chance to drive. It feels like Aston Martin wanted to join the hybrid hypercar battle of the 2010s, the one fought by the Porsche 918, the McLaren P1 and the LaFerrari, and simply arrived a little more than a decade later. It was worth the wait.',
      'It is Aston Martin\'s first series production mid engined car and its first plug in hybrid. In our opinion, as of 2026, it is also the best value for money in the hypercar class. As always, every mark here is against other hypercars.',
      '## The engine',
      'Behind your back sits a 4.0 litre twin turbo V8 with Mercedes AMG roots, rebuilt for the Valhalla with a flat plane crankshaft and dry sump lubrication. On its own it makes 817 hp, the most powerful V8 Aston Martin has ever fitted to a car. The flat plane crank lets it rev and respond faster, and it sounds better for it. Three electric motors add 247 hp, two on the front axle and one inside the eight speed dual clutch gearbox, for 1,064 hp and 1,100 Nm in total. Turbo lag is barely there, because the electric motors fill the gap before the turbos wake up. There is not even a reverse gear: the electric motors handle that. 9.',
      'There is a pure electric mode too. It drives the front wheels only, is capped at 140 km/h and lasts about 14 km. So if, after buying an Aston Martin hypercar, you still want to save the planet, you can drive 7 km out and 7 km back.',
      '## Performance',
      '0 to 100 km/h takes 2.5 seconds, and top speed is limited to 350 km/h. The acceleration is unbelievable. You get the instant torque of the electric motors first, then the rush of the V8, and with electric power at the front the Valhalla stays an all wheel drive car, sending torque where it is needed. 9.',
      '## The chassis',
      'The Valhalla feels stuck to the ground, at low speed and at high speed. Active aerodynamics and a hydraulic rear wing hold it down with more than 600 kg of downforce, and the balance of the car is unbelievably good. What surprised me most is that it never feels aggressive. It is a race car for the road that you can drive without fighting it. 9.5.',
      '## Design',
      'It looks posh, distinguished and very Aston Martin. A mid engined Aston means a lot on its own, and the Valhalla wears it well. Look closely and you see real race car parts everywhere, and the hydraulic rear wing reminds me of the Porsche 918, which in my opinion is the Valhalla\'s closest relative: a V8 and a hybrid system, built to be a hypercar from day one.',
      'Then there are the doors. They are forward hinged dihedral doors: they swing up and forward, and cut deep into the roof, which makes getting in far easier than you expect. Only 999 Valhallas will ever be built, coupe and Spider together, and the Spider should account for about one in four. 9.',
      '## The cabin',
      'This is a hypercar that has not forgotten Aston Martin\'s roots in the grand tourer. The cabin is warm, the materials are beautiful and the cockpit looks phenomenal. Behind the flat bottomed steering wheel, you feel like a Formula One driver. The carbon fibre bucket seats are good, but you would not want to sit in them all day. Visibility is not great, which is expected in a car like this. 8.',
      '## The tech',
      'Aston Martin has rolled Apple CarPlay Ultra out across its core range, the DB12, the DBX, the Vantage and the Vanquish, but not the Valhalla. It does not really matter. The Valhalla\'s own system was designed around its race car character and looks genuinely cool, and Apple CarPlay still works beautifully. For a hypercar, 8.',
      '## Living with it',
      'Practicality is where the Valhalla gives ground. There is no boot and no storage behind the cabin, and the car sits very low to the ground. 14 km of electric range will not get you far either. It is comfortable enough to drive on the road, but you do not buy a Valhalla to carry bags, and it is not a car you use every day. Daily, 4.',
      'Ownership is the unknown. Aston Martin has not published service pricing for the Valhalla, but a car with this much race pedigree will not be cheap to look after. The V8 has AMG roots, but this flat plane version is unique to the Valhalla, so servicing will be specialist work. And with only 999 made, you may find yourself scared to use it. 5.5.',
      '## Value',
      'A thousand horsepower for a million dollars is not that rare anymore, now that new electric cars make that kind of power. But a thousand horsepower, a mid engined V8, Aston Martin quality and limited production, all at this price? Very few cars offer that.',
      'Someone will point to the Corvette ZR1X, with 1,250 hp for about $210,000. It is a phenomenal car, but in my opinion it is not a hypercar. The hypercar class belongs to cars that are born as hypercars, and the ZR1X began life as a Corvette. Against the cars that really are its rivals, the Valhalla costs a fraction of a McLaren W1 or a Ferrari F80, and as a limited Aston Martin it should hold its value well. 9.5.',
      '## The Spider',
      'The recently revealed Valhalla Spider was a powerful move by Aston Martin. Same powertrain, same 350 km/h, and the roof comes off. Why would you not want the wind in your hair in a car like this? Deliveries begin in the third quarter of 2027.',
      '## The verdict',
      'The Valhalla is the hybrid hypercar Aston Martin should have built ten years ago, and it was worth the wait. A brilliant flat plane V8, a chassis that feels glued to the road and a design that is unmistakably Aston, at a price that makes its rivals look greedy. You cannot live with it every day, but nobody buys one for that. Shift Score, 80. Brilliant.']},
    {slug:'audi-sq9', car:'Audi SQ9', segment:'Full size SUV', date:'Los Angeles, November 2026', verdict:'The Germans asked the Americans what they wanted. The Americans said bigger. Audi delivered, with a V8 and a light show.', img:'img/audi_sq9_front.jpg',
     spec:['4.0 twin turbo V8','591 hp','590 lb ft','0 to 60 mph in 3.8 s','5.3 m long','Seven seats','547 litres behind the third row','From $119,395'],
     youtube:['https://youtube.com/shorts/l0T4aA8Ix0g','https://youtube.com/shorts/pYKbgwEKE-8'], poster:['img/audi_sq9_short.jpg','img/audi_sq9_studio_short.jpg'],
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

  /* STORIES: articles. Newest first. Opens at story.html#slug.
     body lines: '## Heading', plain paragraphs, or '!img|src|caption|credit' for a photo (never cropped). */
  stories: [
    {slug:'pagani-huayra-70-trilogy', title:'Three Huayras for Horacio', kicker:'Concours at Wynn Las Vegas', date:'October 2026',
     dek:'For Horacio Pagani\'s 70th birthday, his atelier built three Huayras that look nothing alike. In Las Vegas, all three stood together for the first time.',
     img:'img/pagani_huayra70_trilogy.jpg', credit:'Photograph by David Fu, Cedo Studio',
     caption:'The Huayra 70 trilogy at the Pagani pavilion. Trionfo on the left, Anima in front, Derecho on the right.',
     facts:['Three cars, all one of a kind','Built by Grandi Complicazioni','Huayra Roadster base','6.0 twin turbo AMG V12','Seven speed Xtrac manual','Rear wheel drive','Shown together first at Wynn, 31 October 2026'],
     body:[
      '## Seventy',
      'Horacio Pagani was born in Casilda, Argentina, on 10 November 1955. When he turned 70, his company did what it does best and built him a present nobody else could make: three Huayras, each one different, each one made by Grandi Complicazioni, the department at San Cesario sul Panaro that turns one client\'s idea into one car. Together they are the Huayra 70.',
      'It is not the first time. Ten years earlier, the Zonda HP Barchetta marked his 60th. This time the birthday got a trilogy.',
      '## One lawn, three cars',
      'On 31 October 2026, at the Concours at Wynn Las Vegas, Horacio Pagani pulled the cover off the third and final car himself, ten days before his 71st birthday. Then something happened that had never happened before: all three Huayra 70s stood together in public, in front of the Pagani pavilion, part of a record gathering of 43 Paganis on the lawn.',
      'I have seen a lot of Paganis. I had never seen three cars built on the same idea look this different from one another.',
      '!img|img/pagani_lawn_wynn.jpg|Part of the 43 Paganis gathered on the lawn at Wynn.|',
      '## Trionfo',
      'The first. Trionfo means triumph, and it was unveiled by Horacio at the factory at the start of 2026, then delivered to a private collection in the United States. It wears green tinted exposed carbon with bright orange on the bonnet, the front intakes, the side skirts, the roof scoop and the rear.',
      'Calling it a Huayra with a special paint job would be wrong. According to Pagani, only the doors and the window frames were carried over. It has new twin pod headlights in the style of the Codalunga, a new rear bumper and diffuser, and a swan neck rear wing. Its owner says the V12 makes 834 hp.',
      '## Derecho',
      'The second arrived at the Goodwood Festival of Speed in July 2026. A derecho is a rare and violent windstorm that travels in a straight line, and Pagani wanted the car to carry that force. The carbon is finished in two colours, orange and blue, with a herringbone pattern, trimmed with solid milled aluminium anodised in Glossy Titanium and new Huayra 70 Titanium wheels.',
      'Inside, white leather meets dark blue, and a few touches of orange on the steering wheel and the gear lever pick up the outside. Pagani quotes 864 PS, about 852 hp.',
      '## Anima',
      'The last one closes the trilogy. Anima means soul in Italian, and its designer at Grandi Complicazioni, Lorenzo Kerkoc, spent a year with its owner building it. The body is exposed blue carbon with a Custom Metallic finish that contains real diamond dust, so it sparkles when the sun hits it. Inky Blue details, Inky Blue diamond cut wheels, and stripes of platinum leaf applied by hand on the front splitter, the doors, the engine cover and the rear wing supports.',
      'The cabin feels like the inside of a watch: milk coloured leather, Inky Blue carbon and milled metal everywhere you look. Pagani has not published any performance figures for it, and somehow that feels right. This one was never about the numbers.',
      '!img|img/pagani_huayra70_anima_stand.jpg|The Anima on the Pagani stand at Wynn.|',
      '## Three pedals',
      'Under the three different suits, the recipe is the same. Each car starts from the Huayra Roadster, with the twin turbo 6.0 litre V12 that Mercedes AMG builds for Pagani, driving the rear wheels only. And each one has a seven speed Xtrac manual gearbox, the one Pagani first fitted to the one off Huayra Epitome in 2024, more than a decade after the Huayra was launched.',
      'The Utopia replaced the Huayra in 2022. Four years later, the Huayra is still the car Pagani uses to say the most personal things.',
      '## Why it matters',
      'Most companies celebrate a founder with a limited edition: one design, a numbered plaque, a few hundred cars. Pagani built three cars and made each one completely different, because that is the point of the company. You do not buy a Pagani. You build one with them.',
      'Standing in front of the pavilion, with the Trionfo, the Derecho and the Anima side by side, that was the lesson. Three Huayras, one birthday, and not a single thing in common except the man they were made for.']}
  ],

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
