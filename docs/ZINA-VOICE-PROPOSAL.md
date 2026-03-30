# Zina Voice Feature Proposal

**Author:** Tre  
**Date:** March 27, 2026  
**Status:** Proposal for Team Review  
**Pages Affected:** AI Chat Page (`/ai/chat`)

---

## 📋 Executive Summary

Adding voice capability to Zina will enhance user experience by allowing users to **hear** Zina's responses, not just read them. This makes the AI assistant more engaging and accessible, especially for:
- Users driving or multitasking
- Accessibility (vision-impaired users)
- Creating a more personal connection with the Z Energy brand

---

## 🎯 What This Feature Does

### User Experience:
1. User asks Zina a question in the chat
2. Zina responds with text (as normal)
3. **NEW:** User can click a 🔊 speaker icon to hear Zina's response
4. Voice plays through their device speakers
5. User can stop playback anytime

### Example Use Cases:
- "Zina, where's the nearest Z station?" → Hears directions while driving
- "Tell me about fuel rewards" → Listens while browsing the site
- "Plan my road trip" → Hears the plan read aloud

---

## 🛠️ Technical Implementation Options

I've researched **3 approaches**, ranked by implementation speed and merge safety:

---

### ✅ Option 1: Browser Web Speech API (Recommended to Start)

**What it is:**  
Uses the browser's built-in text-to-speech (same technology Siri/Google Assistant use).

#### Pros:
- ✅ **Zero dependencies** - No npm packages to install
- ✅ **Zero merge conflicts** - All code in AI folder (our responsibility)
- ✅ **Free forever** - No API costs
- ✅ **Fast to implement** - Can demo in < 1 hour
- ✅ **Works offline** - No internet required after page load
- ✅ **Accessible** - Built-in browser feature, WCAG compliant

#### Cons:
- ⚠️ Voice quality varies by device (sounds different on Mac vs Windows)
- ⚠️ Limited voice customization (can't pick exact accent/personality)
- ⚠️ May sound slightly robotic compared to professional TTS

#### Technical Impact: