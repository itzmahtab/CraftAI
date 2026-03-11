"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { THEME_NAMES, THEMES } from "@/data/Theme";
import { Camera, Share, Sparkles } from "lucide-react";

function SettingSection() {
  const [selectedTheme, setSelectedTheme] = useState("AURORA_INK");
  const [projectName, setProjectName] = useState("");
  const [designDescription, setDesignDescription] = useState <string>("");

  return (
    <div className="w-70 h-[90vh] p-5 border-r-2">
      <h2 className="font-medium text-lg">Settings</h2>

      {/* Project Name */}
      <div className="mt-5">
        <h2 className="text-sm mb-1">Project Name</h2>
        <Input placeholder="Project Name" className="w-full mt-2" 
        
        onChange={(e)=>setProjectName(e.target.value)}
        
        />
      </div>

      {/* Generate Design */}
      <div className="mt-5">
        <h2 className="text-sm mb-1">Generate New Design</h2>
        <Textarea
          placeholder="Describe the new design you want to generate"
          className="w-full mt-2"

          onChange={(e) => setDesignDescription(e.target.value)}
        />
        <Button size="sm" className="mt-5 w-full flex items-center gap-2">
          <Sparkles size={16} />
          Generate with AI
        </Button>
      </div>

      {/* Themes */}
      <div className="mt-5">
        <h2 className="text-sm mb-2">Themes</h2>

        <div className="h-[200px] overflow-auto">
          {THEME_NAMES.map((theme) => (
            <div
              key={theme}
              onClick={() => setSelectedTheme(theme)}
              className={`p-2 border rounded-xl mb-2 cursor-pointer transition
              ${
                selectedTheme === theme
                  ? "border-primary bg-amber-50"
                  : "border-gray-300"
              }`}
            >
              <h2 className="text-sm font-medium">{theme}</h2>

              <div className="flex gap-3 mt-1">
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ background: THEMES[theme].primary }}
                />
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ background: THEMES[theme].secondary }}
                />
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ background: THEMES[theme].accent }}
                />
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ background: THEMES[theme].background }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mt-5 ">
          <h2 className="text-sm mb-1 font-bold ">Extras </h2>

          <div className="gap-2 flex ">
            <Button
              size="sm"
              variant={"outline"}
              className="mt-5  flex items-center gap-2"
            >
              <Camera size={16} />
              ScreenShot
            </Button>
            <Button
              size="sm"
              variant={"outline"}
              className="mt-5  flex items-center gap-2"
            >
              <Share size={16} />
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingSection;
