import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../Layout";

const faqsData = [
  
  {
    id: 1,
    question: "How do I reset my password?",
    answer: "To reset your password, go to Settings > Security > Reset Password.",
    category: "Account",
  },
  {
    id: 2,
    question: "What is KYC?",
    answer: "KYC stands for Know Your Customer. It’s a verification process required by law.",
    category: "Compliance",
  },
  {
    id: 3,
    question: "How do I download my statement?",
    answer: "Navigate to Accounts > Statements and select the desired month.",
    category: "Banking",
  },
  {
    id: 4,
    question: "How can I contact customer support?",
    answer: "You can reach us 24/7 via the Help Center chat or call 123-456-7890.",
    category: "Support",
  },
];

const FaqsManager = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [viewCount, setViewCount] = useState({});

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
    setViewCount((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const filteredFaqs = faqsData.filter((faq) => {
    const matchesSearch = faq.question
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory
      ? faq.category === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(faqsData.map((faq) => faq.category))];

  return (
                <Layout>
    
    <div className="max-w-4xl mx-auto p-6">
      
      <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search questions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border px-3 py-2 rounded"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {filteredFaqs.length === 0 ? (
        <p className="text-gray-500">No matching FAQs found.</p>
      ) : (
        filteredFaqs.map((faq) => (
          <div key={faq.id} className="mb-4 border rounded shadow-sm bg-white">
            <button
              onClick={() => toggleExpand(faq.id)}
              className="w-full text-left px-4 py-3 flex justify-between items-center font-medium hover:bg-gray-50"
            >
              <span className="flex items-center gap-2">
                <FaQuestionCircle className="text-blue-500" />
                {faq.question}
              </span>
              {expandedId === faq.id ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {expandedId === faq.id && (
              <div className="px-4 pb-4 text-sm text-gray-700">
                {faq.answer}
                <p className="mt-2 text-xs text-gray-400 italic">
                  Viewed {viewCount[faq.id] || 1} time
                  {(viewCount[faq.id] || 1) > 1 ? "s" : ""}
                </p>
              </div>
            )}
          </div>
        ))
      )}

      {/* Need more help button */}
      <div className="mt-8 text-center">
        <button
          onClick={() => alert("Redirecting to Help Center...")}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-500"
        >
          Need more help?
        </button>
      </div>
      </div>
                  </Layout>
      
  );
};



export default FaqsManager;
