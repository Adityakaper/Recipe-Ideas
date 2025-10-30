# 🍳 Recipe Ideas — Take-Home UI Challenge

## 🧠 Overview

**Recipe Ideas** is a responsive web application that helps users find delicious recipes based on the ingredients they already have.
This project was built as part of a **UI Take-Home Challenge** to demonstrate skills in **React, API integration, and modern UI design**.

The goal is to make cooking easier for **Taylor**, a busy professional who wants quick and tasty meal ideas when coming home from work.

---

## 👤 User Persona

**Name:** Taylor
**Occupation:** Busy Professional
**Need:** Wants to easily find recipes using available ingredients or based on mood/time.

---

## 🌟 Features

✅ Search recipes by ingredient (e.g., *chicken*, *egg*, *tomato*)
✅ Display results in a clean, responsive grid layout
✅ Click any recipe to view details:

* Category, region, short instructions
* YouTube cooking tutorial link
  ✅ Error handling for invalid or empty searches
  ✅ Fully responsive for mobile, tablet, and desktop
  ✅ Deployed publicly with fast loading and clean UI

---

## 🛠️ Tech Stack

| Category             | Technology                                         |
| -------------------- | -------------------------------------------------- |
| **Framework**        | React (Vite)                                       |
| **Styling**          | Tailwind CSS                                       |
| **API**              | [TheMealDB API](https://www.themealdb.com/api.php) |
| **Data Fetching**    | Axios                                              |
| **Deployment**       | Vercel                                             |
| **State Management** | React Hooks (`useState`, `useEffect`)              |

---

## 🔗 Live Demo

🚀 **[View Live App](https://myproject1-two.vercel.app/)**

---

## 🧩 API Endpoints Used

| Purpose                  | Endpoint Example                                               |
| ------------------------ | -------------------------------------------------------------- |
| **Search by Ingredient** | `https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken` |
| **Get Recipe Details**   | `https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772`   |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Adityakaper/Recipe-Ideas.git
cd Recipe-Ideas
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the app locally

```bash
npm run dev
```

Then open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 🧠 Learning Highlights

* Implemented asynchronous data fetching with Axios.
* Managed state using React hooks (`useState`, `useEffect`).
* Used Tailwind CSS for rapid and modern responsive design.
* Designed clean, intuitive UI with focus on accessibility and UX.
* Handled loading and error states gracefully.

---

## 🧾 Project Structure

```
src/
 ├── components/
 │    ├── SearchBar.jsx
 │    ├── RecipeCard.jsx
 │    └── RecipeModal.jsx
 ├── App.jsx
 ├── index.css
 └── main.jsx
```

---

## 🚀 Deployment

This project is deployed via **Vercel** for continuous integration and seamless hosting.
Each commit to the main branch automatically triggers a new build and deployment.

---

## 🧩 Future Enhancements

* 🔍 Add search filters (by cuisine, category, or area).
* 💾 Add “Favorite Recipes” using localStorage.
* 🎲 Add a “Surprise Me!” random recipe feature.
* 🌙 Add dark mode toggle.

---

## 💬 Acknowledgements

* Recipe data and images: [TheMealDB API](https://www.themealdb.com/api.php)
* Icons & emojis: [Open Emoji set](https://openmoji.org)
* Hosted on: [Vercel](https://vercel.com)

---

## 👨‍💻 Author

**Aditya Kaper**
📍 Engineering Student | Frontend Developer Enthusiast
🔗 GitHub: [@Adityakaper](https://github.com/Adityakaper)
🌐 Live Project: [Recipe Ideas](https://myproject1-two.vercel.app/)

---

> 🏁 *Built with ❤️ using React, Tailwind, and TheMealDB API as part of the UI Take-Home Challenge.*
