export function generateHTML({ name, bio, github, linkedin, projects }) {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${name}'s Portfolio</title>
      <style>
          body {
            font-family: 'Inter', Arial, sans-serif;
            margin: 0;
            padding: 40px;
            background: #f0f2f5;
            color: #222;
            line-height: 1.6;
          }
          h1, h2 {
            font-weight: 700;
            color: #111;
          }
          h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
          }
          p {
            max-width: 700px;
          }
          .container {
            max-width: 900px;
            margin: auto;
          }
          .project {
            background: white;
            padding: 20px;
            margin: 15px 0;
            border-radius: 10px;
            border: 1px solid #ddd;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
          }
          .project:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          }
          a {
            color: #0077ff;
            text-decoration: none;
            font-weight: 600;
          }
          a:hover {
            text-decoration: underline;
          }
      </style>
  </head>
  <body>
    <div class="container">
      <h1>${name}</h1>
      <p>${bio}</p>

      <h2>Projects</h2>
      ${projects
        .map(
          (p) => `
        <div class="project">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
        </div>
      `
        )
        .join("")}

      <h2>Links</h2>
      <p><a href="${github}">GitHub</a></p>
      <p><a href="${linkedin}">LinkedIn</a></p>
    </div>
  </body>
  </html>
  `;
}
