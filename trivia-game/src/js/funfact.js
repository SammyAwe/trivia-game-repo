export async function getFunFact() {
  try {
    const res = await fetch(
      "https://uselessfacts.jsph.pl/random.json?language=en"
    );

    if (!res.ok) throw new Error("Fun fact API error");

    const data = await res.json();
    return data.text;
  } catch (err) {
    console.error("Fun fact failed:", err);
    return "Did you know? You just completed the quiz like a champ 🎉";
  }
}
