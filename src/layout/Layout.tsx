import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="bg-(--bgColor)   ">
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
