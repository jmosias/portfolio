function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full w-full p-4 md:p-8 lg:p-12 flex bg-linear-to-br from-black-91 to-black-91">
      <div className="w-full h-full flex flex-col">{children}</div>
    </div>
  );
}
export default DefaultLayout;
