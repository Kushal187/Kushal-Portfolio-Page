# Portfolio Website - Kushal Pendekanti

## About the Author

**Author:** Sanjeev Kushal Pendekanti 

**LinkedIn:** [linkedin.com/in/kushalpendekanti](https://www.linkedin.com/in/kushalpendekanti/)

## Course Details

**Course:** [CS 5610 Web Development](https://johnguerra.co/classes/webDevelopment_online_spring_2026/)

**Professor:** [John Alexis Guerra Gomez](https://johnguerra.co/)

**Semester:** Spring 2026

## Links

[View Portfolio](https://kushal187.github.io/Kushal-Portfolio-Page/)

[View Demo Video](https://drive.google.com/file/d/1VNj10yQ6OEnpaZzfaWFtUzmEf4-R1SHc/view?usp=sharing)

[View Design Document](https://drive.google.com/file/d/1-mWOrPuYcBz5iJajQfX9OK9j4fK1q4Yd/view?usp=sharing)

## Project Objective

The objective of this project is to create a responsive, static portfolio website using vanilla HTML5, CSS3, and ES6+ JavaScript. The site showcases my work as a Full Stack Developer, highlighting my software projects, academic research, and technical skills without relying on frontend frameworks like React or Vue.

## Screenshot

![Portfolio Homepage](./images/thumbnail.png)

## Instructions to Build and Run

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Kushal187/Kushal-Portfolio-Page.git
    ```
2.  **Install dependencies (for linting/formatting):**
    ```bash
    npm install
    ```
3.  **Run the project:**
    Since this is a static site, you can open `index.html` directly in your browser. However, for ES6 modules to work correctly, it is recommended to use a local server like Live Server or http-server:
    ```bash
    http-server
    ```
    Then visit the server in your browser.

## Creative Addition

My creative addition is the **Interactive Research Carousel** located on the `research.html` page.

- It is a custom ES6 JavaScript component (`paperCarousel.js`) that cycles through my publications.
- It features auto-play functionality, manual navigation, and a "Copy Citation" feature that interacts with the system clipboard API.
- It renders HTML dynamically based on a data array found in `data.js`.

## GenAI Usage Declaration

I used Generative AI tools (specifically Gemini 3.0 Pro) to assist in the development of this portfolio. The portfolio was mainly created by me, but I utilized AI to reduce time spent on boilerplate code and debug some errors. Below are the specific areas where AI was utilized:

1.  **Research Page Generation:**
    - **Model:** Gemini 3.0 Pro
    - **Usage:** I used AI to generate the HTML structure and the JavaScript logic for the `research.html` page, specifically the carousel component.
    - **Example Prompt:** _"Create a research page with a carousel for academic papers using vanilla JS. It should have autoplay and a copy citation button."_

2.  **CSS Styling & Colors:**
    - **Model:** Gemini 3.0 Pro
    - **Usage:** I used AI to improve the colors of my pages. It specifically helped me generate the correct CSS syntax for the radial gradient background and use a consistent color scheme.
    - **Example Prompt:** _"I need to improve the colors of my page. Help me get a gradient for the background."_

3.  **Documentation:**
    - **Model:** Gemini 3.0 Pro
    - **Usage:** I used AI to generate the text for this README file based on my source code.
    - **Example Prompt:** _"Generate a README for my portfolio project based on these file uploads. Include an AI usage declaration."_

All AI generated code was reviewed, tested and understood by me before implementation.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
