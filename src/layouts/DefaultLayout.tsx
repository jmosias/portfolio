function DefaultLayout({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "semi" | "none";
}) {
  return (
    <div
      className={
        "h-full w-full p-4 md:p-8 lg:p-12 flex bg-size-[3000%] bg-linear-to-br from-black from-0% via-black-70 via-70% to-transparent to-100% transition-all duration-350" +
        (variant === "default" ? " bg-top-left" : "") +
        (variant === "semi" ? " bg-center" : "") +
        (variant === "none" ? " bg-bottom-right via-transparent" : "")
      }
    >
      <div className="w-full h-full flex flex-col">{children}</div>
    </div>
  );
}
export default DefaultLayout;
