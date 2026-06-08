import React from "react";
import AppFotter from "../components/AppFotter";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* <AppHeader /> */}

      <main className="flex-1">{children}</main>

      {/* Footer */}
      {/* <footer className="border-t py-6 text-center text-sm text-gray-500">
        © 2026 Travel Website
      </footer> */}
      <AppFotter />
    </div>
  );
};

export default Layout;
