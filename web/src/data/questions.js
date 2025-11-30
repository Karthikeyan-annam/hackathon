export const questionsData = [
  {
    id: 1,
    question: "How to control pests in rice crop without using chemical pesticides?",
    askedBy: "Ravi Kumar",
    location: "Andhra Pradesh",
    date: "2024-11-25",
    category: "Pest Management",
    status: "answered",
    answers: [
      {
        id: 1,
        answer: "For organic pest control in rice, you can use neem oil spray, introduce beneficial insects like ladybugs, and practice companion planting with marigolds. Also, maintain proper field sanitation and crop rotation.",
        answeredBy: "Dr. Suresh Reddy",
        expertise: "Agronomist",
        date: "2024-11-26"
      }
    ]
  },
  {
    id: 2,
    question: "What is the best time to harvest wheat in North India?",
    askedBy: "Priya Sharma",
    location: "Punjab",
    date: "2024-11-24",
    category: "Crop Management",
    status: "answered",
    answers: [
      {
        id: 2,
        answer: "In North India, wheat is typically harvested when the grains are hard and the moisture content is around 12-14%. This usually occurs in April-May. Look for yellowing of leaves and hardening of grains as indicators.",
        answeredBy: "Prof. Rajesh Gupta",
        expertise: "Crop Scientist",
        date: "2024-11-25"
      }
    ]
  },
  {
    id: 3,
    question: "How to improve soil fertility naturally?",
    askedBy: "Mohan Singh",
    location: "Haryana",
    date: "2024-11-23",
    category: "Soil Management",
    status: "answered",
    answers: [
      {
        id: 3,
        answer: "Natural ways to improve soil fertility include adding organic matter like compost and manure, practicing green manuring, using cover crops, and applying biofertilizers. Regular soil testing helps monitor progress.",
        answeredBy: "Dr. Anita Patel",
        expertise: "Soil Scientist",
        date: "2024-11-24"
      }
    ]
  },
  {
    id: 4,
    question: "What are the symptoms of bacterial blight in tomato plants?",
    askedBy: "Kiran Reddy",
    location: "Karnataka",
    date: "2024-11-22",
    category: "Disease Management",
    status: "answered",
    answers: [
      {
        id: 4,
        answer: "Bacterial blight symptoms include dark, water-soaked lesions on leaves that turn brown and dry. Fruits may show sunken spots. The disease spreads through infected seeds and water splash. Remove affected plants immediately and use copper-based fungicides.",
        answeredBy: "Dr. Venkatesh Kumar",
        expertise: "Plant Pathologist",
        date: "2024-11-23"
      }
    ]
  },
  {
    id: 5,
    question: "How much water does sugarcane need per day?",
    askedBy: "Arun Kumar",
    location: "Maharashtra",
    date: "2024-11-21",
    category: "Irrigation",
    status: "pending",
    answers: []
  }
];

export const addQuestion = (question, askedBy, location, category = 'General') => {
  const newQuestion = {
    id: questionsData.length + 1,
    question,
    askedBy,
    location,
    category,
    date: new Date().toISOString().split('T')[0],
    status: "pending",
    answers: []
  };
  questionsData.unshift(newQuestion);
  return newQuestion;
};

export const addAnswer = (questionId, answer, answeredBy, expertise) => {
  const question = questionsData.find(q => q.id === questionId);
  if (question) {
    const newAnswer = {
      id: question.answers.length + 1,
      answer,
      answeredBy,
      expertise,
      date: new Date().toISOString().split('T')[0]
    };
    question.answers.push(newAnswer);
    question.status = "answered";
  }
};