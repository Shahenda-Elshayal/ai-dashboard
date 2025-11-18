import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout({ children }) {
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle " />
      
      <div className="drawer-content flex flex-col">
        <Header />
        <main className="flex-1 p-6 bg-shade-grey">
          {children}
        </main>
      </div>
      
      <Sidebar />
    </div>
  );
}

export default Layout;

