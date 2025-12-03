"use client";

import { useState } from "react";

interface WordData {
  word: string;
  phonetic?: string;
  phonetics?: Array<{
    text?: string;
    audio?: string;
  }>;
  meanings?: Array<{
    partOfSpeech: string;
    definitions: Array<{
      definition: string;
      example?: string;
    }>;
  }>;
}

export default function WordCard() {
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRandomWord = async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch random word
      const randomWordResponse = await fetch(
        "https://random-word-api.herokuapp.com/word?number=1"
      );
      const randomWords = await randomWordResponse.json();
      const randomWord = randomWords[0];

      // Fetch word details from dictionary API
      const dictionaryResponse = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${randomWord}`
      );

      if (!dictionaryResponse.ok) {
        // If word doesn't have definition, try another word
        console.log(`No definition found for "${randomWord}", trying another...`);
        await fetchRandomWord();
        return;
      }

      const dictionaryData = await dictionaryResponse.json();
      const wordInfo = dictionaryData[0];

      setWordData(wordInfo);
    } catch (err) {
      console.error("Error fetching word:", err);
      setError("Failed to fetch word. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Get primary definition
  const getPrimaryDefinition = () => {
    if (!wordData?.meanings || wordData.meanings.length === 0) return null;
    return wordData.meanings[0].definitions[0];
  };

  // Get part of speech
  const getPartOfSpeech = () => {
    if (!wordData?.meanings || wordData.meanings.length === 0) return null;
    return wordData.meanings[0].partOfSpeech;
  };

  // Get phonetic
  const getPhonetic = () => {
    if (wordData?.phonetic) return wordData.phonetic;
    if (wordData?.phonetics && wordData.phonetics.length > 0) {
      const phoneticWithText = wordData.phonetics.find((p) => p.text);
      return phoneticWithText?.text || null;
    }
    return null;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Card */}
        <div
          className="backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border transition-all duration-500 hover:shadow-3xl"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--card-border)",
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-[var(--space-indigo)] via-[var(--lavender-grey)] to-[var(--soft-blossom)] bg-clip-text text-transparent">
              Word of the Day
            </h1>
            <p className="text-sm md:text-base opacity-70">
              Expand your vocabulary, one word at a time
            </p>
          </div>

          {/* Word Display */}
          {!wordData && !loading && !error && (
            <div className="text-center py-12">
              <div className="mb-6">
                <svg
                  className="w-20 h-20 mx-auto opacity-30"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <p className="text-lg opacity-60 mb-6">
                Click the button below to discover a new word
              </p>
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[var(--lavender-grey)] border-t-transparent mb-4"></div>
              <p className="text-lg opacity-70">Finding a wonderful word...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">{error}</p>
            </div>
          )}

          {wordData && !loading && (
            <div className="space-y-6 animate-fadeIn">
              {/* Word and Phonetic */}
              <div className="text-center pb-6 border-b border-opacity-20 border-current">
                <h2
                  className="text-5xl md:text-6xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {wordData.word}
                </h2>
                {getPhonetic() && (
                  <p className="text-xl md:text-2xl opacity-60 italic">
                    {getPhonetic()}
                  </p>
                )}
              </div>

              {/* Part of Speech */}
              {getPartOfSpeech() && (
                <div className="flex items-center justify-center">
                  <span
                    className="px-4 py-2 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: "var(--lavender-grey)",
                      color: "white",
                    }}
                  >
                    {getPartOfSpeech()}
                  </span>
                </div>
              )}

              {/* Definition */}
              {getPrimaryDefinition() && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider opacity-60 mb-2">
                      Definition
                    </h3>
                    <p className="text-lg md:text-xl leading-relaxed">
                      {getPrimaryDefinition()?.definition}
                    </p>
                  </div>

                  {/* Example */}
                  {getPrimaryDefinition()?.example && (
                    <div className="pt-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wider opacity-60 mb-2">
                        Example
                      </h3>
                      <p
                        className="text-base md:text-lg italic leading-relaxed pl-4 border-l-4"
                        style={{ borderColor: "var(--soft-blossom)" }}
                      >
                        "{getPrimaryDefinition()?.example}"
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Button */}
          <div className="mt-8 text-center">
            <button
              onClick={fetchRandomWord}
              disabled={loading}
              className="group relative px-8 py-4 rounded-full font-semibold text-white text-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-xl"
              style={{
                background: `linear-gradient(135deg, var(--space-indigo), var(--lavender-grey))`,
              }}
            >
              <span className="relative z-10">
                {wordData ? "Generate New Word" : "Discover Word"}
              </span>
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, var(--lavender-grey), var(--soft-blossom))`,
                }}
              ></div>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 opacity-50 text-sm">
          <p>
            Powered by{" "}
            <a
              href="https://random-word-api.herokuapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              Random Word API
            </a>{" "}
            &{" "}
            <a
              href="https://dictionaryapi.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              Free Dictionary API
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
