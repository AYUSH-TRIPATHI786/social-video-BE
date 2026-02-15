const axios = require('axios');

const firstNames = [
  'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'William',
  'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander',
  'Abigail', 'Michael', 'Emily', 'Daniel', 'Elizabeth', 'Jacob', 'Sofia', 'Logan', 'Avery', 'Jackson',
  'Ella', 'Sebastian', 'Scarlett', 'Jack', 'Grace', 'Aiden', 'Chloe', 'Owen', 'Victoria', 'Samuel',
  'Riley', 'Matthew', 'Aria', 'Joseph', 'Lily', 'Levi', 'Aubrey', 'Mateo', 'Zoey', 'David'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'
];

const locations = [
  'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ',
  'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA', 'Dallas, TX', 'San Jose, CA',
  'Austin, TX', 'Jacksonville, FL', 'Fort Worth, TX', 'Columbus, OH', 'San Francisco, CA',
  'Charlotte, NC', 'Indianapolis, IN', 'Seattle, WA', 'Denver, CO', 'Washington, DC',
  'Boston, MA', 'Nashville, TN', 'Portland, OR', 'Miami, FL', 'Atlanta, GA'
];

const aboutMe = [
  'Coffee enthusiast and adventure seeker. I believe the best conversations happen over a good cup of coffee or while exploring new hiking trails. Always up for spontaneous road trips and discovering hidden gems in the city.',
  'Passionate about technology and innovation. By day, I build apps that solve real problems. By night, I experiment with new frameworks and side projects. Looking for deep conversations about the future of tech and society.',
  'Artist at heart with a love for all things creative. I paint, sketch, and dabble in digital art. My studio is my happy place, but I also enjoy gallery hopping and discussing the intersection of art and emotion.',
  'Fitness enthusiast who found balance through yoga and mindfulness. I teach weekend classes and love helping others discover their inner peace. Outside the studio, you\'ll find me hiking, running marathons, or meal prepping.',
  'Bookworm turned aspiring novelist. Currently working on my first manuscript while working full-time. I love discussing plot twists, character development, and the books that changed our lives.',
  'Music is my language. I play guitar, produce beats, and occasionally perform at local open mics. Always hunting for new artists and building the perfect playlist for every mood.',
  'Foodie with a mission to try every cuisine at least once. I cook fusion experiments in my kitchen and document my culinary adventures. Let\'s swap recipe recommendations and hidden restaurant finds.',
  'Travel addict with 35 countries checked off and a list that keeps growing. I prefer local experiences over tourist traps. Currently planning my next adventure to Southeast Asia.',
  'Dog lover and weekend volunteer at the animal shelter. My rescue pup Charlie is my adventure buddy. We hike, camp, and explore dog-friendly cafes together.',
  'Software developer building tools that matter. I\'m obsessed with clean code, user experience, and the occasional hackathon. When I\'m not coding, I\'m probably gaming or building mechanical keyboards.'
];

const promptQuestions = [
  'Currently obsessed with...',
  'Deep dive topic I can talk about for hours...',
  'Unpopular opinion...',
  'Ask me about...',
  'A perfect Sunday looks like...',
  'I\'ll geek out over...',
  'My hidden talent is...',
  'The best adventure I\'ve been on...',
  'If I could have dinner with anyone...',
  'My go-to karaoke song...',
  'The podcast I can\'t stop recommending...',
  'Something I\'m weirdly competitive about...'
];

