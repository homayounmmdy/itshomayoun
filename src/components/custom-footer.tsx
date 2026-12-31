import { Navbar } from "@/components/navbar";
import { ThemeSwitch } from "nextra-theme-blog";
import { getPageMap } from "nextra/page-map";

const CustomFooter = async () => {
  return (
    <div className="pt-32">
      <div className="space-y-6">
        <p className="archive-note">این آرشیو دیگر نوشتهٔ تازه ندارد؛ نوشته‌ها همین‌جا می‌مانند و نظرها باز است.</p>
        <Navbar pageMap={await getPageMap()} />

        <div className="flex justify-between items-center gap-4">
          <div className="flex gap-2 items-center">
            <ThemeSwitch />
            <div>© {new Date().getFullYear()} همایون</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomFooter;
