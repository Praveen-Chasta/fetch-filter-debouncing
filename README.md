# Fetching data and filter and use debouncing 

🚀 Steps
Step 1: Fetch Data with useEffect

. Create a useState to hold the API data.

. Use useEffect to fetch data when the component mounts.

. Store the result in state.

Step 2: Filter Data

. Create another useState to store the search input.

. Add an input box to capture user input.

. Filter the data by title using the search value.

Step 3: Add Debouncing

. Debouncing ensures that the API filtering/search logic is not triggered on every keystroke.

. Instead, it waits for the user to stop typing for a short delay (e.g., 500ms).

. This improves performance and avoids unnecessary re-renders.

✅ Features

. Fetch data from API.

. Filter list items by title.

. Optimized search with debouncing.

🛠️ Tech Stack

. React.js

. useState, useEffect

. Debouncing with setTimeout



