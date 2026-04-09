import { StoreProvider } from "@/lib/store";
import { TabBar, Sidebar } from "@/components/Nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex justify-center">
          <main className="w-full md:max-w-[640px] pb-24 md:pb-8">
            {children}
          </main>
        </div>
      </div>
      <TabBar />
    </StoreProvider>
  );
}
