import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "English Grammar Learning - Học Ngữ Pháp Tiếng Anh",
  description:
    "Lộ trình học ngữ pháp tiếng Anh từ cơ bản đến nâng cao, thiết kế riêng cho người Việt. 4 cấp độ A1-C1 với ví dụ thực tế, bài kiểm tra và theo dõi tiến độ chi tiết.",
  keywords: [
    "English grammar",
    "học ngữ pháp",
    "tiếng Anh",
    "A1",
    "A2",
    "B1",
    "B2",
    "C1",
    "grammar lessons",
    "ngữ pháp tiếng Anh",
    "English learning",
  ],
  authors: [{ name: "English Grammar Learning" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Học Ngữ Pháp Tiếng Anh - English Grammar Learning",
    description:
      "Lộ trình học ngữ pháp từ cơ bản đến nâng cao cho người Việt. 30 bài học, 4 cấp độ, bài kiểm tra và theo dõi tiến độ.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Học Ngữ Pháp Tiếng Anh - English Grammar Learning",
    description:
      "Lộ trình học ngữ pháp từ cơ bản đến nâng cao cho người Việt. 30 bài học, 4 cấp độ.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
