function Button({
  children,
  onClick,
  variant = "default",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "ghost";
}) {
  return (
    <button
      className={
        "cursor-pointer text-black px-2 py-1 lg:px-6 lg:py-2 rounded-lg lg:rounded-xl font-mono flex items-center gap-2 leading-none transition-colors duration-350" +
        (variant === "ghost"
          ? " bg-transparent text-white-70 underline hover:text-white"
          : " bg-white hover:bg-white-70")
      }
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
