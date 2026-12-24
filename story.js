// Everything anybody says. Change the words here without touching the game.
// Side B. It starts once Theo is home and Sollidd walks into the garage.
const SIDEB = {
  open: [
    { still: 'flip', air: -1, who: 'danny', say: 'Boss. Close the door. You need to hear this.' },
    { who: 'danny', say: 'I was cleaning the tape. So I turned it over.' },
    { who: 'ceo', say: 'There’s nothing on side B. We ran out of songs.' },
    { who: 'danny', say: 'There’s something. It’s really slow. I can’t even tell who it is.' },
    { shake: 1, who: '', say: 'The tape hisses for a long time. Then a voice, so deep and slow the cups shake on the shelf. It says one word. “Miles.”' },
    { who: 'kickback', say: 'Miles? Why does it know Miles?' },
    { who: '', say: 'Outside, a woman starts calling him in for supper. She calls once. She calls again. By the fourth time she’s not calling anymore, she’s shouting.' },
    { who: 'ceo', say: 'He was on that corner this morning. He’s always on that corner.' },
    { who: 'darkslide', say: 'Then why are we still standing here?' } ],
  c1: [
    { still: 'flat', air: 0, who: '', say: 'The Collector folds in half, then in half again, until there’s nothing left but a bit of paper on the floor. On page one of his album, a corner starts to lift.' },
    { who: 'miles', say: 'I was FLAT! Sollidd! I was so flat I could see my own ear!' },
    { who: 'ceo', say: 'Are you okay? Show me your hands. Show me both of them.' },
    { who: 'miles', say: 'I’m okay. I stuck my stickers everywhere so you’d come. I used the good ones.' },
    { who: 'miles', say: 'That voice said my name. My whole name. Nobody says my whole name except people who like me.' },
    { who: 'kickback', say: 'Boss. There are more pages in here. They’re empty, but they’ve got names on. Reef. Zee. Vince.' },
    { who: 'kickback', say: 'Gran Ada.' },
    { shake: 1, who: '', say: 'Up the road, the garage speaker switches itself on. It’s dark out now, and the whole street hears it. “Reef.”' } ],
  c2: [
    { still: 'pier', air: 0, who: '', say: 'The tide goes out and takes the big brass helmet with it. Reef is lying on the planks, coughing up half the sea.' },
    { who: 'reef', say: 'Dude.' },
    { who: 'ceo', say: 'Don’t talk. Just breathe.' },
    { who: 'reef', say: 'No, listen. I heard a kid shouting, down by the water. There wasn’t any kid. But I didn’t know that.' },
    { who: 'reef', say: 'And I went in. I had my shoes on and everything. I didn’t just stand there this time.' },
    { who: 'ceo', say: 'No. You didn’t.' },
    { who: 'danny', say: 'It used a voice to get him in the water. Somebody else’s voice. Boss, it can copy people.' },
    { shake: 1, who: '', say: 'Back on the strip, every record player in the shop window starts to turn at the same time. “Zee,” it says.' } ],
  c3: [
    { still: 'spin', air: -1, who: '', say: 'The big record slows down. Then it stops. Zee falls off the label and grabs the counter with both hands.' },
    { who: 'zee', say: 'Welcome to Loud Records, we’re closed, welcome to Loud Records, we’re closed, welcome to... okay. Okay. I’ve stopped.' },
    { who: 'beatbreaka', say: 'How long were you in there?' },
    { who: 'zee', say: 'I said that four hundred and six times. I counted. It was the only thing I could do that was mine.' },
    { who: 'zee', say: 'You know what’s strange? That voice on the tape. When it said my name, it said it nicely.' },
    { who: 'ceo', say: 'Nicely how?' },
    { who: 'zee', say: 'Like when you read out a list of people you’re proud of.' },
    { shake: 1, who: '', say: 'Outside, a car horn. One long note that doesn’t let go. The tape says, “Vince.”' } ],
  c4: [
    { still: 'cab', air: 0, who: '', say: 'The Meter coughs, prints out one last receipt, and dies. The yellow cab cracks open like an egg, and there’s Vince’s old white taxi inside it, with every door hanging open.' },
    { who: 'vusi', say: 'Eleven years I’ve driven this taxi. Tonight it drove me.' },
    { who: 'darkslide', say: 'You okay, Mr. Vince?' },
    { who: 'vusi', say: 'It kept asking me, “Where to? Where to?” In your voice, Sollidd. So I kept answering. I thought you were in the back seat.' },
    { who: 'ceo', say: 'I wasn’t in there, Vince. I promise you.' },
    { who: 'vusi', say: 'I know that now. You never say thank you when you get out. This one did.' },
    { shake: 1, who: '', say: 'Nobody hears the tape this time. They only see the light go out in Gran Ada’s kitchen.' },
    { who: 'beatbreaka', say: 'No.' },
    { who: 'beatbreaka', say: 'No, no, no. Gran!' } ],
  c5: [
    { still: 'ada', air: -1, who: 'gran', say: 'Wipe your feet.' },
    { who: 'beatbreaka', say: 'Gran! Are you hurt? Did they touch you?' },
    { who: 'gran', say: 'That thing stood outside my window for an hour, talking in this one’s voice. “Gran, it’s me. Come outside.”' },
    { who: 'gran', say: 'I said, my boy wipes his feet. You can wait out there.' },
    { who: 'ceo', say: 'It sounded like me?' },
    { who: 'gran', say: 'Honey, it is you. You don’t remember? You sat right there. Seventeen years old, with a list and a little recorder. You were so nervous you drank all my juice.' },
    { who: 'ceo', say: 'The thank-yous.' },
    { who: 'gran', say: 'Everybody who ever helped you. You read out every single name. I was doing the dishes. I cried into the sink.' },
    { who: 'kickback', say: 'You never told us about that.' },
    { who: 'ceo', say: 'I cut it. I thought it sounded soft. I didn’t want anybody to hear me like that.' },
    { who: 'danny', say: 'So it’s been on the other side this whole time. Thanking people who never heard it.' },
    { who: 'gran', say: 'Then go and let it finish.' } ],
  c6: [
    { still: 'flip', air: -1, who: '', say: 'The Echo sits down. It doesn’t look like any of them now. It only sounds like a nervous boy in a kitchen.' },
    { who: 'echo', say: 'That’s everybody, I think. No. Wait. There’s more.' },
    { who: 'echo', say: 'Danny. Kickback. Beatbreaka. Darkslide. Theo. I don’t say it enough. I should say it more. Thank you.' },
    { who: 'kickback', say: 'You wrote that?' },
    { who: 'ceo', say: 'I was seventeen.' },
    { who: 'kickback', say: 'You could’ve just said it, you know.' },
    { who: 'ceo', say: 'I know. I’m going to. Out loud, and to their faces.' },
    { still: 'last', air: 3, party: 1, who: '', say: 'Friday, on Garage Row. He read out the whole list with his hands shaking. Nobody laughed. Miles cheered after every name, including his own.' },
    { who: 'flatline', say: 'You still owe me two hundred dollars.' },
    { who: 'ceo', say: 'I know, Theo.' },
    { who: 'gran', say: 'Louder! They can’t hear you at the back!' },
    { who: '', say: 'There’s one more line, right at the end of side B. He’d forgotten that he ever said it.' },
    { who: 'echo', say: 'And thank you, for listening all the way to the end. Most people never turn the tape over.' } ],
};
// Clues you follow, one after the other. s = what is drawn there.
const TRAILS = {
  miles: { flag: 'c1', to: 'lockup', steps: [
    { map: 'row', x: 18.6, y: 19.7, s: 'book', hint: 'Look for Miles on his corner', say: [['', 'Miles’s sticker book. It’s lying open on the pavement, and he never lets anybody even hold it.'], ['', 'Every page has been peeled clean. But there’s one sticker on the ground, and another one further on.'], ['kickback', 'He left us a trail. Clever little man.']] },
    { map: 'row', x: 24.9, y: 19.3, s: 'sticker', hint: 'Follow Miles’s stickers', say: [['', 'A sticker on the bottom of the lamp post, at the height of somebody being dragged.'], ['ceo', 'I don’t like this.']] },
    { map: 'row', x: 29.6, y: 25.4, s: 'sticker', hint: 'Follow Miles’s stickers', say: [['vusi', 'You looking for the boy? Something went past my taxi. I thought it was a poster, blowing in the wind.'], ['vusi', 'Then I saw it had legs.'], ['ceo', 'Which way?'], ['vusi', 'Behind the billboard. And Sollidd, there isn’t anything behind that billboard. I’ve looked.']] }], last: 'Peel back the corner of the billboard' },
  reef: { flag: 'c2', to: 'under', steps: [
    { map: 'beach', x: 19, y: 15, s: 'surf', hint: 'Go to the beach and find Reef', say: [['', 'Reef’s board is standing in the sand. The wax is still wet.'], ['darkslide', 'He wouldn’t leave his board. I wouldn’t leave mine.'], ['', 'There are footprints next to it. Big ones, full of water. They come out of the sea, and then they go back.']] },
    { map: 'beach', x: 19, y: 10.4, s: 'steps', hint: 'Follow the wet footprints', say: [['', 'The planks are soaked, and it hasn’t rained all day. Whoever walked here was wearing boots made of metal.'], ['danny', 'Hear that? Under the pier. Somebody’s breathing through a pipe.']] },
    { map: 'beach', x: 18.4, y: 5, s: 'steps', hint: 'Follow the wet footprints', say: [['', 'One of Reef’s shoes. No, wait. Just the lace.'], ['ceo', 'There’s a ladder at the end. The tide’s out. We’ve got a bit of time.']] }], last: 'Climb down the ladder at the end of the pier' },
  zee: { flag: 'c3', to: 'groove', steps: [
    { map: 'strip', x: 14.9, y: 11.2, s: 'record', hint: 'Go to Loud Records and find Zee', say: [['', 'The shop is dark, but every record player in the window is turning. There’s no record on any of them.'], ['', 'One of them is lying on the sidewalk, still spinning. It stops when you pick it up.'], ['danny', 'So why can I hear her?']] },
    { map: 'records', x: 8, y: 5.8, s: 'cup', hint: 'Look around inside Loud Records', say: [['', 'Her coffee is still warm. The speaker says, “Welcome to Loud Records, we’re closed.” Then it says it again. Exactly the same way.'], ['danny', 'That’s not a recording, boss. She breathes in different places. That’s her.'], ['', 'There’s a record on the floor in the back room. You’re sure it was smaller a second ago.']] }], last: 'Step onto the big record in the back room' },
  vusi: { flag: 'c4', to: 'road', steps: [
    { map: 'row', x: 27, y: 24.6, s: 'receipt', hint: 'Go check on Big Vince', say: [['', 'The taxi is gone. There’s a hat on the ground, and a receipt as long as your arm. $4,812. It’s still printing.'], ['kickback', 'Vince never charges anybody.']] },
    { map: 'row', x: 29.4, y: 18.3, s: 'tracks', hint: 'Follow the tire tracks', say: [['', 'The tracks go up onto the sidewalk, all the way around the lamp post, and off down the road.'], ['darkslide', 'Okay. Everybody gets a board. Don’t ask me where I got them.'], ['ceo', 'I can’t skate.'], ['darkslide', 'You’ve got about four seconds to learn.']] }], last: 'Push off, before the taxi gets away' },
  gran: { flag: 'c5', to: 'hush', inside: ['Find Gran Ada. Don’t let them hear you', 30.4, 5.4], steps: [
    { map: 'row', x: 14.5, y: 12.6, s: 'slipper', hint: 'Get to Gran Ada’s house', say: [['', 'One of Gran Ada’s slippers, on the path. Her door is open. She never leaves her door open.'], ['beatbreaka', 'There’s people in there. Lots of them. They’re just standing in the dark, listening.'], ['ceo', 'If we all go in, they’ll hear us. I’ll go. One pair of feet.'], ['beatbreaka', 'Stay off the loose floorboards. The hall one screams.']] }], last: 'Go into Gran Ada’s house, quietly' },
  echo: { flag: 'c6', to: 'blank', boss: 'Finish the tape', steps: [
    { map: 'garage', x: 7.2, y: 4.3, s: 'reel', hint: 'Take the tape back to the garage', say: [['danny', 'It’s near the end of the reel. There’s maybe four minutes left.'], ['ceo', 'Everybody ready?'], ['darkslide', 'Nope. Press it.']] }], last: 'Press play' } };
