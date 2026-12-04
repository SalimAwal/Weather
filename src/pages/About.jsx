export default function About() {
  return (
    <section>
      <h1>About this app</h1>
      <p>
        This weather app shows live conditions for a chosen city. It was built
        as a multi-page, client-side application.
      </p>
      <h2>Build stack</h2>
      <ul>
        <li>React 18 for the user interface</li>
        <li>React Router for client-side navigation</li>
        <li>Vite as the build tool and dev server</li>
        <li>Open-Meteo REST API for live weather data (no API key needed)</li>
        <li>Browser Local Storage to remember theme and temperature unit</li>
      </ul>
    </section>
  );
}
