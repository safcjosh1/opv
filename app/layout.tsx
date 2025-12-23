import "./globals.css";
import Header from "./components/header";

export const metadata = {
  title: "OPV Luxury",
  description: "Luxury stays, transport, events, services, and concierge.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Outer frame */}
        <div className="min-h-screen bg-espresso-950 p-6">
          {/* Inner shell */}
          <div className="min-h-[calc(100vh-3rem)] rounded-[28px] bg-espresso-950 text-opv-bone ring-1 ring-white/10">
            <Header />
            <main>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
