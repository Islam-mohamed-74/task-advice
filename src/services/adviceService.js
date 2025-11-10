const API_BASE_URL = "https://api.adviceslip.com";

export const fetchRandomAdvice = async () => {
  try {
    // Add cache busting to ensure we get a new random advice
    const response = await fetch(`${API_BASE_URL}/advice?t=${Date.now()}`);

    // console.log(response);

    if (!response.ok) {
      throw new Error("Failed to fetch advice");
    }

    const data = await response.json();

    return {
      id: data.slip.id,
      text: data.slip.advice,
    };
  } catch (error) {
    throw new Error("Unable to load advice. Please try again. Error: " + error);
  }
};
