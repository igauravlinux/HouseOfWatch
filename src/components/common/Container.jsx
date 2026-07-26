function Container({ children }) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}

export default Container;