import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import "@fontsource/nunito/latin-800.css";
import "@fontsource/nunito/latin-900.css";
import "@fontsource/nunito-sans/latin-500.css";
import "@fontsource/nunito-sans/latin-700.css";
import "./styles/app.css";
import "./styles/game-theme.css";
import GameProvider from "./components/game-provider";
import LocaleProvider from "./components/locale-provider";
import { useLocale } from "./components/locale-provider";
import { brandStyles } from "./configs/brand";
import { icons } from "./configs/images";

export function meta() {
  return [
    { title: "MBG Adventure — petualangan makan siang" },
    {
      name: "description",
      content:
        "Satu sekolah. Seratus makanan. Petualangan pengantaran makan siang yang penuh kejutan.",
    },
    { name: "theme-color", content: "#ffffff" },
  ];
}

export function Layout({ children }) {
  return (
    <html lang="id" style={brandStyles}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={icons.brand} />
        <Meta />
        <Links />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Outlet />
    </GameProvider>
  );
}

export function ErrorBoundary({ error }) {
  const { t } = useLocale();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="app-shell">
      <section className="results-hero">
        <h1>{notFound ? t("error.notFound") : t("error.generic")}</h1>
        <p>{notFound ? t("error.notFoundBody") : t("error.genericBody")}</p>
        <Link className="button button-dark" to="/">
          {t("error.back")}
        </Link>
      </section>
    </main>
  );
}
