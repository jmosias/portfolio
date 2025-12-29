function Tags({ tags = [] }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap justify-end items-center gap-2">
      {tags.map((tag) => (
        <p className="border border-white text-white text-center px-2 py-1 lg:px-6 lg:py-2 rounded-lg lg:rounded-xl font-mono flex items-center gap-2 leading-none">
          {tag}
        </p>
      ))}
    </div>
  );
}

export default Tags;
