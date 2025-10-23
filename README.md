# Customerlabs React Test (Ready-to-run)

This is a Create React App implementation for the Customerlabs React Test:
- "Save Segment" button
- Modal popup with segment name input
- "Add schema to segment" dropdown and "+ Add new schema" link
- Dynamic dropdowns added to a blue box (can't select duplicates)
- "Save the Segment" sends JSON payload to webhook.site

## How to run
1. Extract the zip
2. `npm install`
3. Replace the webhook URL in `src/App.js` with your webhook.site URL
4. `npm start`