const SCENES = {
  intro: [
    { still: 'intro1', air: 3, who: '', say: 'Friday nights we’d carry Danny’s speakers up eleven flights, because the elevator never worked.' },
    { who: 'ceo', say: 'By nine the whole block was up there with us. Parents, kids, somebody’s dog. Nobody paid. Nobody asked.' },
    { who: '', say: 'We recorded all of it onto one tape. The sea, the arcade, the last train, the roof. We called it Takeover.' },
    { still: 'intro2', air: 1, grey: 1, shake: 1, who: '', say: 'Then a man in a white suit came up the stairs with twenty people in masks.' },
    { who: 'flatline', say: 'You had your turn. Now everybody gets to be quiet.' },
    { who: '', say: 'He took the tape. By morning the taxis had no horns, the radios were dead and people were whispering in the shops.' },
    { still: 'intro3', air: -1, grey: 1, who: '', say: 'Danny went to get it back. Then Beatbreaka went to get Danny. Then Darkslide went, and told nobody.' },
    { who: 'ceo', say: 'Three weeks now. I kept saying I was making a plan. I was scared. That’s the truth.' },
    { who: 'ceo', say: 'Okay. Shoes on. Let’s go.' } ],
  boss: {
    woofer: [ { who: 'woofer', shake: 1, say: 'WHO OPENED MY DOOR?' }, { who: 'ceo', say: 'You’ve got my friend in a dog cage, man.' }, { who: 'woofer', shake: 1, say: 'HE KEPT HUMMING. BOSS SAID NO HUMMING.' } ],
    glitch: [ { who: 'glitch', say: 'New player. Name, please. Three letters.' }, { who: 'ceo', say: 'Where’s Beatbreaka?' }, { who: 'glitch', shake: 1, say: 'Wrong. We were looking for T, H, E. He said you’d leave him out again.' }, { who: 'danny', say: 'Boss? What’s he talking about?' } ],
    conductor: [ { who: 'conductor', say: 'Ticket.' }, { who: 'ceo', say: 'I’m only here for Darkslide.' }, { who: 'conductor', shake: 1, say: 'Six of you used to ride this line on a Friday. I punched the tickets. I only ever hear about five.' } ],
    collector: [ { who: 'collector', say: 'Don’t touch anything, please. It took me all day to get the corners flat.' }, { who: 'ceo', say: 'Where’s Miles?' }, { who: 'collector', say: 'Page one. Oh, he’s a lovely one. No creases at all.' }, { who: 'kickback', shake: 1, say: 'He’s a kid, you creep!' } ],
    undertow: [ { who: 'undertow', say: 'Mind your feet. The tide’s on its way in.' }, { who: 'ceo', say: 'Let him go.' }, { who: 'undertow', say: 'He came in after a child. Didn’t even take his shoes off. What the sea gets given, the sea keeps.' }, { who: 'undertow', shake: 1, say: 'Your name’s on the list too, captain. Right at the bottom. There’s time.' } ],
    deadwax: [ { who: 'deadwax', say: 'Welcome in. Welcome in. Welcome in.' }, { who: 'ceo', say: 'Where’s Zee?' }, { who: 'deadwax', shake: 1, say: 'She’s part of the collection. The collection. The collection.' }, { who: 'danny', say: 'He’s stuck in a groove! He’s only got one beat. Listen for it, and hit him right on it!' } ],
    meter: [ { who: 'meter', say: 'WHERE TO?' }, { who: 'vusi', say: 'Sollidd! Don’t get in! The doors won’t open from the inside!' }, { who: 'ceo', say: 'That’s not your taxi, Vince!' }, { who: 'vusi', say: 'My taxi’s in here too! It’s wearing it!' }, { who: 'meter', shake: 1, say: 'FARE STARTS NOW.' }, { who: 'darkslide', say: 'It’s only looking at us. It doesn’t even see the other cars!' } ],
    echo: [ { who: 'echo', say: 'Miles. Reef. Zee. Vince. Ada.' }, { who: 'ceo', say: 'That’s my voice.' }, { who: 'echo', shake: 1, say: 'You left us on the other side. You never sent us to anybody. So I went and got them myself.' }, { who: 'darkslide', say: 'Boss. Why’s it standing like you?' }, { who: 'danny', say: 'It copies whoever’s in front! Keep swapping us! It can’t keep up!' } ],
    flatline: [ { who: 'flatline', say: 'Eleven flights. Elevator still broken?' }, { who: 'ceo', say: 'Still broken. Theo, listen to me.' }, { who: 'flatline', say: 'I called you. The day the tape came out. I called you nine times.' }, { who: 'flatline', shake: 1, say: 'So don’t come up here and tell me to listen.' } ] },
  tape: [ null,
    [ { still: 'tape1', air: -1, tape: 1, who: '', say: 'The first piece of the tape. Behind the huts, a wave breaks, and this time you can hear it.' }, { who: 'danny', say: 'You took your time.' }, { who: 'ceo', say: 'I know. I’m sorry. Did they hurt you?' }, { who: 'danny', say: 'They took my headphones off me. So yes.' }, { who: 'danny', say: 'Wait, go back a bit. Who’s that laughing? That’s not one of us.' }, { who: 'ceo', say: 'It’s an old tape, Danny. Come. Beatbreaka’s next.' } ],
    [ { still: 'tape2', air: 1, tape: 2, who: '', say: 'The second piece. The whole strip switches on at once. Somebody cheers from a window.' }, { who: 'beatbreaka', say: 'Three weeks. One cheese sandwich a day. No butter.' }, { who: 'danny', say: 'I cleaned up that voice. Listen. He counts us in. Every song, it’s him.' }, { who: 'beatbreaka', say: 'I know that voice. I’ve seen his name in your garage. It’s scratched out.' }, { who: 'ceo', say: 'Let’s get Darkslide first. Then I’ll tell you all of it. I promise.' } ],
    [ { still: 'tape3', air: 2, tape: 3, who: '', say: 'The third piece. The 18:40 pulls in, three weeks late, and people just stand there and clap.' }, { who: 'darkslide', say: 'That old man says there were six of us. Is he lying?' }, { who: 'ceo', say: 'No. His name’s Theo. The garage was his idea. Half the songs too. We called him Lifeline.' }, { who: 'ceo', say: 'We had a fight about money. Stupid. Two hundred dollars. And when the cover got printed, I left him off it.' }, { who: 'kickback', say: 'You told us he moved to Chicago.' }, { who: 'ceo', say: 'I told everybody that. It was easier.' }, { who: 'darkslide', say: 'Then you’re going up there first. We’ll be right behind you. But you first.' } ],
    [ { still: 'tape4', air: 3, tape: 4, who: 'flatline', say: 'So play it. That’s what you came for.' }, { who: '', say: 'Four pieces, stuck together with tape from Gran’s kitchen drawer. It hisses. Then a boy’s voice: three, two, one.' }, { who: 'flatline', say: 'That’s me. I was seventeen.' }, { who: 'ceo', say: 'I should’ve picked up the phone, Theo. I’ve got nothing clever to say about it. I should have picked up.' }, { still: 'end1', air: 3, who: 'flatline', say: 'You still owe me two hundred dollars.' }, { who: 'ceo', say: 'I’ve got about forty on me.' }, { still: 'end2', air: 3, party: 1, who: '', say: 'That Friday they carried the speakers up again. Eleven flights. Six people, so it went quicker.' }, { who: '', say: 'The new cover went up on every lamp post in the city. Six names. Theo’s is first.' }, { who: 'gran', say: 'It’s after midnight! Turn it up, I can’t hear it from here!' } ] ],
};
const ABILITY = {
  ceo: ['CEO Sollidd', 'Started the crew. His special is a shout that stuns everybody near him.', 'Shout'], kickback: ['Kickback', 'Boxes at the Row gym. She can shove heavy crates. Her special hits all around her.', 'Shift heavy things'], danny: ['DJ Danny', 'Fixes anything with a plug. He can rewire power boxes. His special reaches the furthest.', 'Rewire power boxes'],
  beatbreaka: ['Beatbreaka', 'Gran Ada’s grandson. Dances first, asks later. He goes through cracked walls.', 'Break cracked walls'], darkslide: ['Darkslide', 'Never goes anywhere without her board. She can jump gaps. Her special spins straight through a crowd.', 'Jump gaps'] };
