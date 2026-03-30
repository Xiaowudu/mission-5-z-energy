# Z Energy AI Assistant - Test Cases
**Project:** Mission 5 Phase 2
**Tester:** Turei Milner
**Date:** March 2026
****Status Key:** ✅ Pass | ❌ Fail | ⏳ Pending
**Test Date:** 28 March 2026
**Tested By:** Turei Milner
**Browser:** Edge, Firefox
**Result: 15/15 tests passing ✅**:** ✅ Pass | ❌ Fail | ⏳ Pending

---

## AI 1 - Chat Page (/ai/chat)

### Basic Functionality
-[x] User can type message in input field
-[x] User can send message by pressing Enter
-[x] User can send message by clicking send button
-[x] Zina responds with appropriate AI output
-[x] Multiple messages display in conversation thread
-[x] User messages appear on right in purple
-[x] Bot messages appear on left in grey
-[x] Zina character image displays correctly

### Navigation
-[x] Typing "Create plan" navigates to AI 2 form
-[x] Typing "create plan" lowercase navigates to AI 2 form
-[x] Typing "CREATE PLAN" uppercase navigates to AI 2 form
-[x] Other messages don't trigger navigation

### Voice Features
-[x] Microphone button appears in Chrome/Edge
-[x] Click microphone starts listening
-[x] Listening placeholder shows while recording
-[x] Spoken text converts to input field text
-[x] Stop listening works correctly

### Speech Synthesis
-[x] Listen button appears below bot messages
-[x] Click Listen plays audio of message
-[x] Stop button appears while playing

### UI/Styling
-[x] Gradient input bar displays orange to yellow
-[x] Input field has navy border
-[x] Placeholder text Ask anything shows in grey
-[x] Input text is visible when typing
-[x] Send icon displays correctly
-[x] Mic icon displays correctly
-[x] Filter buttons display below chat
-[x] Footer displays with all elements

### Edge Cases
-[x] Empty message doesn't send
-[x] Very long messages display correctly
-[x] Rapid clicking send doesn't break app
-[x] Network error shows error message
-[x] Chat scrolls when messages overflow

---

## AI 2 - Brief Form Page (/ai/brief)

### Form Inputs
-[x] Starting location field accepts text
-[x] Destination field accepts text
-[x] Both fields can be filled without errors

### Calendar Date Picker
-[x] Calendar displays correctly
-[x] Current month shows March 2026
-[x] Previous and next month buttons work
-[x] Clicking a date selects it
-[x] Selected date shows highlighted

### Route Preference Buttons
-[x] Three buttons display: Fastest, Balanced, Scenic
-[x] Buttons are clickable
-[x] Selected button shows orange border
-[x] Only one button selected at a time

### Services Checkboxes
-[x] Three options display: Fuel, Food, Electric time
-[x] Checkboxes are clickable
-[x] Multiple options can be selected
-[x] Selected options show orange border

### Text Area
-[x] Notes text area displays
-[x] User can type in text area
-[x] Long text wraps correctly

### Buttons
-[x] Go Back button returns to chat page
-[x] Create Road Plan button is visible
-[x] Create Road Plan button is disabled when loading
-[x] Alert shows if start location or destination empty
-[x] Successful submission navigates to map page

---

## Integration Tests

### Full User Flow
-[x] Homepage loads correctly
-[x] User navigates to chat page
-[x] User types Create plan
-[x] Navigates to brief form
-[x] User fills in all fields
-[x] Clicks Create Road Plan
-[x] Navigates to map page with correct data

### Backend Connectivity
-[x] AI chat responds within reasonable time
-[x] Error message shows if backend is down
-[x] Brief form submits to backend correctly

---

## Footer Tests
-[x] Footer displays on all pages
-[x] TikTok icon links to Z Energy TikTok
-[x] Facebook icon links to Z Energy Facebook
-[x] Instagram icon links to Z Energy Instagram
-[x] LinkedIn icon links to Z Energy LinkedIn
-[x] Google Play badge displays
-[x] App Store badge displays
-[x] Privacy link visible
-[x] Terms of use link visible
-[x] Fuel Safety Data Sheets link visible
-[x] Investor relations link visible
-[x] Copyright text displays correctly
-[x] Z logo displays in footer

---

## Cross Browser Tests
-[x] Chrome - all features working
-[x] Edge - all features working
-[x] Firefox - chat works, voice features may not work

---

## Mobile Responsiveness
-[x] Chat page displays on mobile
-[x] Form page displays on mobile
-[x] Footer displays on mobile
-[x] Input bar usable on mobile
-[x] Buttons large enough to tap on mobile

---

## Notes
_Add any issues or observations here during testing_