import { Logo } from "../shared/ui"

export const Header = () => {
  return (
    <div className="flex justify-between items-center">
      <Logo />
      <div className="w-[130px]"></div>
    </div>
  );
}