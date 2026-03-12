<div align="center">
  <img src="public/logo.png" alt="SYRBEAST Logo" width="150" height="auto" />
  <h1>SYRBEAST</h1>
  <p>
    <b>The Ultimate Cinema & TV Show Discovery Experience</b>
  </p>
  
  [![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2.3-blue?style=for-the-badge&logo=react)](https://react.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-purple?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
  [![TMDB API](https://img.shields.io/badge/TMDB_API-01B4E4?style=for-the-badge&logo=themoviedb)](https://www.themoviedb.org/documentation/api)

</div>

<br/>

## 📝 Description

**SYRBEAST** is a state-of-the-art web application designed to bring the cinematic universe directly to your fingertips. Built with modern web technologies including Next.js 16 and React 19, it features a highly dynamic, visually stunning interface that allows users to seamlessly explore movies, TV shows, and cast members. Powered by the full capabilities of the TMDB API, SYRBEAST redefines content discovery with buttery smooth animations, strict and powerful filtering options, and unparalleled performance.

## ✨ Key Features

- 🎥 **Trending Carousel Hero Section:** An auto-playing hero section that dynamically showcases the top 6 trending movies and TV shows of the day.
- 🔍 **Advanced Filtering & Sorting:** Comprehensive filtering options across content types, including specific release date constraints and intelligent category blocking (e.g., hiding Romance automatically).
- 🎬 **Deep TMDB Integration:** Full integration with The Movie Database (TMDB) for authentic, real-time fetching of shows, movies, cast, and trailers. 
- ⬇️ **Download Capability:** Seamless integrated download options for offline viewing capabilities directly from the content detail pages.
- 🧑‍🎤 **Interactive Cast Exploration:** Instantly look up actors and crew members with integrated Google search directly from their profiles.
- 📱 **Fully Responsive UI/UX:** A stunning, premium aesthetic utilizing deep dark modes, dynamic typography, and meticulous spacing that looks spectacular on mobile, tablet, and desktop monitors.
- 💫 **Micro-Interactions & Animations:** Crafted using `framer-motion` to create a feeling of life, responsiveness, and absolute polish.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Server Actions)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **Mailing Forms:** [EmailJS](https://www.emailjs.com/)
- **Data Source:** [TMDB API (The Movie Database)](https://developer.themoviedb.org/docs)

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- Node.js (v18.x or later)
- npm, yarn, pnpm, or bun

### Environment Variables

Create a `.env.local` file in the root directory and add your specific API and configuration keys:

```bash
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_here
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_here
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/syrbeast.git
   cd syrbeast
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```text
SYRBEAST/
├── public/                 # Static assets like images and icons
├── src/
│   ├── app/                # Next.js App Router (pages, layouts)
│   ├── components/         # Reusable React components (MediaCard, Breadcrumbs, etc.)
│   └── ...                 # Additional utilities and hooks
├── .env.local              # Environment variables (excluded from git)
├── package.json            # Project dependencies and scripts
└── package-lock.json       # Dependency tree
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/syrbeast/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <i>Developed with ❤️ for movie and TV enthusiasts</i>
</p>
