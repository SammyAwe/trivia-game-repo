// /src/js/api.js

// Fetch trivia questions
export async function fetchQuestions(category, difficulty) {
  try {
    const url = `https://opentdb.com/api.php?amount=10&type=multiple&category=${category}&difficulty=${difficulty}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch trivia questions");

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Fetch a fun fact
export async function fetchFunFact() {
  try {
    const response = await fetch("https://numbersapi.com/random/trivia");
    return await response.text();
  } catch (error) {
    console.error(error);
    return "Fun fact unavailable.";
  }
}
