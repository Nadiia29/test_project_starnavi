# 🌌 Star Wars Heroes Graph App

An interactive **React + TypeScript** application that visualizes relationships between **Star Wars heroes, films, and starships** using a dynamic 2D graph.

---

## 🚀 Features

-   Fetches data from the public [StarNavi Star Wars API](https://sw-api.starnavi.io/).
-   Infinite scroll list of heroes.
-   Clicking a hero displays an interactive graph:
    -   The hero is the central node.
    -   Connected nodes represent **films** they appear in.
    -   Each film connects to **starships** featured in it.
-   Built with `react-force-graph-2d` for smooth visualization.

---

## 🧠 Tech Stack

-   **React 18**
-   **TypeScript**
-   **Vite** (for fast development)
-   **react-force-graph-2d** (for graph visualization)
-   **CSS Modules / Plain CSS** for styling
-   **SWAPI-like API** from [starnavi.io](https://sw-api.starnavi.io/)

---

## ⚙️ Installation & Setup

1. **Clone the repository**

    ```bash
    git clone https://github.com/YOUR_GITHUB_USERNAME/starwars-heroes-graph.git
    cd starwars-heroes-graph
    ```
