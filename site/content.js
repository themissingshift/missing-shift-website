/* Missing Shift site content. This is the only file to edit when new films or reviews go live.

   To add a film, put it at the top of films, like this:
   {title:'Title of the film', show:'Driven', car:'Car name', length:'14:05', img:'img/photo.jpg', url:'https://www.youtube.com/watch?v=XXXX'}

   To add a review, put it at the top of reviews, like this:
   {car:'Car name', verdict:'One line verdict.', score:8, img:'img/photo.jpg', spec:['Engine','Power','One more fact'], url:'#'}

   While films or reviews are empty, the page shows the shows and the scoring system instead. */
window.MS = {
  youtube: 'https://www.youtube.com/@themissingshift',
  instagram: 'https://www.instagram.com/missingshift',
  tiktok: 'https://www.tiktok.com/@missingshift',
  email: 'contact@themissingshift.com',

  films: [],
  reviews: [],

  shows: [
    {name:'Driven', line:'One car, one proper road, one honest verdict.', img:'img/alfa4c_road.jpg'},
    {name:'Cult', line:'The cars everyone forgot and nobody should have.', img:'img/volvo850.jpg'},
    {name:'Heritage', line:'The machines that rewrote the rules, driven today.', img:'img/hockenheim_yellow.jpg'},
    {name:'Motorsport', line:'From the stage, the grid and the wrong side of the fence.', img:'img/rally_yaris.jpg'},
    {name:'Classics', line:'Old metal, driven the way it was built to be driven.', img:'img/belair.jpg'}
  ],

  scoring: [
    {k:'Drive', d:'How it steers, stops and goes on a real road, not a brochure.'},
    {k:'Engine', d:'Sound, response, and whether it makes you take the long way home.'},
    {k:'Cabin', d:'Where you sit, what you touch, and what will break.'},
    {k:'Daily', d:'Fuel, boot, comfort. The boring stuff that decides if you keep it.'},
    {k:'Value', d:'What it costs against what it gives back.'}
  ]
};
