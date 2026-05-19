const bowlers = ["Bumrah", "Starc", "Cummins", "Rashid", "Ashwin", "Boult"];
const batsmen = ["Kohli", "Smith", "Root", "Williamson", "Babar", "Warner"];

const events = [
  { weight: 40, type: "dot", texts: ["defends it solidly back to the bowler.", "leaves it outside the off stump.", "played straight to cover."] },
  { weight: 30, type: "single", texts: ["taps it to point for a quick single.", "works it away to square leg for one.", "driven to long off for a single."] },
  { weight: 10, type: "four", texts: ["beautiful cover drive for FOUR!", "pulled away brilliantly to the boundary for FOUR!", "smacked over point for FOUR!"] },
  { weight: 5, type: "six", texts: ["steps out and smashes it out of the park for a massive SIX!", "what a shot! Clears the long-on boundary for SIX!", "hooked away into the stands! SIX!"] },
  { weight: 5, type: "wicket", texts: ["edged and TAKEN! He has to go! OUT!", "bowled him! Cleaned up! What a delivery!", "hits it straight up in the air... and caught at mid-off. WICKET!"] }
];

let overCount = 10;
let ballCount = 0;
let intervalId = null;

const getRandomEvent = () => {
  const totalWeight = events.reduce((acc, curr) => acc + curr.weight, 0);
  let random = Math.random() * totalWeight;
  
  for (const event of events) {
    if (random < event.weight) return event;
    random -= event.weight;
  }
  return events[0];
};

const generateCommentary = () => {
  ballCount++;
  if (ballCount > 6) {
    ballCount = 1;
    overCount++;
  }

  const bowler = bowlers[Math.floor(Math.random() * bowlers.length)];
  let batsman = batsmen[Math.floor(Math.random() * batsmen.length)];
  
  const event = getRandomEvent();
  const text = event.texts[Math.floor(Math.random() * event.texts.length)];

  return {
    over: `${overCount}.${ballCount}`,
    bowler,
    batsman,
    text: text,
    type: event.type
  };
};

export const startMockFeed = (onNewCommentary) => {
  // Clear any existing feed
  if (intervalId) clearInterval(intervalId);
  
  // First ball immediately
  onNewCommentary(generateCommentary());
  
  // Subsequent balls every 8-12 seconds
  intervalId = setInterval(() => {
    onNewCommentary(generateCommentary());
  }, Math.random() * 4000 + 8000); 
};

export const stopMockFeed = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
};
