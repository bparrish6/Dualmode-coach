// Exercise reference based on public Death Fitness deck descriptions.
const deathDecks={
"Upper Body":["Regular Pushups","Staggered Pushups","Diamond Pushups","Wide Pushups","Dips","Decline Pushups","Clapping Pushups","Burpees"],
"Lower Body":["Squats","Glute Bridges","Step-Ups","Forward Lunges","Reverse Lunges","Side Lunges","Wall Sit","Burpees"],
"Core & Cardio":["Sit-Ups","Russian Twists","Bicycle Crunches","Leg Lifts","Spiderman Planks","Burpees","Jumping Jacks","High Knees","Mountain Climbers","Side Jumps","Flutter Kicks"],
"Medusa":["Sumo Squats","Squat with Side Lifts","Alternating Lunges","Curtsy Lunges","Step-Ups","Squat Jumps","Squat Pulses","Bicycle Crunches","Plank Jacks","Russian Twists","Glute Bridges","Pushups","Dips","Burpees"],
"Dead Weight":["Sandbag Front Squats","Sandbag Curtsy Lunges","Sandbag Forward Lunges","Sandbag Back Squats","Sandbag Pushups","Sandbag Upright Rows","Sandbag Military Press","Sandbag Bent Over Rows","Sandbag Curls","Sandbag Squeeze Pushups","Sandbag Chest Press","Sit-Ups","Sandbag Burpee Hop Overs","Sandbag Throws","Sandbag Over-the-Shoulder Throws"]};
function renderDeath(){const deck=document.getElementById('deathDeck').value, root=document.getElementById('deathList');root.replaceChildren();for(const [name,items] of Object.entries(deathDecks)){if(deck!=='all'&&deck!==name)continue;const h=document.createElement('h3');h.textContent=name;root.append(h);const ul=document.createElement('ul');ul.style.cssText='padding-left:24px;margin-bottom:22px';for(const item of items){const li=document.createElement('li');li.textContent=item;li.style.padding='5px 0';ul.append(li)}root.append(ul)}}
document.getElementById('deathDeck')?.addEventListener('change',renderDeath);renderDeath();
