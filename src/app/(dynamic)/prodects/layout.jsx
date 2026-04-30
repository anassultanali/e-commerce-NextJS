export default function BlogLayout({children}) {
  return (
    <div className="h-screen">
      <h1 className="text-4xl font-bold p-2"></h1>
      {children}
    </div>
  );
}
