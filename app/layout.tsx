import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";
import Navbar from "./components/Navbar";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body>
        <Theme>
          <Navbar></Navbar>
          <main>
            {children}
          </main>
        </Theme>
      </body>
    </html>
  );
}
