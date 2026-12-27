import Navigation from './Navigation';
import Starfield from './Starfield';
import FlowerBackdrop from './FlowerBackdrop';

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="relative min-h-screen font-body">
    <Starfield />
    <FlowerBackdrop />
    <Navigation />
    <main className="relative">{children}</main>
    <footer className="relative z-10 border-t px-6 py-10 text-center" style={{ borderColor: 'var(--line)' }}>
      <span className="label-caps">Tiffany Gathoni &middot; Portfolio &middot; MMXXIV</span>
    </footer>
  </div>
);

export default Layout;
