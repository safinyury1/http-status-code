import { List } from "./list"

export const Footer = () => {
  return (
    <div className="mt-20 px-10 pb-10">
      <List />
      <div className="text-center mt-10">
        <p className="text-gray-500 font-[Arsenal] text-[20px]">
          © 2025 HTTP Cats Status. Все права в казике.
        </p>
      </div>
    </div>
  );
}