"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send } from "lucide-react";

const Hero = () => {
  const [topic, setTopic] = useState("");
  const [courseType, setCourseType] = useState("full-course");

  const suggestions = [
    { icon: "⚛️", text: "React Basics" },
    { icon: "🐍", text: "Python for Beginners" },
    { icon: "🌐", text: "HTML Fundamentals" },
    { icon: "🎨", text: "Tailwind CSS Mastery" },
    { icon: "💖", text: "JavaScript Essentials" },
  ];

  return (
    <section className="py-20 px-8 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Learn Smarter with{" "}
          <span className="text-blue-600">AI Video Courses</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 mb-12">
          Turn Any Topic into a Complete Course
        </p>

        {/* Main Input Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 flex flex-col items-center">
          <Textarea
            placeholder="Enter your course topic here..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="min-h-30 text-lg resize-none mb-6 border-gray-200 focus:border-blue-500"
          />

          <div className="flex gap-4 items-center justify-center flex-wrap">
            <Select value={courseType} onValueChange={setCourseType}>
              <SelectTrigger className="w-40 h-12">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full-course">Full Course</SelectItem>
                <SelectItem value="quick-start">Quick Start</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8"
            >
              <Send className="mr-2 h-5 w-5" />
              Generate Course
            </Button>
          </div>
        </div>

        {/* Course Suggestions */}
        <div className="flex flex-wrap gap-3 justify-center">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setTopic(suggestion.text)}
              className="px-4 py-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center gap-2 text-sm font-medium"
            >
              <span>{suggestion.icon}</span>
              <span>{suggestion.text}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