const promptAnswers = [
  'Making the perfect pour-over coffee. I\'ve gone down the rabbit hole of grind sizes, water temperature, and brew ratios.',
  'The psychology of habit formation. I\'ve read every book on the topic and love experimenting with behavioral design.',
  'Pineapple absolutely belongs on pizza, and I will defend this position with data and passion.',
  'My 6-month solo backpacking trip through South America. It completely changed my perspective on life.',
  'Morning surf session, farmers market brunch, reading in the park, cooking an elaborate dinner, and ending with a movie night.',
  'Mechanical keyboards. I\'ve built three custom ones and can talk about switches, keycaps, and layouts forever.',
  'I can solve a Rubik\'s cube in under 60 seconds. Learned it during quarantine and now I can\'t stop.',
  'Hiking the Inca Trail to Machu Picchu. Watching the sunrise over the ruins was absolutely surreal.',
  'Anthony Bourdain. I\'d want to hear his stories, get his take on food culture, and learn about his philosophy on life.',
  '\"Don\'t Stop Believin\'\" by Journey. It\'s cliché but it never fails to get everyone singing along.',
  '"How I Built This" - every episode is packed with insights about building something from nothing.',
  'Board games. I take game night very seriously and I\'m not afraid to play the long strategic game.',
  'The science of sleep and circadian rhythms. I\'ve optimized my entire bedroom and routine around better sleep.',
  'My experience volunteering in Nepal for 3 months. It taught me so much about gratitude and perspective.',
  'Jane Austen. I\'d love to discuss her observations on society, relationships, and writing strong female characters.',
  '"Bohemian Rhapsody" - it has everything: drama, range, and the chance to really perform.',
  '"Radiolab" - it makes complex scientific concepts fascinating and accessible.',
  'Trivia nights. I have an encyclopedic knowledge of random facts and I\'m not above trash talk.',
  'Sourdough bread making. The chemistry, the patience, the perfect crust... it\'s an art form.',
  'Summiting Mount Kilimanjaro. The physical challenge and the mental breakthrough were incredible.',
  'David Bowie. His creativity, reinvention, and artistic vision were absolutely unmatched.',
  'Anything by ABBA. Pure joy, no shame, full commitment to the performance.'
];

const interests = [
  'Photography', 'Travel', 'Cooking', 'Music', 'Reading', 'Fitness', 'Yoga', 'Gaming',
  'Art', 'Hiking', 'Dancing', 'Writing', 'Movies', 'Technology', 'Fashion', 'Sports',
  'Meditation', 'Coffee', 'Wine', 'Coding', 'Podcasts', 'Running', 'Cycling', 'Swimming',
  'Painting', 'Guitar', 'Piano', 'Singing', 'Surfing', 'Skateboarding', 'Rock Climbing',
  'Camping', 'Gardening', 'Baking', 'DIY Projects', 'Volunteering', 'Languages', 'History',
  'Science', 'Astronomy', 'Psychology', 'Philosophy', 'Architecture', 'Entrepreneurship'
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomInterests() {
  const numInterests = Math.floor(Math.random() * 4) + 3;
  const selected = [];
  const availableInterests = [...interests];
  
  for (let i = 0; i < numInterests; i++) {
    const index = Math.floor(Math.random() * availableInterests.length);
    selected.push(availableInterests[index]);
    availableInterests.splice(index, 1);
  }
  
  return selected;
}

function getRandomPrompts() {
  const numPrompts = 3;
  const prompts = [];
  const usedQuestions = [];
  
  for (let i = 0; i < numPrompts; i++) {
    let question;
    do {
      question = getRandomElement(promptQuestions);
    } while (usedQuestions.includes(question));
    
    usedQuestions.push(question);
    
    prompts.push({
      question,
      answer: getRandomElement(promptAnswers)
    });
  }
  
  return prompts;
}

function getRandomPhotos(index) {
  const gender = index % 2 === 0 ? 'men' : 'women';
  const baseId = Math.floor(index / 2) + 1;
  
  return [
    `https://randomuser.me/api/portraits/${gender}/${baseId}.jpg`,
    `https://i.pravatar.cc/500?img=${baseId + 20}`,
    `https://randomuser.me/api/portraits/${gender}/${baseId + 30}.jpg`,
    `https://i.pravatar.cc/500?img=${baseId + 40}`,
    `https://randomuser.me/api/portraits/${gender}/${baseId + 50}.jpg`,
    `https://i.pravatar.cc/500?img=${baseId + 60}`
  ];
}

async function createProfile(index) {
  const name = `${getRandomElement(firstNames)} ${getRandomElement(lastNames)}`;
  const age = Math.floor(Math.random() * 20) + 22;
  const location = getRandomElement(locations);
  const photos = getRandomPhotos(index);
  const about = getRandomElement(aboutMe);
  const prompts = getRandomPrompts();
  const profileInterests = getRandomInterests();

  try {
    const response = await axios.post('http://localhost:5000/signup', {
      name,
      age,
      location,
      photos,
      about,
      prompts,
      interests: profileInterests
    });
    console.log(`Created profile ${index + 1}: ${name}, ${age}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to create profile ${index + 1}:`, error.message);
  }
}

async function seedProfiles() {
  console.log('Starting to create 100 enhanced profiles...\n');
  
  for (let i = 0; i < 100; i++) {
    await createProfile(i);
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  
  console.log('\n✅ Finished creating 100 profiles!');
}

seedProfiles();