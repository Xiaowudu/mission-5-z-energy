import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import Checkbox from "../../components/ui/Checkbox";
import "./BriefFormPage.css";

const BriefFormPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    projectType: "",
    goals: "",
    targetAudience: "",
    keyMessages: "",
    tone: "Professional",
    preferredLength: "Medium",
    includeImages: false,
    includeCTA: true,
    additionalInfo: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Brief submitted:", formData);
    // TODO: Call your AI API here later (e.g. api/ai/generate)
    navigate("/ai/chat"); // or wherever your ChatPage is routed
  };

  return (
    <div className="brief-form-page">
      <div className="brief-container">
        {/* Header */}
        <div className="brief-header">
          <img src="/src/assets/z-logo.png" alt="Z Energy" className="z-logo" />
          <h1>AI Marketing Brief Generator</h1>
          <p>
            Tell us about your campaign and our AI will create compelling
            content for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="brief-form">
          {/* Row 1 */}
          <div className="form-row">
            <div className="form-group">
              <label>Company / Brand Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Z Energy"
                required
              />
            </div>
            <div className="form-group">
              <label>Industry / Sector</label>
              <Select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                options={[
                  { value: "", label: "Select industry" },
                  { value: "Energy", label: "Energy / Fuel" },
                  { value: "Retail", label: "Retail" },
                  { value: "Automotive", label: "Automotive" },
                  { value: "Other", label: "Other" },
                ]}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="form-row">
            <div className="form-group">
              <label>Project Type</label>
              <Select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                options={[
                  { value: "", label: "Select type" },
                  {
                    value: "Social Media Campaign",
                    label: "Social Media Campaign",
                  },
                  { value: "Email Newsletter", label: "Email Newsletter" },
                  { value: "Website Content", label: "Website Content" },
                  { value: "Blog Post", label: "Blog Post" },
                  { value: "Advertisement", label: "Advertisement" },
                ]}
              />
            </div>
            <div className="form-group">
              <label>Preferred Tone of Voice</label>
              <Select
                name="tone"
                value={formData.tone}
                onChange={handleChange}
                options={[
                  { value: "Professional", label: "Professional" },
                  { value: "Friendly", label: "Friendly & Approachable" },
                  { value: "Energetic", label: "Energetic" },
                  { value: "Authoritative", label: "Authoritative" },
                ]}
              />
            </div>
          </div>

          {/* Goals */}
          <div className="form-group full">
            <label>What are the main goals of this campaign?</label>
            <textarea
              name="goals"
              value={formData.goals}
              onChange={handleChange}
              placeholder="e.g. Increase fuel card sign-ups, promote new EV charging stations, build brand awareness..."
              rows="3"
              required
            />
          </div>

          {/* Target Audience */}
          <div className="form-group full">
            <label>Target Audience</label>
            <textarea
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleChange}
              placeholder="e.g. Busy Auckland commuters, families with electric vehicles, fleet managers..."
              rows="2"
            />
          </div>

          {/* Key Messages */}
          <div className="form-group full">
            <label>Key Messages / Points to Highlight</label>
            <textarea
              name="keyMessages"
              value={formData.keyMessages}
              onChange={handleChange}
              placeholder="e.g. Cheaper than competitors, reliable service, supporting sustainable energy..."
              rows="3"
            />
          </div>

          {/* Preferences */}
          <div className="form-row">
            <div className="form-group">
              <label>Preferred Length</label>
              <Select
                name="preferredLength"
                value={formData.preferredLength}
                onChange={handleChange}
                options={[
                  { value: "Short", label: "Short (under 150 words)" },
                  { value: "Medium", label: "Medium (150-400 words)" },
                  { value: "Long", label: "Long (detailed)" },
                ]}
              />
            </div>

            <div className="form-group checkboxes">
              <Checkbox
                name="includeImages"
                checked={formData.includeImages}
                onChange={handleChange}
                label="Include image suggestions"
              />
              <Checkbox
                name="includeCTA"
                checked={formData.includeCTA}
                onChange={handleChange}
                label="Include strong call-to-action"
              />
            </div>
          </div>

          {/* Additional Information */}
          <div className="form-group full">
            <label>Any additional information or specific requirements?</label>
            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              placeholder="Budget, deadline, specific hashtags, branding guidelines..."
              rows="3"
            />
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <Button type="submit" variant="primary" size="large">
              Generate AI Response →
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BriefFormPage;
