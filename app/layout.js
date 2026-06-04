import "./globals.css";

export const metadata = {
  title: "Scikit-Learn Complete Notes",
  description: "Comprehensive reference notes for scikit-learn (sklearn) — covering supervised learning, unsupervised learning, preprocessing, model evaluation, pipelines, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
