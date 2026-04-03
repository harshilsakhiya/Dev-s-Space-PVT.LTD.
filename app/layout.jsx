import '@/index.css';
import { Inter } from 'next/font/google';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: "Dev's Space PVT.LTD. | Best IT Solution & Digital Growth",
  description: "Dev's Space (Devs Space) PVT.LTD. provides innovative IT solutions and digital presence. The ultimate IT solution for modern business needs.",
  keywords: "IT solution, Dev's Space, Devs Space, Dev's Space PVT.LTD., top IT company, innovative digital solutions, web development, AI development",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-inter`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
