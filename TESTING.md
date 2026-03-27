# Z Energy AI Assistant - Test Cases
**Project:** Mission 5 Phase 2
**Tester:** Turei Milner
**Date:** March 2026
**Status Key:** ✅ Pass | ❌ Fail | ⏳ Pending

---

## AI 1 - Chat Page (/ai/chat)

### Basic Functionality
- [ ] User can type message in input field
- [ ] User can send message by pressing Enter
- [ ] User can send message by clicking send button
- [ ] Zina responds with appropriate AI output
- [ ] Multiple messages display in conversation thread
- [ ] User messages appear on right in purple
- [ ] Bot messages appear on left in grey
- [ ] Zina character image displays correctly

### Navigation
- [ ] Typing "Create plan" navigates to AI 2 form
- [ ] Typing "create plan" lowercase navigates to AI 2 form
- [ ] Typing "CREATE PLAN" uppercase navigates to AI 2 form
- [ ] Other messages don't trigger navigation

### Voice Features
- [ ] Microphone button appears in Chrome/Edge
- [ ] Click microphone starts listening
- [ ] Listening placeholder shows while recording
- [ ] Spoken text converts to input field text
- [ ] Stop listening works correctly

### Speech Synthesis
- [ ] Listen button appears below bot messages
- [ ] Click Listen plays audio of message
- [ ] Stop button appears while playing

### UI/Styling
- [ ] Gradient input bar displays orange to yellow
- [ ] Input field has navy border
- [ ] Placeholder text Ask anything shows in grey
- [ ] Input text is visible when typing
- [ ] Send icon displays correctly
- [ ] Mic icon displays correctly
- [ ] Filter buttons display below chat
- [ ] Footer displays with all elements

### Edge Cases
- [ ] Empty message doesn't send
- [ ] Very long messages display correctly
- [ ] Rapid clicking send doesn't break app
- [ ] Network error shows error message
- [ ] Chat scrolls when messages overflow

---

## AI 2 - Brief Form Page (/ai/brief)

### Form Inputs
- [ ] Starting location field accepts text
- [ ] Destination field accepts text
- [ ] Both fields can be filled without errors

### Calendar Date Picker
- [ ] Calendar displays correctly
- [ ] Current month shows March 2026
- [ ] Previous and next month buttons work
- [ ] Clicking a date selects it
- [ ] Selected date shows highlighted

### Route Preference Buttons
- [ ] Three buttons display: Fastest, Balanced, Scenic
- [ ] Buttons are clickable
- [ ] Selected button shows orange border
- [ ] Only one button selected at a time

### Services Checkboxes
- [ ] Three options display: Fuel, Food, Electric time
- [ ] Checkboxes are clickable
- [ ] Multiple options can be selected
- [ ] Selected options show orange border

### Text Area
- [ ] Notes text area displays
- [ ] User can type in text area
- [ ] Long text wraps correctly

### Buttons
- [ ] Go Back button returns to chat page
- [ ] Create Road Plan button is visible
- [ ] Create Road Plan button is disabled when loading
- [ ] Alert shows if start location or destination empty
- [ ] Successful submission navigates to map page

---

## Integration Tests

### Full User Flow
- [ ] Homepage loads correctly
- [ ] User navigates to chat page
- [ ] User types Create plan
- [ ] Navigates to brief form
- [ ] User fills in all fields
- [ ] Clicks Create Road Plan
- [ ] Navigates to map page with correct data

### Backend Connectivity
- [ ] AI chat responds within reasonable time
- [ ] Error message shows if backend is down
- [ ] Brief form submits to backend correctly

---

## Footer Tests
- [ ] Footer displays on all pages
- [ ] TikTok icon links to Z Energy TikTok
- [ ] Facebook icon links to Z Energy Facebook
- [ ] Instagram icon links to Z Energy Instagram
- [ ] LinkedIn icon links to Z Energy LinkedIn
- [ ] Google Play badge displays
- [ ] App Store badge displays
- [ ] Privacy link visible
- [ ] Terms of use link visible
- [ ] Fuel Safety Data Sheets link visible
- [ ] Investor relations link visible
- [ ] Copyright text displays correctly
- [ ] Z logo displays in footer

---

## Cross Browser Tests
- [ ] Chrome - all features working
- [ ] Edge - all features working
- [ ] Firefox - chat works, voice features may not work

---

## Mobile Responsiveness
- [ ] Chat page displays on mobile
- [ ] Form page displays on mobile
- [ ] Footer displays on mobile
- [ ] Input bar usable on mobile
- [ ] Buttons large enough to tap on mobile

---

## Notes
_Add any issues or observations here during testing_