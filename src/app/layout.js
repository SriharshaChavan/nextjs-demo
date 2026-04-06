import "./globals.css";
import ReduxProvider from "../providers/ReduxProvider";

export const metadata = {
  title: "Project Demo",
  description: "Next.js Demo Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}