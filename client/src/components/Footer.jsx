export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="font-bold text-white text-lg mb-1">ShopZone</p>
        <p className="text-sm">© {new Date().getFullYear()} ShopZone. All rights reserved.</p>
      </div>
    </footer>
  );
}