const ITEMS = { gatsby: ['Sub', 'Heals 4 hearts.', 1], soda: ['Soda', 'Heals 2 hearts.', 1], battery: ['Battery', 'Gran Ada needs three for her radio.'], cable: ['Speaker cable', 'Big Vince needs one for the taxi.'], key: ['Key', 'Opens one locked door in here.'], boatkey: ['Boathouse key', 'From Reef. The lock sticks, so push.'], wraps: ['Hand wraps', 'Everybody hits a bit harder.'], heart: ['Extra heart', 'One more heart, for good.'], sticker: ['Mixtape sticker', 'We stuck twelve of these up around town. Miles collects them.'], cash: ['Cash', ''] };
const NOTES = { desk: ['A song list in your handwriting. Next to it, six names. One is scratched out so hard the paper tore.'], screen: ['The screen keeps showing the same four colors, in the same order. Pink, blue, gold, green.'] };
const pick1 = a => a[Math.random() * a.length | 0];
// Each person: name, and a function that gets the game (G) and returns what they say and what happens next.
const PEOPLE = {
  echo: { name: 'The Echo' },
  gran: { name: 'Gran Ada', talk: (G, D) => { if (G.f.c6 && !G.f.c6b) return [[['gran', 'So you finally read it out.'], ['ceo', 'My hands wouldn’t stop shaking.'], ['gran', 'Good. That’s how they know you meant it. Now sit down. There’s curry.']], () => { D.flag('c6b'); D.give('heart', 1); }];
    if (!G.f.met_gran) return [[['gran', 'So you’re alive. I was about to call your mother.'], ['ceo', 'I’m going to look for them, Gran.'], ['gran', 'By yourself? No. Three children went by themselves already, and one of them is my grandson.'], ['gran', 'Go get that Kickback from the gym. She came here every day this week to ask if you’re out of bed yet.'], ['gran', 'And if you see batteries, bring me three. I want to hear when he’s coming home.']], () => D.flag('met_gran')];
    if (!G.f.radio && (G.bag.battery || 0) >= 3) return [[['ceo', 'Three batteries, Gran.'], ['gran', 'Put them in for me, my hands are shaking.'], ['', 'It crackles. Then half a love song, very soft. Out in the road somebody turns their own radio on too, and Garage Row gets its color back.'], ['gran', 'Your grandfather danced to this. Terribly. Here, take this. I’ve been saving it.']], () => { D.take('battery', 3); D.flag('radio'); D.give('heart', 1); }];
    if (!G.f.radio) return [[['gran', `Three batteries, honey. You’ve got ${G.bag.battery || 0}. Faz sells them, but he’ll charge you like it’s gold.`]]];
    if (G.party.includes('beatbreaka') && !G.f.gran2) return [[['beatbreaka', 'Hi, Gran.'], ['gran', '...'], ['gran', 'Look at you. They didn’t feed you. Come here.'], ['beatbreaka', 'Gran, you’re squashing me.'], ['gran', 'Take this food with you. And bring him back again, you hear me? The same one.']], () => { D.flag('gran2'); D.give('gatsby', 2); }];
    if (G.f.tape4) return [[['gran', pick1(['Theo was here for supper. He washed the dishes. You could learn something.', 'I heard you from here last night. The second song is too long.', 'All six of you on Sunday. I’m making curry.'])]]];
    return [[['gran', pick1(['Did you eat? Don’t say yes if it was chips.', 'They play this song every hour now. I’m not complaining.', 'Tie your shoe. You’re going to save the city with a loose shoe?'])]]]; } },
  kickback: { name: 'Kickback', talk: (G, D) => !G.f.met_gran ? [[['kickback', 'He’s awake! Go say hi to Gran Ada first. She’s worried sick. I’ll be here.']]] : [[['kickback', 'Three weeks, Sollidd.'], ['ceo', 'I know.'], ['kickback', 'I knocked on that garage door every day.'], ['ceo', 'I know. I heard you.'], ['kickback', 'Okay. We’ll fight about it later. Let me get my shoes. If something heavy’s in the way, I’ll move it.']], () => D.join('kickback')] },
  miles: { name: 'Miles', talk: (G, D) => { if (G.f.c1 && !G.f.c1b) return [[['miles', 'My mom says I’m not allowed on the corner anymore. So this is a different bit of the corner.'], ['miles', 'I made you a sticker. It’s you, but with muscles.']], () => { D.flag('c1b'); D.give('cash', 60); }]; const n = Object.keys(G.stickers).length; if (n >= 12 && !G.f.miles12) return [[['miles', 'Twelve?! Show me. One, two, three... it’s really twelve!'], ['miles', 'Take my money. It was for a bicycle, but this is better than a bicycle.']], () => { D.flag('miles12'); D.give('cash', 250); }]; if (n >= 6 && !G.f.miles6) return [[['miles', 'Six! Okay, close your eyes and open your hand. Don’t ask where I got it.']], () => { D.flag('miles6'); D.give('heart', 1); }];
    return [[['miles', `You know those mixtape stickers you guys put up? There’s twelve. ${n ? `You’ve got ${n}.` : 'I’ve looked everywhere.'} Bring me ${G.f.miles6 ? 'all twelve' : 'six'} and I’ll give you something. Something good, I swear.`]]]; } },
  vusi: { name: 'Big Vince', talk: (G, D) => { if (G.f.c4 && !G.f.c4b) return [[['vusi', 'I took the meter out. Threw it in the harbor. It was still counting when it hit the water.'], ['vusi', 'Here. That’s for every ride where you said thank you.'], ['ceo', 'You told me I never do.'], ['vusi', 'I know what I said. Take it.']], () => { D.flag('c4b'); D.give('cash', 120); }]; if (G.f.taxi) return [[['vusi', 'Get in, get in. Where are we going?']], () => D.travel()]; if (G.bag.cable) return [[['ceo', 'Will this cable work?'], ['vusi', 'Let’s see. Hold this. No, that one.'], ['vusi', 'Hey! You feel that in your chest? Now she’s a taxi again. You don’t pay in this taxi. Not you.']], () => { D.take('cable', 1); D.flag('taxi'); }]; return [[['vusi', 'Engine’s fine. Brakes are fine. But the sound is dead, and people see a quiet taxi and they think somebody died.'], ['vusi', 'I need one speaker cable. One. Get me that and I’ll take you anywhere, no charge.']]]; } },
  tumi: { name: 'Robin', talk: (G, D) => G.f.cat && !G.f.cat2 ? [[['tumi', 'Bassline! Where were you? You stink!'], ['tumi', 'Thank you thank you thank you. My mom said she wasn’t coming back.']], () => { D.flag('cat2'); D.give('cash', 100); D.sticker('tumi'); }] : G.f.cat2 ? [[['tumi', 'She sleeps on my head now. I can’t breathe but it’s fine.']]] : [[['tumi', 'Did you see a cat? She’s orange. Her name’s Bassline because she purrs so loud, but now she can’t, so I can’t find her.'], ['tumi', 'A lady said a cat went in behind a broken wall at the station.']]] },
  reef: { name: 'Reef', talk: (G, D) => { if (G.f.c2 && !G.f.c2b) return [[['reef', 'I slept twelve hours. Then I went straight back in. You can’t let the sea think it won.'], ['reef', 'Here. It was in my shoe. I think it’s from the 1950s.']], () => { D.flag('c2b'); D.give('cash', 80); }]; if (G.f.boatkey || G.bag.boatkey) return [[['reef', G.f.tape1 ? 'Been in the water since five, dude. I just lie there and listen to it.' : 'Big blue place, down there. The door sticks. And there’s heavy stuff inside, so take her with.']]]; if (D.cleared('surf')) return [[['reef', 'No way. All three?'], ['reef', 'Okay, take the key. Your friend with the headphones is in there. I heard him humming the first few nights. Then he stopped.'], ['reef', 'I should have done something, man. I just stood here.']], () => D.give('boatkey', 1)]; return [[['reef', 'Careful, dude. Those three on the sand, they’re not here to swim.'], ['reef', 'They locked somebody in the boathouse. I’ve got the key, but I’m not walking past them. Sorry. I’m not a fighter.']]]; } },
  faz: { name: 'Uncle Faz', talk: (G, D) => [[['faz', G.f.radio ? pick1(['The fridge is humming again. I never thought I’d miss that fridge.', 'Morning, morning. Everything’s fresh, except the bread.']) : pick1(['Three weeks I’ve been hearing my own stomach. What do you need?', 'Buy something, please. It’s so quiet in here I started talking to the onions.'])]], () => D.shop('faz')] },
  riz: { name: 'Uncle Riz', talk: (G, D) => [[['riz', pick1(['Meatball or turkey? I’m kidding, there’s one kind today.', 'Did my brother send you? Tell him he still has my ladder.', 'You look hungry. You always look hungry. Sit.'])]], () => D.shop('riz')] },
  zee: { name: 'Zee', talk: (G, D) => G.f.c3 && !G.f.c3b ? [[['zee', 'I took the “closed” sign down. I’m never saying that word again.'], ['zee', 'Take this. It’s the money from the till. Four hundred and six people should’ve come in, so I’m calling it even.']], () => { D.flag('c3b'); D.give('cash', 100); }] : [[['zee', G.f.tape4 ? 'The one with six names? Sold out by lunch. I kept one back for you.' : G.f.tape2 ? 'Somebody bought a record today. An actual record. I nearly hugged him.' : 'Three weeks of nothing but dust. I put a record on this morning just to watch it spin.']], () => D.shop('zee')] },
  nomsa: { name: 'Nancy', talk: (G, D) => [[['nomsa', G.f.tape3 ? 'The 18:40 came in and I had to go stand in the back for a minute. Dust in my eye.' : G.f.tunnel ? 'I heard that wall go down from here. Good. Go get her.' : 'The girl with the skateboard? They took her down the service tunnel, and then they bricked it up behind her.'], ...(G.f.tunnel || G.f.tape3 ? [] : [['nomsa', 'It’s a rush job, that wall. There’s a crack in it already. Far end, by the lockers.']])]] },
};
const SHOPS = { faz: { name: 'Faz Store', stock: [['soda', 8], ['gatsby', 16], ['battery', 30, 3]] }, riz: { name: 'Riz Subs 24/7', stock: [['gatsby', 15], ['soda', 8], ['bigheart', 180, 1]] }, zee: { name: 'Loud Records', stock: [['amp', 120, 1], ['caps', 150, 1], ['bigheart', 200, 1]] } };
const GEAR = { bigheart: ['Extra heart', 'One more heart, for good.', 'I_heart'], amp: ['Louder amp', 'Specials charge twice as fast.', 'E_amp1'], caps: ['Steel toecaps', 'Every hit does more damage.', 'I_wraps'], battery: ['Battery', 'For Gran Ada\u2019s radio.', 'I_battery'], soda: ['Soda', 'Heals 2 hearts.', 'I_soda'], gatsby: ['Sub', 'Heals 4 hearts.', 'I_gatsby'] };
