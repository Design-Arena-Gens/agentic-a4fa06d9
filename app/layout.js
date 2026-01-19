export const metadata = {
  title: '简化语言',
  description: '语言学习简化工具',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
