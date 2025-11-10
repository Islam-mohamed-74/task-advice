import { useState, useEffect } from "react";
import { fetchRandomAdvice } from "../services/adviceService";
import DiceButton from "./DiceButton";
import Divider from "./Divider";
import "../styles/AdviceCard.css";

export default function AdviceCard() {
  const [adviceId, setAdviceId] = useState(null);
  const [adviceText, setAdviceText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFetching, setIsFetching] = useState(false);

  const loadAdvice = async () => {
    if (isFetching) return;

    setIsFetching(true);
    setIsLoading(true);
    setError(null);

    try {
      const advice = await fetchRandomAdvice();

      // Small delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 300));

      setAdviceId(advice.id);
      setAdviceText(advice.text);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching advice:", err);
    } finally {
      setIsLoading(false);
      // Debounce: prevent rapid successive clicks
      setTimeout(() => {
        setIsFetching(false);
      }, 500);
    }
  };

  useEffect(() => {
    loadAdvice();
  }, []);

  return (
    <div className="advice-card-wrapper">
      <div className="advice-card">
        {/* Advice Number */}
        <div className="advice-header">
          <p className="advice-number">
            {isLoading ? "Loading..." : `Advice #${adviceId}`}
          </p>
        </div>

        {/* Advice Text */}
        <div className="advice-text-container">
          {error ? (
            <p className="advice-error">Oops! {error}</p>
          ) : (
            <p className="advice-text">
              {isLoading ? (
                <span className="animate-pulse">Loading wisdom...</span>
              ) : (
                `"${adviceText}"`
              )}
            </p>
          )}
        </div>

        {/* Divider */}
        <Divider />
      </div>

      {/* Dice Button */}
      <DiceButton onClick={loadAdvice} disabled={isFetching} />
    </div>
  );
}
