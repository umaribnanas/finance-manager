import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  ChartLine,
  CreditCard,
  Gauge,
  ScrollText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const BreadCrumbs = () => {
  return (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard/transactions">
            Transactions
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbPage>Overview</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export const MobileSidebar = () => {
  return (
    <aside className="w-full flex lg:hidden bottom-0 absolute bg-teal-950 text-white">
      <nav className="flex w-full gap-1">
        <SidebarItemMobile
          icon={<Gauge size={24} />}
          label="Dashboard"
          active
        />
        <SidebarItemMobile
          icon={<CreditCard size={24} />}
          label="Transactions"
        />
        <SidebarItemMobile icon={<ChartLine size={24} />} label="Investment" />
        <SidebarItemMobile icon={<ScrollText size={24} />} label="Reports" />
        <SidebarItemMobile icon={<Settings size={24} />} label="Settings" />
      </nav>
    </aside>
  );
};

export const DashboardSidebar = () => {
  return (
    <aside className="hidden lg:flex lg:w-64 flex-col bg-teal-950 text-white px-5 py-6 border-r border-teal-900/40">
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-semibold tracking-tight leading-none">
          Fin<span className="text-teal-400">man</span>
        </h1>
        <p className="text-xs text-teal-500 mt-1">Finance Manager</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1">
        <SidebarItem icon={<Gauge size={24} />} label="Dashboard" active />
        <SidebarItem icon={<CreditCard size={24} />} label="Transactions" />
        <SidebarItem icon={<ChartLine size={24} />} label="Investment" />
        <SidebarItem icon={<ScrollText size={24} />} label="Reports" />
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom Section */}
      <div className="pt-4 border-t border-teal-900/40">
        <SidebarItem icon={<Settings size={24} />} label="Settings" />
      </div>

      {/* Footer */}
      <p className="text-[11px] text-teal-500 mt-6">
        © {new Date().getFullYear()} Finman
      </p>
    </aside>
  );
};

const SidebarItem = ({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) => {
  return (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-start gap-3 px-3 py-2 h-11 text-[15px] font-medium rounded-lg",
        "transition-colors duration-150",
        active
          ? "bg-teal-700 text-white hover:bg-teal-700"
          : "text-teal-200 hover:bg-teal-800 hover:text-white",
      )}
    >
      <span className="w-6 h-6 flex items-center justify-center shrink-0 opacity-90">
        {icon}
      </span>

      <span className="truncate">{label}</span>
    </Button>
  );
};

const SidebarItemMobile = ({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) => {
  return (
    <Button
      variant="ghost"
      className={cn(
        "flex flex-1 flex-col justify-start gap-0.5 px-3 py-2 h-fit text-xs font-medium rounded-lg",
        "transition-colors duration-150",
        active
          ? "bg-teal-700 text-white hover:bg-teal-700"
          : "text-teal-200 hover:bg-teal-800 hover:text-white",
      )}
    >
      <span className="w-6 h-6 flex items-center justify-center shrink-0 opacity-90">
        {icon}
      </span>

      <span className="truncate">{label}</span>
    </Button>
  );
};
