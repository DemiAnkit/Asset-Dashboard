import "./globals.css";

export const metadata = {
  title: "Asset & Gold Command Center",
  description: "Futuristic dashboard for asset and gold management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
