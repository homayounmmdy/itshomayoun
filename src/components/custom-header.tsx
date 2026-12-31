import Logo from "@/components/logo";
import { Link } from "next-view-transitions";
import { Search } from "nextra/components";

const CustomHeader = async () => {
  return (
    <div className="custom-header flex items-center justify-between gap-4 mb-10" data-pagefind-ignore="all">
      <Link href="/" className="flex items-center gap-2 no-underline">
        <Logo />
        <span className="font-bold">همایون</span>
      </Link>
      <div className="header-search"><Search placeholder="جستجو…" /></div>
    </div>
  );
};

export default CustomHeader;
