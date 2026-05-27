import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please upload a resume");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Error analyzing resume");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold mb-4 text-center">
        AI Resume Analyzer
      </h1>

      <p className="text-gray-400 mb-8 text-center max-w-xl">
        Upload your resume and get ATS score, AI suggestions, and interview
        questions.
      </p>

      <div className="bg-zinc-900 p-8 rounded-2xl shadow-xl w-full max-w-xl">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-6 w-full"
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl w-full font-semibold"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {result && (
          <div className="mt-8 space-y-6">

            <div className="bg-zinc-800 p-4 rounded-xl">
              <h2 className="text-2xl font-bold mb-2">ATS Score</h2>
              <p className="text-4xl">{result.ats_score}/100</p>
            </div>

            <div className="bg-zinc-800 p-4 rounded-xl">
              <h2 className="text-2xl font-bold mb-2">
                Matched Skills
              </h2>

              <div className="flex flex-wrap gap-2 mt-4">
                {result.matched_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-green-600 px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-zinc-800 p-4 rounded-xl">
              <h2 className="text-2xl font-bold mb-2">
                AI Suggestions
              </h2>

              <ul className="list-disc pl-5 space-y-2">
                {result.suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-xl">
              <h2 className="text-2xl font-bold mb-2">
                Interview Questions
              </h2>

              <ul className="list-disc pl-5 space-y-2">
                {result.questions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;